from collections.abc import Iterator
import re
from unittest.mock import AsyncMock, patch

import aiohttp
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from homeassistant.config_entries import SOURCE_USER
from homeassistant.const import CONF_API_KEY, CONF_URL
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType

from custom_components.ha_arr.const import (
    CONF_CLIENT_DEVICE_ID,
    CONF_SERVER_ID,
    CONF_SERVER_NAME,
    CONF_USER_ID,
    CONF_USER_NAME,
    DOMAIN,
)

from .conftest import API_KEY, JELLYFIN_URL, SERVER_ID, USER_ID

OTHER_USER_ID = "b2" * 16
NEW_API_KEY = "fedcba9876543210fedcba9876543210"
USERS_PAYLOAD = [
    {"Id": OTHER_USER_ID, "Name": "Guest"},
    {"Id": USER_ID, "Name": "Lars"},
    {"Name": "Broken user without id"},
]


@pytest.fixture(autouse=True)
def mock_setup_entry() -> Iterator[AsyncMock]:
    with patch("custom_components.ha_arr.async_setup_entry", return_value=True) as mock:
        yield mock


def _mock_server(aioclient_mock: AiohttpClientMocker) -> None:
    aioclient_mock.get(
        f"{JELLYFIN_URL}/System/Info",
        json={"Id": SERVER_ID, "ServerName": "Jellyfin", "Version": "10.11.0"},
    )
    aioclient_mock.get(f"{JELLYFIN_URL}/Users", json=USERS_PAYLOAD)


async def test_full_flow_creates_an_entry_per_user(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    _mock_server(aioclient_mock)

    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"
    assert result["description_placeholders"] == {
        "example_url": "http://jellyfin.local:8096"
    }

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_URL: f"{JELLYFIN_URL}/", CONF_API_KEY: API_KEY}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "select_user"
    schema = result["data_schema"]
    assert schema is not None
    options = schema.schema[CONF_USER_ID].config["options"]
    assert options == [
        {"value": OTHER_USER_ID, "label": "Guest"},
        {"value": USER_ID, "label": "Lars"},
    ]

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_USER_ID: USER_ID}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Jellyfin (Lars)"
    assert result["result"].unique_id == f"{SERVER_ID}_{USER_ID}"
    data = dict(result["data"])
    assert re.fullmatch(r"[0-9a-f]{32}", data.pop(CONF_CLIENT_DEVICE_ID))
    assert data == {
        CONF_URL: JELLYFIN_URL,
        CONF_API_KEY: API_KEY,
        CONF_SERVER_ID: SERVER_ID,
        CONF_SERVER_NAME: "Jellyfin",
        CONF_USER_ID: USER_ID,
        CONF_USER_NAME: "Lars",
    }


@pytest.mark.parametrize(
    ("mock_kwargs", "error"),
    [
        ({"exc": aiohttp.ClientConnectionError()}, "cannot_connect"),
        ({"exc": TimeoutError()}, "cannot_connect"),
        ({"status": 500}, "cannot_connect"),
        ({"status": 404}, "cannot_connect"),
        ({"json": {"Unexpected": True}}, "cannot_connect"),
        ({"status": 401}, "invalid_auth"),
        ({"status": 403}, "invalid_auth"),
    ],
)
async def test_user_step_shows_errors_and_recovers(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    mock_kwargs: dict[str, object],
    error: str,
) -> None:
    aioclient_mock.get(f"{JELLYFIN_URL}/System/Info", **mock_kwargs)
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_URL: JELLYFIN_URL, CONF_API_KEY: API_KEY}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "user"
    assert result["errors"] == {"base": error}

    aioclient_mock.clear_requests()
    _mock_server(aioclient_mock)
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_URL: JELLYFIN_URL, CONF_API_KEY: API_KEY}
    )
    assert result["step_id"] == "select_user"


async def test_already_configured_user_aborts(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    config_entry: MockConfigEntry,
) -> None:
    config_entry.add_to_hass(hass)
    _mock_server(aioclient_mock)
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_URL: JELLYFIN_URL, CONF_API_KEY: API_KEY}
    )

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_USER_ID: USER_ID}
    )

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "already_configured"


async def test_server_without_users_aborts(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(
        f"{JELLYFIN_URL}/System/Info", json={"Id": SERVER_ID, "ServerName": "Jellyfin"}
    )
    aioclient_mock.get(f"{JELLYFIN_URL}/Users", json=[])
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_URL: JELLYFIN_URL, CONF_API_KEY: API_KEY}
    )

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "no_users"


async def test_reauth_replaces_the_api_key_and_reloads(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    config_entry: MockConfigEntry,
    mock_setup_entry: AsyncMock,
) -> None:
    config_entry.add_to_hass(hass)
    _mock_server(aioclient_mock)

    result = await config_entry.start_reauth_flow(hass)
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "reauth_confirm"
    placeholders = result["description_placeholders"]
    assert placeholders is not None
    assert placeholders["server"] == "Jellyfin"
    assert placeholders["user"] == "Lars"

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_API_KEY: NEW_API_KEY}
    )
    await hass.async_block_till_done()

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "reauth_successful"
    assert config_entry.data[CONF_API_KEY] == NEW_API_KEY
    assert config_entry.data[CONF_URL] == JELLYFIN_URL
    _, _, _, headers = aioclient_mock.mock_calls[-1]
    assert f'Token="{NEW_API_KEY}"' in headers["Authorization"]
    mock_setup_entry.assert_called_once()


@pytest.mark.parametrize(
    ("mock_kwargs", "error"),
    [
        ({"status": 401}, "invalid_auth"),
        ({"exc": aiohttp.ClientConnectionError()}, "cannot_connect"),
    ],
)
async def test_reauth_shows_errors_and_recovers(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    config_entry: MockConfigEntry,
    mock_kwargs: dict[str, object],
    error: str,
) -> None:
    config_entry.add_to_hass(hass)
    aioclient_mock.get(f"{JELLYFIN_URL}/System/Info", **mock_kwargs)
    result = await config_entry.start_reauth_flow(hass)

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_API_KEY: NEW_API_KEY}
    )
    assert result["type"] is FlowResultType.FORM
    assert result["step_id"] == "reauth_confirm"
    assert result["errors"] == {"base": error}
    assert config_entry.data[CONF_API_KEY] == API_KEY

    aioclient_mock.clear_requests()
    _mock_server(aioclient_mock)
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_API_KEY: NEW_API_KEY}
    )
    assert result["reason"] == "reauth_successful"


async def test_reauth_with_a_key_of_another_server_aborts(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    config_entry: MockConfigEntry,
) -> None:
    config_entry.add_to_hass(hass)
    aioclient_mock.get(
        f"{JELLYFIN_URL}/System/Info", json={"Id": "6f" * 16, "ServerName": "Other"}
    )
    aioclient_mock.get(f"{JELLYFIN_URL}/Users", json=USERS_PAYLOAD)
    result = await config_entry.start_reauth_flow(hass)

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_API_KEY: NEW_API_KEY}
    )

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "wrong_server"
    assert config_entry.data[CONF_API_KEY] == API_KEY


async def test_reauth_aborts_when_the_user_is_gone(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    config_entry: MockConfigEntry,
) -> None:
    config_entry.add_to_hass(hass)
    aioclient_mock.get(
        f"{JELLYFIN_URL}/System/Info", json={"Id": SERVER_ID, "ServerName": "Jellyfin"}
    )
    aioclient_mock.get(
        f"{JELLYFIN_URL}/Users", json=[{"Id": OTHER_USER_ID, "Name": "Guest"}]
    )
    result = await config_entry.start_reauth_flow(hass)

    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], {CONF_API_KEY: NEW_API_KEY}
    )

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "user_missing"
    assert config_entry.data[CONF_API_KEY] == API_KEY

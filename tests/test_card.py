from http import HTTPStatus
from pathlib import Path
from typing import Any

import aiohttp
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)
from pytest_homeassistant_custom_component.typing import (
    ClientSessionGenerator,
    WebSocketGenerator,
)

from homeassistant.components.frontend import DATA_EXTRA_MODULE_URL
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from custom_components.ha_arr.card import WWW_DIR, card_version

from .conftest import (
    EPISODE_ID,
    JELLYFIN_URL,
    MOVIE_ID,
    SEASON_ID,
    SERIES_ID,
    mock_latest,
)

ENTITY_ID = "sensor.jellyfin_lars_recently_added"
MOVIE_POSTER = f"{JELLYFIN_URL}/Items/{MOVIE_ID}/Images/Primary"


async def _request_items(
    hass: HomeAssistant, hass_ws_client: WebSocketGenerator, entity_id: str
) -> dict[str, Any]:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ha_arr/items", "entity_id": entity_id})
    response: dict[str, Any] = await client.receive_json()
    return response


async def test_card_script_is_loaded_with_the_card_version(
    hass: HomeAssistant, loaded_entry: MockConfigEntry
) -> None:
    assert f"/ha_arr_static/ha-arr-card.js?v={card_version(WWW_DIR)}" in (
        hass.data[DATA_EXTRA_MODULE_URL].urls
    )


def test_card_version_changes_when_a_card_file_changes(tmp_path: Path) -> None:
    (tmp_path / "ha-arr-card.js").write_text("card")
    (tmp_path / "editor.js").write_text("editor")
    before = card_version(tmp_path)

    (tmp_path / "editor.js").write_text("changed editor")

    assert card_version(tmp_path) != before


async def test_items_are_returned_newest_first_with_signed_posters(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    response = await _request_items(hass, hass_ws_client, ENTITY_ID)

    assert response["success"]
    items = response["result"]["items"]
    assert [item["id"] for item in items] == [MOVIE_ID, EPISODE_ID, SEASON_ID]
    movie, episode, _ = items
    poster_prefix = f"/api/ha_arr/image/{loaded_entry.entry_id}"
    assert movie.pop("poster_url").startswith(f"{poster_prefix}/{MOVIE_ID}?authSig=")
    assert movie == {
        "id": MOVIE_ID,
        "name": "Harbour Lights",
        "type": "Movie",
        "kind": "movie",
        "series_id": None,
        "series_name": None,
        "season_number": None,
        "episode_number": None,
        "year": 2025,
        "genres": ["Drama", "Mystery"],
        "runtime_minutes": 117,
        "official_rating": "FSK-12",
        "overview": "A lighthouse keeper finds a message.",
        "date_added": "2026-12-20T18:30:00.123456+00:00",
        "played": False,
    }
    assert episode["name"] == "The Long Night"
    assert episode["kind"] == "series"
    assert episode["series_id"] == SERIES_ID
    assert episode["series_name"] == "Northern Lights"
    assert episode["poster_url"].startswith(f"{poster_prefix}/{SERIES_ID}?authSig=")


async def test_items_without_poster_have_no_poster_url(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    config_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    mock_latest(
        aioclient_mock,
        movies=[
            {
                "Id": MOVIE_ID,
                "Name": "No artwork",
                "Type": "Movie",
                "DateCreated": "2026-12-20T18:30:00Z",
            }
        ],
        series=[],
    )
    config_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()

    response = await _request_items(hass, hass_ws_client, ENTITY_ID)

    assert response["result"]["items"][0]["poster_url"] is None


async def test_unknown_entity_is_not_found(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    response = await _request_items(hass, hass_ws_client, "sensor.does_not_exist")

    assert not response["success"]
    assert response["error"]["code"] == "not_found"


async def test_entity_of_another_integration_is_not_found(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
    entity_registry: er.EntityRegistry,
) -> None:
    other = entity_registry.async_get_or_create("sensor", "other", "recently_added")

    response = await _request_items(hass, hass_ws_client, other.entity_id)

    assert response["error"]["code"] == "not_found"


async def test_entity_of_an_unloaded_entry_is_not_found(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    hass_ws_client: WebSocketGenerator,
) -> None:
    assert await hass.config_entries.async_unload(loaded_entry.entry_id)

    response = await _request_items(hass, hass_ws_client, ENTITY_ID)

    assert response["error"]["code"] == "not_found"


async def test_signed_poster_url_is_proxied_without_exposing_the_key(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    aioclient_mock: AiohttpClientMocker,
    hass_ws_client: WebSocketGenerator,
    hass_client_no_auth: ClientSessionGenerator,
) -> None:
    aioclient_mock.get(
        MOVIE_POSTER, content=b"poster-bytes", headers={"Content-Type": "image/jpeg"}
    )
    items = (await _request_items(hass, hass_ws_client, ENTITY_ID))["result"]["items"]
    browser = await hass_client_no_auth()

    response = await browser.get(items[0]["poster_url"])

    assert response.status == HTTPStatus.OK
    assert await response.read() == b"poster-bytes"
    assert response.content_type == "image/jpeg"
    assert response.headers["Cache-Control"] == "private, max-age=86400"
    _, url, _, headers = aioclient_mock.mock_calls[-1]
    assert url.path == f"/Items/{MOVIE_ID}/Images/Primary"
    assert url.query["maxWidth"] == "240"
    assert url.query["quality"] == "80"
    assert 'Token="' in headers["Authorization"]


async def test_poster_without_signature_or_login_is_rejected(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    hass_client_no_auth: ClientSessionGenerator,
) -> None:
    browser = await hass_client_no_auth()

    response = await browser.get(
        f"/api/ha_arr/image/{loaded_entry.entry_id}/{MOVIE_ID}"
    )

    assert response.status == HTTPStatus.UNAUTHORIZED


async def test_poster_with_invalid_item_id_is_rejected(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    aioclient_mock: AiohttpClientMocker,
    hass_client: ClientSessionGenerator,
) -> None:
    calls_before = aioclient_mock.call_count
    browser = await hass_client()

    response = await browser.get(
        f"/api/ha_arr/image/{loaded_entry.entry_id}/..%2FSystem%2FInfo"
    )

    assert response.status == HTTPStatus.BAD_REQUEST
    assert aioclient_mock.call_count == calls_before


async def test_poster_of_an_unknown_entry_is_not_found(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    hass_client: ClientSessionGenerator,
) -> None:
    browser = await hass_client()

    response = await browser.get(f"/api/ha_arr/image/unknown/{MOVIE_ID}")

    assert response.status == HTTPStatus.NOT_FOUND


@pytest.mark.parametrize(
    ("mock_kwargs", "status"),
    [
        ({"status": 404}, HTTPStatus.NOT_FOUND),
        ({"status": 401}, HTTPStatus.BAD_GATEWAY),
        ({"status": 500}, HTTPStatus.BAD_GATEWAY),
        ({"exc": aiohttp.ClientConnectionError()}, HTTPStatus.BAD_GATEWAY),
    ],
)
async def test_poster_upstream_failures_are_mapped(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    aioclient_mock: AiohttpClientMocker,
    hass_client: ClientSessionGenerator,
    mock_kwargs: dict[str, Any],
    status: HTTPStatus,
) -> None:
    aioclient_mock.get(MOVIE_POSTER, **mock_kwargs)
    browser = await hass_client()

    response = await browser.get(
        f"/api/ha_arr/image/{loaded_entry.entry_id}/{MOVIE_ID}"
    )

    assert response.status == status

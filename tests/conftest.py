from typing import Any

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from homeassistant.const import CONF_API_KEY, CONF_URL
from homeassistant.core import HomeAssistant

from custom_components.ha_arr.const import (
    CONF_CLIENT_DEVICE_ID,
    CONF_SERVER_ID,
    CONF_SERVER_NAME,
    CONF_USER_ID,
    CONF_USER_NAME,
    DOMAIN,
)

JELLYFIN_URL = "http://jellyfin.test:8096"
API_KEY = "0123456789abcdef0123456789abcdef"
CLIENT_DEVICE_ID = "d" * 32
SERVER_ID = "5e" * 16
USER_ID = "a1" * 16
MOVIE_ID = "10" * 16
EPISODE_ID = "20" * 16
SERIES_ID = "30" * 16
SEASON_ID = "40" * 16
OTHER_SERIES_ID = "50" * 16

LATEST_MOVIES: list[Any] = [
    {
        "Id": MOVIE_ID,
        "Name": "Harbour Lights",
        "Type": "Movie",
        "ProductionYear": 2025,
        "Genres": ["Drama", "Mystery"],
        "RunTimeTicks": 70_200_000_000,
        "OfficialRating": "FSK-12",
        "Overview": "A lighthouse keeper finds a message.",
        "DateCreated": "2026-12-20T18:30:00.1234567Z",
        "ImageTags": {"Primary": "movie-tag"},
    },
]

LATEST_SERIES: list[Any] = [
    {
        "Id": EPISODE_ID,
        "Name": "The Long Night",
        "Type": "Episode",
        "SeriesName": "Northern Lights",
        "SeriesId": SERIES_ID,
        "SeriesPrimaryImageTag": "series-tag",
        "ParentIndexNumber": 2,
        "IndexNumber": 5,
        "RunTimeTicks": 26_400_000_000,
        "DateCreated": "2026-12-19T08:00:00.0000000Z",
        "ImageTags": {"Primary": "episode-thumb"},
    },
    {
        "Id": SEASON_ID,
        "Name": "Season 1",
        "Type": "Season",
        "SeriesName": "Southern Cross",
        "SeriesId": OTHER_SERIES_ID,
        "SeriesPrimaryImageTag": "series-tag",
        "IndexNumber": 1,
        "DateCreated": "2026-12-18T12:00:00Z",
        "ImageTags": {},
    },
]


def mock_latest(
    aioclient_mock: AiohttpClientMocker,
    *,
    movies: list[Any],
    series: list[Any],
    unwatched_movies: list[Any] | None = None,
    unwatched_series: list[Any] | None = None,
    users: list[Any] | None = None,
) -> None:
    aioclient_mock.get(
        f"{JELLYFIN_URL}/Users", json=users or [{"Id": USER_ID, "Name": "Lars"}]
    )
    for item_type, payload, unwatched in (
        ("Movie", movies, unwatched_movies),
        ("Episode", series, unwatched_series),
    ):
        latest_url = f"{JELLYFIN_URL}/Items/Latest?includeItemTypes={item_type}"
        aioclient_mock.get(f"{latest_url}&isPlayed=false", json=unwatched or [])
        aioclient_mock.get(latest_url, json=payload)


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations: None) -> None:
    return


@pytest.fixture
def config_entry() -> MockConfigEntry:
    return MockConfigEntry(
        domain=DOMAIN,
        title="Jellyfin (Lars)",
        unique_id=f"{SERVER_ID}_{USER_ID}",
        data={
            CONF_URL: JELLYFIN_URL,
            CONF_API_KEY: API_KEY,
            CONF_CLIENT_DEVICE_ID: CLIENT_DEVICE_ID,
            CONF_SERVER_ID: SERVER_ID,
            CONF_SERVER_NAME: "Jellyfin",
            CONF_USER_ID: USER_ID,
            CONF_USER_NAME: "Lars",
        },
    )


@pytest.fixture
async def loaded_entry(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    config_entry: MockConfigEntry,
) -> MockConfigEntry:
    mock_latest(aioclient_mock, movies=LATEST_MOVIES, series=LATEST_SERIES)
    config_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()
    return config_entry

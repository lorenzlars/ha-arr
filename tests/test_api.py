from datetime import UTC, datetime
import json
from pathlib import Path

import pytest
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from homeassistant.core import HomeAssistant

from custom_components.ha_arr.api import (
    JellyfinAuthError,
    JellyfinClient,
    JellyfinError,
    async_create_client,
)

from .conftest import (
    API_KEY,
    CLIENT_DEVICE_ID,
    EPISODE_ID,
    JELLYFIN_URL,
    LATEST_PAYLOAD,
    MOVIE_ID,
    SEASON_ID,
    SERIES_ID,
    USER_ID,
)


async def _client(hass: HomeAssistant) -> JellyfinClient:
    return await async_create_client(
        hass, url=JELLYFIN_URL, api_key=API_KEY, device_id=CLIENT_DEVICE_ID
    )


async def test_latest_items_are_parsed_newest_first(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{JELLYFIN_URL}/Items/Latest", json=LATEST_PAYLOAD)

    items = await (await _client(hass)).async_get_latest(USER_ID, 30)

    assert [item.id for item in items] == [MOVIE_ID, EPISODE_ID, SEASON_ID]
    movie, episode, season = items
    assert movie.name == "Harbour Lights"
    assert movie.type == "Movie"
    assert movie.year == 2025
    assert movie.genres == ("Drama", "Mystery")
    assert movie.runtime_minutes == 117
    assert movie.official_rating == "FSK-12"
    assert movie.overview == "A lighthouse keeper finds a message."
    assert movie.date_added == datetime(2026, 12, 20, 18, 30, 0, 123456, tzinfo=UTC)
    assert movie.poster_item_id == MOVIE_ID
    assert episode.name == "The Long Night"
    assert episode.series_name == "Northern Lights"
    assert episode.season_number == 2
    assert episode.episode_number == 5
    assert episode.runtime_minutes == 44
    assert episode.genres == ()
    assert episode.poster_item_id == SERIES_ID
    assert season.poster_item_id == SERIES_ID


async def test_latest_request_carries_user_fields_and_auth_header(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{JELLYFIN_URL}/Items/Latest", json=[])

    await (await _client(hass)).async_get_latest(USER_ID, 30)

    _, url, _, headers = aioclient_mock.mock_calls[0]
    manifest = Path(__file__).parent.parent / "custom_components/ha_arr/manifest.json"
    version = json.loads(manifest.read_text())["version"]
    assert url.query["userId"] == USER_ID
    assert url.query["limit"] == "30"
    assert url.query["fields"] == (
        "Overview,Genres,DateCreated,ProductionYear,OfficialRating,RunTimeTicks"
    )
    assert headers["Authorization"] == (
        f'MediaBrowser Client="HA Arr", Device="Home Assistant", '
        f'DeviceId="{CLIENT_DEVICE_ID}", Version="{version}", Token="{API_KEY}"'
    )


async def test_malformed_items_are_dropped_without_losing_the_rest(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(
        f"{JELLYFIN_URL}/Items/Latest",
        json=[
            "not an item",
            {"Name": "No id", "Type": "Movie", "DateCreated": "2026-12-20T10:00:00Z"},
            {
                "Id": "not-a-jellyfin-id",
                "Name": "Bad id",
                "Type": "Movie",
                "DateCreated": "2026-12-20T10:00:00Z",
            },
            {"Id": "ab" * 16, "Name": "No date", "Type": "Movie"},
            {
                "Id": "cd" * 16,
                "Name": "Bad date",
                "Type": "Movie",
                "DateCreated": "yesterday",
            },
            {
                "Id": "ef" * 16,
                "Name": "Odd fields",
                "Type": "Movie",
                "DateCreated": "2026-12-20T10:00:00",
                "Genres": "Drama",
                "ProductionYear": True,
                "RunTimeTicks": "long",
                "Overview": "",
                "ImageTags": ["Primary"],
            },
            *LATEST_PAYLOAD,
        ],
    )

    items = await (await _client(hass)).async_get_latest(USER_ID, 30)

    assert [item.id for item in items] == [MOVIE_ID, "ef" * 16, EPISODE_ID, SEASON_ID]
    odd = items[1]
    assert odd.date_added == datetime(2026, 12, 20, 10, 0, tzinfo=UTC)
    assert odd.genres == ()
    assert odd.year is None
    assert odd.runtime_minutes is None
    assert odd.overview is None
    assert odd.poster_item_id is None


async def test_latest_rejects_an_answer_that_is_not_a_list(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{JELLYFIN_URL}/Items/Latest", json={"Items": []})

    with pytest.raises(JellyfinError, match="without a list"):
        await (await _client(hass)).async_get_latest(USER_ID, 30)


async def test_rejected_key_raises_auth_error(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{JELLYFIN_URL}/System/Info", status=401)

    with pytest.raises(JellyfinAuthError):
        await (await _client(hass)).async_get_server()


async def test_non_json_answer_raises_jellyfin_error(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{JELLYFIN_URL}/System/Info", text="<html>proxy</html>")

    with pytest.raises(JellyfinError):
        await (await _client(hass)).async_get_server()

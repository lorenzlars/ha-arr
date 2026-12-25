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
    LATEST_MOVIES,
    LATEST_SERIES,
    MOVIE_ID,
    OTHER_SERIES_ID,
    SEASON_ID,
    SERIES_ID,
    USER_ID,
    mock_latest,
)

OTHER_USER_ID = "b2" * 16
DISABLED_USER_ID = "c3" * 16


def _episode(item_id: str, season: int, number: int, created: str) -> dict[str, object]:
    return {
        "Id": item_id,
        "Name": f"Episode {number}",
        "Type": "Episode",
        "SeriesName": "Northern Lights",
        "SeriesId": SERIES_ID,
        "ParentIndexNumber": season,
        "IndexNumber": number,
        "DateCreated": created,
    }


async def _client(hass: HomeAssistant) -> JellyfinClient:
    return await async_create_client(
        hass, url=JELLYFIN_URL, api_key=API_KEY, device_id=CLIENT_DEVICE_ID
    )


async def test_latest_items_are_parsed_newest_first(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_latest(aioclient_mock, movies=LATEST_MOVIES, series=LATEST_SERIES)

    items = await (await _client(hass)).async_get_latest(USER_ID, 30, 100)

    assert [item.id for item in items] == [MOVIE_ID, EPISODE_ID, SEASON_ID]
    movie, episode, season = items
    assert movie.name == "Harbour Lights"
    assert movie.type == "Movie"
    assert movie.kind == "movie"
    assert movie.year == 2025
    assert movie.genres == ("Drama", "Mystery")
    assert movie.runtime_minutes == 117
    assert movie.official_rating == "FSK-12"
    assert movie.overview == "A lighthouse keeper finds a message."
    assert movie.date_added == datetime(2026, 12, 20, 18, 30, 0, 123456, tzinfo=UTC)
    assert movie.poster_item_id == MOVIE_ID
    assert episode.name == "The Long Night"
    assert episode.kind == "series"
    assert episode.series_name == "Northern Lights"
    assert episode.season_number == 2
    assert episode.episode_number == 5
    assert episode.runtime_minutes == 44
    assert episode.genres == ()
    assert episode.poster_item_id == SERIES_ID
    assert season.kind == "series"
    assert season.series_name == "Southern Cross"
    assert season.season_number == 1
    assert season.episode_number is None
    assert season.poster_item_id == OTHER_SERIES_ID


async def test_a_grouped_series_is_dated_by_its_newest_episode(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    grouped = {
        "Id": SERIES_ID,
        "Name": "Northern Lights",
        "Type": "Series",
        "ChildCount": 3,
        "DateCreated": "2025-03-01T09:00:00Z",
        "DateLastMediaAdded": "2026-12-21T07:00:00Z",
        "ImageTags": {"Primary": "series-tag"},
    }
    mock_latest(aioclient_mock, movies=LATEST_MOVIES, series=[grouped])

    items = await (await _client(hass)).async_get_latest(USER_ID, 30, 100)

    assert [item.id for item in items] == [SERIES_ID, MOVIE_ID]
    series = items[0]
    assert series.kind == "series"
    assert series.date_added == datetime(2026, 12, 21, 7, 0, tzinfo=UTC)
    assert series.poster_item_id == SERIES_ID


async def test_unwatched_items_beyond_the_latest_are_added_once(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    watched = {**LATEST_MOVIES[0], "UserData": {"Played": True}}
    unwatched = {
        "Id": "ab" * 16,
        "Name": "Quiet Harbour",
        "Type": "Movie",
        "DateCreated": "2026-12-21T09:00:00Z",
        "UserData": {"Played": False},
    }
    mock_latest(
        aioclient_mock,
        movies=[watched],
        series=LATEST_SERIES,
        unwatched_movies=[unwatched],
        unwatched_series=LATEST_SERIES,
    )

    items = await (await _client(hass)).async_get_latest(USER_ID, 30, 100)

    assert [item.id for item in items] == ["ab" * 16, MOVIE_ID, EPISODE_ID, SEASON_ID]
    assert [item.played for item in items] == [False, True, False, False]


async def test_all_episodes_are_kept_newest_first_with_ties_by_number(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    added = "2026-12-20T08:00:00Z"
    mock_latest(
        aioclient_mock,
        movies=[],
        series=[
            _episode("a0" * 16, 1, 10, added),
            _episode("b0" * 16, 2, 2, added),
            _episode("c0" * 16, 1, 1, "2026-12-21T08:00:00Z"),
        ],
        unwatched_series=[
            _episode("b0" * 16, 2, 2, added),
            _episode("d0" * 16, 2, 3, added),
        ],
    )

    items = await (await _client(hass)).async_get_latest(USER_ID, 30, 100)

    assert [(item.season_number, item.episode_number) for item in items] == [
        (1, 1),
        (2, 3),
        (2, 2),
        (1, 10),
    ]
    assert {item.series_id for item in items} == {SERIES_ID}


async def test_an_item_counts_as_played_when_any_enabled_user_watched_it(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_latest(
        aioclient_mock,
        movies=LATEST_MOVIES,
        series=LATEST_SERIES,
        users=[
            {"Id": USER_ID, "Name": "Lars"},
            {"Id": OTHER_USER_ID, "Name": "Kim"},
            {"Id": DISABLED_USER_ID, "Name": "Old", "Policy": {"IsDisabled": True}},
        ],
    )
    aioclient_mock.get(
        f"{JELLYFIN_URL}/Items?userId={OTHER_USER_ID}",
        json={
            "Items": [
                {"Id": MOVIE_ID, "UserData": {"Played": True}},
                {"Id": EPISODE_ID, "UserData": {"Played": False}},
            ]
        },
    )

    items = await (await _client(hass)).async_get_latest(USER_ID, 30, 100)

    assert [item.id for item in items] == [MOVIE_ID, EPISODE_ID, SEASON_ID]
    assert [item.played for item in items] == [True, False, False]
    urls = [url for _, url, _, _ in aioclient_mock.mock_calls if url.path == "/Items"]
    assert [url.query["userId"] for url in urls] == [OTHER_USER_ID]
    assert urls[0].query["ids"] == f"{MOVIE_ID},{EPISODE_ID},{SEASON_ID}"
    assert urls[0].query["enableUserData"] == "true"


async def test_other_users_are_asked_about_at_most_100_items_per_request(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    movies = [
        {
            "Id": f"{index:032x}",
            "Name": f"Movie {index}",
            "Type": "Movie",
            "DateCreated": "2026-12-20T10:00:00Z",
        }
        for index in range(1, 121)
    ]
    mock_latest(
        aioclient_mock,
        movies=movies,
        series=[],
        users=[{"Id": USER_ID, "Name": "Lars"}, {"Id": OTHER_USER_ID, "Name": "Kim"}],
    )
    aioclient_mock.get(f"{JELLYFIN_URL}/Items", json={"Items": []})

    await (await _client(hass)).async_get_latest(USER_ID, 30, 100)

    urls = [url for _, url, _, _ in aioclient_mock.mock_calls if url.path == "/Items"]
    assert [len(url.query["ids"].split(",")) for url in urls] == [100, 20]


async def test_latest_requests_movies_and_series_apart_with_user_fields_and_auth(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get(f"{JELLYFIN_URL}/Items/Latest", json=[])

    await (await _client(hass)).async_get_latest(USER_ID, 30, 100)

    urls = [url for _, url, _, _ in aioclient_mock.mock_calls]
    assert [url.query["includeItemTypes"] for url in urls] == [
        "Movie",
        "Movie",
        "Episode",
        "Episode",
    ]
    assert [url.query.get("isPlayed") for url in urls] == [None, "false", None, "false"]
    assert [url.query["limit"] for url in urls] == ["30", "100", "30", "100"]
    assert [url.query.get("groupItems") for url in urls] == [
        None,
        None,
        "false",
        "false",
    ]
    assert all(url.query["enableUserData"] == "true" for url in urls)
    _, url, _, headers = aioclient_mock.mock_calls[0]
    manifest = Path(__file__).parent.parent / "custom_components/ha_arr/manifest.json"
    version = json.loads(manifest.read_text())["version"]
    assert url.query["userId"] == USER_ID
    assert url.query["fields"] == (
        "Overview,Genres,DateCreated,DateLastMediaAdded,ProductionYear,"
        "OfficialRating,RunTimeTicks"
    )
    assert headers["Authorization"] == (
        f'MediaBrowser Client="HA Arr", Device="Home Assistant", '
        f'DeviceId="{CLIENT_DEVICE_ID}", Version="{version}", Token="{API_KEY}"'
    )


async def test_malformed_items_are_dropped_without_losing_the_rest(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_latest(
        aioclient_mock,
        movies=[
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
            *LATEST_MOVIES,
        ],
        series=LATEST_SERIES,
    )

    items = await (await _client(hass)).async_get_latest(USER_ID, 30, 100)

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
        await (await _client(hass)).async_get_latest(USER_ID, 30, 100)


async def test_latest_rejects_a_played_answer_without_items(
    hass: HomeAssistant, aioclient_mock: AiohttpClientMocker
) -> None:
    mock_latest(
        aioclient_mock,
        movies=LATEST_MOVIES,
        series=[],
        users=[{"Id": USER_ID, "Name": "Lars"}, {"Id": OTHER_USER_ID, "Name": "Kim"}],
    )
    aioclient_mock.get(f"{JELLYFIN_URL}/Items", json=[])

    with pytest.raises(JellyfinError, match="/Items without a list"):
        await (await _client(hass)).async_get_latest(USER_ID, 30, 100)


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

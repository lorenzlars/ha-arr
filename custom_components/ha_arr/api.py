from collections.abc import AsyncIterator, Mapping
from contextlib import asynccontextmanager
from dataclasses import dataclass, replace
from datetime import UTC, datetime
from http import HTTPStatus
import logging
import re
from typing import Final, Literal

import aiohttp

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.loader import async_get_integration
from homeassistant.util import dt as dt_util

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

ITEM_ID_PATTERN = re.compile(r"[0-9a-f]{32}")
POSTER_MAX_WIDTH = 240
POSTER_QUALITY = 80
REQUEST_TIMEOUT = aiohttp.ClientTimeout(total=10)
TICKS_PER_MINUTE = 600_000_000
PLAYED_IDS_PER_REQUEST = 100
LATEST_FIELDS = (
    "Overview,Genres,DateCreated,DateLastMediaAdded,ProductionYear,OfficialRating,"
    "RunTimeTicks"
)

type ItemKind = Literal["movie", "series"]

LATEST_ITEM_TYPES: Final[dict[ItemKind, str]] = {"movie": "Movie", "series": "Episode"}


class JellyfinError(Exception):
    pass


class JellyfinAuthError(JellyfinError):
    pass


class JellyfinNotFoundError(JellyfinError):
    pass


@dataclass(frozen=True, slots=True, kw_only=True)
class JellyfinServer:
    id: str
    name: str


@dataclass(frozen=True, slots=True, kw_only=True)
class JellyfinUser:
    id: str
    name: str
    disabled: bool


@dataclass(frozen=True, slots=True, kw_only=True)
class JellyfinItem:
    id: str
    name: str
    type: str
    kind: ItemKind
    series_id: str | None
    series_name: str | None
    season_number: int | None
    episode_number: int | None
    year: int | None
    genres: tuple[str, ...]
    runtime_minutes: int | None
    official_rating: str | None
    overview: str | None
    date_added: datetime
    poster_item_id: str | None
    played: bool


class JellyfinClient:
    def __init__(
        self,
        session: aiohttp.ClientSession,
        *,
        url: str,
        api_key: str,
        device_id: str,
        version: str,
    ) -> None:
        self._session = session
        self._url = url
        self._headers = {
            "Authorization": (
                f'MediaBrowser Client="HA Arr", Device="Home Assistant", '
                f'DeviceId="{device_id}", Version="{version}", Token="{api_key}"'
            )
        }

    async def async_get_server(self) -> JellyfinServer:
        payload = await self._get_json("/System/Info")
        if not (
            isinstance(payload, dict)
            and isinstance(server_id := payload.get("Id"), str)
            and isinstance(name := payload.get("ServerName"), str)
        ):
            raise JellyfinError("Jellyfin answered /System/Info without Id and name")
        return JellyfinServer(id=server_id, name=name)

    async def async_get_users(self) -> list[JellyfinUser]:
        payload = await self._get_json("/Users")
        if not isinstance(payload, list):
            raise JellyfinError("Jellyfin answered /Users without a list")
        return [
            JellyfinUser(
                id=raw["Id"],
                name=raw["Name"],
                disabled=isinstance(raw.get("Policy"), dict)
                and raw["Policy"].get("IsDisabled") is True,
            )
            for raw in payload
            if isinstance(raw, dict)
            and isinstance(raw.get("Id"), str)
            and isinstance(raw.get("Name"), str)
        ]

    async def async_get_latest(
        self, user_id: str, limit: int, unwatched_limit: int
    ) -> list[JellyfinItem]:
        latest: list[JellyfinItem] = []
        unwatched: list[JellyfinItem] = []
        for kind, item_type in LATEST_ITEM_TYPES.items():
            latest.extend(await self._get_latest(user_id, kind, item_type, limit))
            unwatched.extend(
                await self._get_latest(
                    user_id, kind, item_type, unwatched_limit, unwatched_only=True
                )
            )
        items = _newest_first(
            list({item.id: item for item in latest + unwatched}.values())
        )
        played_by_others = await self._played_by_other_users(
            user_id, [item.id for item in items]
        )
        return [
            replace(item, played=True) if item.id in played_by_others else item
            for item in items
        ]

    async def _played_by_other_users(
        self, user_id: str, item_ids: list[str]
    ) -> set[str]:
        if not item_ids:
            return set()
        played: set[str] = set()
        for user in await self.async_get_users():
            if user.disabled or user.id == user_id:
                continue
            for start in range(0, len(item_ids), PLAYED_IDS_PER_REQUEST):
                payload = await self._get_json(
                    "/Items",
                    {
                        "userId": user.id,
                        "ids": ",".join(
                            item_ids[start : start + PLAYED_IDS_PER_REQUEST]
                        ),
                        "enableUserData": "true",
                    },
                )
                if not (
                    isinstance(payload, dict)
                    and isinstance(raw_items := payload.get("Items"), list)
                ):
                    raise JellyfinError("Jellyfin answered /Items without a list")
                played.update(
                    raw["Id"]
                    for raw in raw_items
                    if isinstance(raw, dict)
                    and isinstance(raw.get("Id"), str)
                    and _is_played(raw)
                )
        return played

    async def _get_latest(
        self,
        user_id: str,
        kind: ItemKind,
        item_type: str,
        limit: int,
        *,
        unwatched_only: bool = False,
    ) -> list[JellyfinItem]:
        payload = await self._get_json(
            "/Items/Latest",
            {
                "userId": user_id,
                "includeItemTypes": item_type,
                "limit": str(limit),
                "fields": LATEST_FIELDS,
                "enableUserData": "true",
                "enableImageTypes": "Primary",
                "imageTypeLimit": "1",
                **({"groupItems": "false"} if kind == "series" else {}),
                **({"isPlayed": "false"} if unwatched_only else {}),
            },
        )
        if not isinstance(payload, list):
            raise JellyfinError("Jellyfin answered /Items/Latest without a list")
        parsed = [
            item for raw in payload if (item := _parse_item(raw, kind)) is not None
        ]
        if dropped := len(payload) - len(parsed):
            _LOGGER.debug("Dropped %s malformed items from /Items/Latest", dropped)
        return parsed

    @asynccontextmanager
    async def async_open_image(
        self, item_id: str
    ) -> AsyncIterator[aiohttp.ClientResponse]:
        path = f"/Items/{item_id}/Images/Primary"
        try:
            async with self._session.get(
                f"{self._url}{path}",
                params={
                    "maxWidth": str(POSTER_MAX_WIDTH),
                    "quality": str(POSTER_QUALITY),
                },
                headers=self._headers,
                timeout=REQUEST_TIMEOUT,
            ) as response:
                _raise_for_status(response, path)
                yield response
        except (aiohttp.ClientError, TimeoutError) as err:
            raise JellyfinError(f"Jellyfin request to {path} failed: {err}") from err

    async def _get_json(
        self, path: str, params: Mapping[str, str] | None = None
    ) -> object:
        try:
            async with self._session.get(
                f"{self._url}{path}",
                params=params,
                headers=self._headers,
                timeout=REQUEST_TIMEOUT,
            ) as response:
                _raise_for_status(response, path)
                return await response.json()
        except (aiohttp.ClientError, TimeoutError, ValueError) as err:
            raise JellyfinError(f"Jellyfin request to {path} failed: {err}") from err


async def async_create_client(
    hass: HomeAssistant, *, url: str, api_key: str, device_id: str
) -> JellyfinClient:
    integration = await async_get_integration(hass, DOMAIN)
    return JellyfinClient(
        async_get_clientsession(hass),
        url=url,
        api_key=api_key,
        device_id=device_id,
        version=str(integration.version),
    )


def _raise_for_status(response: aiohttp.ClientResponse, path: str) -> None:
    if response.status in (HTTPStatus.UNAUTHORIZED, HTTPStatus.FORBIDDEN):
        raise JellyfinAuthError(f"Jellyfin rejected the API key for {path}")
    if response.status == HTTPStatus.NOT_FOUND:
        raise JellyfinNotFoundError(f"Jellyfin has nothing at {path}")
    if response.status != HTTPStatus.OK:
        raise JellyfinError(f"Jellyfin answered {path} with HTTP {response.status}")


def _parse_item(raw: object, kind: ItemKind) -> JellyfinItem | None:
    if not isinstance(raw, dict):
        return None
    item_id = raw.get("Id")
    name = raw.get("Name")
    item_type = raw.get("Type")
    date_added = _parse_datetime(raw.get("DateLastMediaAdded")) or _parse_datetime(
        raw.get("DateCreated")
    )
    if not (
        isinstance(item_id, str)
        and ITEM_ID_PATTERN.fullmatch(item_id)
        and isinstance(name, str)
        and isinstance(item_type, str)
        and date_added is not None
    ):
        return None

    genres = raw.get("Genres")
    ticks = _int_or_none(raw.get("RunTimeTicks"))
    image_tags = raw.get("ImageTags")
    series_id = raw.get("SeriesId")
    is_season = item_type == "Season"
    has_own_poster = (
        item_type != "Episode"
        and isinstance(image_tags, dict)
        and isinstance(image_tags.get("Primary"), str)
    )
    has_series_poster = (
        isinstance(series_id, str)
        and ITEM_ID_PATTERN.fullmatch(series_id) is not None
        and isinstance(raw.get("SeriesPrimaryImageTag"), str)
    )

    return JellyfinItem(
        id=item_id,
        name=name,
        type=item_type,
        kind=kind,
        series_id=_str_or_none(series_id),
        series_name=_str_or_none(raw.get("SeriesName")),
        season_number=_int_or_none(
            raw.get("IndexNumber" if is_season else "ParentIndexNumber")
        ),
        episode_number=None if is_season else _int_or_none(raw.get("IndexNumber")),
        year=_int_or_none(raw.get("ProductionYear")),
        genres=(
            tuple(genre for genre in genres if isinstance(genre, str))
            if isinstance(genres, list)
            else ()
        ),
        runtime_minutes=(
            max(1, round(ticks / TICKS_PER_MINUTE)) if ticks and ticks > 0 else None
        ),
        official_rating=_str_or_none(raw.get("OfficialRating")),
        overview=_str_or_none(raw.get("Overview")),
        date_added=date_added,
        poster_item_id=(
            item_id if has_own_poster else series_id if has_series_poster else None
        ),
        played=_is_played(raw),
    )


def _is_played(raw: dict[str, object]) -> bool:
    user_data = raw.get("UserData")
    return isinstance(user_data, dict) and user_data.get("Played") is True


def _newest_first(items: list[JellyfinItem]) -> list[JellyfinItem]:
    return sorted(
        items,
        key=lambda item: (
            item.date_added,
            item.season_number or 0,
            item.episode_number or 0,
        ),
        reverse=True,
    )


def _parse_datetime(value: object) -> datetime | None:
    if not isinstance(value, str):
        return None
    parsed = dt_util.parse_datetime(value)
    if parsed is None:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=UTC)
    return dt_util.as_utc(parsed)


def _str_or_none(value: object) -> str | None:
    return value if isinstance(value, str) and value else None


def _int_or_none(value: object) -> int | None:
    return value if isinstance(value, int) and not isinstance(value, bool) else None

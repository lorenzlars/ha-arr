from datetime import timedelta
import hashlib
from pathlib import Path
from typing import Any, Final

from aiohttp import hdrs, web
import probatio

from homeassistant.components import websocket_api
from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import HomeAssistantView, StaticPathConfig
from homeassistant.components.http.auth import async_sign_path
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv, entity_registry as er
from homeassistant.helpers.http import KEY_HASS

from .api import ITEM_ID_PATTERN, JellyfinError, JellyfinItem, JellyfinNotFoundError
from .const import DOMAIN
from .coordinator import HaArrCoordinator

STATIC_URL: Final = "/ha_arr_static"
CARD_FILENAME: Final = "ha-arr-card.js"
WWW_DIR: Final = Path(__file__).parent / "www"
IMAGE_URL: Final = "/api/ha_arr/image/{entry_id}/{item_id}"
POSTER_URL_LIFETIME: Final = timedelta(hours=24)
IMAGE_CACHE_CONTROL: Final = "private, max-age=86400"
IMAGE_CHUNK_SIZE: Final = 64 * 1024


async def async_setup_card(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, websocket_items)
    hass.http.register_view(PosterView())
    await hass.http.async_register_static_paths(
        [StaticPathConfig(STATIC_URL, str(WWW_DIR), cache_headers=False)]
    )
    version = await hass.async_add_executor_job(card_version, WWW_DIR)
    add_extra_js_url(hass, f"{STATIC_URL}/{CARD_FILENAME}?v={version}")


def card_version(directory: Path) -> str:
    digest = hashlib.sha256()
    for path in sorted(path for path in directory.iterdir() if path.is_file()):
        digest.update(path.read_bytes())
    return digest.hexdigest()[:8]


@websocket_api.websocket_command(
    {
        probatio.Required("type"): "ha_arr/items",
        probatio.Required("entity_id"): cv.entity_id,
    }
)
@callback
def websocket_items(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    entity = er.async_get(hass).async_get(msg["entity_id"])
    coordinator = (
        _loaded_coordinator(hass, entity.config_entry_id)
        if entity is not None and entity.platform == DOMAIN
        else None
    )
    if coordinator is None:
        connection.send_error(
            msg["id"],
            websocket_api.ERR_NOT_FOUND,
            f"{msg['entity_id']} is not a loaded HA Arr sensor",
        )
        return

    entry_id = coordinator.config_entry.entry_id
    connection.send_result(
        msg["id"],
        {
            "items": [
                _serialize_item(hass, item, entry_id, connection.refresh_token_id)
                for item in coordinator.data
            ]
        },
    )


class PosterView(HomeAssistantView):
    url = IMAGE_URL
    name = "api:ha_arr:image"

    async def get(
        self, request: web.Request, entry_id: str, item_id: str
    ) -> web.StreamResponse:
        if not ITEM_ID_PATTERN.fullmatch(item_id):
            raise web.HTTPBadRequest
        coordinator = _loaded_coordinator(request.app[KEY_HASS], entry_id)
        if coordinator is None:
            raise web.HTTPNotFound

        try:
            async with coordinator.client.async_open_image(item_id) as upstream:
                response = web.StreamResponse(
                    headers={hdrs.CACHE_CONTROL: IMAGE_CACHE_CONTROL}
                )
                response.content_type = upstream.content_type
                await response.prepare(request)
                async for chunk in upstream.content.iter_chunked(IMAGE_CHUNK_SIZE):
                    await response.write(chunk)
                return response
        except JellyfinNotFoundError as err:
            raise web.HTTPNotFound from err
        except JellyfinError as err:
            raise web.HTTPBadGateway from err


@callback
def _loaded_coordinator(
    hass: HomeAssistant, entry_id: str | None
) -> HaArrCoordinator | None:
    entry = hass.config_entries.async_get_entry(entry_id) if entry_id else None
    if (
        entry is None
        or entry.domain != DOMAIN
        or entry.state is not ConfigEntryState.LOADED
    ):
        return None
    coordinator: HaArrCoordinator = entry.runtime_data
    return coordinator


def _serialize_item(
    hass: HomeAssistant,
    item: JellyfinItem,
    entry_id: str,
    refresh_token_id: str | None,
) -> dict[str, Any]:
    return {
        "id": item.id,
        "name": item.name,
        "type": item.type,
        "kind": item.kind,
        "series_id": item.series_id,
        "series_name": item.series_name,
        "season_number": item.season_number,
        "episode_number": item.episode_number,
        "year": item.year,
        "genres": list(item.genres),
        "runtime_minutes": item.runtime_minutes,
        "official_rating": item.official_rating,
        "overview": item.overview,
        "date_added": item.date_added.isoformat(),
        "played": item.played,
        "poster_url": (
            async_sign_path(
                hass,
                IMAGE_URL.format(entry_id=entry_id, item_id=item.poster_item_id),
                POSTER_URL_LIFETIME,
                refresh_token_id=refresh_token_id,
            )
            if item.poster_item_id
            else None
        ),
    }

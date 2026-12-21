from freezegun.api import FrozenDateTimeFactory
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
)
from pytest_homeassistant_custom_component.test_util.aiohttp import (
    AiohttpClientMocker,
)

from homeassistant.const import STATE_UNAVAILABLE
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er

from custom_components.ha_arr.const import DOMAIN, UPDATE_INTERVAL

from .conftest import JELLYFIN_URL, SERVER_ID, USER_ID

ENTITY_ID = "sensor.jellyfin_lars_recently_added"


async def test_sensor_shows_when_the_newest_item_was_added(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    entity_registry: er.EntityRegistry,
    device_registry: dr.DeviceRegistry,
) -> None:
    state = hass.states.get(ENTITY_ID)
    assert state is not None
    assert state.state == "2026-12-20T18:30:00+00:00"
    assert state.attributes["device_class"] == "timestamp"
    assert state.attributes["friendly_name"] == "Jellyfin (Lars) Recently added"
    assert set(state.attributes) == {"device_class", "friendly_name"}

    entity = entity_registry.async_get(ENTITY_ID)
    assert entity is not None
    assert entity.unique_id == f"{SERVER_ID}_{USER_ID}_recently_added"
    [device] = dr.async_entries_for_config_entry(device_registry, loaded_entry.entry_id)
    assert device.identifiers == {(DOMAIN, SERVER_ID)}
    assert device.name == "Jellyfin (Lars)"
    assert device.manufacturer == "Jellyfin"
    assert device.configuration_url == JELLYFIN_URL
    assert entity.device_id == device.id


async def test_sensor_is_unknown_for_an_empty_library(
    hass: HomeAssistant,
    aioclient_mock: AiohttpClientMocker,
    config_entry: MockConfigEntry,
) -> None:
    aioclient_mock.get(f"{JELLYFIN_URL}/Items/Latest", json=[])
    config_entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()

    state = hass.states.get(ENTITY_ID)
    assert state is not None
    assert state.state == "unknown"


async def test_sensor_becomes_unavailable_when_jellyfin_fails(
    hass: HomeAssistant,
    loaded_entry: MockConfigEntry,
    aioclient_mock: AiohttpClientMocker,
    freezer: FrozenDateTimeFactory,
) -> None:
    aioclient_mock.clear_requests()
    aioclient_mock.get(f"{JELLYFIN_URL}/Items/Latest", status=500)

    freezer.tick(UPDATE_INTERVAL)
    async_fire_time_changed(hass)
    await hass.async_block_till_done()

    state = hass.states.get(ENTITY_ID)
    assert state is not None
    assert state.state == STATE_UNAVAILABLE

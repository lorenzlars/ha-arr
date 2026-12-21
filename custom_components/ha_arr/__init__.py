from homeassistant.const import CONF_API_KEY, CONF_URL, Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .api import async_create_client
from .card import async_setup_card
from .const import CONF_CLIENT_DEVICE_ID, DOMAIN
from .coordinator import HaArrConfigEntry, HaArrCoordinator

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PLATFORMS = [Platform.SENSOR]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    await async_setup_card(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: HaArrConfigEntry) -> bool:
    client = await async_create_client(
        hass,
        url=entry.data[CONF_URL],
        api_key=entry.data[CONF_API_KEY],
        device_id=entry.data[CONF_CLIENT_DEVICE_ID],
    )
    coordinator = HaArrCoordinator(hass, entry, client)
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: HaArrConfigEntry) -> bool:
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)

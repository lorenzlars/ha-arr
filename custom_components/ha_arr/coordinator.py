from typing import override

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .api import JellyfinAuthError, JellyfinClient, JellyfinError, JellyfinItem
from .const import (
    CONF_USER_ID,
    DOMAIN,
    LATEST_LIMIT,
    LOGGER,
    UNWATCHED_LIMIT,
    UPDATE_INTERVAL,
)

type HaArrConfigEntry = ConfigEntry[HaArrCoordinator]


class HaArrCoordinator(DataUpdateCoordinator[list[JellyfinItem]]):
    config_entry: HaArrConfigEntry

    def __init__(
        self,
        hass: HomeAssistant,
        config_entry: HaArrConfigEntry,
        client: JellyfinClient,
    ) -> None:
        super().__init__(
            hass,
            LOGGER,
            config_entry=config_entry,
            name=DOMAIN,
            update_interval=UPDATE_INTERVAL,
        )
        self.client = client

    @override
    async def _async_update_data(self) -> list[JellyfinItem]:
        try:
            return await self.client.async_get_latest(
                self.config_entry.data[CONF_USER_ID], LATEST_LIMIT, UNWATCHED_LIMIT
            )
        except JellyfinAuthError as err:
            raise ConfigEntryAuthFailed(str(err)) from err
        except JellyfinError as err:
            raise UpdateFailed(str(err)) from err

from datetime import datetime
from typing import override

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.const import CONF_URL
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import CONF_SERVER_ID, CONF_SERVER_NAME, CONF_USER_NAME, DOMAIN
from .coordinator import HaArrConfigEntry, HaArrCoordinator

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: HaArrConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    async_add_entities([HaArrRecentlyAddedSensor(entry.runtime_data)])


class HaArrRecentlyAddedSensor(CoordinatorEntity[HaArrCoordinator], SensorEntity):
    _attr_has_entity_name = True
    _attr_translation_key = "recently_added"
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, coordinator: HaArrCoordinator) -> None:
        super().__init__(coordinator)
        entry = coordinator.config_entry
        self._attr_unique_id = f"{entry.unique_id}_recently_added"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.data[CONF_SERVER_ID])},
            name=f"{entry.data[CONF_SERVER_NAME]} ({entry.data[CONF_USER_NAME]})",
            manufacturer="Jellyfin",
            entry_type=DeviceEntryType.SERVICE,
            configuration_url=entry.data[CONF_URL],
        )

    @property
    @override
    def native_value(self) -> datetime | None:
        items = self.coordinator.data
        return items[0].date_added if items else None

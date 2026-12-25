from datetime import timedelta
import logging
from typing import Final

DOMAIN: Final = "ha_arr"
LOGGER = logging.getLogger(__package__)

CONF_CLIENT_DEVICE_ID: Final = "client_device_id"
CONF_SERVER_ID: Final = "server_id"
CONF_SERVER_NAME: Final = "server_name"
CONF_USER_ID: Final = "user_id"
CONF_USER_NAME: Final = "user_name"

UPDATE_INTERVAL: Final = timedelta(minutes=15)
LATEST_LIMIT: Final = 100
UNWATCHED_LIMIT: Final = 100

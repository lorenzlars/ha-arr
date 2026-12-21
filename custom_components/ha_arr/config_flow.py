from collections.abc import Mapping
from typing import Any, override

import probatio

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult
from homeassistant.const import CONF_API_KEY, CONF_URL
from homeassistant.helpers.selector import (
    SelectOptionDict,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)
from homeassistant.util.uuid import random_uuid_hex

from .api import JellyfinAuthError, JellyfinError, JellyfinUser, async_create_client
from .const import (
    CONF_CLIENT_DEVICE_ID,
    CONF_SERVER_ID,
    CONF_SERVER_NAME,
    CONF_USER_ID,
    CONF_USER_NAME,
    DOMAIN,
)

STEP_USER_SCHEMA = probatio.Schema(
    {
        probatio.Required(CONF_URL): TextSelector(
            TextSelectorConfig(type=TextSelectorType.URL)
        ),
        probatio.Required(CONF_API_KEY): TextSelector(
            TextSelectorConfig(type=TextSelectorType.PASSWORD)
        ),
    }
)

STEP_REAUTH_SCHEMA = probatio.Schema(
    {
        probatio.Required(CONF_API_KEY): TextSelector(
            TextSelectorConfig(type=TextSelectorType.PASSWORD)
        ),
    }
)


class HaArrConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    def __init__(self) -> None:
        self._device_id = random_uuid_hex()
        self._connection: dict[str, str] = {}
        self._users: list[JellyfinUser] = []

    @override
    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            url = user_input[CONF_URL].rstrip("/")
            client = await async_create_client(
                self.hass,
                url=url,
                api_key=user_input[CONF_API_KEY],
                device_id=self._device_id,
            )
            try:
                server = await client.async_get_server()
                users = await client.async_get_users()
            except JellyfinAuthError:
                errors["base"] = "invalid_auth"
            except JellyfinError:
                errors["base"] = "cannot_connect"
            else:
                if not users:
                    return self.async_abort(reason="no_users")
                self._connection = {
                    CONF_URL: url,
                    CONF_API_KEY: user_input[CONF_API_KEY],
                    CONF_CLIENT_DEVICE_ID: self._device_id,
                    CONF_SERVER_ID: server.id,
                    CONF_SERVER_NAME: server.name,
                }
                self._users = users
                return await self.async_step_select_user()

        return self.async_show_form(
            step_id="user",
            data_schema=self.add_suggested_values_to_schema(
                STEP_USER_SCHEMA, user_input
            ),
            description_placeholders={"example_url": "http://jellyfin.local:8096"},
            errors=errors,
        )

    async def async_step_select_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        if user_input is not None:
            user = next(
                user for user in self._users if user.id == user_input[CONF_USER_ID]
            )
            await self.async_set_unique_id(
                f"{self._connection[CONF_SERVER_ID]}_{user.id}"
            )
            self._abort_if_unique_id_configured()
            return self.async_create_entry(
                title=f"{self._connection[CONF_SERVER_NAME]} ({user.name})",
                data={
                    **self._connection,
                    CONF_USER_ID: user.id,
                    CONF_USER_NAME: user.name,
                },
            )

        return self.async_show_form(
            step_id="select_user",
            data_schema=probatio.Schema(
                {
                    probatio.Required(CONF_USER_ID): SelectSelector(
                        SelectSelectorConfig(
                            options=[
                                SelectOptionDict(value=user.id, label=user.name)
                                for user in self._users
                            ],
                            mode=SelectSelectorMode.DROPDOWN,
                        )
                    )
                }
            ),
        )

    async def async_step_reauth(
        self, entry_data: Mapping[str, Any]
    ) -> ConfigFlowResult:
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        entry = self._get_reauth_entry()
        errors: dict[str, str] = {}
        if user_input is not None:
            client = await async_create_client(
                self.hass,
                url=entry.data[CONF_URL],
                api_key=user_input[CONF_API_KEY],
                device_id=entry.data[CONF_CLIENT_DEVICE_ID],
            )
            try:
                server = await client.async_get_server()
                users = await client.async_get_users()
            except JellyfinAuthError:
                errors["base"] = "invalid_auth"
            except JellyfinError:
                errors["base"] = "cannot_connect"
            else:
                await self.async_set_unique_id(
                    f"{server.id}_{entry.data[CONF_USER_ID]}"
                )
                self._abort_if_unique_id_mismatch(reason="wrong_server")
                if all(user.id != entry.data[CONF_USER_ID] for user in users):
                    return self.async_abort(reason="user_missing")
                return self.async_update_reload_and_abort(
                    entry, data_updates={CONF_API_KEY: user_input[CONF_API_KEY]}
                )

        return self.async_show_form(
            step_id="reauth_confirm",
            data_schema=STEP_REAUTH_SCHEMA,
            description_placeholders={
                "server": entry.data[CONF_SERVER_NAME],
                "user": entry.data[CONF_USER_NAME],
            },
            errors=errors,
        )

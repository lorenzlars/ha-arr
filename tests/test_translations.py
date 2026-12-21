import json
from pathlib import Path
from typing import Any

INTEGRATION = Path(__file__).parent.parent / "custom_components" / "ha_arr"


def _load(relative: str) -> dict[str, Any]:
    loaded: dict[str, Any] = json.loads((INTEGRATION / relative).read_text())
    return loaded


def _key_paths(node: object, prefix: str = "") -> set[str]:
    if not isinstance(node, dict):
        return {prefix}
    return {
        path
        for key, value in node.items()
        for path in _key_paths(value, f"{prefix}.{key}" if prefix else key)
    }


def test_english_translation_matches_strings() -> None:
    assert _load("translations/en.json") == _load("strings.json")


def test_german_translation_covers_every_english_key() -> None:
    assert _key_paths(_load("translations/de.json")) == _key_paths(
        _load("translations/en.json")
    )

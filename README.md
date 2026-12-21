# HA Arr

HA Arr brings what was recently added to your Jellyfin server onto a Home Assistant dashboard. It is a custom integration that connects to Jellyfin and ships its own card: a poster carousel that shows one movie, series or episode per slide, with title, year, genres, runtime, rating, the day it was added and, optionally, its overview.

The carousel advances on its own, with a progress bar on top. Tap the left third of the card to go back, the middle to pause and the right third to go forward, or swipe. With the card focused, the arrow keys switch slides and the space bar pauses.

The Jellyfin API key stays in Home Assistant. The card asks Home Assistant for the items, and posters are loaded through Home Assistant as well, so the browser never talks to Jellyfin directly and never sees the key.

## Installation

HA Arr is installed through the Marketplace as a custom repository:

1. Open **Settings > Marketplace**.
2. Select **Add from link** in the upper-right corner.
3. Enter `lorenzlars/ha-arr` as the GitHub link and select **Add**. If you are asked for the type, choose **Integration**.
4. Install HA Arr and restart Home Assistant.

Adding a custom repository requires the Marketplace's GitHub connection.

The card is built when a release is published and is only part of the release download. Installing from the branch without a release gives you the integration without a card.

## Setup

1. In the Jellyfin dashboard, create an API key under **API Keys**.
2. In Home Assistant, open **Settings > Devices & services**, select **Add integration** and search for **HA Arr**.
3. Enter the address of your Jellyfin server, for example `http://jellyfin.local:8096`, and the API key.
4. Choose the Jellyfin user whose libraries the card should show.

Each Jellyfin user you add gets a device named after the server and the user, for example "Jellyfin (Lars)", with a "Recently added" sensor. Its state is the time the newest item was added. Jellyfin is polled every 15 minutes.

If Jellyfin stops accepting the API key, for example because it was revoked, Home Assistant asks you to re-authenticate the integration, and you only have to enter a new key.

## Card

Add the card from the card picker by searching for HA Arr, or in YAML:

```yaml
type: custom:ha-arr-card
entity: sensor.jellyfin_lars_recently_added
max_items: 10
slide_duration: 12
show_overview: true
backdrop: false
```

| Option           | Default                    | Description                                                                                             |
| ---------------- | -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `entity`         | required                   | The HA Arr sensor of the Jellyfin user to show.                                                         |
| `max_items`      | `10`                       | How many of the newest items the carousel shows, from 1 to 30.                                          |
| `slide_duration` | `12`                       | Seconds each slide stays on screen, from 3 to 600.                                                      |
| `show_overview`  | `true`                     | Shows the item's overview below the title.                                                              |
| `backdrop`       | `false`                    | Puts a blurred, darkened copy of the poster behind the slide and switches the text to light colors.     |
| `language`       | the Home Assistant language | `de` or `en`. Other languages fall back to English.                                                     |

The card takes its colors from the active Home Assistant theme and its accent from `--accent-color`. In a masonry dashboard it keeps an aspect ratio of 3:4, which you can change with the CSS variable `--ha-arr-aspect-ratio`, for example through card-mod or your theme. In a sections dashboard it fills the height of its grid cell.

## Development

The repository holds two parts:

- `custom_components/ha_arr/` is the integration, written in Python.
- `frontend/` is the card, written in TypeScript with Lit. Its build writes `ha-arr-card.js` and `editor.js` to `custom_components/ha_arr/www/`, which is not committed.

### Card

Node.js is pinned in `frontend/.nvmrc`. Inside `frontend/`:

| Script                  | What it does                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `npm run dev`           | Rebuilds on every change. The dev build registers `ha-arr-card-dev` and writes `*-dev.js` files. |
| `npm run build`         | Builds the release files `ha-arr-card.js` and `editor.js`.                                       |
| `npm run lint`          | Runs ESLint and fixes what it can.                                                               |
| `npm run format`        | Formats with Prettier.                                                                           |
| `npm run check:format`  | Checks the formatting without changing files.                                                    |
| `npm run typecheck`     | Runs the TypeScript compiler without emitting files.                                             |
| `npm test`              | Runs the Vitest suite.                                                                           |

Because the dev build uses its own element name, it can run next to an installed release in the same Home Assistant instance: use `type: custom:ha-arr-card-dev` in a test dashboard.

### Integration

The integration needs Python 3.14. Create a virtual environment in the repository root and install the test requirements:

```sh
python3.14 -m venv .venv
source .venv/bin/activate
pip install -r requirements_test.txt
```

Then run the checks:

```sh
ruff check .
ruff format --check .
mypy custom_components tests
pytest
```

## Release

1. Set the same version in `frontend/package.json` (run `npm version <version> --no-git-tag-version` inside `frontend/` so the lockfile follows) and in `custom_components/ha_arr/manifest.json`.
2. Merge that change into `main`.
3. Tag the commit on `main` as `vX.Y.Z` and push the tag.
4. The release workflow checks that the tag is on `main` and matches both versions, runs all checks, builds the card, packages the integration as `ha_arr.zip` and creates a draft release with generated notes.
5. Review the draft on GitHub and publish it. The Marketplace offers the update once the release is published.

## License

MIT, see [LICENSE](LICENSE).

# HA Arr

HA Arr shows what was recently added to your Jellyfin server on your Home Assistant dashboard. The card is a poster slideshow: one movie or the newest episode of a series per slide, with its title, year, genres, runtime, rating and, if you like, a short description.

The slideshow moves on by itself. Tap the left side of the card to go back, the middle to pause and the right side to go forward, or swipe.

## Installation

1. In Home Assistant, open **Settings > Marketplace**.
2. Select **Add from link** in the upper-right corner.
3. Enter `lorenzlars/ha-arr` and select **Add**. If you are asked for the type, choose **Integration**.
4. Install HA Arr and restart Home Assistant.

## Setup

1. In Jellyfin, open the dashboard, go to **API Keys** and create a new key.
2. In Home Assistant, open **Settings > Devices & services**, select **Add integration** and search for **HA Arr**.
3. Enter the address of your Jellyfin server, for example `http://jellyfin.local:8096`, and the API key.
4. Choose the Jellyfin user whose recently added items you want to see.
5. Edit a dashboard, add a card and pick **HA Arr** from the card list. In the card editor, choose the "Recently added" sensor of that user. The editor also lets you set how many items to show, how long each slide stays, whether to show the description and the progress bar, and the accent color, which follows the primary color of your theme by default.

If Jellyfin stops accepting the API key, Home Assistant asks you to enter a new one.

## License

MIT, see [LICENSE](LICENSE).

The Jellyfin logo in the card comes from [jellyfin-ux](https://github.com/jellyfin/jellyfin-ux) by the Jellyfin project and is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The card shows it only to mark items as coming from Jellyfin; HA Arr is not affiliated with or endorsed by the Jellyfin project.

# Korochin AdFilter

Korochin AdFilter is a small Manifest V3 Chrome extension that blocks common ad, tracker, and analytics requests with `declarativeNetRequest`.

## Features

- Blocks common ad and tracking domains.
- Uses Chrome's Manifest V3 `declarativeNetRequest` API.
- Includes a popup switch and an options page.
- Stores the enabled/disabled state with `chrome.storage.sync`.

## Load in Chrome

1. Open `chrome://extensions`.
2. Turn on Developer mode.
3. Click Load unpacked.
4. Select this repository folder.

## Development

The static rules live in `rules/default-rules.json`.

To add a new rule, append an object with a unique numeric `id`, a `block` action, and a `condition` using Chrome's declarative net request rule format.

## Notes

This project intentionally starts with a conservative built-in rule list. Large public filter lists can require conversion and validation before they are compatible with Chrome extension ruleset limits.

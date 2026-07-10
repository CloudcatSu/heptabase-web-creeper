# Troubleshooting

## The whiteboard and tag pickers don't show; it says Heptabase isn't running

Web Creeper talks to the Heptabase desktop app's local API. Check that:

1. The Heptabase desktop app is **open**.
2. CLI / local API access is **enabled** in Heptabase's settings.
3. The native messaging host is installed — run `./native-host/install-chrome-host.sh` (see the [README](../../README.md#install-development)).
4. You restarted Chrome after installing the host.

The extension refreshes the local server's token automatically, so a token error usually just means Heptabase isn't running or the host isn't installed.

## The save failed

Make sure the Heptabase desktop app is running, then try again. If it keeps failing, open the extension's service worker console (`chrome://extensions` → Web Creeper → **service worker**) and check for errors.

## A page clips as raw HTML or looks broken

Web Creeper extracts the main article content. If a page's structure is unusual:

- Select the part you want and clip the selection (`Ctrl/Cmd+A` selects everything).
- Create a [template](templates.md) with selector variables for that site.

Tables with merged cells and Wikipedia-style math are handled automatically; if you find a page that still breaks, it's worth reporting.

## Math shows as plain text or images

Web Creeper converts LaTeX (`$...$`, `$$...$$`) to native Heptabase math blocks. If math still looks wrong, check that **Plain text output** is off (it intentionally turns everything into plain text).

## Reporting a problem

Open an issue on [GitHub](https://github.com/CloudcatSu/heptabase-web-creeper/issues) with the page URL and what you expected.

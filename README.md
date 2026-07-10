# Heptabase Web Creeper

Heptabase Web Creeper helps you highlight and capture the web in your favorite browser, and save it straight into [Heptabase](https://heptabase.com) — pick a whiteboard, add a tag, and keep math formulas as real math blocks instead of images.

> This project is a fork of [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper) by Obsidian, used under the MIT License. The save target has been changed from Obsidian to the Heptabase desktop app's local API. Obsidian trademarks, icons, and marketing assets are not used in this project.

## How it works

The extension talks to the **Heptabase desktop app's local HTTP server** (the same one used by the Heptabase CLI). This means:

- The Heptabase desktop app must be running, with CLI access enabled in its settings.
- A small native messaging host reads the local server's port and token from `~/.heptabase/local-server-token`, so the extension connects automatically — no manual token setup, and it recovers by itself when the app restarts.

When you clip a page you can:

- Choose which **whiteboard** the new card is placed on (or none)
- Attach a **tag** to the card
- Keep LaTeX math (`$...$` and `$$...$$`) as native Heptabase math blocks — including Wikipedia formulas

## Install (development)

1. Build the extension:

   ```
   npm install
   npm run build:chrome
   ```

2. Install the native messaging host (macOS, Chrome):

   ```
   ./native-host/install-chrome-host.sh
   ```

3. Load the extension in Chrome:
   - Open `chrome://extensions`
   - Enable **Developer mode**
   - Click **Load unpacked** and select the `dist` directory

4. Restart Chrome so it picks up the native messaging host.

Safari support is planned; the upstream project already ships a Safari manifest and Xcode project.

## Develop

Build all targets (Chromium / Firefox / Safari):

```
npm run build
```

Run tests:

```
npm test
```

## Third-party libraries

- [webextension-polyfill](https://github.com/mozilla/webextension-polyfill) for browser compatibility
- [defuddle](https://github.com/kepano/defuddle) for content extraction and Markdown conversion
- [dayjs](https://github.com/iamkun/dayjs) for date parsing and formatting
- [lz-string](https://github.com/pieroxy/lz-string) to compress templates to reduce storage space
- [lucide](https://github.com/lucide-icons/lucide) for icons
- [dompurify](https://github.com/cure53/DOMPurify) for sanitizing HTML

## Credits and license

Heptabase Web Creeper is open source under the [MIT License](LICENSE).

Based on [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper), Copyright (c) 2024 Obsidian, MIT License. Per the upstream project's terms, all Obsidian trademarks, icons, marketing copy, and other marketing assets are excluded from the MIT license and are not included here.

This project is not affiliated with or endorsed by Obsidian or Heptabase.

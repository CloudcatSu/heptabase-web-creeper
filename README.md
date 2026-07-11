# Heptabase Web Creeper

[繁體中文說明](README.zh-TW.md)

Heptabase Web Creeper is a browser extension that captures the full content of a web page and saves it straight into [Heptabase](https://heptabase.com) — pick whiteboards, add tags, and keep math formulas as real math blocks instead of images.

> This project is a fork of [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper) by Obsidian, used under the MIT License. The save target has been changed from Obsidian to the Heptabase desktop app's local API. Obsidian trademarks, icons, and marketing assets are not used in this project.
>
> 🤖 This is a **Vibe-Coding** project built in collaboration with [Claude Code](https://claude.com/claude-code).

## Features

- **Save to Heptabase** — one click creates a note card in your Heptabase card library
- **Whiteboard picker** — pick one or more whiteboards the new card lands on (or none); your last choices are remembered
- **Tag picker** — attach multiple tags as you save, and create new tags on the fly by typing a name
- **Math survives** — LaTeX math (`$...$` and `$$...$$`) becomes native Heptabase math blocks, including Wikipedia formulas — even inside tables
- **Complex tables work** — tables with merged cells (colspan/rowspan) are flattened into regular markdown tables instead of breaking into raw HTML
- **Plain text output** — a toggle above the save button converts images into `[alt](url)` links so the output is pure text
- **Save confirmation** — a small toast pops up when the card is saved successfully
- **Full-page capture only** — this fork removes the upstream highlighter feature on purpose, to keep the extension simple: you clip, you get the whole page

## How it works

The extension talks to the **Heptabase desktop app's local HTTP server** (the same one used by the Heptabase CLI). This means:

- The Heptabase desktop app must be running, with CLI access enabled in its settings.
- A small native messaging host reads the local server's port and token from `~/.heptabase/local-server-token`, so the extension connects automatically — no manual token setup, and it recovers by itself when the app restarts.

## Install

Not on the Chrome Web Store yet — install it manually (once). There's a full, beginner-friendly guide for **Mac and Windows** in the docs: **[Install guide](docs/en/introduction.md#install-guide-no-coding-background-needed)** ([繁體中文](docs/zh-TW/introduction.md#安裝教學給沒有程式背景的人)).

In short: install [Node.js](https://nodejs.org), then `npm install` and `npm run build:chrome`, run the native-host installer for your OS (`native-host/install-chrome-host.sh` on macOS, `native-host/install-chrome-host.ps1` on Windows), load the `dist` folder via `chrome://extensions` → Developer mode → Load unpacked, and restart Chrome.

A Safari version is on the roadmap but not available yet.

## Documentation

Full guides (English and Traditional Chinese) are in [`docs/`](docs/README.md) — introduction, clipping, templates, variables & filters, interpreter, and troubleshooting.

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

Built as a Vibe-Coding collaboration between [Cloud ShengFeng Su](https://sushengfeng.wixsite.com/cloud-su-portfolio) and Claude Code.

This project is not affiliated with or endorsed by Obsidian or Heptabase.

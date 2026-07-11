# Introduction

Heptabase Web Creeper is a browser extension that captures the full content of a web page and saves it straight into [Heptabase](https://heptabase.com) as a note card — placed on the whiteboards you choose, with the tags you choose, and with LaTeX math preserved as real math blocks.

It is a fork of [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper) (MIT), with the save target changed from Obsidian to the Heptabase desktop app. The upstream highlighter feature was removed on purpose to keep the tool simple: you clip, you get the whole page.

This is a tool vibe-coded by a designer together with Claude Code, so it surely still has rough edges. If you run into any problems or have suggestions, please don't hesitate to share them.

A Safari version is in the works — please stay tuned.

## Requirements

Web Creeper talks to the **Heptabase desktop app's local API**, so you need the Heptabase desktop app open with CLI access enabled. This is a development build for now, installed from source.

### Install

These steps use macOS + Chrome:

1. **Enable Heptabase's local API**: open the Heptabase desktop app, enable CLI / local API access in its settings, and keep the app running.
2. **Build the extension** (requires [Node.js](https://nodejs.org)): from the project folder run
   ```
   npm install
   npm run build:chrome
   ```
   This produces a `dist/` folder.
3. **Install the native messaging host** (lets the extension connect to Heptabase automatically):
   ```
   ./native-host/install-chrome-host.sh
   ```
   It reads the local server's port and token automatically, so you never enter a token by hand — and it reconnects on its own when Heptabase restarts.
4. **Load the extension in Chrome**: open `chrome://extensions` → turn on **Developer mode** (top right) → click **Load unpacked** → choose the `dist` folder.
5. **Fully quit and reopen Chrome** so it picks up the native messaging host.

If Heptabase is not running, the clipper still opens but shows a notice instead of the whiteboard and tag pickers.

## What it does

- **Save to Heptabase** — one click creates a note card in your card library.
- **Whiteboards** — drop the card onto one or more whiteboards (or none).
- **Tags** — attach multiple tags, and create new tags on the fly.
- **Math** — inline (`$...$`) and block (`$$...$$`) LaTeX becomes native Heptabase math blocks, even inside tables.
- **Tables** — tables with merged cells are flattened into proper markdown tables instead of breaking into raw HTML.
- **Plain text output** — an optional toggle turns images into `[alt](url)` links so the output is pure text.

## How to use it

- [Clipping pages](clipping.md) — the popup, save actions, whiteboards, tags.
- [Templates](templates.md) — per-site defaults for save action, whiteboards, tags, and card title.
- [Variables & filters](variables-filters.md) — pre-populate and transform page data in templates.
- [Interpreter](interpreter.md) — optional natural-language extraction using your own AI provider.
- [Troubleshooting](troubleshooting.md) — common issues.

## Privacy

Web Creeper saves content directly to your local Heptabase app. It does not collect your data or gather usage metrics. The code is [open source](https://github.com/CloudcatSu/heptabase-web-creeper) and auditable. It is not affiliated with Obsidian or Heptabase.

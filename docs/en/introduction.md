# Introduction

Heptabase Web Creeper is a browser extension that captures the full content of a web page and saves it straight into [Heptabase](https://heptabase.com) as a note card — placed on the whiteboards you choose, with the tags you choose, and with LaTeX math preserved as real math blocks.

It is a fork of [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper) (MIT), with the save target changed from Obsidian to the Heptabase desktop app. The upstream highlighter feature was removed on purpose to keep the tool simple: you clip, you get the whole page.

## Requirements

Web Creeper talks to the **Heptabase desktop app's local API**. For it to work:

1. The Heptabase desktop app must be running.
2. CLI / local API access must be enabled in Heptabase's settings.
3. The native messaging host must be installed (see the [README](../../README.md#install-development)). It reads the local server's port and token automatically, so you never enter a token by hand — and it reconnects on its own when Heptabase restarts.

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

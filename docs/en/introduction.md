# Introduction

Heptabase Web Creeper is a browser extension that captures the full content of a web page and saves it straight into [Heptabase](https://heptabase.com) as a note card — placed on the whiteboards you choose, with the tags you choose, and with LaTeX math preserved as real math blocks.

It is a fork of [Obsidian Web Clipper](https://github.com/obsidianmd/obsidian-clipper) (MIT), with the save target changed from Obsidian to the Heptabase desktop app. The upstream highlighter feature was removed on purpose to keep the tool simple: you clip, you get the whole page.

This is a tool vibe-coded by a designer together with Claude Code, so it surely still has rough edges. If you run into any problems or have suggestions, please don't hesitate to share them.

A Safari version is in the works — please stay tuned.

## Install guide (no coding background needed)

Web Creeper isn't on the Chrome Web Store yet, so you install it **manually once** (after that you're done). It's just "copy-paste a few commands" — you don't need to understand any code. Steps for **Mac** and **Windows** are below.

You'll need the Chrome browser. Once installed, the **Heptabase desktop app must be open** whenever you use it.

### Step 1: three shared prerequisites (both Mac and Windows)

**A. Turn on Heptabase's local connection**
Open the Heptabase desktop app → go to settings → enable "CLI / local API" access → keep Heptabase running.

**B. Install Node.js (a free tool that lets the helper run — just once)**
Go to [nodejs.org](https://nodejs.org) → download the **LTS** version → open the installer → click Next through to the end.

**C. Download this project's files**
Go to the [project page](https://github.com/CloudcatSu/heptabase-web-creeper) → click the green **Code** button → choose **Download ZIP** → **unzip it** and put the folder somewhere you can find (e.g. the Desktop).

---

### Mac install

1. Open **Terminal**: press `⌘ + Space`, type "Terminal", press Enter.
2. Type `cd`, then **a space**, then **drag the unzipped folder** into the Terminal window, and press Enter. (This switches into the project folder.)
3. Copy-paste this line, press Enter, and wait for it to finish (may take a minute or two):
   ```
   npm install
   ```
4. Copy-paste this line, press Enter, and wait:
   ```
   npm run build:chrome
   ```
5. Copy-paste this line and press Enter:
   ```
   ./native-host/install-chrome-host.sh
   ```
6. Open Chrome, type `chrome://extensions` in the address bar → turn on **Developer mode** (top right) → click **Load unpacked** → choose the **`dist`** folder inside the project folder.
7. **Fully quit and reopen Chrome** (close all of Chrome, not just the tab).

Done! Click the toolbar icon to use it.

---

### Windows install

1. Open the unzipped project folder. Hold `Shift` + right-click on **empty space** inside it → choose **Open in Terminal** or **Open PowerShell window here**.
2. Copy-paste this line, press Enter, and wait for it to finish (may take a minute or two):
   ```
   npm install
   ```
3. Copy-paste this line, press Enter, and wait:
   ```
   npm run build:chrome
   ```
4. Copy-paste this line and press Enter:
   ```
   powershell -ExecutionPolicy Bypass -File .\native-host\install-chrome-host.ps1
   ```
5. Open Chrome, type `chrome://extensions` in the address bar → turn on **Developer mode** (top right) → click **Load unpacked** → choose the **`dist`** folder inside the project folder.
6. **Fully quit and reopen Chrome** (close all of Chrome, not just the tab).

Done! Click the toolbar icon to use it.

---

The helper installed above reads Heptabase's local server port and token automatically, so you **never enter any token by hand** — and it reconnects on its own when Heptabase restarts.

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

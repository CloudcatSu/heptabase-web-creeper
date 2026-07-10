# Clipping pages

Open Web Creeper on any page in one of these ways:

1. Click the Web Creeper icon in the browser toolbar.
2. Use the keyboard shortcut.
3. Right-click the page and choose **Save to Heptabase** from the context menu.

## The popup

When you open the extension it extracts the main content of the current page, following the active [template](templates.md). From top to bottom the popup has:

- **Card title** — the title of the card, pre-filled from the page. Edit it freely.
- **Properties** — optional metadata fields defined by the template.
- **Note** — an optional free-text note added to the card.
- **Whiteboards** — a multi-select. Click to open a searchable list and pick one or more whiteboards. Selected whiteboards appear as chips; click the × to remove one.
- **Tags** — a multi-select. Pick existing tags, or type a new name and choose **Create tag** to make one on save.
- **Plain text output** — a toggle. When on, images become `[alt](url)` links so the saved content is pure text.
- **Save button** — the main action (see below), with a menu of the other actions.

Your last whiteboard and tag choices are remembered. When a template with its own whiteboard/tag defaults matches the page, those defaults seed the pickers instead.

A small toast confirms **Saved to Heptabase ✓** before the popup closes.

## Save actions

The main button performs one of three actions; the rest are in the menu next to it:

- **Add to Heptabase** — create a note card (placed on the selected whiteboards, with the selected tags).
- **Copy to clipboard** — copy the clipped markdown.
- **Save file** — download the clipped markdown as a `.md` file.

The default action comes from **Settings → General → Behavior**, or from the matching template if it sets its own.

## What gets captured

By default Web Creeper extracts only the main article content, skipping navigation, sidebars, and other clutter. Two overrides:

- If a **selection** is present on the page, the selection is clipped instead. Use `Ctrl/Cmd+A` to select everything.
- If a **template** matches the page, its content rules are used.

Math formulas are converted to LaTeX and become native Heptabase math blocks. Tables — including ones with merged cells — are converted to markdown tables.

## Images

Images are not downloaded; they link to their original web URL. This keeps cards small, but images won't load if you are offline or the URL stops working. Turn on **Plain text output** if you would rather have images as plain links.

## Keyboard shortcuts

| Action | macOS | Windows/Linux |
| --- | --- | --- |
| Open clipper | `Cmd+Shift+O` | `Ctrl+Shift+O` |
| Quick clip | `Opt+Shift+O` | `Alt+Shift+O` |
| Toggle reader | `Opt+Shift+R` | `Alt+Shift+R` |

To change the mappings go to **Settings → General → Hotkeys** and follow the instructions for your browser (Safari does not support editing hotkeys).

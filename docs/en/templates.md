# Templates

Templates let you define, per website, how a page is clipped and where the card goes. When you open the clipper, Web Creeper picks the first template whose triggers match the current URL; if none match, the **Default** template is used.

Manage templates in **Settings → Templates**. Click **New template** to add one.

## Template fields

### Template

- **Template name** — how the template appears in the list and the popup's template dropdown.
- **Template triggers** — one rule per line. A template is selected when a rule matches the current page. Rules can be a URL prefix (`https://example.com/`), a regular expression (`/^https:\/\/.*\.wikipedia\.org/`), or a schema.org match. Leave empty for a template you only select manually.

### Location

- **Behavior** — the default [save action](clipping.md#save-actions) for pages matching this template: **Add to Heptabase**, **Copy to clipboard**, or **Save file**.
- **Card title** — the format for the card's title. Use [variables](variables-filters.md) like `{{title}}`, `{{date}}`, or `{{published}}`.
- **Whiteboards** — the default whiteboards the card is placed on. A multi-select; you can still change it when clipping.
- **Tags** — the default tags added to the card. Type a new name to create a tag.

Whiteboards and tags require the Heptabase desktop app to be running; if it isn't, the editor shows a notice.

### Content

- **Properties** — metadata fields added to the top of the card. Each property has a name, a value (which can use variables), and a type. Properties are optional. On the card they appear right below the title as a YAML code block, `---` lines included.

Web Creeper always captures the **full page content** — there is no per-template content field to configure. This keeps clipping predictable: a clip is the whole page.

### Advanced

- **Interpreter context** — overrides the default context used for [interpreter](interpreter.md) prompt variables in this template.

## Managing templates

Use the **More** menu in the template editor to duplicate, copy as JSON, export, import, or delete a template. You can export and re-import all settings (templates included) from **Settings → General → Advanced**.

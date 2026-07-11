# Variables & filters (advanced)

> This is an advanced feature. For everyday use the default template is all you need, and you can skip this page entirely. You only reach for this when you want to **customize a template** — e.g. make the card title include the author, or put the published date in a property.

## What a variable is

A "variable" is one of those `{{...}}` tags you see in a template. When you save, Web Creeper replaces it with the matching data from the page.

For example, if you set the card title to `{{title}}`, saving replaces it with that page's title. Properties work the same way: an `author` property with the value `{{author}}` fills in the author automatically.

That's why the default template can pull in a Wikipedia page's title, author, and published date — those property values are pre-filled with variables.

## Common variables

Drop these into a template's card title or property values:

| Variable | Replaced with |
| --- | --- |
| `{{title}}` | Page title |
| `{{author}}` | Author |
| `{{url}}` | URL |
| `{{published}}` | Published date |
| `{{description}}` | Page description / excerpt |
| `{{site}}` | Site name |
| `{{domain}}` | Domain (e.g. `wikipedia.org`) |
| `{{date}}` | Today's date |
| `{{content}}` | The page's main content (this is the card body) |

## Filters (more advanced — for fine-tuning format)

Filters transform a variable's value; add one after the variable with a `|`:

```
{{variable|filter}}
```

A few useful examples:

- `{{published|date:"YYYY/MM/DD"}}` — format the published date as `2026/07/11`.
- `{{title|upper}}` — uppercase the title.
- `{{author|capitalize}}` — capitalize the author.

Filters can be chained (`{{variable|filter1|filter2}}`). This system is inherited unchanged from Obsidian Web Clipper; the full filter list is in the [upstream docs](https://github.com/obsidianmd/obsidian-clipper/tree/main/docs), with identical names and behavior.

If this doesn't click, that's fine — the default template saves cards just fine. This page is purely for people who want to customize deeply.

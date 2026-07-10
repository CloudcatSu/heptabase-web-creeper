# Variables & filters

Templates can use **variables** to pull data from the current page, and **filters** to transform that data. Variables work in the **card title**, **properties**, and **interpreter context**. Open the `...` menu in the extension to inspect the current page's variables.

## Variable types

### Preset variables

Generated automatically from the page. `{{content}}` is the main one — the extracted article content (or your selection, if any) in Markdown.

| Variable | Description |
| --- | --- |
| `{{author}}` | Author of the page |
| `{{content}}` | Article content or selection, in Markdown |
| `{{contentHtml}}` | Article content or selection, in HTML |
| `{{date}}` | Current date (format with the `date` filter) |
| `{{description}}` | Description or excerpt |
| `{{domain}}` | Domain |
| `{{favicon}}` | Favicon URL |
| `{{fullHtml}}` | Unprocessed HTML of the full page |
| `{{image}}` | Social share image URL |
| `{{published}}` | Published date (format with the `date` filter) |
| `{{selection}}` | Selection in Markdown |
| `{{selectionHtml}}` | Selection in HTML |
| `{{site}}` | Site name or publisher |
| `{{title}}` | Title of the page |
| `{{time}}` | Current date and time |
| `{{url}}` | Current URL |
| `{{words}}` | Word count |

### Selector variables

Extract content from a specific element with a CSS selector:

- `{{selector:.article-title}}` — text content of the first match.
- `{{selectorHtml:.article-body}}` — HTML content.
- Attributes: `{{selector:a.author?href}}` returns the `href` attribute.

### Meta variables

Read `<meta>` tags: `{{meta:name:author}}` or `{{meta:property:og:title}}`.

### Schema.org variables

Read structured data: `{{schema:@Recipe:name}}`, and array access like `{{schema:@Recipe:recipeIngredient}}`.

### Prompt variables

Use natural language, powered by the [interpreter](interpreter.md): `{{"a three-bullet summary"}}`. The double quotes distinguish a prompt from a preset variable. Prompt variables run only after the interpreter has processed the page, and can be post-processed with filters.

## Filters

Filters transform a variable's value with the pipe syntax:

```
{{variable|filter}}
{{variable|filter:parameter}}
{{variable|filter1|filter2}}
```

Filters chain left to right. The filter system is inherited unchanged from Obsidian Web Clipper, so filter behavior is identical.

Common filters, by purpose:

- **Text**: `upper`, `lower`, `capitalize`, `title`, `trim`, `replace`, `replace_tags`, `remove_html`, `strip_md`, `slice`, `truncate`, `pad`.
- **Dates**: `date` (e.g. `{{published|date:"YYYY-MM-DD"}}`), `date_modify`.
- **Markdown & structure**: `markdown`, `blockquote`, `callout`, `list` (`|list:numbered`, `|list:task`), `table`, `footnote`, `link`, `image`, `wikilink`.
- **Numbers**: `round`, `number_format`.
- **Lists & objects**: `split`, `join`, `map`, `filter`, `first`, `last`, `unique`, `length`, `template`.
- **Encoding**: `safe_name`, `slugify`, `uri`, `stripslashes`, `html_to_json`.

### Examples

```
{{title|safe_name}}
{{published|date:"YYYY/MM/DD"}}
{{"key takeaways"|list}}
{{author|capitalize}}
```

A fuller filter reference is available in the upstream [Obsidian Web Clipper docs](https://github.com/obsidianmd/obsidian-clipper/tree/main/docs); the syntax and filter names are the same here.

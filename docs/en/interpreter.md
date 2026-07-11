# Interpreter

The interpreter lets you extract and transform page data with natural language, using an AI provider you configure. It is **optional and off by default** — Web Creeper needs no AI to clip pages.

Enable it in **Settings → Interpreter**.

## Prompt variables

Once enabled, templates can use prompt variables — natural-language queries in double quotes:

```
{{"a three-bullet summary of this page"}}
{{"the author of this book"}}
{{"return the recipe ingredients as a bullet list"}}
```

Prompts run through your chosen model and are replaced with the model's response. They can be post-processed with [filters](variables-filters.md#filters), e.g. `{{"a summary"|blockquote}}`.

Prompt variables are flexible but slower than ordinary [variables](variables-filters.md), and may have cost and privacy implications depending on the provider. Prefer ordinary variables when the data is in a consistent format; use prompts when the format varies across sites.

## Providers and models

- **Providers** — add an AI provider with its base URL and your API key. Interpreter requests go directly from your browser to that provider; Heptabase Web Creeper does not collect or store them.
- **Models** — add the specific models you want to use from each provider.

## Automatic run

By default the interpreter runs automatically when a template contains prompt variables, which consumes API credits. Turn off **Automatically run** in interpreter settings if you would rather run it manually from the popup.

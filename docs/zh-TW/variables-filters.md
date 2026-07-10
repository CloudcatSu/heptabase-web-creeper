# 變數與過濾器

範本可以用**變數**從當前頁面抓資料,用**過濾器**轉換那些資料。變數可用在**卡片標題**、**屬性**和**解譯器 context**。在擴充功能中點 `...` 選單可檢視當前頁面的變數。

## 變數類型

### 預設變數

依頁面內容自動產生。`{{content}}` 是最主要的一個——擷取到的文章內容(或你的選取範圍)的 Markdown 格式。

| 變數 | 說明 |
| --- | --- |
| `{{author}}` | 頁面作者 |
| `{{content}}` | 文章內容或選取範圍,Markdown 格式 |
| `{{contentHtml}}` | 文章內容或選取範圍,HTML 格式 |
| `{{date}}` | 當前日期(可用 `date` 過濾器格式化) |
| `{{description}}` | 描述或摘要 |
| `{{domain}}` | 網域 |
| `{{favicon}}` | Favicon 網址 |
| `{{fullHtml}}` | 完整頁面未處理的 HTML |
| `{{image}}` | 社群分享圖網址 |
| `{{published}}` | 發佈日期(可用 `date` 過濾器格式化) |
| `{{selection}}` | 選取範圍,Markdown 格式 |
| `{{selectionHtml}}` | 選取範圍,HTML 格式 |
| `{{site}}` | 網站名稱或出版者 |
| `{{title}}` | 頁面標題 |
| `{{time}}` | 當前日期與時間 |
| `{{url}}` | 當前網址 |
| `{{words}}` | 字數 |

### 選擇器變數

用 CSS 選擇器從特定元素抓內容:

- `{{selector:.article-title}}`——第一個符合元素的文字內容。
- `{{selectorHtml:.article-body}}`——HTML 內容。
- 屬性:`{{selector:a.author?href}}` 回傳 `href` 屬性。

### Meta 變數

讀取 `<meta>` 標籤:`{{meta:name:author}}` 或 `{{meta:property:og:title}}`。

### Schema.org 變數

讀取結構化資料:`{{schema:@Recipe:name}}`,以及陣列存取如 `{{schema:@Recipe:recipeIngredient}}`。

### Prompt 變數

用自然語言,由[解譯器](interpreter.md)驅動:`{{"三點式重點摘要"}}`。雙引號用來區分 prompt 與預設變數。Prompt 變數只在解譯器處理完頁面後才會替換,也可以再用過濾器後處理。

## 過濾器

過濾器用管線語法轉換變數的值:

```
{{變數|過濾器}}
{{變數|過濾器:參數}}
{{變數|過濾器1|過濾器2}}
```

過濾器由左往右串接。過濾器系統原封沿用自 Obsidian Web Clipper,行為完全相同。

常用過濾器,依用途分類:

- **文字**:`upper`、`lower`、`capitalize`、`title`、`trim`、`replace`、`replace_tags`、`remove_html`、`strip_md`、`slice`、`truncate`、`pad`。
- **日期**:`date`(例:`{{published|date:"YYYY-MM-DD"}}`)、`date_modify`。
- **Markdown 與結構**:`markdown`、`blockquote`、`callout`、`list`(`|list:numbered`、`|list:task`)、`table`、`footnote`、`link`、`image`、`wikilink`。
- **數字**:`round`、`number_format`。
- **清單與物件**:`split`、`join`、`map`、`filter`、`first`、`last`、`unique`、`length`、`template`。
- **編碼**:`safe_name`、`slugify`、`uri`、`stripslashes`、`html_to_json`。

### 範例

```
{{title|safe_name}}
{{published|date:"YYYY/MM/DD"}}
{{"關鍵重點"|list}}
{{author|capitalize}}
```

完整的過濾器參考可見上游的 [Obsidian Web Clipper 文件](https://github.com/obsidianmd/obsidian-clipper/tree/main/docs);此處的語法與過濾器名稱相同。

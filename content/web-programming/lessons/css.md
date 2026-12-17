# CSS Fundamentals

:::hook Same house, different paint
Open the same HTML with three different stylesheets and you get three completely different-looking websites. HTML says *what* things are; **CSS** says *how they look*: colours, fonts, spacing, layout, even animations.

One CSS file can style every page of a 500-page site. Change one line and the whole site changes.
:::

## 1. CSS syntax

:::formal The rule
**CSS** = **C**ascading **S**tyle **S**heets. A stylesheet is a list of **rules**. Each rule is a **selector** followed by a **declaration block**:

```css
h1 {
  color: blue;
  font-size: 32px;
}
```

| Part | Example | Meaning |
|---|---|---|
| **Selector** | `h1` | **which** elements to style |
| **Declaration block** | `{ ... }` | the styles, in curly braces |
| **Declaration** | `color: blue;` | one **property: value** pair, ended with a **semicolon** |
| **Property** | `color` | what to change |
| **Value** | `blue` | what to change it to |

Comments: `/* like this */`.
:::

## 2. The three ways to add CSS

| Type | How | Scope | Example |
|---|---|---|---|
| **Inline** | a `style` attribute on one element | that one element only | `<p style="color:red;">` |
| **Internal** (embedded) | a `<style>` element in the `<head>` | that one page | `<style> p { color:red; } </style>` |
| **External** | a separate `.css` file, linked in the `<head>` | **every page** that links it | `<link rel="stylesheet" href="style.css">` |

**External** is best for real sites: one file styles all pages, the browser caches it, and the HTML stays clean. **Inline** is the hardest to maintain.

**The cascade:** when rules conflict, the **closest** wins: **inline** beats **internal/external** (and between those, whichever comes **later**), and a more **specific** selector beats a general one. `!important` overrides everything (use it rarely).

:::playground web
<!DOCTYPE html>
<html>
<head>
<style>
  /* internal CSS */
  body {
    background-color: blue;
    color: green;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 40px;
  }
  p { color: yellow; }
</style>
</head>
<body>
  <h1>Heading</h1>
  <p>Internal CSS makes me yellow.</p>
  <p style="color: white;">Inline CSS wins: I'm white.</p>
</body>
</html>
:::

That `body` rule is the exam answer for *"Set the body background to blue, text colour to green, font family to Arial, Helvetica, sans-serif and font size to 40px."* The font list is a **fallback** list: if the computer doesn't have Arial, it tries Helvetica, then any sans-serif font.

## 3. The five categories of selectors

| Category | Selects by… | Examples |
|---|---|---|
| **1. Simple selectors** | name, id or class | `p`, `#logo`, `.price`, `*`, `h1, h2` |
| **2. Combinator selectors** | relationship between elements | `div p`, `div > p`, `h1 + p`, `h1 ~ p` |
| **3. Pseudo-class selectors** | a **state** | `a:hover`, `input:focus`, `li:first-child`, `tr:nth-child(even)` |
| **4. Pseudo-element selectors** | a **part** of an element | `p::first-letter`, `p::first-line`, `h1::before`, `::after` |
| **5. Attribute selectors** | an attribute or its value | `a[target]`, `input[type="text"]`, `a[href^="https"]` |

### Simple selectors in detail

| Selector | Matches | HTML |
|---|---|---|
| `p` (element/type) | every `p` | |
| `#intro` (**id**) | the **one** element with `id="intro"` (an id must be unique on the page) | `<p id="intro">` |
| `.note` (**class**) | **every** element with `class="note"` (classes can repeat, and an element can have several) | `<p class="note big">` |
| `p.note` | only `p`s with that class | |
| `*` (universal) | everything | |
| `h1, h2, p` (grouping) | all of them, sharing one rule | |

### Combinators

| Combinator | Name | Matches |
|---|---|---|
| `div p` (space) | descendant | every `p` anywhere inside a `div` |
| `div > p` | child | `p`s that are **direct** children of a `div` |
| `h1 + p` | adjacent sibling | the **first** `p` right after an `h1` |
| `h1 ~ p` | general sibling | **all** `p`s after an `h1`, at the same level |

:::playground web
<style>
  .note { background: #fff3cd; padding: 4px; }
  #special { color: crimson; font-weight: bold; }
  div > p { border-left: 4px solid teal; padding-left: 6px; }
  li:first-child { color: green; }
  tr:nth-child(even) { background: #eee; }
  p::first-letter { font-size: 150%; color: #ea580c; }
  input[type="text"] { border: 2px solid purple; }
</style>
<p class="note">I have class "note".</p>
<p id="special">I have id "special".</p>
<div><p>I'm a direct child of a div.</p></div>
<ul><li>First item (green)</li><li>Second</li><li>Third</li></ul>
<table><tr><td>row 1</td></tr><tr><td>row 2</td></tr><tr><td>row 3</td></tr></table>
<input type="text" placeholder="text input"> <input type="number" placeholder="number">
:::

## 4. Link states

A link has four states, styled with pseudo-classes. They must be written in this order, remembered as **LoVe HAte**:

```css
/* 1. unvisited link: never clicked */
a:link    { color: blue; }

/* 2. visited link: the user has already been there */
a:visited { color: purple; }

/* 3. mouse over the link (must come after :link and :visited) */
a:hover   { color: red; text-decoration: underline; }

/* 4. the moment the link is being clicked (must come after :hover) */
a:active  { color: orange; }
```

:::playground web
<style>
  a:link    { color: blue; }     /* unvisited */
  a:visited { color: purple; }   /* visited */
  a:hover   { color: red; background: #ffe4e6; }  /* mouse over */
  a:active  { color: orange; }   /* while clicking */
</style>
<p>Hover over this link and hold the mouse down on it: <a href="https://example.com" target="_blank">example.com</a></p>
:::

## 5. Colours, units, text and fonts

**Colour values:** names (`red`, `teal`), hex `#ff0000` / `#f00`, `rgb(255, 0, 0)`, `rgba(255, 0, 0, 0.5)` (the 4th number is opacity 0–1), `hsl(0, 100%, 50%)`.

**Units:** `px` (pixels, fixed), `%` (of the parent), `em` (× the parent's font size), `rem` (× the root font size), `vw`/`vh` (1% of the screen width/height).

| Property | Example |
|---|---|
| `color` | text colour |
| `background-color`, `background-image` | `background-image: url("bg.jpg");` |
| `font-family` | `Georgia, "Times New Roman", serif` (quote names with spaces) |
| `font-size`, `font-weight`, `font-style` | `18px`, `bold` / `700`, `italic` |
| `text-align` | `left`, `center`, `right`, `justify` |
| `text-decoration` | `none` (removes link underlines), `underline` |
| `text-transform` | `uppercase`, `capitalize` |
| `line-height`, `letter-spacing` | `1.6`, `2px` |

:::playground web
<style>
  body { font-family: Georgia, serif; }
  h1 { color: #ea580c; text-align: center; text-transform: uppercase; letter-spacing: 3px; }
  .card { background: rgba(37, 99, 235, 0.1); padding: 12px; line-height: 1.6; }
  a { text-decoration: none; font-weight: bold; }
</style>
<h1>Kente Styles</h1>
<div class="card">Change the colours, fonts and spacing. Try <code>hsl(140, 60%, 40%)</code> as a colour. <a href="#">A link with no underline</a></div>
:::

:::exam Exam corner
From the WIUC ITW 205 paper (Aug 2021), Question Two:
- *"State and explain the syntax for CSS."* Selector + declaration block. Each declaration is `property: value;`.
- *"State the 3 types of CSS and explain how they are used."* Inline, internal, external (the table above).
- *"State and explain the 5 categories of CSS selectors."* Simple, combinator, pseudo-class, pseudo-element, attribute.
- *"Write CSS to set the body background to blue, text to green, font family Arial, Helvetica, sans-serif and size 40px."*
- *"State the 4 link states and write CSS with comments for each."* `:link`, `:visited`, `:hover`, `:active`, in that order.

**Common mistakes:** a missing `;` (the next declaration then breaks), `#` for a class or `.` for an id, `font-color` (the property is `color`), `:hover` before `:visited`.
:::

:::tip One-minute summary
- Rule = `selector { property: value; }`.
- Inline (`style=""`), internal (`<style>`), external (`<link rel="stylesheet">`, best).
- Selectors: simple (`p`, `.class`, `#id`), combinator, pseudo-class (`:hover`), pseudo-element (`::first-letter`), attribute (`[type="text"]`).
- Link states in order: `:link`, `:visited`, `:hover`, `:active` (LoVe HAte).
:::

# HTML Basics

:::hook Every page you've ever seen is HTML underneath
Right-click any web page and choose **View page source**. Under the photos and colours is plain text full of tags like `<h1>` and `<p>`. That's **HTML**: the language that tells the browser *what each piece of content is*. This is a heading, this is a paragraph, this is a link, this is a picture.

HTML is the easiest language in this course, and the one every other one depends on.
:::

## 1. Tags, elements and attributes

:::formal Key terms
- **HTML** = **H**yper**T**ext **M**arkup **L**anguage. It's a *markup* language (it labels content), not a programming language: it has no loops or calculations.
- A **tag** is a name in angle brackets: `<p>`. Most come in pairs: an **opening tag** `<p>` and a **closing tag** `</p>` with a slash.
- An **element** is the opening tag + content + closing tag: `<p>Hello</p>`.
- **Empty (void) elements** have no content and no closing tag: `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`.
- An **attribute** gives extra information, always inside the **opening** tag as `name="value"`: `<a href="page.html">`, `<img src="tom.jpg" alt="Tom">`.
- Tags can be **nested** (one inside another) but must close in reverse order: `<p><b>hi</b></p>` ✓, `<p><b>hi</p></b>` ✗.
:::

## 2. The compulsory structure of every page

```html
<!DOCTYPE html>
<html>
<head>
  <title>Page title</title>
</head>
<body>
  <!-- everything visible goes here -->
</body>
</html>
```

| Line | Purpose |
|---|---|
| `<!DOCTYPE html>` | tells the browser this is an **HTML5** document (not a tag, a declaration) |
| `<html>` … `</html>` | the **root** element: wraps the whole page |
| `<head>` … `</head>` | information **about** the page, not shown in it: title, character set, CSS links |
| `<title>` | the text in the browser **tab** and in Google results |
| `<body>` … `</body>` | **all the visible content** |

In practice you also add `<meta charset="UTF-8">` (so ₵ and accents display) and `<meta name="viewport" content="width=device-width, initial-scale=1">` (so the page fits phones) inside `<head>`. Comments are written `<!-- like this -->`.

Edit the code on the left. The preview updates as you type:

:::playground web
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>My first page</title>
</head>
<body>
  <h1>Akwaaba!</h1>
  <p>This is my <b>first</b> web page.</p>
  <p>Change this text and watch the preview.</p>
</body>
</html>
:::

## 3. Text elements

| Element | Meaning |
|---|---|
| `<h1>` … `<h6>` | headings, from most important (`h1`, the biggest, one per page) to least (`h6`) |
| `<p>` | a paragraph (adds space above and below) |
| `<br>` | a line break (empty element) |
| `<hr>` | a **horizontal rule**: a line across the page that separates sections |
| `<b>` / `<strong>` | bold / **important** text |
| `<i>` / `<em>` | italic / **emphasised** text |
| `<u>`, `<mark>`, `<small>` | underline, highlight, smaller text |
| `<sub>`, `<sup>` | H<sub>2</sub>O and x<sup>2</sup> |
| `<pre>` | preformatted: keeps spaces and line breaks exactly |

:::playground web
<h1>Ghana</h1>
<hr>
<p>Ghana is the headquarters of AfCFTA. It is one of the largest producers of <strong>cocoa</strong> and <em>gold</em>.</p>
<p>Water is H<sub>2</sub>O and the area of a square is x<sup>2</sup>.<br>This line starts after a line break.</p>
<h2>Smaller heading</h2>
<h6>Smallest heading</h6>
:::

That `<hr>` between the heading and the paragraph answers a real exam question.

## 4. Lists

| List | Tag | Items shown with |
|---|---|---|
| **Unordered** | `<ul>` | bullets • |
| **Ordered** | `<ol>` | numbers 1, 2, 3 (or `type="A"`, `"a"`, `"I"`, `"i"`; `start="5"`) |
| **Description** | `<dl>` with `<dt>` (term) and `<dd>` (description) | indented definitions |

Every item in `ul` and `ol` is an `<li>` (list item).

:::playground web
<h3>Shopping list</h3>
<ul>
  <li>Milo</li>
  <li>Milk</li>
  <li>Mango</li>
  <li>Matches</li>
</ul>

<h3>Steps</h3>
<ol type="A">
  <li>Boil water</li>
  <li>Add Milo</li>
</ol>

<dl>
  <dt>HTML</dt><dd>Structure of a page</dd>
  <dt>CSS</dt><dd>Style of a page</dd>
</dl>
:::

## 5. Links

```html
<a href="https://makanamarket.com" target="_blank">Click Me</a>
```

| Attribute / value | Effect |
|---|---|
| `href` | the address to go to (**h**ypertext **ref**erence) |
| **`target="_blank"`** | opens the link in a **new window/tab** |
| `target="_self"` | the same tab (the default) |
| `href="about.html"` | a **relative** link to a page on the same site |
| `href="#contact"` | jumps to the element with `id="contact"` on this page |
| `href="mailto:info@shop.com"` / `href="tel:+233201234567"` | opens email / the phone dialler |
| `title="..."` | tooltip text when you hover |

:::playground web
<p><a href="https://www.wikipedia.org" target="_blank">Wikipedia (opens in a new tab)</a></p>
<p><a href="#bottom">Jump to the bottom</a></p>
<p><a href="mailto:info@example.com">Email us</a></p>
<div style="height:400px"></div>
<p id="bottom">You jumped here! <a href="#">Back to top</a></p>
:::

**Absolute URL**: the full address with `https://`, for other sites. **Relative URL**: a path from the current page, like `images/logo.png` or `../index.html` (`..` means "up one folder").

## 6. Images

```html
<img src="tom.jpg" alt="Tom the cat" width="250" height="400">
```

| Attribute | Purpose |
|---|---|
| `src` | the image file (**required**) |
| `alt` | **alternative text**: shown if the image fails, read aloud by screen readers for blind users, and used by Google. Always include it. |
| `width`, `height` | size in **pixels** (no "px" in the attribute). You can also use CSS: `style="width:250px;height:400px"` |
| `title` | tooltip |

:::playground web
<img src="images/web-programming/bulb-on.svg" alt="A glowing bulb" width="100" height="160">
<img src="images/web-programming/bulb-off.svg" alt="A bulb that is off" width="50" height="80">
<img src="missing.jpg" alt="This picture is missing, so you see the alt text">
<p>Make the first image 250 wide and 400 tall.</p>
:::

Common formats: **JPG** (photos), **PNG** (graphics, transparency), **GIF** (simple animation), **SVG** (drawings that stay sharp at any size), **WebP** (modern, small).

**Image as a link:** put the `img` inside an `a`: `<a href="home.html"><img src="logo.png" alt="Home"></a>`.

## 7. Block vs inline

- **Block** elements start on a new line and take the full width: `h1`–`h6`, `p`, `ul`, `ol`, `li`, `hr`, `div`, `table`, `form`.
- **Inline** elements sit inside a line of text and only take the space they need: `a`, `img`, `b`, `strong`, `em`, `span`, `br`, `input`.
- `<div>` is a generic **block** box and `<span>` a generic **inline** box. They mean nothing on their own, but you style them with CSS.

:::exam Exam corner
Straight from the WIUC ITW 205 paper (Aug 2021):
- *"Write the HTML code for the list: Milo, Milk, Mango, Matches."* A `<ul>` with four `<li>` items (see the playground above).
- *"Write the basic compulsory code required for every web page."* `<!DOCTYPE html>`, `html`, `head`, `title`, `body`.
- *"Set the image to 250 pixels wide and 400 pixels tall: `<img src="tom.jpg">`."* → `<img src="tom.jpg" width="250" height="400">`.
- *"Add a horizontal rule between the heading and the paragraph."* Put `<hr>` between `</h1>` and `<p>`.
- *"Make the link open in a new window."* → `<a href="makanamarket.com" target="_blank">Click Me</a>`.

**Common mistakes:** forgetting closing tags; putting attributes in the closing tag; writing `width="250px"` (the attribute takes a plain number); leaving out `alt`.
:::

:::tip One-minute summary
- Element = opening tag + content + closing tag. Attributes go in the opening tag: `name="value"`.
- Every page: `<!DOCTYPE html>`, `html`, `head` (with `title`), `body`.
- Headings `h1`–`h6`, `p`, `br`, `hr`. Lists: `ul` / `ol` with `li`.
- Links: `<a href="..." target="_blank">`. Images: `<img src="..." alt="..." width="..." height="...">`.
:::

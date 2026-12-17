# Box Model, Flexbox & Responsive Design

:::hook Over half your visitors are on phones
In Ghana most people browse on phones. A page that looks perfect on a laptop but needs pinching and sideways scrolling on a phone loses those visitors in seconds.

This lesson covers how CSS sizes and places things, and how one page can rearrange itself for any screen.
:::

## 1. The box model

:::plain In simple words
To CSS, **every element is a rectangular box** made of four layers, from the inside out: the **content**, then **padding** (space inside the border), then the **border**, then the **margin** (space outside the border that pushes other boxes away). Think of a framed photo: the photo, the white mount, the frame, and the gap on the wall.
:::

```
+---------------- margin ----------------+
|  +------------- border -------------+  |
|  |  +---------- padding ---------+  |  |
|  |  |         content            |  |  |
|  |  +----------------------------+  |  |
|  +----------------------------------+  |
+----------------------------------------+
```

<figure class="figure figure-diagram"><img src="images/web-programming/box-model.svg" alt="Nested boxes: content 200 wide, padding 10, border 5, margin 20, with the total width worked out as 270 pixels" loading="lazy"><figcaption><strong>The CSS box model</strong>, with the total-width calculation examiners like.</figcaption></figure>

:::formal Size of a box
By default (`box-sizing: content-box`), `width` sets **only the content**:

total width = width + left & right padding + left & right border + left & right margin

**Example:** `width: 200px; padding: 10px; border: 5px solid; margin: 20px;` takes up 200 + 2(10) + 2(5) + 2(20) = **270px** of space.

With `box-sizing: border-box`, `width` **includes** the padding and border, which is much easier to work with. Most sites set `* { box-sizing: border-box; }`.
:::

Shorthands go clockwise from the top: `margin: 10px 20px 30px 40px;` = top, right, bottom, left. `margin: 10px 20px;` = top/bottom 10, left/right 20. `margin: 0 auto;` **centres** a block that has a width.

:::playground web
<style>
  .box {
    width: 200px;
    padding: 10px;
    border: 5px solid #ea580c;
    margin: 20px;
    background: #fde68a;
  }
  .bb { box-sizing: border-box; }
  .center { margin: 10px auto; }
</style>
<div class="box">content-box: takes up 270px in total</div>
<div class="box bb">border-box: exactly 200px</div>
<div class="box bb center">centred with margin: auto</div>
:::

## 2. display and position

| `display` value | Behaviour |
|---|---|
| `block` | new line, full width (`div`, `p`) |
| `inline` | sits in the text line; width/height are ignored (`span`, `a`) |
| `inline-block` | sits in the line **but** accepts width/height |
| `none` | hidden, takes no space (`visibility: hidden` hides but keeps the space) |
| `flex` / `grid` | turns the element into a layout container |

| `position` | Placed relative to… | Scrolls with the page? |
|---|---|---|
| `static` (default) | normal flow | yes |
| `relative` | its normal spot, nudged with `top`/`left` | yes |
| `absolute` | its nearest **positioned** ancestor | yes |
| `fixed` | the browser **window** (e.g. a "chat with us" button) | **no**, stays put |
| `sticky` | normal until you scroll past it, then sticks (e.g. sticky headers) | partly |

`z-index` decides which overlapping element is on top (higher = in front).

## 3. Flexbox

**Flexbox** lays items out in a **row or column** and easily spaces, aligns and wraps them. Put `display: flex` on the **parent** (the flex container), and its children become flex items.

| Property (on the container) | Values |
|---|---|
| `flex-direction` | `row` (default), `column` |
| `justify-content` | along the main axis: `flex-start`, `center`, `space-between`, `space-around`, `space-evenly` |
| `align-items` | across: `stretch`, `center`, `flex-start`, `flex-end` |
| `flex-wrap` | `wrap` lets items flow onto new lines |
| `gap` | space between items |

On an item: `flex: 1` makes it grow to share the free space.

:::playground web
<style>
  nav { display: flex; justify-content: space-between; align-items: center; background: #1f2937; padding: 10px; }
  nav a { color: white; text-decoration: none; }
  .cards { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
  .card { flex: 1 1 120px; background: #ffedd5; padding: 12px; border-radius: 8px; }
</style>
<nav><b style="color:#fb923c">MyShop</b><div style="display:flex;gap:14px"><a href="#">Home</a><a href="#">Shop</a><a href="#">Contact</a></div></nav>
<div class="cards">
  <div class="card">Card 1</div><div class="card">Card 2</div>
  <div class="card">Card 3</div><div class="card">Card 4</div>
</div>
<p>Change justify-content to center or space-evenly. Drag the preview's bottom-right corner to make it taller.</p>
:::

**CSS Grid** (`display: grid; grid-template-columns: 1fr 2fr;`) is the other layout system. It's better for 2-D page layouts with both rows and columns.

## 4. Responsive design

:::formal Responsive web design
A **responsive** site adapts its layout to the screen size, using:
1. **The viewport meta tag**: `<meta name="viewport" content="width=device-width, initial-scale=1">`. Without it, phones pretend to be 980px wide and shrink the page.
2. **Fluid widths**: `%`, `fr`, `max-width: 100%` on images instead of fixed pixels.
3. **Media queries**: CSS that applies only when a condition is true.
:::

```css
/* phones first: one column */
.cols { display: flex; flex-direction: column; }

/* screens 768px wide and up: three columns side by side */
@media (min-width: 768px) {
  .cols { flex-direction: row; }
}
```

**Mobile-first** means writing the phone styles first, then adding `min-width` media queries for bigger screens. Common breakpoints are 576px, 768px, 992px and 1200px (Bootstrap uses these).

:::playground web wide
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; }
  .cols { display: flex; flex-direction: column; gap: 8px; }
  .cols div { background: #dbeafe; padding: 14px; text-align: center; }
  @media (min-width: 768px) {
    .cols { flex-direction: row; }
    .cols div { background: #bbf7d0; }
  }
</style>
<div class="cols"><div>One</div><div>Two</div><div>Three</div></div>
<p>Under 768px wide: one blue column. 768px and up: three green columns.</p>
:::

Switch the preview between Phone, Tablet and Laptop above to see the media query take effect.

:::exam Exam corner
- *"Explain the CSS box model with a diagram"*: content, padding, border, margin.
- *"Calculate the total width"* of a box: add the width and **both sides** of padding, border and margin.
- *"Distinguish margin and padding."* Padding is inside the border and shows the background colour. Margin is outside and transparent.
- *"What is responsive web design? Name three techniques."* The viewport meta tag, fluid units, media queries (and frameworks like Bootstrap).
- *"Distinguish relative, absolute and fixed positioning."*
:::

:::tip One-minute summary
- Box = content + padding + border + margin. `border-box` makes `width` include padding and border.
- `display`: block, inline, inline-block, none, flex, grid. `position`: static, relative, absolute, fixed, sticky.
- Flexbox: `display: flex` on the parent, then `justify-content`, `align-items`, `flex-wrap`, `gap`.
- Responsive = viewport meta tag + fluid widths + `@media` queries.
:::

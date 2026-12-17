# Bootstrap

:::hook A responsive site in an afternoon
Writing every media query and button style yourself takes a long time. **Bootstrap** is a free CSS (and JavaScript) **framework**, first made at Twitter, with ready-made classes for layouts, buttons, forms, navigation bars and cards. You add class names to your HTML and the page is instantly styled and responsive.

It's the most popular front-end framework in the world, and it's what the exam tests: containers and the grid.
:::

## 1. Adding Bootstrap

Link Bootstrap's CSS from a **CDN** (Content Delivery Network) in the `<head>`. No download needed:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
```

(Interactive parts such as drop-down menus and modals also need Bootstrap's JavaScript file before `</body>`. This lesson uses **Bootstrap 4**, as the exam does. Bootstrap 5 is almost the same and adds an `xxl` size.)

## 2. The two types of container

Every Bootstrap layout sits inside a **container**, which holds and pads the content.

| Class | How it behaves |
|---|---|
| `.container` | a **fixed-width**, centred box. Its maximum width jumps at each breakpoint (540px, 720px, 960px, 1140px), with empty space on the sides of big screens |
| `.container-fluid` | **full width**: always 100% of the screen, edge to edge |

## 3. The grid system

:::plain In simple words
Bootstrap divides every row into **12 equal columns**. You decide how many of the 12 each piece of content takes: 6 + 6 is two halves, 4 + 4 + 4 is three thirds, 3 + 9 is a sidebar and main area. The numbers in a row should add up to 12.
:::

<figure class="figure figure-diagram"><img src="images/web-programming/bootstrap-grid.svg" alt="A 12-column grid showing rows of 4+4+4, 3+9 and 6+6 columns on a laptop, and the same columns stacked one above another on a phone" loading="lazy"><figcaption><strong>The 12-column grid.</strong> Each row's numbers add up to 12. Below the breakpoint the columns stack.</figcaption></figure>

:::formal The 5 grid classes (Bootstrap 4)
| Class | Screen size it applies from | Typical device |
|---|---|---|
| `.col-` | **extra small**, less than 576px (always) | phones |
| `.col-sm-` | **small**, 576px and up | large phones |
| `.col-md-` | **medium**, 768px and up | tablets |
| `.col-lg-` | **large**, 992px and up | laptops |
| `.col-xl-` | **extra large**, 1200px and up | desktops |

A class applies **from its breakpoint upwards**. Below that width, the columns **stack** on top of each other (100% wide). So `.col-md-4` means "a third of the row on tablets and bigger, full width on phones". Classes can be combined: `class="col-12 col-md-6 col-lg-3"`.
:::

:::formal Grid system rules
1. **Rows must be placed inside a container** (`.container` or `.container-fluid`) for proper alignment and padding.
2. Use **rows** (`.row`) to create horizontal groups of columns.
3. Content goes **inside columns**, and **only columns** may be immediate children of rows.
4. Use the predefined classes such as `.row` and `.col-sm-4` to build layouts quickly.
5. Columns have **gutters** (gaps between columns) made with padding, and the row's negative margin lines the first and last column up with the container edge.
6. Make columns by choosing how many of the **12 available columns** each one spans. Three equal columns are three `.col-sm-4`.
7. Column widths are **percentages**, so they're always fluid and sized relative to their parent.
8. If a row's columns add up to **more than 12**, the extra columns wrap onto a new line.
:::

Switch the preview between **Phone**, **Tablet** and **Laptop** and watch the columns stack and unstack. Then edit the classes:

:::playground web wide
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
  <style> .row div { border: 1px solid #fff; background: #fed7aa; padding: 8px; } </style>
</head>
<body>
<div class="container">
  <div class="row">
    <div class="col-sm-4">.col-sm-4</div>
    <div class="col-sm-4">.col-sm-4</div>
    <div class="col-sm-4">.col-sm-4</div>
  </div>
  <div class="row">
    <div class="col-md-3">.col-md-3 sidebar</div>
    <div class="col-md-9">.col-md-9 main content</div>
  </div>
  <div class="row">
    <div class="col">.col (auto)</div>
    <div class="col">.col (auto)</div>
  </div>
</div>
</body>
</html>
:::

`.col` with no number makes **equal-width** columns that share the row automatically.

## 4. Useful components and utilities

:::playground web wide
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
<nav class="navbar navbar-dark bg-dark"><span class="navbar-brand">Campus Shop</span></nav>
<div class="container mt-3">
  <div class="alert alert-success">Welcome! Your order was placed.</div>
  <h3 class="text-center text-primary">Products</h3>
  <div class="row">
    <div class="col-sm-6 mb-3">
      <div class="card"><div class="card-body">
        <h5 class="card-title">Milo 400g</h5>
        <p class="card-text">GHS 45.00</p>
        <button class="btn btn-primary">Add to cart</button>
      </div></div>
    </div>
    <div class="col-sm-6 mb-3">
      <div class="card"><div class="card-body">
        <h5 class="card-title">Peak Milk</h5>
        <p class="card-text">GHS 12.00</p>
        <button class="btn btn-outline-success">Add to cart</button>
      </div></div>
    </div>
  </div>
  <table class="table table-striped table-sm">
    <tr><th>Item</th><th>Qty</th></tr><tr><td>Milo</td><td>2</td></tr><tr><td>Milk</td><td>5</td></tr>
  </table>
  <form><input class="form-control mb-2" placeholder="Email"><button class="btn btn-danger btn-block">Subscribe</button></form>
</div>
:::

| Group | Examples |
|---|---|
| Buttons | `btn btn-primary`, `btn-success`, `btn-danger`, `btn-outline-*`, `btn-lg`, `btn-sm` |
| Colours | `text-primary`, `text-danger`, `bg-dark`, `bg-light` |
| Spacing | `m-3` (margin), `p-2` (padding), `mt-3` (margin-top), `mb-2`, `mx-auto` |
| Text | `text-center`, `font-weight-bold`, `text-uppercase` |
| Components | `navbar`, `card`, `alert`, `table`, `form-control`, `badge`, `modal`, `carousel` |
| Images | `img-fluid` (scales with its parent), `rounded`, `rounded-circle` |

:::exam Exam corner
From the WIUC ITW 205 paper (Aug 2021), Question Six:
- *"State the 2 types of containers and explain how they function."* `.container`: fixed width, changes at each breakpoint, centred. `.container-fluid`: full width (100%) at every size.
- *"State and explain the 5 classes of the Bootstrap 4 grid system."* `.col-` (xs, under 576px), `.col-sm-` (≥576px), `.col-md-` (≥768px), `.col-lg-` (≥992px), `.col-xl-` (≥1200px).
- *"Explain the grid system rules."* The rules list above. Name at least 3 for 3 marks.

Also: *"What is Bootstrap? Give two advantages."* Free, responsive and mobile-first, saves time, consistent look across browsers, large community.
:::

:::tip One-minute summary
- Add Bootstrap with a CDN `<link>`. Containers: `.container` (fixed) and `.container-fluid` (full width).
- 12 columns per row. Container → `.row` → `.col-*`, with content inside the columns.
- 5 classes: `col-`, `col-sm-` (576), `col-md-` (768), `col-lg-` (992), `col-xl-` (1200). Below the breakpoint, columns stack.
- Ready-made: `btn`, `navbar`, `card`, `alert`, `table`, `form-control`, spacing `m-*`/`p-*`.
:::

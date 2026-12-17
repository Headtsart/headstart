# Tables, Forms & Semantic HTML5

:::hook Showing data and collecting it
A results slip is a **table**. A university admission page is a **form**: name, date of birth, programme, a photo upload, a Submit button. Almost every useful website either shows data in tables or collects it with forms, and usually both.
:::

## 1. Tables

| Tag | Meaning |
|---|---|
| `<table>` | the whole table |
| `<tr>` | a **t**able **r**ow |
| `<th>` | a **t**able **h**eader cell (bold and centred by default) |
| `<td>` | a **t**able **d**ata cell |
| `<caption>` | the table's title |
| `<thead>`, `<tbody>`, `<tfoot>` | group the header, body and footer rows |
| `colspan="2"` | the cell stretches across 2 **columns** |
| `rowspan="2"` | the cell stretches down 2 **rows** |

A table is built **row by row**: each `tr` holds that row's cells.

:::playground web
<table border="1" cellpadding="6">
  <caption>Semester results</caption>
  <thead>
    <tr><th>Course</th><th>Score</th><th>Grade</th></tr>
  </thead>
  <tbody>
    <tr><td>Website Programming</td><td>78</td><td>B+</td></tr>
    <tr><td>Calculus</td><td>85</td><td>A</td></tr>
    <tr><td>Accounting</td><td colspan="2">Results pending</td></tr>
  </tbody>
</table>
:::

(`border` and `cellpadding` are old attributes. In real sites you'd style the table with CSS: `table, th, td { border: 1px solid; border-collapse: collapse; }`.)

## 2. Forms

A form collects input and **sends it to a server** (usually a PHP page) when submitted.

```html
<form action="register.php" method="post">
  ...inputs...
  <input type="submit" value="Register">
</form>
```

:::formal Form attributes
- `action`: **where** to send the data (the server script that processes it).
- `method`: **how** to send it.
  - `get`: the data is added to the URL (`register.php?name=Ama&level=200`). It's visible, can be bookmarked, and is limited in length. Use it for searches.
  - `post`: the data goes inside the request body, so it isn't shown in the URL. Use it for passwords, personal data and file uploads.
- Every input needs a **`name`**. That's the label the server uses to read the value (in PHP: `$_POST["name"]`). An input without a name is **not sent**.
:::

### Input types

| Type | Gives you |
|---|---|
| `text` | a one-line text box |
| `password` | text box that hides what you type |
| `email`, `tel`, `url`, `number`, `date`, `color`, `range` | **HTML5** types: check the format and show phone-friendly keyboards and pickers |
| `radio` | choose **one** of several (radios with the same `name` form a group) |
| `checkbox` | tick any number |
| `file` | upload a file |
| `hidden` | a value the user doesn't see |
| `submit` / `reset` / `button` | send the form / clear it / a plain button |

Other form elements: `<textarea>` (several lines of text), `<select>` with `<option>`s (a drop-down list), `<label>` (the caption for an input: clicking it focuses the input), `<fieldset>` and `<legend>` (a box around related fields).

**HTML5 validation attributes:** `required`, `placeholder="hint text"`, `min`, `max`, `maxlength`, `pattern="[0-9]{10}"`, `autofocus`.

Fill the form in and press Register. The preview shows what would be sent:

:::playground web
<form action="register.php" method="post">
  <fieldset>
    <legend>Student registration</legend>
    <p><label for="nm">Full name</label><br>
       <input type="text" id="nm" name="fullname" placeholder="e.g. Ama Mensah" required></p>
    <p><label>Email<br><input type="email" name="email" required></label></p>
    <p><label>Password<br><input type="password" name="pwd" minlength="6"></label></p>
    <p>Level:
       <label><input type="radio" name="level" value="100"> 100</label>
       <label><input type="radio" name="level" value="200" checked> 200</label></p>
    <p>Interests:
       <label><input type="checkbox" name="web" value="yes"> Web</label>
       <label><input type="checkbox" name="data" value="yes"> Data</label></p>
    <p><label>Programme<br>
       <select name="programme">
         <option>BSc IT</option>
         <option>BSc Computer Science</option>
       </select></label></p>
    <p><label>Date of birth <input type="date" name="dob"></label></p>
    <p><label>About you<br><textarea name="about" rows="3" cols="30"></textarea></label></p>
    <input type="submit" value="Register"> <input type="reset" value="Clear">
  </fieldset>
</form>
:::

Try submitting with the name empty: the browser stops you because of `required`. Try an email without `@`.

:::warning Browser checks are not security
`required` and `type="email"` help honest users, but anyone can switch them off. The **server (PHP)** must always check the data again.
:::

## 3. Semantic HTML5

Old sites were built from anonymous `<div>`s. HTML5 added tags that say **what a section is**. They help search engines, screen readers and other developers.

| Tag | For |
|---|---|
| `<header>` | the top of a page or section: logo, title |
| `<nav>` | the main navigation links |
| `<main>` | the main content (one per page) |
| `<section>` | a themed group of content with a heading |
| `<article>` | self-contained content: a blog post, a news story |
| `<aside>` | side content: a sidebar, related links |
| `<footer>` | the bottom: copyright, contact |
| `<figure>` + `<figcaption>` | an image with its caption |

:::playground web
<header style="background:#ea580c;color:#fff;padding:8px"><h1>Campus News</h1></header>
<nav><a href="#">Home</a> | <a href="#">Sports</a> | <a href="#">Events</a></nav>
<main>
  <article>
    <h2>Hall week starts Monday</h2>
    <p>Activities run all week at the main field.</p>
  </article>
  <aside style="background:#f3f4f6;padding:6px"><b>Tip:</b> bring your ID card.</aside>
</main>
<footer><small>&copy; 2026 Campus News</small></footer>
:::

**HTML5 media:** `<audio src="song.mp3" controls>` and `<video src="clip.mp4" controls width="320">` play media with no plug-in (old sites needed Flash).

**Entities** show reserved characters: `&lt;` → <, `&gt;` → >, `&amp;` → &, `&copy;` → ©, `&nbsp;` → a space that won't break.

:::exam Exam corner
- *"Write HTML for this table"*, including `colspan`/`rowspan`. Work **row by row**.
- *"Distinguish GET and POST."* GET: data in the URL, visible, limited, can be bookmarked. POST: data in the request body, hidden from the URL, no size limit, used for sensitive data.
- *"Write a form with name, gender (radio), course (drop-down) and a submit button."*
- *"List five new features of HTML5."* Semantic tags, new input types, audio/video, canvas, local storage, the simpler doctype.
:::

:::tip One-minute summary
- Table: `table` → `tr` → `th`/`td`. `colspan` and `rowspan` merge cells.
- Form: `action` (where to send), `method` (`get`/`post`). Every input needs a `name`.
- Radios with the same name = choose one. Checkboxes = choose many. `select`/`option` = drop-down.
- Semantic HTML5: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
:::

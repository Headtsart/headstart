# JavaScript & the DOM

:::hook Pages that react
Tap "Add to cart" and the cart counter goes up without the page reloading. Type a wrong email and a red message appears straight away. Tap a photo and it zooms. That's **JavaScript**, the only programming language that runs inside every web browser.

HTML is the structure, CSS is the look, and JavaScript is the **behaviour**.
:::

## 1. What JavaScript is

- A **programming language** (unlike HTML/CSS) with variables, decisions, loops and functions.
- It runs in the **browser** (client-side), so it responds instantly without asking the server. It also runs on servers with Node.js.
- It is **not Java**. The two names are similar, but they're different languages.
- It can **change HTML content, attributes and CSS**, react to **events** (clicks, typing), **validate forms**, and **fetch data** from servers.

## 2. Where to put JavaScript

JavaScript goes inside a `<script>` element, which can be placed in **two places in the page**, or in an external file:

| Place | How | Notes |
|---|---|---|
| **In the `<head>`** | `<head><script> ... </script></head>` | runs **before** the body exists, so code that touches page elements must wait (put it in a function called later, or use `defer`) |
| **In the `<body>`** | `<script> ... </script>` just before `</body>` | the elements above it already exist. This is the most common choice, and the page appears faster |
| **External file** | `<script src="app.js"></script>` | one file shared by many pages, cached by the browser, keeps HTML clean (no `<script>` tags inside the .js file) |

You can also write small bits **inline** in event attributes: `<button onclick="alert('Hi')">`.

## 3. Output and the basics

| Output | Does |
|---|---|
| `element.innerHTML = "..."` | changes the content of an HTML element |
| `document.write("...")` | writes into the page (only for testing; it wipes a loaded page) |
| `alert("...")` | a pop-up box |
| `console.log(...)` | prints to the browser's console (F12). In these previews it appears under the page |

:::playground web
<p id="out"></p>
<script>
  // variables: let (can change), const (can't), var (old style)
  let name = "Kofi";
  const year = 2026;
  let marks = [72, 85, 64];          // array
  let student = { name: "Esi", level: 200 };   // object

  let total = 0;
  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
  }
  let avg = total / marks.length;

  if (avg >= 70) {
    console.log("Good average:", avg);
  } else {
    console.log("Keep working:", avg);
  }
  console.log(student.name, "is in level", student.level);
  console.log("5" + 3, "5" * 3, 5 === "5", 5 == "5");

  document.getElementById("out").innerHTML = `Hello ${name}! It's ${year}. Average: <b>${avg.toFixed(1)}</b>`;
</script>
:::

:::formal Syntax essentials
- Statements end with `;`. Blocks use `{ }`. Comments: `// one line` and `/* several lines */`.
- **Variables:** `let` (block-scoped, can be reassigned), `const` (can't be reassigned), `var` (older, function-scoped). Names are case-sensitive.
- **Types:** number, string, boolean, `undefined`, `null`, object, array.
- **Operators:** `+ - * / %`, `++`, `--`. `+` also joins strings, so `"5" + 3` is `"53"`. **`===` (strict equal: same value *and* type)** vs `==` (converts types first, so `5 == "5"` is true). Prefer `===`. Logical: `&&` (and), `||` (or), `!` (not).
- `if / else if / else`, `switch`, `for`, `while`, `do...while`.
- **Template strings** use backticks: `` `Hello ${name}` ``.
:::

## 4. Functions and events

```javascript
function greet(name) {
  return "Hello " + name;
}
const square = (x) => x * x;   // arrow function
```

An **event** is something that happens: `click`, `dblclick`, `mouseover`, `mouseout`, `keyup`, `input`, `change`, `submit`, `load`. You attach a function to run when it happens, either:
- inline: `<button onclick="doThing()">`, or
- (better) in the script: `button.addEventListener("click", doThing);`

## 5. The DOM

:::plain In simple words
When the browser loads HTML it builds a **tree of objects**, one for every element. That's the **DOM** (**D**ocument **O**bject **M**odel). JavaScript changes the page by **finding** an element in the tree and **changing** it.
:::

<figure class="figure figure-diagram"><img src="images/web-programming/dom-tree.svg" alt="A tree: html at the top, with head and body below; head contains title; body contains h1, p and img" loading="lazy"><figcaption><strong>The DOM tree</strong> the browser builds from the HTML. JavaScript changes the page by changing these nodes.</figcaption></figure>

| Find elements | |
|---|---|
| `document.getElementById("pic")` | the element with that id |
| `document.querySelector(".price")` | the first match for **any CSS selector** |
| `document.querySelectorAll("li")` | all matches |

| Change them | |
|---|---|
| `el.innerHTML = "<b>new</b>"` / `el.textContent = "new"` | content |
| `el.src = "x.png"`, `el.href = ...`, `el.setAttribute("alt", "...")` | attributes |
| `el.style.color = "red"`, `el.style.backgroundColor = "..."` | CSS (hyphenated names become camelCase) |
| `el.classList.add("on")`, `remove`, `toggle` | classes |
| `input.value` | what's typed in a form field |
| `document.createElement("li")` + `parent.appendChild(li)` | add new elements |

## 6. Turning a bulb ON and OFF

This is the exam question: two buttons change the image's `src`.

:::playground web
<!DOCTYPE html>
<html>
<body>
  <h3>The light bulb</h3>
  <button onclick="document.getElementById('myImage').src='images/web-programming/bulb-on.svg'">Turn on the light</button>
  <img id="myImage" src="images/web-programming/bulb-off.svg" alt="bulb" width="100" height="160">
  <button onclick="document.getElementById('myImage').src='images/web-programming/bulb-off.svg'">Turn off the light</button>
</body>
</html>
:::

A tidier version with **one** toggle button, a function and `addEventListener`:

:::playground web
<img id="bulb" src="images/web-programming/bulb-off.svg" alt="bulb" width="100" height="160">
<p id="state">The bulb is OFF</p>
<button id="switch">Switch</button>
<script>
  const bulb = document.getElementById("bulb");
  const state = document.getElementById("state");
  let on = false;

  function toggleBulb() {
    on = !on;                          // flip true ↔ false
    if (on) {
      bulb.src = "images/web-programming/bulb-on.svg";
      state.textContent = "The bulb is ON";
    } else {
      bulb.src = "images/web-programming/bulb-off.svg";
      state.textContent = "The bulb is OFF";
    }
  }
  document.getElementById("switch").addEventListener("click", toggleBulb);
  bulb.addEventListener("click", toggleBulb);   // clicking the bulb works too
</script>
:::

## 7. Form validation and a to-do list

:::playground web
<form id="f">
  <input id="email" placeholder="Email"> <button>Sign up</button>
  <p id="msg"></p>
</form>
<hr>
<input id="task" placeholder="New task"> <button id="add">Add</button>
<ul id="list"></ul>
<script>
  document.getElementById("f").addEventListener("submit", function (e) {
    e.preventDefault();                       // stop the real submit
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("msg");
    if (!email.includes("@")) {
      msg.textContent = "Please enter a valid email";
      msg.style.color = "red";
    } else {
      msg.textContent = "Thanks, " + email;
      msg.style.color = "green";
    }
  });

  document.getElementById("add").addEventListener("click", function () {
    const text = document.getElementById("task").value.trim();
    if (text === "") return;
    const li = document.createElement("li");
    li.textContent = text;
    li.addEventListener("click", () => li.remove());   // click a task to delete it
    document.getElementById("list").appendChild(li);
    document.getElementById("task").value = "";
  });
</script>
:::

:::exam Exam corner
From the WIUC ITW 205 paper (Aug 2021), Question Five:
- *"Write a JavaScript to turn ON and OFF the bulb"* (5 marks). Use an `img` with an `id`, and two buttons whose `onclick` changes `document.getElementById('myImage').src` to the on and off pictures (section 6).
- *"State and explain the 2 places that you can insert JavaScript"* (5 marks). In the **`<head>`** and in the **`<body>`** (inside `<script>` tags). Explain the difference: the head runs before the content loads, while the end of the body runs after the elements exist, so the page displays faster. Mention external `.js` files for extra credit.

Also common: *"Distinguish `==` and `===`"*, *"What is the DOM?"*, *"Write a function that…"*, *"Validate that a field is not empty."*
:::

:::tip One-minute summary
- JavaScript = behaviour. It runs in the browser.
- `<script>` in the **head** or the **body** (end of the body is best), or `<script src="file.js">`.
- `let`/`const`, functions, `if`, loops, `===`.
- DOM: find with `getElementById` / `querySelector`, change `innerHTML`, `src`, `style`, `classList`, react with `addEventListener("click", fn)`.
:::

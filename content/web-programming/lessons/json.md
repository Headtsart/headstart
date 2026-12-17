# JSON

:::hook How apps talk to each other
When the weather app on your phone shows "Accra, 31°C", it didn't download a web page. It asked a server for **data**, and the server replied with something like `{"city": "Accra", "temp": 31}`. That text format is **JSON**. Mobile money APIs, Google Maps, Twitter/X, and almost every app you use exchange data as JSON.
:::

## 1. What JSON is and does

:::formal Definition
**JSON** = **J**ava**S**cript **O**bject **N**otation. It is a lightweight, **text-based** format for **storing and exchanging data**.
- It is **self-describing** and easy for people to read and write.
- It is easy for machines to parse and generate.
- Its syntax comes from JavaScript objects, but it is **language-independent**: PHP, Python, Java and C# all read and write it.
- It is mostly used to send data **between a server and a web page or app** (for example in AJAX/`fetch` calls and REST APIs), and for configuration files.
:::

```json
{
  "name": "Ama Mensah",
  "level": 200,
  "registered": true,
  "courses": ["ITW 205", "Calculus"],
  "address": { "city": "Accra", "region": "Greater Accra" },
  "guardian": null
}
```

## 2. Syntax rules

1. Data is written as **name/value pairs**: `"name": "Ama"`. Each name is followed by a colon.
2. Data (pairs, or items in an array) is **separated by commas**.
3. **Curly braces `{ }` hold objects.**
4. **Square brackets `[ ]` hold arrays.**
5. **Names (keys) must be strings in double quotes.** Single quotes are not allowed.

Also: no comma after the last item, no comments, and strings always use "double quotes".

## 3. Valid data types

| JSON type | Example |
|---|---|
| **string** (double quotes) | `"Accra"` |
| **number** (integer or decimal, no quotes) | `200`, `3.5`, `-7` |
| **object** | `{"city": "Accra"}` |
| **array** | `[1, 2, 3]` |
| **boolean** | `true`, `false` (lower case) |
| **null** | `null` |

**Not allowed** as values: functions, dates (send them as strings like `"2026-12-16"`), `undefined`.

## 4. JSON vs XML

| | JSON | XML |
|---|---|---|
| Example | `{"name": "Ama"}` | `<name>Ama</name>` |
| Length | shorter | longer: every tag is opened and closed |
| Arrays | built in | no |
| Parsing in JavaScript | `JSON.parse()` | needs an XML parser |

Both are human-readable, hierarchical (data inside data) and used for exchanging data.

## 5. JSON in JavaScript: parse and stringify

- `JSON.parse(text)`: JSON **text → JavaScript object** (data received from a server).
- `JSON.stringify(object)`: **object → JSON text** (data to send to a server or save).

:::playground web
<div id="out"></div>
<script>
  // Text received from a server:
  const text = '{"name": "Ama", "level": 200, "courses": ["ITW 205", "Calculus"]}';

  const student = JSON.parse(text);          // text → object
  console.log(student.name, student.courses[0]);

  student.level = 300;                       // change it
  student.courses.push("Networking");
  const back = JSON.stringify(student);      // object → text
  console.log(back);

  document.getElementById("out").innerHTML =
    "<b>" + student.name + "</b> takes " + student.courses.join(", ");

  // A broken JSON string: single quotes aren't allowed
  try {
    JSON.parse("{'name': 'Kofi'}");
  } catch (e) {
    console.error("Invalid JSON: " + e.message);
  }
</script>
:::

## 6. Getting JSON from a server: fetch

`fetch(url)` requests data **without reloading the page** (this is the modern form of **AJAX**). The response is turned into an object with `.json()`. This example calls a free public test API, so it needs Internet access:

:::playground web
<button id="load">Load users</button>
<ul id="users"></ul>
<script>
  document.getElementById("load").addEventListener("click", async function () {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();          // JSON text → array of objects
    console.log("Received", users.length, "users");
    document.getElementById("users").innerHTML =
      users.map(u => "<li>" + u.name + " – " + u.address.city + "</li>").join("");
  });
</script>
:::

## 7. JSONP

:::formal JSONP
**JSONP** (**JSON** with **P**adding) is an older method for getting JSON from a **different domain**. Browsers' *same-origin policy* normally blocks a page from reading data from another domain, but `<script src="...">` tags are allowed to load from anywhere. So:
1. The page defines a function, e.g. `function showData(data) { ... }`.
2. It adds `<script src="https://other-site.com/api?callback=showData">`.
3. The server "pads" (wraps) the JSON in a call to that function: `showData({"name": "Ama"});`
4. The browser runs it as JavaScript, which calls `showData` with the data.

Today **CORS** (Cross-Origin Resource Sharing) headers have replaced JSONP. JSONP is less safe, because the page runs whatever script the other server sends.
:::

## 8. JSON Server

:::formal JSON Server
**JSON Server** is a free **Node.js** tool (`npm install -g json-server`) that creates a complete **fake REST API** from a single `db.json` file in seconds, with no backend coding. Front-end developers use it to build and test pages before the real server exists.

```json
{ "students": [ { "id": 1, "name": "Ama" } ] }
```
`json-server --watch db.json` then gives you, at `http://localhost:3000/students`:
- `GET /students` (list), `GET /students/1` (one record)
- `POST /students` (add), `PUT`/`PATCH /students/1` (update), `DELETE /students/1`

Changes are saved back into `db.json`.
:::

**JSON in PHP:** `json_encode($array)` turns a PHP array into JSON, and `json_decode($text, true)` turns JSON into a PHP array. A PHP API sends `header("Content-Type: application/json"); echo json_encode($data);`.

:::exam Exam corner
From the WIUC ITW 205 paper (Aug 2021), Question Seven (2 marks each):
- *"Explain JSON and what it does."* A lightweight, text-based, language-independent format for storing and exchanging data, mostly between a server and a web application.
- *"State the JSON syntax rules."* Name/value pairs, separated by commas, curly braces hold objects, square brackets hold arrays, names in double quotes.
- *"What is JSONP?"* JSON with Padding: loads JSON from another domain through a `<script>` tag, with the data wrapped in a callback function.
- *"What is JSON Server?"* A Node.js package that creates a fake REST API from a `db.json` file for testing and prototyping.
- *"List all the valid data types of JSON."* String, number, object, array, boolean, null.
:::

:::tip One-minute summary
- JSON: text format for data exchange. `{ }` objects, `[ ]` arrays, `"name": value`, commas, double quotes only.
- Types: string, number, object, array, boolean, null.
- `JSON.parse` (text → object), `JSON.stringify` (object → text). `fetch(url).then(r => r.json())`.
- JSONP = callback-wrapped JSON via `<script>` (old, cross-domain). JSON Server = a fake REST API from `db.json`.
:::

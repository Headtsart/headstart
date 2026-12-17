# PHP Basics

:::hook The page that knows who you are
When you log in to your student portal, the page says *"Welcome, Ama"* and lists **your** courses. No one wrote that HTML file by hand. A program on the server **built it for you** a moment ago, from the database. On a huge share of the web, including WordPress, Wikipedia and Facebook's early versions, that program is written in **PHP**.
:::

## 1. What PHP is

:::formal Definition
**PHP** (**P**HP: **H**ypertext **P**reprocessor, a recursive acronym; originally "Personal Home Page") is a widely used, free, open-source **server-side scripting language**.
- PHP code runs **on the web server**, never in the browser. The browser only receives the **resulting HTML**, so visitors can't see your PHP code.
- It runs on Windows, Linux and macOS, works with Apache and other servers, and supports many databases (especially **MySQL**).
- To run it on your laptop, install **XAMPP** or **WAMP**, put your files in the `htdocs` (or `www`) folder, start Apache, and open `http://localhost/yourfile.php`. Double-clicking a `.php` file **won't work**, because it must go through the server.
:::

**What PHP can do:**
1. **Generate dynamic page content** (pages built per user, per request).
2. **Create, open, read, write, delete and close files** on the server.
3. **Collect form data** (`$_GET`, `$_POST`).
4. **Send and receive cookies** (and manage sessions).
5. **Add, delete and modify data in a database.**
6. **Control user access** (logins, permissions).
7. **Encrypt data** (e.g. hash passwords).
8. Output more than HTML: images, PDF files, JSON, XML.

**What is a PHP file?** A file with the **`.php`** extension. It can contain **text, HTML, CSS, JavaScript and PHP code**. The PHP code is **executed on the server**, and the result is returned to the browser as **plain HTML**.

## 2. Syntax

PHP code goes between `<?php` and `?>`, and can be mixed freely with HTML. Statements end with `;`.

```php
<!DOCTYPE html>
<html>
<body>
  <h1>My first PHP page</h1>
  <?php
    echo "Hello World!";          // echo outputs text/HTML
    print "<p>print works too</p>";
    # this is also a comment
    /* and this is a
       multi-line comment */
  ?>
</body>
</html>
```

**What the browser receives** (View Source shows no PHP at all):

```html
<h1>My first PHP page</h1>
Hello World!<p>print works too</p>
```

`echo` can output several strings separated by commas and has no return value. `print` outputs one and returns 1. Keywords and function names are **not** case-sensitive (`ECHO` works), but **variable names are**.

## 3. Variables

```php
<?php
$name = "Ama";
$age = 20;
$cwa = 71.5;
$isStudent = true;
$courses = array("ITW 205", "Calculus");      // or ["ITW 205", "Calculus"]

echo "My name is $name and I am $age years old.";   // variables work inside "double quotes"
echo 'Single quotes print $name literally.';
echo "Total: " . ($age + 5);                         // . joins (concatenates) strings
?>
```

:::formal Rules for PHP variables
1. A variable **starts with the `$` sign**, followed by its name.
2. The name must **start with a letter or the underscore** character.
3. The name **cannot start with a number**.
4. The name can contain only **letters, numbers and underscores** (A–z, 0–9, `_`).
5. Names are **case-sensitive**: `$age` and `$AGE` are different.

PHP is **loosely typed**: there's no type declaration. A variable is created when you first assign to it, and its type follows its value. Types: string, integer, float, boolean, array, object, NULL.
:::

## 4. Variable scope

| Scope | Meaning |
|---|---|
| **Local** | declared **inside a function**, so it can only be used inside that function |
| **Global** | declared **outside any function**, so it can only be used outside functions, unless a function uses the `global` keyword (or `$GLOBALS['x']`) |
| **Static** | a local variable declared with `static` keeps its value between calls instead of being reset |

```php
<?php
$x = 5;                    // global

function test() {
    $y = 10;               // local
    global $x;             // without this line, $x is undefined here
    echo $x + $y;          // 15
}
test();
echo $y;                   // error/warning: $y doesn't exist outside test()

function counter() {
    static $count = 0;     // kept between calls
    $count++;
    echo $count;
}
counter(); counter(); counter();   // prints 1 2 3 (without static: 1 1 1)
?>
```

**Superglobals** are built-in variables available everywhere: `$_GET`, `$_POST`, `$_REQUEST`, `$_SESSION`, `$_COOKIE`, `$_FILES`, `$_SERVER`, `$GLOBALS`.

## 5. Operators, decisions, loops, functions, arrays

Mostly like JavaScript: `+ - * / % **`, `==` / `===`, `!=`, `&&` / `and`, `||` / `or`, `.` to join strings, `.=` to append.

```php
<?php
$score = 73;
if ($score >= 80) {
    $grade = "A";
} elseif ($score >= 70) {
    $grade = "B";
} else {
    $grade = "C";
}

for ($i = 1; $i <= 3; $i++) {
    echo "Line $i<br>";
}

$fruits = ["Mango", "Orange", "Pawpaw"];          // indexed array
foreach ($fruits as $f) {
    echo "<li>$f</li>";
}
echo count($fruits);                               // 3

$ages = ["Ama" => 20, "Kofi" => 22];               // associative array (key => value)
foreach ($ages as $name => $age) {
    echo "$name is $age<br>";
}

function add($a, $b = 0) {                         // default parameter
    return $a + $b;
}
echo add(2, 3);
?>
```

Useful functions: `strlen()`, `strtoupper()`, `str_replace()`, `date("Y-m-d")`, `count()`, `sort()`, `isset()`, `empty()`, `htmlspecialchars()`.

## 6. include and require

`include` and `require` copy the contents of **another PHP file** into this one before it runs. This is how every page of a site shares the **same header, menu and footer**: change `footer.php` once and every page updates.

| | `include 'file.php';` | `require 'file.php';` |
|---|---|---|
| If the file is **missing** | produces a **warning** (`E_WARNING`), and **the script continues** | produces a **fatal error** (`E_COMPILE_ERROR`), and **the script stops** |
| Use when | the file is optional (an advert, a footer) | the page can't work without it (database connection, configuration) |

`include_once` and `require_once` do the same but never include the same file twice.

**Exam example: add a footer.** First create `footer.php`:

```php
<?php
echo "<p>Copyright &copy; 1999-" . date("Y") . " MyWebsite.com</p>";
?>
```

Then include it in the page:

```php
<html>
<body>

<h1>Welcome to my home page!</h1>
<p>This is nice</p>
<p>Click on me</p>
<?php include 'footer.php'; ?>

</body>
</html>
```

## 7. Handling a form

```html
<!-- form.html -->
<form action="welcome.php" method="post">
  Name: <input type="text" name="name">
  Email: <input type="email" name="email">
  <input type="submit">
</form>
```

```php
<!-- welcome.php -->
<?php
$name = htmlspecialchars($_POST["name"]);    // stops users injecting HTML/JS (XSS)
$email = $_POST["email"];
if (empty($name)) {
    echo "Name is required";
} else {
    echo "Welcome $name! We'll write to $email.";
}
?>
```

The `name` attribute of each input becomes the key in `$_POST` (or `$_GET` if `method="get"`).

**Sessions** remember a user across pages (e.g. after login): `session_start(); $_SESSION["user"] = "Ama";`.

:::exam Exam corner
From the WIUC ITW 205 paper (Aug 2021), Question Three:
- *"State 5 things PHP can do."* See the list in section 1.
- *"What is a PHP file?"* A `.php` file that can contain text, HTML, CSS, JavaScript and PHP code. It is executed on the server and returned to the browser as plain HTML.
- *"State and explain the rules for declaring PHP variables."* Starts with `$`, then a letter or underscore, no leading digit, only alphanumerics and `_`, case-sensitive.
- *"State and explain the different variable scopes of PHP."* Local, global (the `global` keyword), static.
- *"Explain include and require, and include a footer."* The table in section 6, and `<?php include 'footer.php'; ?>` before `</body>`.
:::

:::tip One-minute summary
- PHP runs **on the server**, and the browser only sees the HTML it outputs. Files end in `.php`. Run them via XAMPP at `localhost`.
- `<?php ... ?>`, `echo`, `;`, `.` joins strings.
- Variables: `$name`, start with a letter or `_`, case-sensitive, loosely typed.
- Scope: local, global (`global $x`), static.
- `include` = warning and continue. `require` = fatal error and stop.
- Forms: `$_POST["fieldname"]` / `$_GET[...]`.
:::

# Variables, Data Types & Operators

:::hook A program that remembers
A mobile money app has to remember your balance, take the amount you type in, subtract a fee, and show the new balance. Remembering is done with **variables**, taking what you type with **input()**, and the arithmetic with **operators**. By the end of this lesson you'll build a small MoMo fee calculator.
:::

## 1. Variables

:::plain In simple words
A variable is a **labelled box** that holds a value. `balance = 250` puts 250 in a box labelled `balance`. Later you can look inside it (`print(balance)`) or put something new in it (`balance = 300`).
:::

The `=` sign means **"store"** (assignment), not "equals" as in maths. `x = x + 1` is nonsense in maths, but in Python it means "take the value of x, add 1, and store the result back in x".

:::playground python
balance = 250
print(balance)
balance = balance - 40     # spend 40
print(balance)
balance += 100             # shortcut for balance = balance + 100
print(balance)
a, b, c = 1, 2, 3          # several variables in one line
print(a, b, c)
:::

:::formal Naming rules
- Names may contain **letters, digits and underscores** only, and must **not start with a digit**: `score1` ✓, `1score` ✗, `my-score` ✗.
- Names are **case-sensitive**: `Age` and `age` are different variables.
- You can't use a **keyword** (a reserved word) such as `if`, `for`, `class`, `True`, `None`, `def`, `return`, `import`.
- Convention (PEP 8): use `snake_case` for variables, e.g. `student_name`, `total_marks`.
:::

## 2. Data types

Every value has a **type**. Python works out the type by itself (**dynamic typing**). `type(x)` tells you what it is.

| Type | Name | Examples |
|---|---|---|
| `int` | Integer (whole number) | `25`, `-3`, `0` |
| `float` | Decimal number | `3.14`, `-0.5`, `2.0` |
| `str` | String (text) | `"Kumasi"`, `'A'`, `"123"` |
| `bool` | Boolean (truth value) | `True`, `False` |
| `NoneType` | Nothing / no value | `None` |

:::playground python
print(type(25))
print(type(2.5))
print(type("25"))
print(type(True))
is_published = True
print(type(is_published))
:::

## 3. Input and type conversion

`input()` shows a prompt and waits for the user to type. **It always returns a string**, even when the user types a number. To do maths, convert it with `int()` or `float()`.

:::playground python
name = input("What is your name? ")
year = input("Birth year: ")
age = 2026 - int(year)          # int() turns "2005" into 2005
print("Hi", name, "- you are about", age)
---inputs---
Yaw
2005
:::

Try removing `int( )` around `year` and run it. You get `TypeError: unsupported operand type(s) for -: 'int' and 'str'`: you can't subtract text from a number.

| Function | Converts to | Example | Result |
|---|---|---|---|
| `int()` | integer | `int("42")`, `int(3.9)` | `42`, `3` (cuts off, doesn't round) |
| `float()` | decimal | `float("2.5")`, `float(7)` | `2.5`, `7.0` |
| `str()` | text | `str(100)` | `"100"` |
| `bool()` | True/False | `bool(0)`, `bool("hi")` | `False`, `True` |

## 4. Operators

### Arithmetic

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` | add | `7 + 2` | `9` |
| `-` | subtract | `7 - 2` | `5` |
| `*` | multiply | `7 * 2` | `14` |
| `/` | divide (always gives a float) | `7 / 2` | `3.5` |
| `//` | floor division (whole part) | `7 // 2` | `3` |
| `%` | modulus (**remainder**) | `7 % 2` | `1` |
| `**` | power | `10 ** 3` | `1000` |

:::playground python
print(7 / 2, 7 // 2, 7 % 2, 10 ** 3)
print(17 % 5)        # remainder of 17 / 5
print(20 % 2 == 0)   # is 20 even?
print(2 + 3 * 4)     # * before +
print((2 + 3) * 4)
:::

**Order of operations:** brackets → `**` → `*` `/` `//` `%` → `+` `-` (left to right for the same level). Just like BODMAS.

### Comparison (the answer is always `True` or `False`)

`==` equal to, `!=` not equal to, `>` greater than, `<` less than, `>=` greater than or equal to, `<=` less than or equal to.

:::warning = vs ==
`x = 5` **stores** 5 in x. `x == 5` **asks** "is x equal to 5?" and gives True or False. Using `=` inside an `if` is a SyntaxError.
:::

### Logical

| Operator | True when… | Example |
|---|---|---|
| `and` | **both** sides are True | `age >= 18 and has_licence` |
| `or` | **at least one** side is True | `day == "Sat" or day == "Sun"` |
| `not` | flips True ↔ False | `not is_raining` |

(Python uses the **words** `and`, `or`, `not`, not `&&`, `||`, `!` as in C or Java.)

### Assignment shortcuts and membership

`x += 3` means `x = x + 3`. Likewise `-=`, `*=`, `/=`, `//=`, `%=`, `**=`.
`in` checks membership: `"a" in "banana"` → `True`.

## 5. Strings and f-strings

Join strings with `+`, repeat with `*`. The neatest way to mix text and values is an **f-string**: put `f` before the quote and variables inside `{ }`.

:::playground python
first = "kwame"
last = "mensah"
full = first + " " + last
print(full.title())          # capitalises each word
print(full.upper(), len(full))
print("-" * 20)
price = 12.5
qty = 3
print(f"{qty} items cost GHS {price * qty:.2f}")   # :.2f = 2 decimal places
:::

:::example Worked example: MoMo fee calculator
**Task:** read an amount, charge a 1% fee, and show the fee and the total.

```python
amount = float(input("Amount to send (GHS): "))
fee = amount * 0.01
total = amount + fee
print(f"Fee: GHS {fee:.2f}")
print(f"Total deducted: GHS {total:.2f}")
```
Step by step: `input()` gives the text `"500"` → `float()` makes it `500.0` → fee is `5.0` → total `505.0` → `:.2f` prints `505.00`. Run it below and try other amounts.
:::

:::playground python
amount = float(input("Amount to send (GHS): "))
fee = amount * 0.01
total = amount + fee
print(f"Fee: GHS {fee:.2f}")
print(f"Total deducted: GHS {total:.2f}")
---inputs---
500
:::

:::exam Exam corner
- *"What is the data type of `status` after `status = "Adult"`?"* **String**. Quotes mean `str`.
- *"What happens if you remove `int()` from `age = current_year - int(birth_year)`?"* A **runtime error (TypeError)**, because `input()` returns a string.
- *"What is `10 ** 3`?"* **1000**. *"`17 // 5` and `17 % 5`?"* **3** and **2**.
- *"Which operator gives the remainder?"* `%`. *"Which keyword is AND?"* `and` (not `&&`).
- *"Which of these is a valid variable name?"* Check: no leading digit, no spaces or hyphens, not a keyword.
- *"Explain two comparison operators."* e.g. `==` checks equality, `>=` checks greater than or equal. Both return a Boolean.
:::

:::tip One-minute summary
- `=` stores a value. Variable names: letters/digits/_, no leading digit, case-sensitive.
- Types: `int`, `float`, `str`, `bool`, `None`. `type()` shows the type.
- `input()` **always returns a string**: convert with `int()` / `float()`.
- `/` gives a float, `//` the whole part, `%` the remainder, `**` the power.
- f-strings: `f"Total: {total:.2f}"`.
:::

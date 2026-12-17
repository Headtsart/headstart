# Functions & Modules

:::hook Write it once, use it everywhere
A school's grading program converts scores to grades in the report cards, the transcript, the parents' SMS and the head teacher's summary. If the grading code is copied into four places and the grade boundaries change, someone has to find and fix all four, and they'll miss one.

A **function** is a named, reusable block of code. Write the grading rule **once**, call it from anywhere, and fix it in one place.
:::

## 1. Defining and calling a function

```python
def greet(name):              # define: def, name, parameters, colon
    print(f"Hello, {name}!")  # the body is indented

greet("Ama")                  # call it
greet("Kofi")
```

Defining a function **doesn't run it**. The body runs only when you **call** it by name with brackets.

:::formal Parts of a function
| Part | In `def area(length, width): return length * width` |
|---|---|
| Keyword | `def` |
| Function name | `area` (snake_case, a verb is good) |
| **Parameters** | `length`, `width`: the variables listed in the definition |
| Body | the indented block |
| **Return value** | `length * width`, sent back to the caller |
| **Arguments** | the actual values passed in a call, e.g. `area(12, 8)` → 12 and 8 |
:::

**Parameters vs arguments:** a *parameter* is the placeholder name in the definition. An *argument* is the real value you pass when calling. In `def greet(name)`, `name` is the parameter. In `greet("Ama")`, `"Ama"` is the argument.

## 2. return

`return` sends a value **back** to whoever called the function, and ends the function immediately. Then you can store it, print it, or use it in a calculation.

:::playground python
def grade(score):
    if score >= 80:
        return "A"
    elif score >= 70:
        return "B"
    elif score >= 60:
        return "C"
    elif score >= 50:
        return "D"
    return "F"

for s in [85, 72, 49]:
    print(s, grade(s))

def say_hi():
    print("hi")

result = say_hi()
print("say_hi returned:", result)
:::

:::warning print is not return
A function with **no `return`** (or a bare `return`) gives back **`None`**. `print` only shows a value on the screen, and the caller can't use it. If you need the answer for further work, `return` it.
:::

A function can return several values as a **tuple**, which you can unpack:

```python
def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([4, 9, 1])
```

## 3. Kinds of arguments

| Kind | Example | Meaning |
|---|---|---|
| **Positional** | `area(12, 8)` | matched to parameters **by position** |
| **Keyword** | `area(width=8, length=12)` | matched **by name**, so the order doesn't matter |
| **Default** parameter | `def power(x, n=2):` | `n` is 2 unless the caller gives another value |
| `*args` | `def total(*nums):` | any number of positional arguments, as a tuple |
| `**kwargs` | `def info(**data):` | any number of keyword arguments, as a dictionary |

:::playground python
def make_receipt(item, price, qty=1, currency="GHS"):
    return f"{qty} x {item} = {currency} {price * qty:.2f}"

print(make_receipt("Bread", 15))                    # default qty and currency
print(make_receipt("Milo", 32.5, 3))                # positional
print(make_receipt(qty=2, item="Eggs", price=2.5))  # keyword: any order

def total(*nums):
    return sum(nums)
print(total(1, 2, 3, 4))
:::

Rule: in a definition, parameters with defaults must come **after** those without. In a call, positional arguments come **before** keyword ones.

## 4. Scope: local and global variables

A variable created **inside** a function is **local**: it exists only while the function runs, and the rest of the program can't see it. A variable created outside any function is **global**.

:::playground python
rate = 0.15                  # global

def add_vat(price):
    vat = price * rate       # vat is local; reading the global rate is fine
    return price + vat

print(add_vat(100))
print(vat)                   # NameError: vat only existed inside the function
:::

To **change** a global from inside a function you'd need `global rate`, but it's usually better to pass values in and `return` results.

## 5. Docstrings and lambda

```python
def bmi(weight, height):
    """Return the body-mass index. weight in kg, height in m."""
    return weight / height ** 2
```

The docstring is what `help(bmi)` shows. A **lambda** is a tiny one-line nameless function: `square = lambda x: x * x`. You'll mostly see it as a `key=` for sorting: `sorted(students, key=lambda s: s["score"])`.

## 6. Modules and packages

A **module** is simply a `.py` file of code (functions, classes, variables) that another program can **import**.

| Statement | Then you write |
|---|---|
| `import math` | `math.sqrt(16)` |
| `from math import sqrt, pi` | `sqrt(16)` |
| `import math as m` | `m.sqrt(16)` |
| `from random import randint` | `randint(1, 6)` |

:::playground python
import math
from random import randint
import datetime

print(math.sqrt(144), math.pi, math.ceil(4.1), math.floor(4.9))
print("Dice:", randint(1, 6))
print("Today is", datetime.date.today())
:::

- **Your own module:** save `def`s in `entities.py`, then `from entities import Animal` in your main program (same folder).
- A **package** is a **folder** of modules. Traditionally it contains an `__init__.py` file, which marks the folder as a package and runs when it's imported.
- The **Python Standard Library** comes **built in** with Python: `math`, `random`, `datetime`, `os`, `csv`, `json`, `sqlite3`… You just import them.
- **PyPI** (the Python Package Index, pypi.org) is an online store of over 500,000 **third-party** packages written by others: `numpy`, `pandas`, `requests`, `django`. You install them first with `pip install pandas`.
- `if __name__ == "__main__":` runs code **only when the file is run directly**, not when it's imported.

:::example Worked example: utility functions
```python
def is_even(n):
    return n % 2 == 0

def average(nums):
    if not nums:
        return 0
    return sum(nums) / len(nums)

def to_celsius(f):
    return (f - 32) * 5 / 9

print(is_even(10), average([70, 80, 90]), round(to_celsius(98.6), 1))
```
Output: `True 80.0 37.0`. Each function does **one** job, has a clear name, and returns its answer.
:::

:::real Why functions matter (modular programming)
- **Reuse**: write once, call many times. No copy-paste.
- **Readability**: `calculate_tax(salary)` says what it does, while 15 lines of maths don't.
- **Easier testing and debugging**: test each small piece on its own.
- **Teamwork**: different people write different functions or modules.
- **Maintenance**: change the rule in one place.

Marking schemes reward a program split into well-named functions that each do one thing, with parameters and return values instead of global variables.
:::

:::exam Exam corner
- *"What does a function return if it has no return statement?"* **None**.
- *"Distinguish parameters and arguments."* Parameters are named in the definition. Arguments are the values passed in the call.
- *"What are keyword arguments?"* Arguments passed as `name=value`, so their position doesn't matter.
- *"Import only randint from random."* `from random import randint`.
- *"Difference between the Standard Library and PyPI?"* Standard Library: ships with Python, no installation. PyPI: online repository of third-party packages installed with `pip`.
- *"What file makes a directory a package?"* `__init__.py`.
- *"The Animal class is in a module named entities. Name the file and import it."* File **`entities.py`**, and `from entities import Animal`.
- *"Explain why programs are broken into functions."* See the list above: reuse, readability, testing, maintenance.
:::

:::tip One-minute summary
- `def name(params):` + indented body. Call it with `name(args)`.
- `return` sends back a value. No return → `None`.
- Positional, keyword (`x=1`), default (`def f(n=2)`), `*args`, `**kwargs`.
- Variables made inside a function are **local**.
- Module = `.py` file. Package = folder of modules (`__init__.py`). `import x`, `from x import y`.
- Standard Library is built in. PyPI packages need `pip install`.
:::

# File Handling: Text, CSV & JSON

:::hook Data that survives
Everything in a variable disappears the moment the program ends. A shop's sales, a register of students, a game's high score: all lost when the laptop goes off. To keep data you must **save it to a file**, and to use data that someone else collected (an Excel export, a government dataset) you must **read a file**.

Python makes both a few lines long. (The code boxes on this page have their own small pretend disk, so you can create and read files right here. They vanish when the program ends.)
:::

## 1. Opening a file

:::formal open() and modes
`f = open("filename", mode)` returns a **file object**.

| Mode | Meaning | If the file doesn't exist |
|---|---|---|
| `"r"` | **read** (the default) | `FileNotFoundError` |
| `"w"` | **write**: wipes the file first | creates it |
| `"a"` | **append**: adds to the end | creates it |
| `"x"` | create: fails if the file already exists | creates it |
| `"r+"` | read and write | error |
| add `"b"` | binary (images, PDFs): `"rb"`, `"wb"` | |
:::

:::warning "w" destroys
Opening an existing file with `"w"` **erases everything in it**. Use `"a"` to add to it.
:::

## 2. with: the safe way

A file must be **closed** after use (`f.close()`), or data may not be saved. The `with` statement closes it **automatically**, even if an error happens. Always use it.

```python
with open("notes.txt", "w") as f:
    f.write("First line\n")
# here the file is already closed
```

## 3. Writing and reading text

| To | Use |
|---|---|
| write a string | `f.write(text)`: it does **not** add a newline, so put `\n` yourself |
| write many lines | `f.writelines(list_of_strings)` |
| read everything as one string | `f.read()` |
| read one line | `f.readline()` |
| read all lines into a list | `f.readlines()` |
| go line by line (best for big files) | `for line in f:` |

:::playground python
with open("shopping.txt", "w") as f:
    f.write("rice\n")
    f.write("oil\n")

with open("shopping.txt", "a") as f:      # append, don't erase
    f.write("sugar\n")

with open("shopping.txt") as f:           # "r" is the default
    print(repr(f.read()))                  # repr shows the hidden \n characters

with open("shopping.txt") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())        # strip() removes the \n
:::

`enumerate()` gives you a counter alongside each item, which is handy in any loop.

## 4. CSV files

**CSV** (comma-separated values) is a plain-text table: one row per line, commas between columns. Excel and Google Sheets can save and open it. Use the built-in `csv` module rather than splitting on commas yourself, because it correctly handles quotes and commas inside values.

:::playground python
import csv

rows = [
    ["name", "programme", "score"],
    ["Ama", "IT", 78],
    ["Kofi", "CS", 45],
    ["Esi", "IT", 91],
]
with open("results.csv", "w", newline="") as f:
    csv.writer(f).writerows(rows)

print(open("results.csv").read())

# Reading: DictReader turns each row into a dictionary using the header line
with open("results.csv", newline="") as f:
    reader = csv.DictReader(f)
    total = 0
    count = 0
    for row in reader:
        score = int(row["score"])       # CSV values are always strings
        total += score
        count += 1
        print(row["name"], "passed" if score >= 50 else "failed")
print("Average:", total / count)
:::

:::tip
Everything read from a CSV file is a **string**. Convert numbers with `int()` or `float()` before doing maths.
:::

## 5. JSON files

**JSON** (JavaScript Object Notation) stores nested data (dictionaries and lists) as text. It is the format used by web APIs, app settings files and NoSQL databases. Python's `json` module converts both ways:

| Function | Converts |
|---|---|
| `json.dump(obj, file)` | Python object → JSON **file** |
| `json.load(file)` | JSON **file** → Python object |
| `json.dumps(obj)` | Python object → JSON **string** |
| `json.loads(text)` | JSON **string** → Python object |

(The `s` means **s**tring.)

:::playground python
import json

library = {
    "name": "Campus Library",
    "books": [
        {"title": "Python Crash Course", "available": True},
        {"title": "Automate the Boring Stuff", "available": False},
    ],
}
with open("library.json", "w") as f:
    json.dump(library, f, indent=2)

print(open("library.json").read())

with open("library.json") as f:
    data = json.load(f)
for book in data["books"]:
    print(book["title"], "-", "on shelf" if book["available"] else "borrowed")
:::

Note how Python's `True` becomes JSON's `true`, and `None` becomes `null`.

## 6. Files and folders: os and pathlib

```python
import os
os.path.exists("data.csv")      # True/False
os.listdir(".")                  # files in the current folder
os.remove("old.txt")             # delete a file
```

:::example Worked example: process a CSV dataset
**Task:** a file `sales.csv` has columns `item,qty,price`. Print the total value of each item and the grand total.

```python
import csv
grand = 0
with open("sales.csv", newline="") as f:
    for row in csv.DictReader(f):
        value = int(row["qty"]) * float(row["price"])
        grand += value
        print(f'{row["item"]:<10} {value:>8.2f}')
print(f"{'TOTAL':<10} {grand:>8.2f}")
```
`:<10` pads to 10 characters, left-aligned. `:>8.2f` right-aligns in 8 characters with 2 decimals. Together they make tidy columns.
:::

:::exam Exam corner
- *"Explain the file modes r, w and a."* **Learn the "file doesn't exist" behaviour.**
- *"Why is `with` preferred?"* It closes the file automatically, even when an error occurs.
- *"Difference between read(), readline() and readlines()?"*
- *"Write a program that counts the lines / words in a text file."* `len(f.readlines())`, and `len(f.read().split())`.
- *"Difference between json.dump and json.dumps?"* File vs string.
:::

:::tip One-minute summary
- `with open(name, mode) as f:` closes the file automatically.
- `"r"` read, `"w"` write (**erases**), `"a"` append.
- `write()` doesn't add `\n`. Use `strip()` when reading lines.
- CSV: `csv.writer`, `csv.reader`, `csv.DictReader`. Values come back as strings.
- JSON: `json.dump` / `json.load` (files), `dumps` / `loads` (strings).
:::

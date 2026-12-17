# Lists, Tuples & Strings

:::hook One name, many values
A class has 60 students. You could make 60 variables, `mark1`, `mark2`, … `mark60`, and write 60 lines to add them up. Or you could keep all 60 marks in **one list** and add them with one line: `sum(marks)`.

Lists are the most used data structure in Python. Tuples are their read-only cousins, and strings behave like lists of characters.
:::

## 1. Lists

:::plain In simple words
A list is an **ordered** collection of items in square brackets, separated by commas. It can grow, shrink and change (**mutable**), and it can hold any types, even mixed.
:::

```python
marks = [72, 65, 88, 54]
names = ["Ama", "Kofi", "Esi"]
mixed = ["Accra", 2026, 3.5, True]
empty = []
```

### Indexing

Each item has a position number, its **index**, which **starts at 0**. Negative indexes count from the end.

| Item | `"Ama"` | `"Kofi"` | `"Esi"` | `"Yaw"` |
|---|---|---|---|---|
| Index | 0 | 1 | 2 | 3 |
| Negative index | -4 | -3 | -2 | -1 |

<figure class="figure figure-diagram"><img src="images/python/list-index.svg" alt="Five boxes holding Ama, Kofi, Esi, Yaw and Akos, numbered 0 to 4 above and -5 to -1 below, with names[1:3] bracketing Kofi and Esi" loading="lazy"><figcaption><strong>Indexes and slices.</strong> Counting starts at 0, and negative indexes count from the end.</figcaption></figure>

### Slicing

`list[start:stop]` gives a **new list** from `start` up to but **not including** `stop` (the same rule as `range`). `list[start:stop:step]` adds a step.

:::playground python
names = ["Ama", "Kofi", "Esi", "Yaw", "Akos"]
print(names[0], names[2], names[-1])
print(names[1:3])     # items 1 and 2
print(names[:2])      # from the start up to (not incl.) 2
print(names[2:])      # from 2 to the end
print(names[::2])     # every second item
print(names[::-1])    # reversed
print(len(names))
:::

Asking for an index that doesn't exist, like `names[10]`, gives `IndexError: list index out of range`.

## 2. Changing a list

| Method / statement | What it does | Example |
|---|---|---|
| `append(x)` | adds x **at the end** | `names.append("Kwesi")` |
| `insert(i, x)` | adds x **at position i**, shifting the rest right | `names.insert(0, "Adjoa")` |
| `extend(list2)` | adds every item of another list | `names.extend(["A", "B"])` |
| `remove(x)` | removes the **first** item equal to x | `names.remove("Esi")` |
| `pop()` / `pop(i)` | removes **and returns** the last item / item i | `last = names.pop()` |
| `del lst[i]` | deletes item i | `del names[0]` |
| `lst[i] = x` | replaces item i | `names[1] = "Kojo"` |
| `sort()` / `reverse()` | sorts / reverses **in place** | `marks.sort()` |
| `index(x)` / `count(x)` | position of x / how many times x appears | `marks.index(88)` |

:::playground python
marks = [72, 65, 88, 54]
marks.append(91)
print("after append:", marks)
marks.insert(1, 40)
print("after insert:", marks)
marks.remove(65)
print("after remove:", marks)
top = marks.pop()
print("popped", top, "->", marks)
marks.sort()
print("sorted:", marks)
print("total", sum(marks), "| highest", max(marks), "| lowest", min(marks))
print("average", round(sum(marks) / len(marks), 1))
print(88 in marks)
:::

:::example Worked example: process a list of marks
**Task:** count how many students passed (≥ 50) and build a list of the passing marks.

```python
marks = [72, 45, 88, 54, 39, 61]
passed = []
for m in marks:
    if m >= 50:
        passed.append(m)
print(len(passed), "passed:", passed)
```
Output: `4 passed: [72, 88, 54, 61]`. The pattern **"start with an empty list, loop, append"** is one of the most common in all programming.
:::

**Nested lists** are lists inside lists, which is how a table or matrix is stored: `grid = [[1, 2], [3, 4]]`, and `grid[1][0]` is `3` (row 1, column 0).

## 3. Tuples

A tuple is like a list but **immutable**: once created, its items can't be changed, added or removed. It uses round brackets.

```python
point = (5, 3)
days = ("Mon", "Tue", "Wed")
single = (7,)        # a one-item tuple needs the comma
```

Why use one? For data that **shouldn't change** (coordinates, the days of the week, a date). They're a little faster, and a tuple can be a dictionary key while a list can't.

:::playground python
point = (5, 3)
print(point[0])
point[0] = 10        # try it: tuples can't be changed
:::

### Unpacking

**Unpacking** assigns each item of a tuple (or list) to its own variable in one line:

:::playground python
student = ("Kofi", 21, "IT")
name, age, course = student
print(name, age, course)

a, b = 1, 2
a, b = b, a          # swap two variables, Python-style
print(a, b)
:::

The number of variables must match the number of items, or you get a `ValueError`.

## 4. Strings are sequences too

A string can be indexed and sliced like a list, but it's **immutable** like a tuple.

| Method | Returns | `"hello world"` gives |
|---|---|---|
| `upper()` / `lower()` | all capitals / all small | `"HELLO WORLD"` |
| `title()` | first letter of **each word** capitalised | `"Hello World"` |
| `capitalize()` | only the first letter of the string capitalised | `"Hello world"` |
| `strip()` | removes spaces at both ends | |
| `replace(a, b)` | every a replaced by b | `replace("o", "0")` → `"hell0 w0rld"` |
| `split(sep)` | a **list** of pieces | `split()` → `["hello", "world"]` |
| `sep.join(list)` | joins a list into one string | `"-".join(["a", "b"])` → `"a-b"` |
| `find(x)` | index of x, or -1 | `find("w")` → `6` |
| `startswith` / `endswith` | True/False | |

:::playground python
msg = "  python is FUN  "
print(msg.strip().title())
email = "kofi.mensah@gmail.com"
user, domain = email.split("@")
print(user, "|", domain)
print(email[:4], email[-3:])
print("@" in email, email.count("m"))
words = ["Data", "is", "power"]
print(" ".join(words))
:::

String methods **return a new string**. They don't change the original. `name.upper()` on its own does nothing useful: write `name = name.upper()`.

:::exam Exam corner
- *"Which data structure is immutable?"* **Tuple** (and string). Lists and dictionaries are mutable.
- *"Describe append() and insert()."* `append(x)` adds x to the **end**. `insert(i, x)` adds x **at index i** and shifts the later items along.
- *"What is unpacking? Give an example with a tuple."* `name, age = ("Ama", 20)` assigns each item to its own variable.
- *"What does message.title() do?"* Returns a new string with the first letter of every word in capitals and the rest in lower case.
- *"Give the output of `x[1:4]`, `x[-1]`, `x[::-1]`."* Count from 0, and the stop is excluded.
- *"Which operator checks whether a character is in a string?"* `in`.
:::

:::tip One-minute summary
- List `[ ]`: ordered and **mutable**. Tuple `( )`: ordered and **immutable**.
- Index from **0**. `-1` is the last item. Slice `[start:stop:step]` excludes `stop`.
- `append` adds at the end, `insert(i, x)` at a position. `pop` removes and returns. `remove` deletes by value.
- Unpacking: `a, b, c = my_tuple`.
- Strings: `upper`, `lower`, `title`, `strip`, `split`, `join`, `replace`. They return **new** strings.
:::

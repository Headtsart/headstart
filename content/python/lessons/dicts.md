# Dictionaries, Sets & Comprehensions

:::hook Look things up by name, not by number
Your student record has a name, an index number, a programme and a CWA. In a list you'd have to remember that the CWA is "item 3". In a **dictionary** you just ask for `student["cwa"]`.

Dictionaries are how Python stores records, settings, and anything you'd look up by a label. And JSON, the format almost every web API uses, is basically Python dictionaries written as text.
:::

## 1. Dictionaries

:::plain In simple words
A dictionary stores **key: value** pairs inside curly brackets. You look up a value by its **key**, like looking up a word in a real dictionary to find its meaning.
:::

```python
student = {
    "name": "Akosua Boateng",
    "index": "4021523",
    "programme": "IT",
    "cwa": 71.4,
}
```

:::formal Rules for keys
- Keys must be **unique**. Assigning to an existing key **replaces** its value.
- Keys must be **immutable**: strings, numbers or tuples (not lists).
- Values can be **anything**, including lists or other dictionaries.
- Dictionaries keep insertion order (Python 3.7+), but you access items **by key, not by position**. There is no `student[0]`.
:::

:::playground python
student = {"name": "Akosua", "programme": "IT", "cwa": 71.4}
print(student["name"])
student["cwa"] = 73.0           # change a value
student["level"] = 200          # add a new key
del student["programme"]        # remove a key
print(student)
print(len(student), "keys")
print("cwa" in student)         # checks the KEYS
:::

## 2. [] versus get()

| | `d["key"]` | `d.get("key")` | `d.get("key", default)` |
|---|---|---|---|
| Key exists | its value | its value | its value |
| Key missing | **KeyError** (crash) | `None` | `default` |

:::playground python
prices = {"rice": 450, "oil": 120}
print(prices.get("sugar"))          # None, no crash
print(prices.get("sugar", 0))       # 0
print(prices["sugar"])              # KeyError
:::

Use `get()` when a key might be missing, and `[]` when it must be there (a missing key is then a real bug you want to see).

## 3. Looping over a dictionary

| Loop | Gives you |
|---|---|
| `for k in d:` or `for k in d.keys():` | each key |
| `for v in d.values():` | each value |
| `for k, v in d.items():` | each key **and** value (unpacked from a tuple) |

:::playground python
stock = {"rice": 12, "oil": 0, "sugar": 30}
for item, qty in stock.items():
    status = "OUT OF STOCK" if qty == 0 else f"{qty} left"
    print(f"{item:<6} {status}")
print("Total units:", sum(stock.values()))
:::

(`A if condition else B` is a one-line if, called a **conditional expression**.)

:::example Worked example: a list of dictionaries (student records system)
A list of dictionaries is how you store a **table**: each dictionary is a row.

```python
students = [
    {"name": "Ama",  "score": 78},
    {"name": "Kofi", "score": 45},
    {"name": "Esi",  "score": 91},
]
for s in students:
    print(s["name"])
```
The loop variable `s` is one whole dictionary each time round, so `s["name"]` picks out the name. Extend it below to print who passed and the class average.
:::

:::playground python
students = [
    {"name": "Ama",  "score": 78},
    {"name": "Kofi", "score": 45},
    {"name": "Esi",  "score": 91},
]
for s in students:
    result = "pass" if s["score"] >= 50 else "fail"
    print(f'{s["name"]}: {s["score"]} ({result})')

average = sum(s["score"] for s in students) / len(students)
print(f"Class average: {average:.1f}")
best = max(students, key=lambda s: s["score"])   # key= says "compare by score"
print("Top student:", best["name"])
:::

**Counting with a dictionary** is a classic exam task:

:::playground python
text = "the cat and the dog and the bird"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)
:::

## 4. Sets

A **set** is an **unordered** collection of **unique** items in `{ }`. Duplicates disappear automatically. You can't index a set, but checking `x in s` is very fast.

:::playground python
visitors = ["Ama", "Kofi", "Ama", "Esi", "Kofi"]
unique = set(visitors)
print(unique, len(unique))

it = {"Ama", "Kofi", "Esi"}
maths = {"Kofi", "Yaw"}
print(it | maths)    # union: in either
print(it & maths)    # intersection: in both
print(it - maths)    # difference: in it but not maths
:::

`empty = set()`. Note that `{}` makes an empty **dictionary**, not a set.

## 5. Comprehensions

A **comprehension** builds a list (or dict or set) from a loop in **one line**:

```python
[expression for item in sequence if condition]
```

:::playground python
nums = [1, 2, 3, 4, 5, 6]
squares = [n ** 2 for n in nums]
evens = [n for n in nums if n % 2 == 0]
print(squares, evens)

names = ["ama", "kofi", "esi"]
print([n.title() for n in names])

lengths = {n: len(n) for n in names}       # dictionary comprehension
print(lengths)
:::

These two are identical:

| Loop | Comprehension |
|---|---|
| `evens = []`<br>`for n in nums:`<br>&nbsp;&nbsp;&nbsp;&nbsp;`if n % 2 == 0:`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`evens.append(n)` | `evens = [n for n in nums if n % 2 == 0]` |

## 6. Which structure when?

| Structure | Brackets | Ordered? | Changeable? | Duplicates? | Use it for |
|---|---|---|---|---|---|
| List | `[ ]` | yes | yes | yes | a sequence of items |
| Tuple | `( )` | yes | **no** | yes | fixed data, records that mustn't change |
| Dictionary | `{k: v}` | by insertion | yes | keys **unique** | lookup by name |
| Set | `{ }` | **no** | yes | **no** | uniqueness, membership tests |

:::exam Exam corner
- *"Which is true of dictionary keys?"* They must be **unique** (and immutable).
- *"How does get() differ from []?"* `[]` raises a **KeyError** for a missing key. `get()` returns `None` (or the default you give) instead of crashing.
- *"Use a for loop to print the name of each animal in a list of three dictionaries."*
  ```python
  animals = [{"name": "Rex", "type": "dog"}, {"name": "Tom", "type": "cat"}, {"name": "Polly", "type": "parrot"}]
  for animal in animals:
      print(animal["name"])
  ```
- *"Rewrite this loop as a list comprehension"* and the reverse.
- *"Remove duplicates from a list."* `list(set(my_list))`.
:::

:::tip One-minute summary
- Dictionary `{key: value}`: unique immutable keys. Look up with `d[k]` (KeyError if missing) or `d.get(k, default)`.
- Loop with `.keys()`, `.values()`, `.items()`.
- A list of dictionaries = a table of records.
- Set: unique, unordered. `|` union, `&` intersection, `-` difference.
- Comprehension: `[expr for x in seq if cond]`.
:::

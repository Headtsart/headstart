# Getting Started with Python

:::hook You already follow programs every day
A recipe for jollof is a program: a list of steps, done **in order**, with decisions ("if the rice is still hard, add water") and repetition ("stir every 5 minutes"). A computer is a cook that follows steps perfectly, very fast, but it understands nothing unless the steps are written **exactly** right.

Python is a language for writing those steps. It reads almost like English, which is why universities teach it first, and why it runs Instagram's servers, Netflix's data tools, NASA scripts and most of today's AI.
:::

## 1. What Python is

:::plain In simple words
- A **program** is a list of instructions for a computer.
- A **programming language** is a strict way of writing those instructions.
- **Python** is a *high-level*, *interpreted* language: you write readable code, and a program called the **interpreter** reads it and carries it out line by line, from top to bottom.
:::

:::formal Key terms
| Term | Meaning |
|---|---|
| **High-level language** | Close to human language. It hides machine details like memory addresses. |
| **Interpreter** | Translates and runs the code **one line at a time**. Python's is called CPython. |
| **Compiler** | Translates the **whole** program into machine code first, then it runs (C, C++). |
| **Source code / script** | The text you write, saved in a `.py` file. |
| **Syntax** | The grammar rules of the language. |
| **IDE** | Integrated Development Environment: an editor with run and debug buttons (IDLE, VS Code, PyCharm, Thonny, Jupyter). |
:::

**Why Python?** Simple, readable syntax. Free and open source. Runs on Windows, macOS and Linux. A huge **standard library** ("batteries included") plus over 500,000 extra packages on **PyPI**. Used in web development (Django, Flask), data science (Pandas), AI (TensorFlow, PyTorch) and automation.

**History:** created by **Guido van Rossum**, first released in **1991**, and named after the comedy show *Monty Python*, not the snake. Python 3 (2008) is the version everyone uses today.

<figure class="figure figure-small"><img src="images/python/guido-van-rossum.jpg" alt="Photo of Guido van Rossum smiling, wearing glasses" loading="lazy"><figcaption><strong>Guido van Rossum</strong>, who created Python and released it in 1991. <span class="credit">Photo: Doc Searls, CC BY-SA 2.0</span></figcaption></figure>

## 2. Your first program

`print()` displays whatever you put inside the brackets. Press **Run**, then change the message and run it again.

:::playground python
print("Hello, world!")
print("I am learning Python")
print(2 + 3)
print("2 + 3")
:::

Notice the difference: `2 + 3` is **maths** and prints `5`. `"2 + 3"` in quotes is **text** (a *string*), so it prints exactly as written.

`print()` can take several items separated by commas. It puts a space between them, and you can change that with `sep=` and `end=`:

:::playground python
print("Ama", "Kofi", "Esi")
print("Ama", "Kofi", "Esi", sep=", ")
print("No new line here...", end=" ")
print("so this continues on the same line.")
:::

## 3. Comments

A line starting with `#` is a **comment**. Python ignores it. Comments explain **why** the code does something, for the humans who read it later (including you in three weeks).

```python
# Calculate the area of a classroom floor
length = 12   # metres
width = 8
print(length * width)
```

Three quotes `"""like this"""` make a multi-line string. Placed at the top of a file or function it acts as documentation, called a **docstring**.

## 4. Indentation matters

In most languages, spaces at the start of a line are just decoration. In Python they are **part of the grammar**. The lines that belong to an `if`, a loop or a function are indented (normally **4 spaces**), and the indentation shows where the block starts and ends.

```python
age = 20
if age >= 18:
    print("You can vote")      # inside the if: runs only when age >= 18
    print("Register at the EC office")
print("This line always runs")  # back at the left edge: outside the if
```

:::warning Mixing tabs and spaces
Wrong or inconsistent indentation gives an `IndentationError`. Pick 4 spaces and stick to it. In the code boxes on this site, the Tab key inserts 4 spaces for you.
:::

## 5. Running Python on your own computer

1. Download Python 3 from **python.org** (on Windows, tick **"Add Python to PATH"** during installation).
2. **Interactive mode (the REPL):** type `python` in a terminal. You'll see `>>>`. Each line runs as soon as you press Enter. It's good for quick tests.
3. **Script mode:** write your code in a file such as `hello.py`, then run `python hello.py`, or press Run in your IDE.

## 6. The three kinds of error

Every programmer makes errors all day. What matters is recognising which kind you have.

| Kind | When it's found | Example | Python's message |
|---|---|---|---|
| **Syntax error** | Before the program runs | `print("Hi"` (missing bracket) | `SyntaxError` |
| **Runtime error** (exception) | While running: the program crashes | `10 / 0`, using a name that doesn't exist | `ZeroDivisionError`, `NameError`… |
| **Logic error** | Never reported! The output is just wrong | Using `+` where you meant `*` | none |

Run this, read the error message, then fix the program:

:::playground python
name = "Abena"
print("Hello", nmae)
:::

:::tip How to read an error message
Read it from the **bottom up**. The last line tells you the error **type** and **reason** (`NameError: name 'nmae' is not defined`). The line above it tells you **which line** of your code caused it.
:::

:::real Where you'll see this
- Data analysts at banks and telcos (MTN, Ecobank) use Python to analyse millions of transactions.
- Raspberry Pi projects, school robots and drones are often programmed in Python.
- Automation: renaming 500 photos, sending bulk emails, or filling spreadsheets is a 20-line Python script.
:::

:::exam Exam corner
Typical questions:
- *"State four features or advantages of Python."* Simple syntax, interpreted, free/open source, portable, large standard library, dynamically typed, supports OOP.
- *"Distinguish between a compiler and an interpreter."* Compiler: whole program at once, makes an executable, reports all errors after compiling. Interpreter: line by line, stops at the first error.
- *"What is the purpose of lines starting with #?"* Comments that explain the code. They are ignored by Python.
- *"Distinguish syntax, runtime and logic errors"*, with an example of each.

**Common mistake:** saying Python is named after the snake. It's Monty Python.
:::

:::tip One-minute summary
- Python is a high-level, **interpreted** language: code runs top to bottom, one line at a time.
- `print()` shows output. Text goes in quotes. `#` starts a comment.
- **Indentation is grammar**: 4 spaces mark a block.
- Errors: **syntax** (bad grammar), **runtime** (crash while running), **logic** (wrong answer, no message).
:::

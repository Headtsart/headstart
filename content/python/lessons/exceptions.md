# Exceptions & Debugging

:::hook Users will type anything
You ask for an age and the user types `twenty`. You divide total marks by the number of students and the class is empty. You open `data.csv` and someone renamed it. In every case Python **crashes** with a red error, and to a user that looks like a broken app.

**Exception handling** lets your program catch the problem, explain it politely, and carry on. It's the difference between a student project and software people can rely on.
:::

## 1. What is an exception?

:::plain In simple words
An **exception** is an error that happens **while the program is running** (a runtime error). Python "raises" it, and if nothing "catches" it, the program stops and prints a traceback.
:::

| Exception | Caused by | Example |
|---|---|---|
| `ValueError` | right type, wrong value | `int("twenty")` |
| `TypeError` | wrong type for the operation | `"5" + 3` |
| `ZeroDivisionError` | dividing by zero | `10 / 0` |
| `NameError` | a name that doesn't exist | `print(totl)` |
| `IndexError` | list index out of range | `[1, 2][5]` |
| `KeyError` | dictionary key not found | `{"a": 1}["b"]` |
| `FileNotFoundError` | opening a missing file for reading | `open("nope.txt")` |
| `AttributeError` | object has no such method/attribute | `"hi".push("!")` |
| `ImportError` / `ModuleNotFoundError` | module can't be imported | `import pandass` |

(`SyntaxError` and `IndentationError` are found **before** the program runs, so `try` can't catch them in the same file.)

## 2. try and except

```python
try:
    # code that might fail
except SomeError:
    # runs only if that error happened in the try block
```

:::playground python
try:
    age = int(input("Enter your age: "))
    print("Next year you'll be", age + 1)
except ValueError:
    print("Please enter your age as a number, e.g. 21")
print("The program carries on.")
---inputs---
twenty
:::

Change the input to `21` and run again: the `except` block is skipped.

## 3. The full form: else and finally

:::formal try / except / else / finally
| Block | Runs when |
|---|---|
| `try` | always first |
| `except X` | an error of type X happened in `try` |
| `else` | **no** error happened in `try` |
| `finally` | **always**, error or not (used for cleanup, e.g. closing files or connections) |
:::

:::playground python
def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Can't divide by zero")
        return None
    except TypeError as e:              # 'as e' gives you the error message
        print("Bad types:", e)
        return None
    else:
        print("Division worked")
        return result
    finally:
        print("-- finished trying", a, "/", b)

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(safe_divide(10, "x"))
:::

- Several `except` blocks are checked **top to bottom**, and only the first match runs.
- `except (ValueError, TypeError):` catches either.
- A bare `except:` or `except Exception:` catches almost everything. It's useful as a last resort, but it can **hide real bugs**, so catch specific errors where you can.

## 4. Keep asking until it's valid

Combine a `while True` loop with `try`: the classic **error-safe input**.

:::playground python
while True:
    try:
        score = int(input("Score (0-100): "))
        if not 0 <= score <= 100:
            print("Must be between 0 and 100")
            continue
        break                       # valid, so leave the loop
    except ValueError:
        print("That's not a whole number, try again")
print("Saved score:", score)
---inputs---
abc
150
85
:::

## 5. raise: creating your own errors

Your own functions can **raise** an exception when they're given bad data, so the caller finds out immediately:

:::playground python
def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("Amount must be positive")
    if amount > balance:
        raise ValueError(f"Insufficient funds: balance is {balance}")
    return balance - amount

try:
    print(withdraw(500, 200))
    print(withdraw(500, 900))
except ValueError as e:
    print("Transaction failed:", e)
:::

You can also define **custom exceptions** as classes: `class InsufficientFundsError(Exception): pass`.

## 6. Debugging: finding logic errors

Exceptions at least tell you where they happened. **Logic errors** don't: the program runs, but the answer is wrong. Techniques:

1. **Read the traceback** bottom-up: error type, message, then the line number.
2. **Print debugging:** add `print("x is", x)` at key points to watch values change.
3. **Trace by hand:** make a table of each variable after every line or loop round.
4. **Test small pieces** (each function) with inputs whose answers you know, including edge cases: 0, negatives, empty lists, huge numbers.
5. **Use a debugger** (VS Code, Thonny, PyCharm): set a **breakpoint**, then **step** line by line while watching the variables.
6. `assert average([2, 4]) == 3` stops with `AssertionError` if your assumption is false.

Find the logic error below (the average of 70, 80 and 90 should be 80):

:::playground python
marks = [70, 80, 90]
total = 0
for m in marks:
    total = m          # bug is here, can you fix it?
print("Average:", total / len(marks))
:::

:::exam Exam corner
- *"What is the primary purpose of try...except?"* To **handle errors and stop the program crashing**.
- *"Write a try...except that catches a ValueError for a non-numeric age."*
  ```python
  try:
      age = int(input("Enter age: "))
  except ValueError:
      print("Invalid input: please enter a number.")
  ```
- *"State the purpose of else and finally."* `else`: runs when no exception occurred. `finally`: always runs, used for cleanup.
- *"Name the exception raised by…"* `int("abc")` → ValueError. `10/0` → ZeroDivisionError. `d["x"]` → KeyError. `lst[99]` → IndexError.
- *"Distinguish syntax errors from exceptions."* Syntax: invalid grammar found before running. Exception: an error during execution, which can be handled.
:::

:::tip One-minute summary
- An exception is a runtime error. Uncaught, it crashes the program.
- `try:` risky code → `except SpecificError:` handle → `else:` no error → `finally:` always.
- Catch **specific** exceptions. `except X as e` gives the message.
- `raise ValueError("why")` signals bad input from your own functions.
- Debug with tracebacks, prints, hand traces, small tests and breakpoints.
:::

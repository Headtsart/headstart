# Decisions & Loops

:::hook Programs that think and repeat
An ATM decides: *if* your PIN is right, show the menu, *else* count a wrong attempt, and *if* that's the third wrong attempt, keep the card. A school report program repeats: *for each* of 900 students, add up the marks and work out the grade.

Decisions (`if`) and repetition (loops) are what turn a list of instructions into a program that reacts to its data.
:::

## 1. if, elif, else

:::plain In simple words
`if` asks a yes/no question. When the answer is True, Python runs the indented block below it. `elif` ("else if") asks another question **only if the ones before it were False**. `else` catches everything left over.
:::

```python
if condition:
    # runs when condition is True
elif other_condition:
    # runs when the first was False and this one is True
else:
    # runs when none of the above were True
```

<figure class="figure figure-diagram"><img src="images/python/flowcharts.svg" alt="Two flowcharts: an if-elif-else that tests score at least 80, then at least 70, else F; and a while loop that prints i while i is at most 3, adding 1 each time" loading="lazy"><figcaption><strong>Flowcharts</strong> for a decision and a loop. Lecturers often ask you to draw these.</figcaption></figure>

Python checks from the **top down** and runs **only the first** block whose condition is True. Then it skips the rest.

:::playground python
score = int(input("Exam score: "))
if score >= 80:
    grade = "A"
elif score >= 70:
    grade = "B"
elif score >= 60:
    grade = "C"
elif score >= 50:
    grade = "D"
else:
    grade = "F"
print(f"Score {score} gets grade {grade}")
---inputs---
73
:::

Try 73, then 80, then 49. Why does 85 get "A" and not also "B"? Because once `score >= 80` is True, the `elif`s are skipped.

:::warning Order matters
If you write `if score >= 50` first, **every** pass gets a D, because 85 is also ≥ 50. Put the strictest test first.
:::

**Combining conditions:** `if age >= 18 and has_id:`. **Nesting:** an `if` inside another `if` (indent again).

## 2. for loops and range()

A `for` loop repeats a block **once for each item** in a sequence (a list, a string, or a `range`).

:::formal range()
| Call | Produces | Rule |
|---|---|---|
| `range(5)` | 0, 1, 2, 3, 4 | starts at 0, **stops before** 5 |
| `range(1, 5)` | 1, 2, 3, 4 | start at 1, stop before 5 |
| `range(1, 10, 2)` | 1, 3, 5, 7, 9 | third number is the **step** |
| `range(10, 0, -2)` | 10, 8, 6, 4, 2 | a negative step counts down |

The stop value is **never included**.
:::

:::playground python
for i in range(5):
    print("Round", i)

for n in range(1, 6, 2):
    print(n, end=" ")
print()

for letter in "PYTHON":
    print(letter, end="-")
print()

total = 0
for k in range(1, 101):
    total += k
print("1 + 2 + ... + 100 =", total)
:::

:::example Worked example: multiplication table
```python
n = 7
for i in range(1, 13):
    print(f"{n} x {i} = {n * i}")
```
`i` takes the values 1, 2, …, 12 (stops before 13). Each time round, the f-string fills in the numbers.
:::

## 3. while loops

A `while` loop repeats **as long as** its condition is True. Use it when you don't know in advance how many times to repeat (keep asking until the password is right; keep doubling until the money reaches a target).

:::playground python
savings = 100
years = 0
while savings < 200:
    savings = savings * 1.15     # 15% interest per year
    years += 1
print(f"Your money doubles after {years} years: GHS {savings:.2f}")
:::

:::warning The infinite loop
If nothing inside the loop ever makes the condition False, it runs forever. A classic is forgetting `i += 1`:
```python
i = 0
while i < 5:
    print(i)
    # forgot i += 1, so i stays 0 forever
```
On this site the program is stopped after 8 seconds. On your computer press **Ctrl + C**.
:::

## 4. break and continue

- `break` **leaves** the loop immediately.
- `continue` **skips the rest of this round** and jumps to the next one.

:::playground python
for n in range(1, 11):
    if n % 2 == 0:
        continue          # skip even numbers
    if n > 7:
        break             # stop completely after 7
    print(n)
print("done")
:::

## 5. Lab: number guessing game

The practical for this week. The computer picks a secret number. Type guesses in the Inputs box (one per line) and run it.

:::playground python
secret = 37          # on your own computer use: import random; secret = random.randint(1, 100)
tries = 0
while True:
    guess = int(input("Guess (1-100): "))
    tries += 1
    if guess < secret:
        print("Too low")
    elif guess > secret:
        print("Too high")
    else:
        print(f"Correct! You got it in {tries} tries.")
        break
---inputs---
50
25
37
:::

`while True:` loops forever, and the `break` is the only way out. That's a common, deliberate pattern.

:::real Where you'll see this
- Login screens: `while attempts < 3`.
- Games: the main loop runs `while game_running`.
- Data processing: `for row in file:` handles one record at a time.
:::

:::exam Exam corner
- *"Which call gives 1, 3, 5?"* `range(1, 6, 2)` (stop 6 isn't included). `range(1, 5)` gives 1, 2, 3, 4.
- *"Explain the difference between range(5) and range(1, 5)."* `range(5)` → 0 to 4 (five numbers, starts at 0). `range(1, 5)` → 1 to 4 (four numbers).
- *"What happens if `i += 1` is left out of a while loop?"* An **infinite loop**.
- *"Distinguish for and while."* `for` repeats over a known sequence or count. `while` repeats while a condition holds, so the count isn't known in advance.
- *"Distinguish break and continue."*
- **Trace questions:** write down the value of every variable after each round. Don't guess.
:::

:::tip One-minute summary
- `if / elif / else`: top-down, only the **first** True block runs. Don't forget the colon `:` and indentation.
- `for x in sequence:` repeats once per item. `range(start, stop, step)` stops **before** `stop`.
- `while condition:` repeats while True. Make sure something changes, or it never ends.
- `break` exits the loop. `continue` skips to the next round.
:::

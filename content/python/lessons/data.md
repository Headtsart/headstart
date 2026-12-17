# NumPy, Pandas & Matplotlib

:::hook From a list to a data scientist's toolkit
A telecom company has 20 million call records. A plain Python loop over that many rows is slow and takes pages of code. Data analysts use three libraries instead:

- **NumPy**: fast arrays of numbers, maths on a whole column at once.
- **Pandas**: tables (DataFrames) you can filter, clean, group and summarise like a super-powered spreadsheet.
- **Matplotlib**: charts.

They're not built in. On your computer install them with `pip install numpy pandas matplotlib`. On this page they download automatically the first time you press Run (a few MB, so give it a moment).
:::

## 1. NumPy arrays

:::plain In simple words
A NumPy **array** is like a list, but all its items have the **same type**, and maths applies to **every item at once**. `prices * 1.15` raises every price by 15% with no loop. This is called **vectorisation**, and it's 10 to 100 times faster than a Python loop.
:::

:::playground python
import numpy as np

prices = np.array([120, 450, 80, 300])
print(prices * 1.15)            # every item at once
print(prices + 10)
print(prices > 100)             # a True/False array
print(prices[prices > 100])     # boolean indexing: keep only the True ones

marks = np.array([[70, 65, 88],     # 2-D array: rows = students, columns = subjects
                  [55, 72, 61],
                  [90, 85, 94]])
print("shape:", marks.shape)            # (rows, columns)
print("mean of all:", marks.mean())
print("mean per subject:", marks.mean(axis=0))   # down each column
print("total per student:", marks.sum(axis=1))   # across each row
print("best mark:", marks.max(), "| row 2:", marks[2], "| column 0:", marks[:, 0])
:::

| Create arrays | Gives |
|---|---|
| `np.array([1, 2, 3])` | from a list |
| `np.zeros(5)`, `np.ones((2, 3))` | filled with 0s / 1s |
| `np.arange(0, 10, 2)` | like range: `[0 2 4 6 8]` |
| `np.linspace(0, 1, 5)` | 5 evenly spaced: `[0. 0.25 0.5 0.75 1.]` |
| `a.reshape(2, 3)` | same data, new shape |

Useful functions: `sum`, `mean`, `median`, `std` (standard deviation), `min`, `max`, `argmax` (position of the max), `sqrt`, `round`.

**List vs array:** `[1, 2] * 2` gives `[1, 2, 1, 2]` (repetition), but `np.array([1, 2]) * 2` gives `[2 4]` (maths).

## 2. Pandas DataFrames

A **Series** is one labelled column. A **DataFrame** is a table: rows and named columns. You'd normally load one from a file with `pd.read_csv("file.csv")` or `pd.read_excel(...)`. Here we build one directly.

:::playground python
import pandas as pd

df = pd.DataFrame({
    "name":      ["Ama", "Kofi", "Esi", "Yaw", "Akos", "Kwesi"],
    "programme": ["IT", "CS", "IT", "CS", "IT", "CS"],
    "score":     [78, 45, 91, 62, 55, 83],
})
print(df.head(3))              # first rows
print(df.shape)                # (rows, columns)
print(df["score"].mean())      # one column is a Series
print(df.describe())           # count, mean, std, min, quartiles, max
:::

### Selecting and filtering

:::playground python
import pandas as pd
df = pd.DataFrame({
    "name": ["Ama", "Kofi", "Esi", "Yaw", "Akos", "Kwesi"],
    "programme": ["IT", "CS", "IT", "CS", "IT", "CS"],
    "score": [78, 45, 91, 62, 55, 83],
})
print(df[["name", "score"]])                    # several columns: a list inside []
print(df[df["score"] >= 60])                    # rows where the condition is True
print(df[(df["programme"] == "IT") & (df["score"] > 60)])   # use & and |, with brackets
df["grade"] = ["A" if s >= 80 else "B" if s >= 70 else "C" for s in df["score"]]   # new column
print(df.sort_values("score", ascending=False))
print(df.groupby("programme")["score"].mean())  # average per programme
print(df.loc[2, "name"], df.iloc[0, 2])          # loc by label, iloc by position
:::

### Cleaning data

Real data is messy: blanks, duplicates, numbers stored as text. Missing values appear as `NaN` (Not a Number).

:::playground python
import pandas as pd

raw = pd.DataFrame({
    "town":  ["Accra", "Kumasi", "Kumasi", "Tamale", None],
    "sales": ["1200", "850", "850", None, "400"],
})
print(raw)
print(raw.isnull().sum())                  # count missing per column
clean = raw.drop_duplicates()              # remove repeated rows
clean = clean.dropna(subset=["town"])      # drop rows with no town
clean["sales"] = pd.to_numeric(clean["sales"])     # text → numbers
clean["sales"] = clean["sales"].fillna(0)  # fill missing sales with 0
print(clean)
print("Total sales:", clean["sales"].sum())
:::

| Task | Pandas |
|---|---|
| find missing values | `df.isnull().sum()` |
| drop rows with missing values | `df.dropna()` |
| fill missing values | `df.fillna(value)` |
| remove duplicates | `df.drop_duplicates()` |
| change type | `df["col"].astype(int)`, `pd.to_numeric(...)` |
| rename columns | `df.rename(columns={"old": "new"})` |
| save | `df.to_csv("clean.csv", index=False)` |

## 3. Matplotlib charts

`matplotlib.pyplot` (imported as `plt`) draws charts in three steps: **plot** the data, **label** it, **show** it.

:::playground python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
sales = [120, 135, 128, 160, 172, 190]

plt.plot(months, sales, marker="o", label="Sales")
plt.title("Monthly sales")
plt.xlabel("Month")
plt.ylabel("Units sold")
plt.legend()
plt.grid(True)
plt.show()
:::

:::playground python
import matplotlib.pyplot as plt
import pandas as pd

df = pd.DataFrame({"programme": ["IT", "CS", "Maths", "Physics"], "students": [120, 95, 40, 35]})

fig, (left, right) = plt.subplots(1, 2, figsize=(9, 3.5))   # two charts side by side
left.bar(df["programme"], df["students"], color="#2563eb")
left.set_title("Students per programme")
right.pie(df["students"], labels=df["programme"], autopct="%1.0f%%")
right.set_title("Share")
plt.tight_layout()
plt.show()
:::

| Chart | Function | Use it for |
|---|---|---|
| Line | `plt.plot(x, y)` | change over time |
| Bar | `plt.bar(categories, values)` | comparing categories |
| Histogram | `plt.hist(values, bins=10)` | distribution of one numeric variable |
| Scatter | `plt.scatter(x, y)` | relationship between two variables |
| Pie | `plt.pie(values, labels=...)` | parts of a whole (few categories) |

Save a chart for a report with `plt.savefig("chart.png")` (before `plt.show()`).

:::example Worked example: analyse a dataset end to end
**Task:** load scores, clean them, report the average per programme, and chart it.
```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("scores.csv")                 # 1. load
df = df.dropna().drop_duplicates()             # 2. clean
summary = df.groupby("programme")["score"].mean().round(1)   # 3. analyse
print(summary)
summary.plot(kind="bar", title="Average score by programme")  # 4. visualise
plt.ylabel("Average score")
plt.savefig("report.png")
```
Load → clean → analyse → visualise is the workflow of nearly every data project.
:::

:::exam Exam corner
- *"State two advantages of NumPy arrays over lists."* Faster (vectorised, stored compactly); maths on whole arrays without loops; many built-in maths functions.
- *"Distinguish a Series and a DataFrame."* One labelled column vs a 2-D table of columns.
- *"Write Pandas code to: load a CSV, show the first 5 rows, filter rows where X > n, find the mean of a column, group by a column."*
- *"How do you handle missing values?"* `isnull()`, `dropna()`, `fillna()`.
- *"Which chart would you use to show…"* trend → line, comparison → bar, distribution → histogram, relationship → scatter.
- **Common mistake:** `df[df["a"] > 1 and df["b"] < 5]` fails. Use `&` with brackets: `df[(df["a"] > 1) & (df["b"] < 5)]`.
:::

:::tip One-minute summary
- `import numpy as np`: arrays with **vectorised** maths, `shape`, `axis=0` (columns) / `axis=1` (rows), boolean indexing.
- `import pandas as pd`: `read_csv`, `head`, `describe`, `df["col"]`, `df[condition]`, `groupby`, `sort_values`, `dropna`, `fillna`.
- `import matplotlib.pyplot as plt`: `plot`, `bar`, `hist`, `scatter`, `pie`, then `title`, `xlabel`, `ylabel`, `show` / `savefig`.
:::

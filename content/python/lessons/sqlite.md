# Python & Databases (SQLite)

:::hook When files aren't enough
A CSV file is fine for 100 students. But a university portal has 80,000 students, many lecturers updating grades at the same moment, and questions like "every IT student in level 200 with a CWA above 70" that must be answered instantly. That's a job for a **database**.

**SQLite** is a complete database in a single file, built into Python (`import sqlite3`, nothing to install). It's inside every Android phone and every web browser.
:::

## 1. Database basics

:::formal Key terms
| Term | Meaning |
|---|---|
| **Database** | an organised collection of data |
| **Table** | data in rows and columns, like a spreadsheet sheet |
| **Row / record** | one item, e.g. one student |
| **Column / field** | one property, e.g. `name`. Each column has a type: `INTEGER`, `REAL`, `TEXT` |
| **Primary key** | a column whose value is **unique** for each row, e.g. `id` |
| **SQL** | Structured Query Language: the language used to talk to databases |
| **CRUD** | the four basic operations: **C**reate, **R**ead, **U**pdate, **D**elete |
:::

| CRUD | SQL statement |
|---|---|
| Create (a table) | `CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, score INTEGER)` |
| Create (a row) | `INSERT INTO students (name, score) VALUES ('Ama', 78)` |
| Read | `SELECT name, score FROM students WHERE score >= 50 ORDER BY score DESC` |
| Update | `UPDATE students SET score = 80 WHERE name = 'Ama'` |
| Delete | `DELETE FROM students WHERE id = 3` |

## 2. The five steps in Python

1. `con = sqlite3.connect("school.db")`: **connect** (creates the file if needed). `":memory:"` makes a temporary database in RAM.
2. `cur = con.cursor()`: a **cursor** sends SQL and holds results.
3. `cur.execute(sql, values)`: **run** SQL.
4. `con.commit()`: **save** changes (INSERT/UPDATE/DELETE aren't permanent until you commit).
5. `con.close()`: **close** the connection.

:::playground python
import sqlite3

con = sqlite3.connect(":memory:")
cur = con.cursor()

# CREATE the table
cur.execute("""
    CREATE TABLE students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        programme TEXT,
        score INTEGER
    )
""")

# CREATE rows: always use ? placeholders for values
cur.execute("INSERT INTO students (name, programme, score) VALUES (?, ?, ?)", ("Ama", "IT", 78))
many = [("Kofi", "CS", 45), ("Esi", "IT", 91), ("Yaw", "CS", 62)]
cur.executemany("INSERT INTO students (name, programme, score) VALUES (?, ?, ?)", many)
con.commit()

# READ
cur.execute("SELECT id, name, score FROM students WHERE score >= ? ORDER BY score DESC", (50,))
for row in cur.fetchall():
    print(row)

# UPDATE
cur.execute("UPDATE students SET score = ? WHERE name = ?", (52, "Kofi"))
# DELETE
cur.execute("DELETE FROM students WHERE name = ?", ("Yaw",))
con.commit()

print(cur.execute("SELECT name, score FROM students").fetchall())
print(cur.execute("SELECT programme, AVG(score), COUNT(*) FROM students GROUP BY programme").fetchall())
con.close()
:::

| Fetch method | Returns |
|---|---|
| `fetchone()` | the next row as a tuple, or `None` |
| `fetchall()` | a list of all remaining rows (tuples) |
| `fetchmany(n)` | a list of up to n rows |

## 3. Never build SQL with f-strings

:::warning SQL injection
```python
name = input("Name: ")
cur.execute(f"SELECT * FROM users WHERE name = '{name}'")    # DANGEROUS
```
If a user types `' OR '1'='1`, the query becomes `... WHERE name = '' OR '1'='1'`, which is true for **every row**: they see every user's data. With `DROP TABLE` tricks they could delete it. This attack, **SQL injection**, is one of the most common security holes on the web.

**Always pass values separately with `?` placeholders**: `cur.execute("SELECT * FROM users WHERE name = ?", (name,))`. The database treats the value strictly as data, never as SQL. (Note the comma: `(name,)` is a one-item tuple.)
:::

## 4. Using with and handling errors

`with con:` commits automatically if the block succeeds, and **rolls back** (undoes) the changes if an error occurs, so the database is never left half-updated.

:::playground python
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE accounts (owner TEXT PRIMARY KEY, balance REAL CHECK (balance >= 0))")
con.execute("INSERT INTO accounts VALUES ('Ama', 500), ('Kofi', 100)")
con.commit()

def transfer(sender, receiver, amount):
    try:
        with con:     # both updates happen, or neither does
            con.execute("UPDATE accounts SET balance = balance + ? WHERE owner = ?", (amount, receiver))
            con.execute("UPDATE accounts SET balance = balance - ? WHERE owner = ?", (amount, sender))
        print("Transfer OK")
    except sqlite3.IntegrityError:
        print("Transfer failed: insufficient funds, nothing was changed")

transfer("Kofi", "Ama", 50)
transfer("Kofi", "Ama", 500)
print(con.execute("SELECT * FROM accounts").fetchall())
:::

The second transfer would make Kofi's balance negative, which breaks the `CHECK` rule. `with con:` undoes Ama's +500 too, so no money appears from nowhere. This all-or-nothing behaviour is called a **transaction**.

:::example Worked example: a small Python-DB application
```python
import sqlite3

def setup():
    with sqlite3.connect("shop.db") as con:
        con.execute("CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY, name TEXT, price REAL, qty INTEGER)")

def add_product(name, price, qty):
    with sqlite3.connect("shop.db") as con:
        con.execute("INSERT INTO products (name, price, qty) VALUES (?, ?, ?)", (name, price, qty))

def low_stock(limit=5):
    with sqlite3.connect("shop.db") as con:
        return con.execute("SELECT name, qty FROM products WHERE qty < ?", (limit,)).fetchall()

setup()
add_product("Milo 400g", 45.0, 3)
print(low_stock())
```
Each CRUD action is a small function, and the `?` placeholders keep it safe. Pandas can also read query results straight into a DataFrame: `pd.read_sql("SELECT * FROM products", con)`.
:::

:::exam Exam corner
- *"What does CRUD stand for? Give the SQL keyword for each."* Create → INSERT, Read → SELECT, Update → UPDATE, Delete → DELETE.
- *"List the steps to work with SQLite in Python."* connect → cursor → execute → commit → close.
- *"Why are parameterised queries (`?`) used?"* To prevent **SQL injection** and handle quotes in values correctly.
- *"What is the purpose of commit()?"* It makes changes permanent. Without it they're lost when the connection closes.
- *"What is a primary key?"* A column that uniquely identifies each row.
:::

:::tip One-minute summary
- `import sqlite3` is built in. A database is a single file (or `":memory:"`).
- connect → cursor → `execute(sql, params)` → `commit()` → `close()`.
- CRUD = INSERT, SELECT, UPDATE, DELETE. Read results with `fetchone` / `fetchall`.
- **Always use `?` placeholders**, never f-strings, to stop SQL injection.
- `with con:` gives an all-or-nothing transaction.
:::

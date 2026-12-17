# MySQL & SQL

:::hook Where the data lives
Jumia's products, your bank balance, every student's results: they all sit in **databases**, and nearly every database is spoken to in one language, **SQL**. **MySQL** is the free database most often paired with PHP (the "M" in LAMP and XAMPP).

The boxes on this page run real SQL, so type queries and see results instantly.
:::

## 1. Databases, tables and SQL

:::formal Key terms
- **Database**: an organised collection of related data. A **DBMS** (Database Management System) is the software that manages it: MySQL, MariaDB, PostgreSQL, SQL Server, Oracle, SQLite.
- **RDBMS** (Relational DBMS): stores data in **tables** that can be linked (related) to each other.
- **Table**: rows and columns. A **row** (record) is one item, for example one staff member. A **column** (field) is one property, for example `Surname`.
- **Primary key**: a column whose value **uniquely identifies** each row. It can't be NULL or repeated (e.g. `Staff_id`).
- **Foreign key**: a column that refers to the primary key of **another** table, which links the two tables.
- **SQL** (Structured Query Language, said "S-Q-L" or "sequel") is the **standard language** for accessing and manipulating relational databases. Keywords are **not case-sensitive** (`select` = `SELECT`), but writing them in capitals is the convention. Statements end with `;`.
:::

**What SQL can do:**
1. **Execute queries** against a database.
2. **Retrieve** data from a database.
3. **Insert** new records.
4. **Update** existing records.
5. **Delete** records.
6. **Create new databases** and **new tables**.
7. Create **stored procedures** and **views**.
8. **Set permissions** on tables, procedures and views.

## 2. Important SQL commands

| Command | Does | Group |
|---|---|---|
| `CREATE DATABASE` | creates a new database | DDL (Data **Definition** Language) |
| `CREATE TABLE` | creates a new table | DDL |
| `ALTER TABLE` | changes a table (add or remove a column) | DDL |
| `DROP TABLE` | deletes a whole table, with its data | DDL |
| `CREATE INDEX` | creates an index (a search key) to speed up searches | DDL |
| `SELECT` | **retrieves** data | DML (Data **Manipulation** Language) |
| `INSERT INTO` | **adds** new rows | DML |
| `UPDATE` | **changes** existing rows | DML |
| `DELETE` | **removes** rows | DML |
| `GRANT` / `REVOKE` | give / remove permissions | DCL (Data **Control** Language) |

## 3. MySQL data types

| Type | Holds | Example |
|---|---|---|
| `INT` | whole numbers | `Age INT` |
| `DECIMAL(p, s)` | exact decimals: p digits in total, s after the point (use it for money) | `Price DECIMAL(8,2)` → 123456.78 |
| `FLOAT` / `DOUBLE` | approximate decimals | |
| `VARCHAR(n)` | **variable**-length text, up to n characters (only uses the space needed) | `Surname VARCHAR(255)` |
| `CHAR(n)` | **fixed**-length text, always n characters | `Gender CHAR(1)` |
| `TEXT` | long text | a description |
| `DATE` / `DATETIME` / `TIME` | `'2026-12-16'` / `'2026-12-16 14:30:00'` | `DOB DATE` |
| `BOOLEAN` | true/false (stored as 1/0) | |
| `BLOB` | binary data (images, files) | |
| `ENUM('a','b')` | one value from a list | `Level ENUM('100','200')` |

**Constraints:** `NOT NULL` (a value is required), `UNIQUE`, `PRIMARY KEY`, `FOREIGN KEY`, `DEFAULT value`, `AUTO_INCREMENT` (MySQL gives each new row the next number automatically, 1, 2, 3, …).

## 4. CREATE TABLE

This is the exam's Staff table. Run it, then add a column of your own and run it again.

:::playground sql
CREATE TABLE Staff (
    Staff_id INT NOT NULL AUTO_INCREMENT,
    Surname VARCHAR(255) NOT NULL,
    Firstname VARCHAR(255),
    Age INT,
    PRIMARY KEY (Staff_id)
);

INSERT INTO Staff (Surname, Firstname, Age) VALUES ('Mensah', 'Ama', 34);
INSERT INTO Staff (Surname, Firstname, Age) VALUES ('Owusu', 'Kofi', 41);

SELECT * FROM Staff;
:::

Notice that `Staff_id` was filled in automatically by `AUTO_INCREMENT`. (These boxes run on **SQLite**, a small database engine inside the page. It accepts MySQL's table syntax, so everything here works the same way in MySQL.)

## 5. INSERT INTO

```sql
INSERT INTO table_name (column1, column2, ...) VALUES (value1, value2, ...);
```

Text and dates go in **'single quotes'**. Numbers don't. If you give a value for **every** column in order, you can leave out the column list, but naming the columns is clearer and safer.

:::playground sql
INSERT INTO Customers (CustomerName, Address, City, PostalCode, Country)
VALUES ('Makana Market', '12 Oxford Street', 'Accra', 'GA-101', 'Ghana');

-- several rows at once
INSERT INTO Customers (CustomerName, Address, City, PostalCode, Country) VALUES
  ('Kumasi Traders', '4 Adum Road', 'Kumasi', 'AK-039', 'Ghana'),
  ('Lagos Foods', '7 Broad Street', 'Lagos', '100221', 'Nigeria');

SELECT * FROM Customers;
---setup---
CREATE TABLE Customers (
  CustomerID INT NOT NULL AUTO_INCREMENT,
  CustomerName VARCHAR(255) NOT NULL,
  Address VARCHAR(255),
  City VARCHAR(100),
  PostalCode VARCHAR(20),
  Country VARCHAR(100),
  PRIMARY KEY (CustomerID)
);
:::

## 6. SELECT: asking questions

```sql
SELECT column1, column2 FROM table WHERE condition ORDER BY column ASC|DESC LIMIT n;
```

| Clause / operator | Example |
|---|---|
| all columns | `SELECT * FROM Students` |
| filter | `WHERE Score >= 50` |
| several conditions | `WHERE Programme = 'IT' AND Level = 200` (also `OR`, `NOT`) |
| range / list | `WHERE Score BETWEEN 60 AND 80`, `WHERE City IN ('Accra', 'Kumasi')` |
| pattern | `WHERE Name LIKE 'A%'` (`%` = any characters, `_` = exactly one character) |
| sort | `ORDER BY Score DESC` |
| unique values | `SELECT DISTINCT City FROM ...` |
| totals | `COUNT(*)`, `SUM(x)`, `AVG(x)`, `MIN(x)`, `MAX(x)` |
| per group | `GROUP BY Programme` (filter the groups with `HAVING`) |
| rename a column | `SELECT AVG(Score) AS Average` |

Try changing each query:

:::playground sql
SELECT Name, Score FROM Students WHERE Score >= 70 ORDER BY Score DESC;

SELECT * FROM Students WHERE Name LIKE 'K%';

SELECT Programme, COUNT(*) AS Students, AVG(Score) AS Average
FROM Students
GROUP BY Programme;
---setup---
CREATE TABLE Students (Id INT NOT NULL AUTO_INCREMENT, Name VARCHAR(50), Programme VARCHAR(10), Level INT, Score INT, PRIMARY KEY (Id));
INSERT INTO Students (Name, Programme, Level, Score) VALUES
 ('Ama', 'IT', 200, 78), ('Kofi', 'CS', 200, 45), ('Esi', 'IT', 100, 91),
 ('Kwame', 'CS', 200, 66), ('Akos', 'IT', 200, 55), ('Kojo', 'IT', 100, 83);
:::

## 7. UPDATE and DELETE

```sql
UPDATE Students SET Score = 60 WHERE Name = 'Kofi';
DELETE FROM Students WHERE Id = 3;
```

:::warning Never forget WHERE
`UPDATE Students SET Score = 0;` with no `WHERE` changes **every row**. `DELETE FROM Students;` empties the whole table. Always write the `WHERE` first.
:::

:::playground sql
UPDATE Students SET Score = 60 WHERE Name = 'Kofi';
DELETE FROM Students WHERE Score < 50;
SELECT * FROM Students;
---setup---
CREATE TABLE Students (Id INT NOT NULL AUTO_INCREMENT, Name VARCHAR(50), Score INT, PRIMARY KEY (Id));
INSERT INTO Students (Name, Score) VALUES ('Ama', 78), ('Kofi', 45), ('Esi', 91), ('Yaw', 38);
:::

## 8. Joining tables

A **JOIN** combines rows from two tables using the column they share (a foreign key):

:::playground sql
SELECT Orders.OrderID, Customers.Name, Orders.Amount
FROM Orders
INNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;
---setup---
CREATE TABLE Customers (CustomerID INT PRIMARY KEY, Name VARCHAR(50));
CREATE TABLE Orders (OrderID INT PRIMARY KEY, CustomerID INT, Amount DECIMAL(8,2));
INSERT INTO Customers VALUES (1, 'Ama'), (2, 'Kofi');
INSERT INTO Orders VALUES (101, 1, 250.00), (102, 2, 80.50), (103, 1, 40.00);
:::

## 9. PHP + MySQL

The usual steps are: **connect** → run a **query** → **use the results** → **close**. Use **prepared statements** (with `?` placeholders) for anything a user typed, to prevent **SQL injection**.

```php
<?php
$conn = new mysqli("localhost", "root", "", "school");   // host, user, password, database
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// INSERT safely with a prepared statement
$stmt = $conn->prepare("INSERT INTO Staff (Surname, Firstname, Age) VALUES (?, ?, ?)");
$stmt->bind_param("ssi", $surname, $firstname, $age);    // s = string, i = integer
$surname = $_POST["surname"];
$firstname = $_POST["firstname"];
$age = (int) $_POST["age"];
$stmt->execute();

// SELECT and display
$result = $conn->query("SELECT Staff_id, Surname, Firstname FROM Staff");
while ($row = $result->fetch_assoc()) {
    echo $row["Staff_id"] . ": " . $row["Firstname"] . " " . $row["Surname"] . "<br>";
}
$conn->close();
?>
```

**phpMyAdmin** (included in XAMPP at `http://localhost/phpmyadmin`) is a web interface for creating databases and tables, and running SQL, without typing commands.

:::exam Exam corner
From the WIUC ITW 205 paper (Aug 2021), Question Four:
- *"State and explain 5 things SQL can do."* See section 1.
- *"Create a table Staff with Staff_id int not null auto_increment, Surname varchar(255) not null, Firstname varchar(255), Age int, Primary Key (Staff_id)."* The code in section 4. Remember the commas between columns, and no comma before `)`.
- *"State and explain 5 SQL commands."* SELECT, INSERT INTO, UPDATE, DELETE, CREATE TABLE (also CREATE DATABASE, ALTER TABLE, DROP TABLE).
- *"State and describe 5 SQL data types."* INT, VARCHAR, CHAR, DATE, DECIMAL (also TEXT, FLOAT, BOOLEAN, BLOB).
- *"Insert a new record into the Customers table with CustomerName, Address, City, PostalCode, Country."* `INSERT INTO Customers (CustomerName, Address, City, PostalCode, Country) VALUES ('...', '...', '...', '...', '...');`
:::

:::tip One-minute summary
- SQL works on tables. Primary key = unique row id. Foreign key = link to another table.
- DDL: `CREATE`, `ALTER`, `DROP`. DML: `SELECT`, `INSERT INTO`, `UPDATE`, `DELETE`.
- Types: `INT`, `VARCHAR(n)`, `CHAR(n)`, `TEXT`, `DATE`, `DECIMAL(p,s)`, `FLOAT`, `BOOLEAN`.
- `SELECT cols FROM t WHERE ... ORDER BY ...`. **Always** use WHERE with UPDATE/DELETE.
- PHP: `new mysqli(...)`, prepared statements with `?`, `fetch_assoc()`.
:::

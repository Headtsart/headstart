# SOP, POS & Canonical Forms

:::hook From "what I want" to a real circuit
Three examiners mark your project. You **pass** if **at least two** of them say pass.

How would you build a machine that decides? You could write the rule as:

> pass if (examiner 1 **and** examiner 2 say yes) **or** (1 **and** 3) **or** (2 **and** 3)

That sentence is already a circuit design: some **AND**s joined by an **OR**. This shape is called a **Sum of Products (SOP)**.

Engineers always work this way: describe the behaviour in a **truth table**, then turn the table into one of two **standard shapes**, SOP or POS, which turn directly into gates. This topic teaches both shapes and how to get any function into them.
:::

## 1. Products, sums and the two standard shapes

:::formal Vocabulary
- **Literal**: a variable or its complement: A, A', B, …
- **Product term**: literals ANDed together: AB', A'BC
- **Sum term**: literals ORed together: (A + B'), (A' + B + C)
- **SOP (Sum of Products)**: product terms ORed together: **AB' + A'C + BC**
- **POS (Product of Sums)**: sum terms ANDed together: **(A + B)(A' + C)(B + C')**
:::

The names come from the algebra: · is "multiply" (product) and + is "add" (sum).

| Expression | Shape? | Why |
|---|---|---|
| AB + A'C | SOP ✓ | ORs of ANDs |
| (A + B)(A' + C') | POS ✓ | ANDs of ORs |
| A + B'C + ABC' | SOP ✓ | A alone counts as a product of one literal |
| (A + B)C' + D | Neither ✗ | A bracket is nested inside a product. Multiply it out first: AC' + BC' + D |
| (AB)' + C | Neither ✗ | The NOT covers more than one variable. Use De Morgan first: A' + B' + C |

<figure class="figure figure-diagram"><img src="images/digital-logic/sop-circuit.svg" alt="Inputs A, B and C feed three AND gates producing AB, AC and BC, which all feed one OR gate whose output is F" loading="lazy"><figcaption>An SOP expression turns directly into a <strong>two-level circuit</strong>: one AND gate per product, then one OR gate. This is the examiners' vote, F = AB + AC + BC. A POS expression is the mirror image: OR gates first, then one AND gate.</figcaption></figure>

:::real Why two levels matters
Every signal passes through only **two gates**, so two-level circuits are **fast**. Chips called **PLAs** and **PALs** were manufactured as a ready-made grid of ANDs feeding ORs, and engineers just "programmed" which connections to keep. They're SOP in silicon.
:::

## 2. Minterms and maxterms

:::plain The big idea
A **minterm** is a product that is **1 in exactly one row** of the truth table. It's like a key that fits only one lock.

A **maxterm** is a sum that is **0 in exactly one row**.

So:
- to describe where F is **1**, add up the minterms of those rows (**SOP**)
- to describe where F is **0**, multiply the maxterms of those rows (**POS**)
:::

:::formal How to write them
For each row, every variable appears **once**:
- **Minterm mᵢ**: bit 1 → plain variable, bit 0 → complemented. Row 101 → m₅ = **AB'C**
- **Maxterm Mᵢ**: the **opposite**. Bit 0 → plain, bit 1 → complemented. Row 101 → M₅ = **(A' + B + C')**

Check: AB'C is 1 only when A=1, B=0, C=1. (A' + B + C') is 0 only when A=1, B=0, C=1. They're the same row.
Fact: **Mᵢ = (mᵢ)'**. Each maxterm is the complement of its minterm (by De Morgan).
:::

| Row | A B C | Minterm mᵢ | Maxterm Mᵢ |
|---|---|---|---|
| 0 | 0 0 0 | A'B'C' | A + B + C |
| 1 | 0 0 1 | A'B'C | A + B + C' |
| 2 | 0 1 0 | A'BC' | A + B' + C |
| 3 | 0 1 1 | A'BC | A + B' + C' |
| 4 | 1 0 0 | AB'C' | A' + B + C |
| 5 | 1 0 1 | AB'C | A' + B + C' |
| 6 | 1 1 0 | ABC' | A' + B' + C |
| 7 | 1 1 1 | ABC | A' + B' + C' |

## 3. From truth table to canonical SOP and POS

**Canonical** (or **standard**) form means every term contains **every variable**: only full minterms or full maxterms.

:::example The examiners' vote (majority function)
F = 1 when at least two inputs are 1:

| Row | A B C | F |
|---|---|---|
| 0 | 0 0 0 | 0 |
| 1 | 0 0 1 | 0 |
| 2 | 0 1 0 | 0 |
| 3 | 0 1 1 | **1** |
| 4 | 1 0 0 | 0 |
| 5 | 1 0 1 | **1** |
| 6 | 1 1 0 | **1** |
| 7 | 1 1 1 | **1** |

**Canonical SOP**: add the minterms of the 1-rows:
F = Σm(3, 5, 6, 7) = **A'BC + AB'C + ABC' + ABC**

**Canonical POS**: multiply the maxterms of the 0-rows:
F = ΠM(0, 1, 2, 4) = **(A + B + C)(A + B + C')(A + B' + C)(A' + B + C)**

Notice that the Σ list and the Π list together contain every row exactly once. Once you know one, you know the other.
:::

:::formal Other names you'll see in exams
- Canonical SOP = **sum of minterms** = **disjunctive normal form (DNF)**, written **Σm(…)**
- Canonical POS = **product of maxterms** = **conjunctive normal form (CNF)**, written **ΠM(…)**

("Disjunction" is logic's word for OR, and "conjunction" for AND.)
:::

:::playground truthtable
A'BC + AB'C + ABC' + ABC
:::

The machine lists the Σm and ΠM rows for any expression. Look at its "Simplest SOP" line: these four long minterms shrink to **AB + AC + BC**. You'll learn to do that by hand in the next topic, **K-maps**.

## 4. Turning any SOP or POS into canonical form

Exams often give an expression with **missing variables** and ask for its **standard (canonical) form**.

:::formal Method 1: algebra
- **SOP**: multiply each product that's missing X by **(X + X') = 1**, then expand.
  Example: AB with C missing → AB(C + C') = **ABC + ABC'**
- **POS**: add **XX' = 0** to each sum that's missing X, then use A + BC = (A + B)(A + C).
  Example: (A + B) with C missing → A + B + CC' = **(A + B + C)(A + B + C')**
:::

:::tip Method 2: the binary-pattern shortcut (faster)
Write each term as a pattern of 1, 0 and **–** (– means "the variable is missing, so it can be either"). Then list every row that fits.

- For SOP, plain = 1, complemented = 0. **AB'** over A,B,C,D → **10––** → rows 1000, 1001, 1010, 1011 = **8, 9, 10, 11**
- For POS, the sum is 0 when plain = 0 and complemented = 1. **(A' + B)** → 0 when A=1, B=0 → **10––** → **M8, M9, M10, M11**
:::

:::example Past exam question (i): standard form of AB' + AD' + A'B'C' + A'BCD'
4 variables (A, B, C, D), so each minterm needs all four.

| Term | Pattern ABCD | Rows covered |
|---|---|---|
| AB' | 10–– | 8, 9, 10, 11 |
| AD' | 1––0 | 8, 10, 12, 14 |
| A'B'C' | 000– | 0, 1 |
| A'BCD' | 0110 | 6 |

Rows 8 and 10 appear twice, but we list them once (idempotent law: X + X = X).

**F = Σm(0, 1, 6, 8, 9, 10, 11, 12, 14)**

= A'B'C'D' + A'B'C'D + A'BCD' + AB'C'D' + AB'C'D + AB'CD' + AB'CD + ABC'D' + ABCD'
:::

:::example Past exam question (ii): standard form of (A' + B)(C' + D)(A' + B')
Each sum term is **0** when:

| Sum term | 0 when… | Pattern ABCD | Maxterms |
|---|---|---|---|
| (A' + B) | A=1, B=0 | 10–– | 8, 9, 10, 11 |
| (C' + D) | C=1, D=0 | ––10 | 2, 6, 10, 14 |
| (A' + B') | A=1, B=1 | 11–– | 12, 13, 14, 15 |

**F = ΠM(2, 6, 8, 9, 10, 11, 12, 13, 14, 15)**

So F = 1 only on the remaining rows: Σm(0, 1, 3, 4, 5, 7).

**Bonus marks:** (A' + B)(A' + B') = A' + BB' = A' (distributive law), so the whole expression simplifies to **F = A'(C' + D)**. Check it in the truth table machine. It gives exactly the rows 0, 1, 3, 4, 5, 7.
:::

:::example Past exam question: write a truth table function in disjunctive normal form
The table gives Y = 1 on rows 1, 3, 4, 6, 7, 9, 10, 11, 12, 13. DNF means "sum of the minterms of the 1-rows":

**Y = Σm(1, 3, 4, 6, 7, 9, 10, 11, 12, 13)**
= A'B'C'D + A'B'CD + A'BC'D' + A'BCD' + A'BCD + AB'C'D + AB'CD' + AB'CD + ABC'D' + ABC'D

That's 10 terms of 4 literals each, which is a big circuit. Part (ii) of the same question asks you to simplify it with a K-map. That's the next topic.
:::

## 5. SOP and POS with only NAND or NOR

Remember **universal gates**? There's a neat trick:
- **SOP → NAND-NAND**: replace every gate in an AND-OR circuit with **NAND**. It still works, by De Morgan: (X'·Y')' = X + Y.
- **POS → NOR-NOR**: replace every gate in an OR-AND circuit with **NOR**.

This is why real chips are designed in SOP form. They only need one kind of gate.

:::exam Exam corner
**UG DCIT 203 2020/21, Q4:**
- (a) standard form of an SOP and a POS expression, **4 marks**. Both are solved above.
- (c)(i) write a truth-table function in DNF, **3 marks**. Solved above.
- (c)(ii) simplify it with a K-map, **6 marks**. See the next topic.

**How to collect full marks:**
- Always say how many variables the canonical form uses. Every term must have **all** of them.
- Give the answer **both** ways: the Σm / ΠM shorthand **and** the written-out terms.
- Show your pattern table (term → pattern → rows). It proves your working.

**Common mistakes:**
- Writing maxterms with minterm rules. For maxterms, **1 → complemented**.
- Listing duplicate minterms twice.
- Mixing up Σ (for 1s, SOP) and Π (for 0s, POS).
:::

:::tip One-minute summary
- **SOP** = OR of ANDs (AB + A'C). **POS** = AND of ORs ((A + B)(A' + C)).
- **Minterm**: 1 in one row. 1 → A, 0 → A'. **Maxterm**: 0 in one row. 0 → A, 1 → A'.
- **Canonical SOP** = Σm(rows where F = 1) = **DNF**. **Canonical POS** = ΠM(rows where F = 0) = **CNF**.
- The Σ and Π lists are complements: together they cover every row once.
- **To standardise**: use the pattern shortcut. A missing variable is "–", then list every matching row.
- SOP builds as AND-OR, or NAND-NAND. POS builds as OR-AND, or NOR-NOR.
:::

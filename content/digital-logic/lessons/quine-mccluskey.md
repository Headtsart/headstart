# Quine-McCluskey Method

:::hook When your eyes aren't enough
K-maps are brilliant, as long as you can *see* the groups. With 4 variables that's 16 cells. With **5 variables** it's 32 cells over two maps, and with 6 it's 64. Spotting groups by eye becomes slow and error-prone.

Computers can't "see" a K-map at all. They need a **recipe**: exact steps that always give the right answer, no matter who (or what) follows them. That recipe is the **Quine-McCluskey (Q-M) method**, also called the **tabulation method**. It was developed by the logician **Willard Quine** (1952) and the engineer **Edward McCluskey** (1956).

Here's a secret: the K-map solver in the last lesson **is running Q-M** behind the scenes. Today you learn to do it by hand. It's worth **7 marks** on the 2020/21 paper.
:::

## 1. Three words you must know

Your lecturer's slides build Q-M on these three definitions. Think of them in K-map language:

:::formal Implicant, prime implicant, essential prime implicant
- **Implicant**: any valid group of 1s (a single 1, a pair, a quad, …). Every implicant is a product term that is 1 only where F is 1.
- **Prime implicant (PI)**: a group that **cannot be made any bigger**. It isn't contained inside a larger valid group.
- **Essential prime implicant (EPI)**: a prime implicant that covers **at least one 1 that no other prime implicant covers**.

**Essential prime implicants are always part of the minimal answer.** That's the key fact behind the whole method.
:::

:::plain In everyday words
Imagine choosing WhatsApp groups to send an announcement to every student in your class.
- An **implicant** is any group you could use.
- A **prime implicant** is a group you can't merge into a bigger one.
- An **essential** group is one containing a student who isn't in **any other** group. You *must* send to that group, or that student misses out.

After that, you pick as few extra groups as possible to reach everyone else.
:::

## 2. The idea in one line

Q-M uses exactly the same rule as K-maps, **XY + XY' = X**: two terms that differ in **one bit** combine, and that bit becomes a **dash (–)**:

| | A B C D | |
|---|---|---|
| m1 | 0 0 0 1 | |
| m3 | 0 0 1 1 | differ only in C |
| m1, m3 | 0 0 **–** 1 | = A'B'D (C has gone) |

Then it does this **systematically**, in a table, until nothing more can combine.

## 3. The steps (as in your lecture slides)

:::formal Quine-McCluskey method
1. **Write each minterm in binary** and **group** them by the number of 1s they contain (0 ones, 1 one, 2 ones, …).
2. **Compare each term with every term in the next group down.** If they differ in **exactly one bit**, they make a pair.
3. Write the pair with a **–** where the bit changed, and **tick ✓** both terms that were used.
4. **Repeat** steps 2–3 on the new column (pairs → quads → groups of 8) until nothing more combines. Only combine terms whose **dashes are in the same positions**. Any term left **unticked** is a **prime implicant**.
5. Draw the **prime implicant chart**: prime implicants as **rows**, the given minterms as **columns**.
6. Put an **✕** wherever a prime implicant covers a minterm.
7. Find columns with **only one ✕**. That prime implicant is **essential**.
8. Write F = the essential prime implicants, plus the fewest extra prime implicants needed to cover any minterms that are left.
:::

:::tip Why only compare neighbouring groups?
Two terms can only differ by one bit if their counts of 1s differ by exactly one. Comparing group 1 with group 3 is wasted effort, because those terms differ in at least two bits.
:::

## 4. Past exam question, fully worked (7 marks)

:::example "Use the Quine-McCluskey tabular method to simplify A'BC + A'B'D + AC'D + BC'D' + A'BC'D"
**Step 0: get the minterms.** The expression isn't in minterm form yet, so use the pattern shortcut from the SOP lesson:

| Term | Pattern (ABCD) | Minterms |
|---|---|---|
| A'BC | 0 1 1 – | 6, 7 |
| A'B'D | 0 0 – 1 | 1, 3 |
| AC'D | 1 – 0 1 | 9, 13 |
| BC'D' | – 1 0 0 | 4, 12 |
| A'BC'D | 0 1 0 1 | 5 |

So **F = Σm(1, 3, 4, 5, 6, 7, 9, 12, 13)**.

**Step 1: group by number of 1s.**

| Group | Minterm | A B C D | |
|---|---|---|---|
| 1 | m1 | 0 0 0 1 | ✓ |
| | m4 | 0 1 0 0 | ✓ |
| 2 | m3 | 0 0 1 1 | ✓ |
| | m5 | 0 1 0 1 | ✓ |
| | m6 | 0 1 1 0 | ✓ |
| | m9 | 1 0 0 1 | ✓ |
| | m12 | 1 1 0 0 | ✓ |
| 3 | m7 | 0 1 1 1 | ✓ |
| | m13 | 1 1 0 1 | ✓ |

**Steps 2–3: combine into pairs** (group 1 with group 2, then group 2 with group 3):

| Pair | A B C D | |
|---|---|---|
| m1, m3 | 0 0 – 1 | ✓ |
| m1, m5 | 0 – 0 1 | ✓ |
| m1, m9 | – 0 0 1 | ✓ |
| m4, m5 | 0 1 0 – | ✓ |
| m4, m6 | 0 1 – 0 | ✓ |
| m4, m12 | – 1 0 0 | ✓ |
| m3, m7 | 0 – 1 1 | ✓ |
| m5, m7 | 0 1 – 1 | ✓ |
| m5, m13 | – 1 0 1 | ✓ |
| m6, m7 | 0 1 1 – | ✓ |
| m9, m13 | 1 – 0 1 | ✓ |
| m12, m13 | 1 1 0 – | ✓ |

(m1 and m6 don't pair: 0001 and 0110 differ in 3 bits.)

**Step 4: combine pairs into quads.** Only pair up terms whose dashes are in the **same position**:

| Quad | A B C D | Term |
|---|---|---|
| m1, m3, m5, m7 | 0 – – 1 | **A'D** |
| m1, m5, m9, m13 | – – 0 1 | **C'D** |
| m4, m5, m6, m7 | 0 1 – – | **A'B** |
| m4, m5, m12, m13 | – 1 0 – | **BC'** |

Each quad turns up twice (for example, m1,m3 + m5,m7 and m1,m5 + m3,m7). Write it **once**. All the pairs were ticked, and no quads combine further, so the **prime implicants are A'D, C'D, A'B and BC'**.

**Steps 5–7: prime implicant chart.**

| PI | 1 | 3 | 4 | 5 | 6 | 7 | 9 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|
| ★ A'D (1,3,5,7) | ✕ | **Ⓧ** | | ✕ | | ✕ | | | |
| ★ C'D (1,5,9,13) | ✕ | | | ✕ | | | **Ⓧ** | | ✕ |
| ★ A'B (4,5,6,7) | | | ✕ | ✕ | **Ⓧ** | ✕ | | | |
| ★ BC' (4,5,12,13) | | | ✕ | ✕ | | | | **Ⓧ** | ✕ |

Column 3 has only one ✕ (A'D), so **A'D is essential**. The same goes for column 9 (C'D), column 6 (A'B) and column 12 (BC'). **All four are essential**, and together they cover every minterm.

**Step 8: the answer.**

**F = A'B + A'D + BC' + C'D**

The original had 5 terms and 16 literals. The answer has 4 terms and 8 literals.
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/qm-on-kmap.svg" alt="K-map with ones at m1, m3, m4, m5, m6, m7, m9, m12, m13 and four loops: A'B across row 01, A'D as a square of m1 m3 m5 m7, C'D down column 01, and BC' as a square of m4 m5 m12 m13" loading="lazy"><figcaption><strong>Check with a K-map:</strong> each Q-M pattern is a group. The dashes show which variables the group drops.</figcaption></figure>

Run it in the tabulator and compare every table with the working above:

:::playground qm
ABCD 1,3,4,5,6,7,9,12,13
:::

## 5. Your lecturer's example: when a prime implicant is *not* needed

:::example F(X, Y, Z, W) = Σm(0, 1, 3, 7, 8, 9, 11, 15)
Note the variable names: **X, Y, Z, W**. Lecturers change them to check that you're following the method, not memorising.

The tabulation finds **three** prime implicants: **Y'Z'** (0, 1, 8, 9), **Y'W** (1, 3, 9, 11) and **ZW** (3, 7, 11, 15).

In the chart:
- m0 and m8 are only covered by Y'Z', so Y'Z' is essential.
- m7 and m15 are only covered by ZW, so ZW is essential.
- Y'Z' and ZW already cover 1, 3, 9 and 11 between them, so **Y'W is redundant**. It's a prime implicant, but we don't need it.

**F = Y'Z' + ZW**

Being a prime implicant doesn't mean being in the answer. Only the essentials are guaranteed.
:::

:::playground qm
XYZW 0,1,3,7,8,9,11,15
:::

## 6. Don't-cares in Q-M

If the question gives don't-cares, d(…):
- **include** them in the tabulation (steps 1–4), because they help terms combine into bigger groups
- **leave them out** of the chart's columns (steps 5–8), because you don't have to cover them

Try it: go back to the exam tabulator in section 4 and type `2, 14` into its "Don't cares" box. The answer drops from **4 terms to 3**, because m14 lets m4, m6 and m12 form a quad.

## 7. Your turn

:::tip Practice (from your lecture slides)
Simplify **F(A, B, C, D) = Σm(0, 3, 5, 6, 7, 11, 14)** using Q-M. Work it out on paper first, then check below.
:::

<details class="card"><summary><strong>Show the answer</strong></summary>

- **Step 1:** group 0: m0 · group 2: m3, m5, m6 · group 3: m7, m11, m14. Notice there's **no group 1**!
- **m0 can't combine with anything**, because there are no terms with a single 1. So m0 is a prime implicant on its own: **A'B'C'D'**.
- Pairs: (3,7) 0–11 · (3,11) –011 · (5,7) 01–1 · (6,7) 011– · (6,14) –110. No quads form.
- Prime implicants: A'B'C'D', A'CD, B'CD, A'BD, A'BC, BCD'
- Essential: **A'B'C'D'** (only cover of m0), **A'BD** (m5), **B'CD** (m11), **BCD'** (m14). Together they cover everything.

**F = A'B'C'D' + A'BD + B'CD + BCD'**

</details>

:::playground qm
ABCD 0,3,5,6,7,11,14
:::

## 8. K-map or Q-M: which should you use?

| | K-map | Quine-McCluskey |
|---|---|---|
| Best for | 2–4 variables | 5+ variables, or when the question says "tabular" |
| Speed by hand | Fast | Slower, with lots of writing |
| Mistakes | Easy to miss a wrap-around group | Systematic, hard to miss anything |
| Computers | Can't use it | Easy to program |

:::real Where you'll see it
Every modern chip, from your phone's processor to the controller in a Ghanaian bank's ATM, is designed by **logic synthesis software**. Engineers describe the behaviour in a language like **VHDL** (it's on your course outline!), and the software minimises the logic automatically. Those tools grew out of Quine-McCluskey. Because Q-M slows down enormously for huge circuits, modern tools such as **Espresso** use faster, smarter shortcuts, but the idea of prime implicants is exactly the same.
:::

:::exam Exam corner
**UG DCIT 203 2020/21 Q4(b)**: "Use the Quine-McCluskey tabular method to simplify A'BC + A'B'D + AC'D + BC'D' + A'BC'D" (**7 marks**). It's fully solved in section 4.

**How to collect full marks:**
- **Show every table**: grouping, pairs, quads, and the PI chart. The marks are for the method, not just the answer.
- **Tick ✓** every term you combine, so the examiner can see your prime implicants are the unticked ones.
- **Label the essential prime implicants** and circle the column that makes each one essential.
- If the expression isn't given as minterms, convert it first (Step 0).

**Common mistakes:**
- Comparing groups that aren't next to each other
- Combining terms whose dashes are in **different** positions
- Writing duplicate quads twice
- Forgetting that a minterm that never combines (like m0 in the practice question) is still a prime implicant
- Putting every prime implicant in the answer instead of only the ones you need
:::

:::tip One-minute summary
- **Implicant** = any group. **Prime implicant** = can't get bigger. **Essential PI** = the only cover for some minterm, so it's always in the answer.
- **Tabulate:** group by number of 1s → combine neighbouring groups that differ in one bit (write –) → repeat with matching dashes → unticked terms are the PIs.
- **Chart:** PIs × minterms. A column with one ✕ marks an essential PI.
- **Answer** = essential PIs + the fewest extra PIs to cover the rest.
- **Don't-cares:** use them when combining, but don't put them in the chart.
:::

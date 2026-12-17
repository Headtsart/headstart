# Karnaugh Maps (K-maps)

:::hook Simplifying by looking, not guessing
In the last topic, the examiners' vote came out as a canonical SOP with **4 terms and 12 literals**:

A'BC + AB'C + ABC' + ABC

The same behaviour can be built with just **AB + AC + BC**: 3 terms and 6 literals, half the circuit. Fewer gates means a cheaper chip that uses less power and runs faster.

You *could* find that with Boolean algebra, but algebra is guesswork: which law do you apply next? In 1953, **Maurice Karnaugh**, an engineer at Bell Labs, invented a picture that makes the simplifications **jump out at you**. That picture is the **K-map**, and it's the most-used simplification method in exams.
:::

## 1. The one idea behind K-maps

Look at these two minterms. They differ **only in C**:

**ABC + ABC' = AB(C + C') = AB · 1 = AB**

When two minterms differ in exactly **one** variable, you can combine them and that variable **disappears**. A K-map is a grid arranged so that **cells next to each other always differ in exactly one variable**. So you simplify just by circling neighbouring 1s.

:::warning Why the order is 00, 01, 11, 10 (not 00, 01, 10, 11)
Going from 01 to 10 changes **two** bits, so those cells wouldn't be true neighbours. K-maps use **Gray code** order, **00 → 01 → 11 → 10**, where each step changes exactly one bit. Getting this order wrong is the number one K-map mistake.
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/kmap-layout.svg" alt="3-variable K-map: rows A equals 0 and 1, columns BC 00, 01, 11, 10, cells m0, m1, m3, m2 then m4, m5, m7, m6. 4-variable K-map: rows AB and columns CD both in order 00, 01, 11, 10, cells m0 m1 m3 m2, m4 m5 m7 m6, m12 m13 m15 m14, m8 m9 m11 m10" loading="lazy"><figcaption>Where each minterm lives. Learn the 4-variable layout. Notice that the 3rd and 4th columns (and rows) are <strong>swapped</strong> compared with counting order.</figcaption></figure>

:::tip The edges wrap around
The left column and the right column are neighbours (00 and 10 differ in one bit). So are the top and bottom rows. Imagine the map drawn on a tube or a doughnut. The **four corners** are all neighbours of each other too.
:::

## 2. The grouping rules

:::formal Rules for grouping 1s (to get SOP)
1. Group only **1s** (and don't-cares X, if they help).
2. A group must be a **rectangle** with **1, 2, 4, 8 or 16** cells. Never 3, 5 or 6, and never diagonal.
3. Make each group **as big as possible**.
4. Use **as few groups as possible**.
5. Groups **may overlap**, and **may wrap around** the edges.
6. **Every 1** must be in at least one group.
:::

:::formal Reading a group
Look at which variables **stay the same** across the whole group:
- a variable that is always **1** → write it plain (A)
- a variable that is always **0** → write it complemented (A')
- a variable that **changes** → leave it out

| Group size | Variables removed (from 4) | Literals left |
|---|---|---|
| 1 cell | 0 | 4 |
| 2 cells | 1 | 3 |
| 4 cells | 2 | 2 |
| 8 cells | 3 | 1 |
| 16 cells | all | F = 1 |
:::

## 3. Worked example: the examiners' vote

:::example F = Σm(3, 5, 6, 7), three variables
1. Draw the 3-variable map and put 1s in cells m3, m5, m6 and m7.
2. **m7** has three neighbours that are also 1 (m3, m5 and m6), but they don't form a rectangle of 4 together. So make three groups of 2, each one using m7.
3. Read each group.
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/kmap-majority.svg" alt="3-variable K-map with ones in m3, m5, m6, m7. Three loops: BC around m3 and m7, AC around m5 and m7, AB around m7 and m6" loading="lazy"><figcaption><strong>F = AB + AC + BC.</strong> Each group of 2 removes the one variable that changes inside it.</figcaption></figure>

## 4. Try it: the K-map solver

Tap cells to change them between **0 → 1 → X**. The solver finds the best groups, the same way you should. Hover over or tap a group to see its cells.

Start with this one: the four **corners** Σm(0, 2, 8, 10). They look far apart, but because of wrap-around they form a single group of 4, giving **F = B'D'**.

:::playground kmap
4 0,2,8,10
:::

## 5. Past exam question, fully worked

:::example Simplify F = Σm(1, 3, 4, 6, 7, 9, 10, 11, 12, 13) using a K-map (6 marks)
**Step 1: fill in the map.** Put a 1 in each listed cell (watch the Gray-code positions: m3 is in the 3rd column and m2 is in the 4th).

**Step 2: find the biggest groups first.**
- m1, m3, m9, m11 form a **group of 4** that wraps from the top row to the bottom row. B = 0 and D = 1 throughout, so the term is **B'D**.

**Step 3: find 1s that have only one possible partner.** Their groups are *essential* (forced).
- **m10**'s neighbours are m8, m14, m2 (all 0) and m11. It can only pair with m11, giving **AB'C**.

**Step 4: cover what's left with as few groups as possible.**
- Still uncovered: m4, m6, m7, m12, m13. None of these can join a group of 4, so they need pairs, and 5 cells need **at least 3 pairs**.
- **ABC'** (m12 + m13) · **A'BD'** (m4 + m6, wrapping left ↔ right) · **A'CD** (m7 + m3) covers all five with 3 pairs.
- Other choices are just as good. For example, m7 could pair with m6 instead, giving **A'BC**.

**Answer:** **F = B'D + AB'C + ABC' + A'BD' + A'CD**

(F = B'D + AB'C + ABC' + A'BD' + A'BC is also fully correct.)
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/kmap-exam.svg" alt="4-variable K-map for the exam question with five coloured loops: B'D wrapping top to bottom, AB'C, ABC', A'BD' wrapping left to right, and A'CD" loading="lazy"><figcaption>The exam solution. The DNF had <strong>40 literals</strong>. The K-map answer has <strong>14</strong>.</figcaption></figure>

Load the exam question into the solver and check each group yourself:

:::playground kmap
4 1,3,4,6,7,9,10,11,12,13
:::

## 6. Don't-care conditions (X)

Sometimes certain input combinations **can never happen**. Then we don't care what the output is for them. Mark those cells **X** and treat each X as a 1 **only if it helps you make a bigger group**.

:::example F = Σm(1, 3, 7, 11, 15) + d(0, 2, 5)
- m3, m7, m11, m15 form a column: **CD**
- m1 is left over. Using the don't-cares, m1 + m3 + m5(X) + m7 make a group of 4: **A'D**

**F = CD + A'D.** (Using X0 and X2 instead gives **CD + A'B'**, which is just as small.) Don't-cares you don't use are treated as 0.
:::

:::real Where don't-cares come from: the 7-segment display
Your calculator, a microwave clock and the scoreboard at a football match all show digits with **7 segments**, labelled a to g. A digit 0–9 needs 4 bits, which allows 16 patterns, but patterns **10–15 never occur**. Those are don't-cares!

Engineers draw **one K-map per segment**. Segment **a** (the top bar) is lit for 0, 2, 3, 5, 6, 7, 8 and 9. Load it into the solver below and see how the don't-cares shrink the answer.
:::

<div class="figure-row">
<figure class="figure"><img src="images/digital-logic/seven-segment-photo.jpg" alt="A single-digit LED seven-segment display component with pins" loading="lazy"><figcaption><strong>A 7-segment LED display:</strong> seven bars plus a decimal point. <span class="credit">Photo: Pengo, <a href="https://commons.wikimedia.org/wiki/File:Seven_segment_01_Pengo.jpg" target="_blank" rel="noopener">CC BY-SA 3.0</a></span></figcaption></figure>
<figure class="figure"><img src="images/digital-logic/seven-segment-labeled.png" alt="Diagram of the seven segments labelled A to G plus DP" loading="lazy"><figcaption><strong>Segments a–g.</strong> Each segment needs its own logic function, and so its own K-map. <span class="credit">Image: h2g2bob, <a href="https://commons.wikimedia.org/wiki/File:7_segment_display_labeled.svg" target="_blank" rel="noopener">CC BY-SA 3.0</a></span></figcaption></figure>
</div>

:::playground kmap
4 0,2,3,5,6,7,8,9 d:10,11,12,13,14,15
:::

## 7. K-maps for POS: group the 0s

To get a **POS** answer, group the **0s** instead, using the same rules. Read each group as a **sum**, with the opposite convention: a variable that is always **0** is written plain, and one that is always **1** is complemented. Then multiply the groups together.

:::example Examiners' vote in POS form
The 0s are at m0, m1, m2 and m4. Each pairs with m0:
- m0 + m1: A = 0, B = 0 → **(A + B)**
- m0 + m2: A = 0, C = 0 → **(A + C)**
- m0 + m4: B = 0, C = 0 → **(B + C)**

**F = (A + B)(A + C)(B + C)**. Switch the solver above to "Group 0s (POS)" to try it on any map.
:::

:::exam Exam corner
**UG DCIT 203 2020/21 Q4(c)(ii)**, "simplify this expression using a K-map", is worth **6 marks** and is fully worked in section 5. The course outline also lists K-maps with **both POS and SOP** as a learning outcome, so practise both.

**How to collect full marks:**
- Draw the map **with labels** (AB down the side, CD across the top) in **Gray-code order**.
- **Circle** each group clearly, and write its term next to it.
- Write the final expression, and say how much simpler it is.

**Common mistakes:**
- Columns in order 00, 01, 10, 11 instead of **00, 01, 11, 10**
- Groups of 3 or 6, or diagonal groups
- Forgetting that edges **wrap around** (the corners are one group!)
- Not making groups as big as possible. Two groups of 2 that could be one group of 4.
- Adding extra groups for 1s that are already covered
:::

:::tip One-minute summary
- K-maps put cells that differ in **one variable** next to each other, using **Gray code 00, 01, 11, 10**.
- Group **1s** in rectangles of **1, 2, 4, 8**. Make them as big and as few as possible. Overlapping and wrap-around are allowed.
- In each group, keep the variables that **don't change**, and drop the ones that do.
- A group of 2 drops 1 variable, a group of 4 drops 2, a group of 8 drops 3.
- **Don't-cares (X)**: use them only if they make a group bigger.
- **POS**: group the 0s, write each group as a sum (0 → A, 1 → A'), then multiply.
:::

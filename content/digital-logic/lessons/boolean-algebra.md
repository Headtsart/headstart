# Boolean Algebra & Logic Gates

:::hook You already use logic gates every day
- Your phone unlocks only if the fingerprint matches **AND** it isn't locked out.
- A car beeps if a door is open **OR** a seatbelt isn't fastened.
- The staircase light at home can be switched from upstairs or downstairs. Flipping **either** switch changes it.

Each of these is a decision. The inputs are yes or no, and the output is yes or no. A circuit that makes one of these decisions is called a **logic gate**. The processor in your phone has **billions** of them, each making a tiny yes/no decision billions of times a second.

By the end of this topic you'll know every gate, how to describe any circuit with a **truth table**, and how to **simplify** circuits with Boolean algebra. That's roughly half of a typical exam paper for this course.
:::

<div class="figure-row">
<figure class="figure"><img src="images/digital-logic/transistors.jpg" alt="Three transistors of different sizes, from a tiny surface-mount chip to a large metal power transistor" loading="lazy"><figcaption><strong>Transistors:</strong> electronic on/off switches. Gates are built from them. <span class="credit">Photo: Mister rf, <a href="https://commons.wikimedia.org/wiki/File:Transistorer_(cropped).jpg" target="_blank" rel="noopener">CC BY-SA 3.0</a></span></figcaption></figure>
<figure class="figure"><img src="images/digital-logic/intel-4004.jpg" alt="The Intel C4004 chip, a gold and white chip with 16 pins" loading="lazy"><figcaption><strong>Intel 4004 (1971)</strong>, the first microprocessor: about 2,300 transistors. A modern phone chip has over 10 billion. <span class="credit">Photo: Thomas Nguyen, <a href="https://commons.wikimedia.org/wiki/File:Intel_C4004.jpg" target="_blank" rel="noopener">CC BY-SA 4.0</a></span></figcaption></figure>
</div>

## 1. Only two values: 1 and 0

:::plain The big idea
In digital electronics, everything is one of two values. These are different names for the same two values:

| 1 | 0 |
|---|---|
| True | False |
| On | Off |
| Yes | No |
| High voltage (≈5 V) | Low voltage (≈0 V) |

**Boolean algebra**, invented by George Boole in 1847, is ordinary-looking maths where variables can only be 0 or 1. It's the maths of yes/no decisions.
:::

<figure class="figure figure-small"><img src="images/digital-logic/george-boole.jpg" alt="Engraved portrait of George Boole" loading="lazy"><figcaption><strong>George Boole (1815–1864)</strong> was a largely self-taught English mathematician. He created this algebra almost 100 years before the first electronic computer existed. <span class="credit">Public domain</span></figcaption></figure>

## 2. The seven logic gates

Think of each gate as a **rule** that turns inputs into one output. Each gate has its own **symbol**. Learn these shapes, because exams ask you to draw and read circuits made from them.

<figure class="figure figure-diagram"><img src="images/digital-logic/gate-symbols.svg" alt="Symbols of the seven gates: AND has a flat back and round front; OR has a curved back and pointed front; NOT is a triangle with a bubble; NAND and NOR add a bubble; XOR adds an extra curved line at the back" loading="lazy"><figcaption>The seven gate symbols. A small circle (bubble) on an output always means <strong>NOT</strong>.</figcaption></figure>

### AND: "all of them must be 1"

Think of **two switches in a row (series)** controlling one bulb. The bulb lights only if switch A **and** switch B are both on.

| A | B | A·B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | **1** |

Written as **Y = A·B**, or simply **Y = AB**. It works like multiplication: anything times 0 is 0.

### OR: "at least one must be 1"

Now put the **two switches side by side (parallel)**. Either switch can light the bulb.

| A | B | A + B |
|---|---|---|
| 0 | 0 | **0** |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

Written as **Y = A + B**.

<figure class="figure figure-diagram"><img src="images/digital-logic/switch-circuits.svg" alt="Left: a battery, two switches A and B in a row, and a bulb in one loop. Right: the same, but switches A and B are on two side-by-side paths" loading="lazy"><figcaption>The difference between AND and OR is just how the switches are wired.</figcaption></figure>

:::warning Careful: 1 + 1 = 1
In Boolean algebra, **1 + 1 = 1**, not 2. The "+" means OR, not addition. "Light is on OR light is on" is still just "light is on".
:::

### NOT: "the opposite"

One input; it flips it. 0 becomes 1, 1 becomes 0. Also called an **inverter**.

| A | A' |
|---|---|
| 0 | 1 |
| 1 | 0 |

Written as **A'** or **Ā** (A with a bar on top). Both mean "NOT A". Lecturers use both, so get comfortable reading either.

### NAND and NOR: AND and OR with the answer flipped

- **NAND** = NOT-AND → **Y = (A·B)'**. Output is 0 *only* when all inputs are 1.
- **NOR** = NOT-OR → **Y = (A + B)'**. Output is 1 *only* when all inputs are 0.

In circuit diagrams, the little circle (bubble) at the output means "NOT".

### XOR and XNOR: "different" and "same"

- **XOR** (exclusive OR) → **Y = A ⊕ B = A'B + AB'**. Output is 1 when the inputs are **different**.
- **XNOR** → **Y = (A ⊕ B)'**. Output is 1 when the inputs are the **same**. It's an equality checker.

The staircase light from the start is an XOR: flipping either switch changes whether the two switches match.

<figure class="figure figure-diagram"><img src="images/digital-logic/staircase-switch.svg" alt="Two-way light wiring: Live goes into switch 1, two traveller wires join switch 1 to switch 2, then the bulb, then back through Neutral. Both switches point to traveller wire 1 so the bulb is on" loading="lazy"><figcaption>How the staircase light is really wired. Changing <em>either</em> input flips the output. That's the behaviour of the XOR family.</figcaption></figure>

### All seven at a glance

| A | B | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

:::playground gates
:::

:::real Where you'll see these gates
- **AND**: an ATM pays out only if the PIN is correct **AND** your balance is enough **AND** the machine has cash.
- **OR**: a home alarm rings if the front door **OR** the back door **OR** a window opens.
- **XOR**: computers use it to **add binary numbers** (you'll build an adder later in this course) and to detect errors in data sent over networks.
- **NAND**: the storage in your phone and flash drive is called **NAND flash** because it's built from NAND-style cells.

<figure class="figure figure-small"><img src="images/digital-logic/usb-flash-drive.jpg" alt="A black SanDisk Cruzer USB flash drive" loading="lazy"><figcaption>Inside every flash drive is NAND flash memory. <span class="credit">Photo: Evan-Amos, public domain</span></figcaption></figure>
:::

### Gates with more than two inputs

Exams often ask for **3- or 4-input** gates. You don't need to memorise 16-row tables, just these four rules:

| Gate | Output is the "special" value when… |
|---|---|
| AND | output is **1** only when **all** inputs are 1 |
| OR | output is **0** only when **all** inputs are 0 |
| NAND | output is **0** only when **all** inputs are 1 |
| NOR | output is **1** only when **all** inputs are 0 |

So a 4-input AND table has 16 rows, all 0 except the last row (1111 → 1). A 4-input NOR is all 0 except the first row (0000 → 1).

## 3. Truth tables: listing every possibility

A **truth table** lists the output for every possible input combination.

:::formal How to build one
1. With **n** variables there are **2ⁿ rows**: 2 variables → 4 rows, 3 → 8, 4 → 16.
2. Fill the input columns by **counting in binary** from 0 to 2ⁿ − 1 (000, 001, 010, …).
3. Add helper columns for each bracket or sub-part, then combine them for the output.
:::

:::example Worked example (past exam question, 6 marks)
**Draw the truth table for F(X, Y, Z) = (X + Y')(Y + Z)(X' + Z').**

3 variables → 8 rows. Work out each bracket, then AND them together (F is 1 only if **all three brackets** are 1).

| X | Y | Z | X + Y' | Y + Z | X' + Z' | **F** |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 | 1 | **0** |
| 0 | 0 | 1 | 1 | 1 | 1 | **1** |
| 0 | 1 | 0 | 0 | 1 | 1 | **0** |
| 0 | 1 | 1 | 0 | 1 | 1 | **0** |
| 1 | 0 | 0 | 1 | 0 | 1 | **0** |
| 1 | 0 | 1 | 1 | 1 | 0 | **0** |
| 1 | 1 | 0 | 1 | 1 | 1 | **1** |
| 1 | 1 | 1 | 1 | 1 | 0 | **0** |

**Shortcut:** in a product (brackets ANDed together), find any bracket that is 0 and you can write F = 0 for that row straight away.

F = 1 only for rows 001 and 110, so **F = X'Y'Z + XYZ'**.
:::

Check it yourself. Type the expression below, then try your own:

:::playground truthtable
(X + Y')(Y + Z)(X' + Z')
:::

## 4. The laws of Boolean algebra

These laws let you **simplify** expressions. A simpler expression means fewer gates, which makes a cheaper, faster, cooler-running chip. That's the reason simplification matters outside the exam hall.

| Law | AND form | OR form | In plain words |
|---|---|---|---|
| Identity | A·1 = A | A + 0 = A | 1 doesn't change AND; 0 doesn't change OR |
| Null (annulment) | A·0 = 0 | A + 1 = 1 | A switch stuck off kills a series circuit; one stuck on lights a parallel one |
| Idempotent | A·A = A | A + A = A | Saying it twice doesn't change it |
| Complement | A·A' = 0 | A + A' = 1 | Something can't be both true and false; it's always one or the other |
| Involution | (A')' = A | | Two NOTs cancel |
| Commutative | AB = BA | A + B = B + A | Order doesn't matter |
| Associative | (AB)C = A(BC) | (A + B) + C = A + (B + C) | Grouping doesn't matter |
| Distributive | A(B + C) = AB + AC | **A + BC = (A + B)(A + C)** | The OR form looks strange but is true! |
| Absorption | A(A + B) = A | A + AB = A | If you already have A, "A and B" adds nothing |
| Redundancy | A(A' + B) = AB | A + A'B = A + B | Very useful in proofs |

:::tip Don't memorise, check
Any law can be checked with a truth table. Paste both sides into the truth table machine above. If the F columns match, the law holds. Try `A + BC` and then `(A + B)(A + C)`.
:::

## 5. The duality principle

Look at the table above: the laws come in **pairs**. That's not a coincidence.

:::formal Duality principle
If a Boolean identity is true, then its **dual** is also true. To get the dual:
- swap **AND (·) ↔ OR (+)**
- swap **0 ↔ 1**
- leave the variables and their NOTs alone.

Example: A + 0 = A → dual: A · 1 = A. Both true.
Example: A + AB = A → dual: A(A + B) = A. Both true.
:::

Why it's useful: prove one identity and you get its partner for free.

## 6. De Morgan's theorem

This is one of the most examined results in the course.

:::formal De Morgan's two theorems
1. **(A·B)' = A' + B'**: the complement of a product equals the sum of the complements.
2. **(A + B)' = A'·B'**: the complement of a sum equals the product of the complements.

Memory trick: **"Break the bar, change the sign."** When you split the bar over each variable, AND becomes OR, and OR becomes AND.

It works for any number of variables: (ABC)' = A' + B' + C'.
:::

:::plain In everyday words
"It is **not** true that (I'm hungry **and** tired)" means the same as "I'm **not** hungry **or** I'm **not** tired." At least one of them must be false.
:::

**Proof by truth table (perfect induction).** This is the method examiners expect when they say "prove". Show that both sides give the same output for every input.

Theorem 1: (A·B)' = A' + B'

| A | B | A·B | **(A·B)'** | A' | B' | **A' + B'** |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | **1** | 1 | 1 | **1** |
| 0 | 1 | 0 | **1** | 1 | 0 | **1** |
| 1 | 0 | 0 | **1** | 0 | 1 | **1** |
| 1 | 1 | 1 | **0** | 0 | 0 | **0** |

Theorem 2: (A + B)' = A'·B'

| A | B | A + B | **(A + B)'** | A' | B' | **A'·B'** |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | **1** | 1 | 1 | **1** |
| 0 | 1 | 1 | **0** | 1 | 0 | **0** |
| 1 | 0 | 1 | **0** | 0 | 1 | **0** |
| 1 | 1 | 1 | **0** | 0 | 0 | **0** |

The bold columns are identical in every row, so both theorems are proved. ∎

:::warning The most common mistake
(A + B)' is **not** A' + B'. You must change the sign when you break the bar. Test it: A = 1, B = 0 gives (1 + 0)' = 0, but 1' + 0' = 0 + 1 = 1. They're different.
:::

## 7. Universal gates: NAND and NOR

:::formal Why are NAND and NOR called "universal"?
Every Boolean function can be written using only **NOT, AND and OR**. If a single gate type can build all three of those, it can build **any** circuit. NAND can do this, and so can NOR. That's why they're **universal gates**.
:::

**Building everything from NAND:**

<figure class="figure figure-diagram"><img src="images/digital-logic/nand-universal.svg" alt="Circuits showing NOT made from one NAND with inputs tied, AND made from two NANDs, and OR made from three NANDs" loading="lazy"><figcaption>NOT, AND and OR built from NAND gates only. Practise drawing these. "Explain with examples" questions expect diagrams like these.</figcaption></figure>

| To get | Connect NAND gates like this | Why it works | Gates |
|---|---|---|---|
| NOT A | Tie both inputs to A: (A·A)' | A·A = A, so (A)' = A' | 1 |
| A AND B | NAND, then a NAND-as-NOT | ((AB)')' = AB | 2 |
| A OR B | Invert A and B first, then NAND | (A'·B')' = A + B by De Morgan | 3 |

**Building everything from NOR:**

| To get | Connect NOR gates like this | Why it works | Gates |
|---|---|---|---|
| NOT A | Tie both inputs to A: (A + A)' | A + A = A, so (A)' = A' | 1 |
| A OR B | NOR, then a NOR-as-NOT | ((A + B)')' = A + B | 2 |
| A AND B | Invert A and B first, then NOR | (A' + B')' = AB by De Morgan | 3 |

:::real Why industry cares
A chip factory that only has to make one kind of gate can make it smaller, faster and cheaper. NAND gates are especially easy to build with transistors, so much real hardware is designed mostly with NAND.

<div class="figure-row">
<figure class="figure"><img src="images/digital-logic/7400-nand-chip.jpg" alt="Top: pin diagram of the 7400 chip showing four NAND gates inside. Bottom: photo of a black SN7400N chip with 14 pins" loading="lazy"><figcaption><strong>The 7400 chip</strong>: four NAND gates in one package. Pin 14 is power (+5 V) and pin 7 is ground. <span class="credit">Image: Audrius Meskauskas, <a href="https://commons.wikimedia.org/wiki/File:TexasInstruments_7400_chip,_view_and_element_placement.jpg" target="_blank" rel="noopener">CC BY-SA 3.0</a></span></figcaption></figure>
<figure class="figure"><img src="images/digital-logic/breadboard.jpg" alt="A white solderless breadboard with rows of holes and red and blue power rails" loading="lazy"><figcaption><strong>A breadboard.</strong> In the lab you push chips like the 7400 into it and connect wires without soldering. <span class="credit">Photo: oomlout, <a href="https://commons.wikimedia.org/wiki/File:400_points_breadboard.jpg" target="_blank" rel="noopener">CC BY-SA 2.0</a></span></figcaption></figure>
</div>
:::

## 8. Proving identities: worked exam solutions

These three come straight from a past paper (12 marks). **Name the law at each step.** Markers award marks for the steps, not only the final answer.

:::example (i) Prove AB + A(B + C) + B(B + C) = B + AC
| Step | Expression | Law used |
|---|---|---|
| 1 | AB + AB + AC + BB + BC | Distributive (multiply out brackets) |
| 2 | AB + AC + B + BC | Idempotent: AB + AB = AB, BB = B |
| 3 | B(A + 1 + C) + AC | Factor out B from AB, B, BC |
| 4 | B·1 + AC | Null: A + 1 + C = 1 |
| 5 | **B + AC** ✓ | Identity |
:::

:::example (ii) Prove AB + A'B + A'B' = A' + B
| Step | Expression | Law used |
|---|---|---|
| 1 | B(A + A') + A'B' | Distributive (factor B from the first two terms) |
| 2 | B·1 + A'B' = B + A'B' | Complement, then identity |
| 3 | **B + A'** ✓ | Redundancy: X + X'Y = X + Y with X = B, Y = A' |
:::

:::example (iii) Prove AB'C + A'BC + ABC = AC + BC
**The trick:** ABC is needed twice, once to pair with AB'C and once with A'BC. The idempotent law says ABC = ABC + ABC, so you may copy it.

| Step | Expression | Law used |
|---|---|---|
| 1 | AB'C + ABC + A'BC + ABC | Idempotent (duplicate ABC) |
| 2 | AC(B' + B) + BC(A' + A) | Distributive (factor) |
| 3 | AC·1 + BC·1 | Complement |
| 4 | **AC + BC** ✓ | Identity |
:::

:::exam Exam corner
On the **UG DCIT 203 2020/21** paper, **3 of the 6 questions** are mostly about this topic:
- **Q1**: truth tables for 4-input AND/OR/NOR/NAND (8 marks), truth table for an expression (6), reading gate circuits (6)
- **Q2**: why NAND/NOR are universal (8), prove three identities (12)
- **Q3**: state and prove De Morgan's theorem (15), explain duality (5)

**How to collect full marks:**
- For "state and prove", **state** both theorems in words *and* symbols, then **prove** with a truth table.
- For "explain with examples", always include a small circuit description or table.
- In proofs, write **one law per line**.

**Common mistakes that lose marks:**
- Writing 1 + 1 = 2
- (A + B)' = A' + B' (forgot to change the sign)
- Forgetting the second distributive law A + BC = (A + B)(A + C)
- Wrong number of truth-table rows. Always 2ⁿ.
:::

:::tip One-minute summary
- **AND** = all 1 · **OR** = any 1 · **NOT** = flip · **NAND/NOR** = flipped AND/OR · **XOR** = different · **XNOR** = same
- Truth table rows = **2ⁿ**, count in binary
- Key laws: A + 1 = 1, A·0 = 0, A + A' = 1, A·A' = 0, A + AB = A, A + A'B = A + B
- **De Morgan:** (AB)' = A' + B', (A + B)' = A'B'. Break the bar, change the sign
- **Duality:** swap + ↔ · and 0 ↔ 1
- **NAND and NOR are universal:** each can build NOT, AND and OR
:::

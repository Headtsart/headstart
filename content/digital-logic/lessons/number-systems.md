# Number Systems & Conversions

:::hook Everything on your phone is a number
- Every photo, song and WhatsApp message on your phone is stored as **1s and 0s**.
- Web pages write colours as codes like **#CE1126**. That's a number in base 16, and it's the red in Ghana's flag.
- Your Wi-Fi router's address looks like **192.168.1.1**, and your phone's hardware ID looks like **3C:5A:B4:1F:08:9E**. Both are numbers in disguise.

In the last topic you saw that computers are built from switches that are only **on (1)** or **off (0)**. So computers count with just two digits: **binary**. Long strings of 1s and 0s are hard for humans to read, so we use **octal** and **hexadecimal** as shorthand.

This topic teaches you to read and convert between all of them. It comes up in **every** exam, and it's quick marks once you know the method.
:::

<div class="figure-row">
<figure class="figure"><img src="images/digital-logic/paper-tape.jpg" alt="Two rolls of paper tape, yellow and pink, with rows of punched holes" loading="lazy"><figcaption><strong>Paper tape</strong> was one of the first ways computers stored data: a hole is 1, no hole is 0. Each row across the tape is one character. <span class="credit">Photo: TedColes, public domain</span></figcaption></figure>
<figure class="figure"><img src="images/digital-logic/bcd-clock.jpg" alt="An ordinary digital clock showing 12:15:45 beside a binary clock made of lit and unlit LEDs in six columns" loading="lazy"><figcaption><strong>A binary clock</strong> next to an ordinary one, both showing 12:15:45. Each column is one digit; the LEDs from the bottom are worth 1, 2, 4 and 8. Can you read it? <span class="credit">Photo: Julo, public domain</span></figcaption></figure>
</div>

## 1. Place value: the idea behind every number system

:::plain The big idea
In the number **507**, the 5 doesn't mean "five". It means **five hundreds**. The 0 means no tens, and the 7 means seven ones.

Each place is worth **10 times** the place to its right, because we use **10 digits** (0–9), probably because we have 10 fingers.

Binary works exactly the same way, but with only **2 digits** (0 and 1). So each place is worth **2 times** the one to its right: 1, 2, 4, 8, 16, …
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/place-value.svg" alt="507 in decimal is 5 times 100 plus 0 times 10 plus 7 times 1. 1011 in binary is 1 times 8 plus 0 times 4 plus 1 times 2 plus 1 times 1, which is 11" loading="lazy"><figcaption>Decimal and binary use the same rule. Only the place values change.</figcaption></figure>

:::formal Definitions
- The **base** (also called the **radix**) is how many different digits a system uses.
- A number in base **b** with digits … d₂ d₁ d₀ . d₋₁ d₋₂ … has the value

  **N = … + d₂·b² + d₁·b¹ + d₀·b⁰ + d₋₁·b⁻¹ + d₋₂·b⁻² + …**

- Write the base as a small subscript so there's no confusion: **1011₂**, **507₁₀**, **17E₁₆**, **752₈**.
- In programming you'll also see prefixes: **0b**1011 (binary), **0o**752 (octal), **0x**17E (hex).
:::

| Base | Name | Digits used | Example |
|---|---|---|---|
| 2 | Binary | 0 1 | 1011₂ |
| 8 | Octal | 0 1 2 3 4 5 6 7 | 752₈ |
| 10 | Decimal | 0 – 9 | 507₁₀ |
| 16 | Hexadecimal (hex) | 0 – 9, then **A B C D E F** | 17E₁₆ |

In hex, single symbols are needed for the values ten to fifteen, so letters are used: **A = 10, B = 11, C = 12, D = 13, E = 14, F = 15**.

### Counting in every base

| Decimal | Binary | Octal | Hex |
|---|---|---|---|
| 0 | 0000 | 0 | 0 |
| 1 | 0001 | 1 | 1 |
| 2 | 0010 | 2 | 2 |
| 3 | 0011 | 3 | 3 |
| 4 | 0100 | 4 | 4 |
| 5 | 0101 | 5 | 5 |
| 6 | 0110 | 6 | 6 |
| 7 | 0111 | 7 | 7 |
| 8 | 1000 | 10 | 8 |
| 9 | 1001 | 11 | 9 |
| 10 | 1010 | 12 | A |
| 11 | 1011 | 13 | B |
| 12 | 1100 | 14 | C |
| 13 | 1101 | 15 | D |
| 14 | 1110 | 16 | E |
| 15 | 1111 | 17 | F |
| 16 | 10000 | 20 | 10 |

:::tip Learn this table by heart
If you know 0–15 in binary and hex without thinking, every conversion question becomes fast. Notice how each base "rolls over" to 10 when it runs out of digits: binary after 1, octal after 7, hex after F.
:::

### Bits and bytes

- **Bit** = one binary digit (0 or 1)
- **Nibble** = 4 bits = exactly **one hex digit**
- **Byte** = 8 bits = exactly **two hex digits**
- With **n bits** you can make **2ⁿ** different patterns, from 0 to **2ⁿ − 1**. One byte holds 0 to 255.

:::playground bits
:::

## 2. Any base → decimal: multiply and add

Write each digit times its place value, then add them up. Places after the point have **negative powers**: b⁻¹ = 1/b, b⁻² = 1/b², and so on.

:::example Binary → decimal: 1011.101₂
| Digit | 1 | 0 | 1 | 1 | . | 1 | 0 | 1 |
|---|---|---|---|---|---|---|---|---|
| Place value | 8 | 4 | 2 | 1 | | ½ | ¼ | ⅛ |
| Value | 8 | 0 | 2 | 1 | | 0.5 | 0 | 0.125 |

8 + 2 + 1 + 0.5 + 0.125 = **11.625₁₀**
:::

:::example Hex → decimal: 17E.F6₁₆
Remember E = 14 and F = 15. The place values in hex are 16² = 256, 16¹ = 16, 16⁰ = 1, 16⁻¹ = 1/16, 16⁻² = 1/256.

- Whole part: 1×256 + 7×16 + 14×1 = 256 + 112 + 14 = **382**
- Fraction: 15/16 + 6/256 = 0.9375 + 0.0234375 = **0.9609375**

So **17E.F6₁₆ = 382.9609375₁₀**.
:::

:::example Octal → decimal: 752₈
7×64 + 5×8 + 2×1 = 448 + 40 + 2 = **490₁₀**
:::

## 3. Decimal → any base: divide (whole part) and multiply (fraction part)

:::formal The method
**Whole part:** divide by the new base again and again, writing down each **remainder**, until you reach 0. Read the remainders from **bottom to top**.

**Fraction part:** multiply the fraction by the new base again and again. Each time, the **whole-number part** of the answer is the next digit. Keep only the fraction part and repeat. Read the digits from **top to bottom**.

Memory trick: **whole numbers, DIVIDE and read UP. Fractions, MULTIPLY and read DOWN.**
:::

:::example 45₁₀ → binary
| Division | Quotient | Remainder |
|---|---|---|
| 45 ÷ 2 | 22 | **1** ↑ |
| 22 ÷ 2 | 11 | **0** ↑ |
| 11 ÷ 2 | 5 | **1** ↑ |
| 5 ÷ 2 | 2 | **1** ↑ |
| 2 ÷ 2 | 1 | **0** ↑ |
| 1 ÷ 2 | 0 | **1** ↑ start reading here |

Reading upwards: **45₁₀ = 101101₂**. Check: 32 + 8 + 4 + 1 = 45 ✓
:::

:::example 156₁₀ → hex
156 ÷ 16 = 9 remainder **12 (C)**, then 9 ÷ 16 = 0 remainder **9**. Reading up: **156₁₀ = 9C₁₆**.
:::

:::example 0.625₁₀ → binary
| Multiply | Result | Digit |
|---|---|---|
| 0.625 × 2 | 1.25 | **1** ↓ |
| 0.25 × 2 | 0.5 | **0** ↓ |
| 0.5 × 2 | 1.0 | **1** ↓ stop: fraction is now 0 |

Reading down: **0.625₁₀ = 0.101₂**.
:::

:::warning Some fractions never end
Try 0.1₁₀ → binary: 0.2 → **0**, 0.4 → **0**, 0.8 → **0**, 1.6 → **1**, 1.2 → **1**, 0.4 → **0**, 0.8 → **0**, 1.6 → **1**, … It repeats forever: 0.000110011…₂

This is like 1/3 = 0.333… in decimal. In an exam, stop at the number of places asked for (usually 4–6) and write "≈". It's also why, in Python, `0.1 + 0.2` gives `0.30000000000000004`. The computer can't store 0.1 exactly.
:::

Try any conversion yourself. The converter shows the full working, the way you'd write it in an exam:

:::playground converter
45 10 2
:::

## 4. The shortcut: binary ↔ hex and octal

Because **16 = 2⁴**, every hex digit is exactly **4 bits**. Because **8 = 2³**, every octal digit is exactly **3 bits**. So you can convert between them **without going through decimal**.

:::formal Hex/octal → binary
Replace each hex digit with its **4-bit** pattern (or each octal digit with its **3-bit** pattern). Then remove zeros from the far left and far right.
:::

:::example Past exam question: 17E.F6₁₆ → binary (2 marks)
| Hex digit | 1 | 7 | E | . | F | 6 |
|---|---|---|---|---|---|---|
| 4 bits | 0001 | 0111 | 1110 | . | 1111 | 0110 |

Joined: 0001 0111 1110 . 1111 0110, then drop the leading 000 and the trailing 0:

**17E.F6₁₆ = 101111110.1111011₂**

Check: 101111110₂ = 256 + 64 + 32 + 16 + 8 + 4 + 2 = 382 ✓, which matches section 2.
:::

:::formal Binary → hex/octal
Starting **from the point**, split the bits into groups of 4 (hex) or 3 (octal):
- whole part: group **leftwards** from the point, adding zeros on the far left if needed
- fraction part: group **rightwards** from the point, adding zeros on the far right if needed

Then replace each group with its digit.
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/binary-to-hex-grouping.svg" alt="1011001110.011011101 grouped as 0010 1100 1110 point 0110 1110 1000, which becomes 2 C E point 6 E 8" loading="lazy"><figcaption><strong>Past exam question (2 marks):</strong> 1011001110.011011101₂ = <strong>2CE.6E8₁₆</strong>. Grouping from the wrong end is the most common mistake.</figcaption></figure>

:::example Octal: 755₈ → binary, and 101110.01₂ → octal
- 755₈: 7 → 111, 5 → 101, 5 → 101, so **111101101₂**
- 101110.01₂: group in 3s from the point: 101 110 . 010 (one zero added on the right), so **56.2₈**

Check: 56₈ = 5×8 + 6 = 46, and 101110₂ = 32 + 8 + 4 + 2 = 46 ✓
:::

**Octal ↔ hex?** Go through binary: octal → binary (3s) → regroup in 4s → hex.

:::playground converter
17E.F6 16 2
:::

## 5. Strange bases: an exam favourite

The same rules work for **any** base, even one with made-up digits. Examiners love this because it tests whether you understand place value or just memorised binary.

:::example Past exam question (6 marks)
**"A number system has 0, 1, 2, 4, L and M as its independent digits. What is the radix, and what is the decimal equivalent of 12LM.L1?"**

**Radix:** there are 6 different digits, so the radix is **6**.

**Digit values:** digits are worth 0, 1, 2, … in the order listed. The symbols are just labels:

| Symbol | 0 | 1 | 2 | 4 | L | M |
|---|---|---|---|---|---|---|
| Value | 0 | 1 | 2 | **3** | 4 | 5 |

Careful: the symbol "4" is worth **3** in this system. State this assumption in your answer.

**Convert:** place values in base 6 are 6³ = 216, 6² = 36, 6¹ = 6, 6⁰ = 1, 6⁻¹ = 1/6, 6⁻² = 1/36.

12LM.L1 = 1×216 + 2×36 + 4×6 + 5×1 + 4×(1/6) + 1×(1/36)
= 216 + 72 + 24 + 5 + 0.6667 + 0.0278
= **317.694₁₀** (exactly 317 ²⁵⁄₃₆)
:::

One more for practice: **34₅** = 3×5 + 4 = **19₁₀**.

## 6. Adding in binary

Binary addition works like decimal addition: when a column gets too big, you **carry**.

| Sum | Write | Carry |
|---|---|---|
| 0 + 0 | 0 | 0 |
| 0 + 1 | 1 | 0 |
| 1 + 1 (= 2) | **0** | **1** |
| 1 + 1 + 1 (= 3) | **1** | **1** |

:::example 1011₂ + 0110₂ (that's 11 + 6)
```
  carries:1 1 1
            1 0 1 1    (11)
          + 0 1 1 0    ( 6)
          ---------
          1 0 0 0 1    (17)
```
Right to left: 1+0 = 1 · 1+1 = 0 carry 1 · 0+1+1 = 0 carry 1 · 1+0+1 = 0 carry 1 · the last carry drops down. **10001₂ = 17** ✓
:::

In hex you carry when a column reaches **16**: F + 1 = 10₁₆. Subtraction and negative numbers (two's complement) have their own topic later: *Signed Numbers & the ALU*.

## 7. Where you'll see this

:::real Number systems in real life
**Colours on every website and app** are written as **#RRGGBB**: two hex digits each for red, green and blue, from 00 (none) to FF (255, full). You'll write these in Website Programming.
:::

<div class="swatches">
<div class="swatch"><div style="background:#FF0000"></div><p><code>#FF0000</code><br>255, 0, 0 → red</p></div>
<div class="swatch"><div style="background:#00FF00"></div><p><code>#00FF00</code><br>0, 255, 0 → green</p></div>
<div class="swatch"><div style="background:#0000FF"></div><p><code>#0000FF</code><br>0, 0, 255 → blue</p></div>
<div class="swatch"><div style="background:#FFFFFF"></div><p><code>#FFFFFF</code><br>all full → white</p></div>
<div class="swatch"><div style="background:#CE1126"></div><p><code>#CE1126</code><br>Ghana flag red</p></div>
<div class="swatch"><div style="background:#FCD116"></div><p><code>#FCD116</code><br>Ghana flag gold</p></div>
<div class="swatch"><div style="background:#006B3F"></div><p><code>#006B3F</code><br>Ghana flag green</p></div>
</div>

:::real More places
- **Text is numbers.** Every letter you type is stored as a code. In ASCII, **A = 65₁₀ = 41₁₆ = 01000001₂**, and a = 97.
- **IP addresses** (Network Fundamentals): 192.168.1.1 is really 32 bits: 11000000.10101000.00000001.00000001. Each part is one byte, which is why no part can be above 255.
- **MAC addresses** like 3C:5A:B4:1F:08:9E are 6 bytes written in hex.
- **Python** (your programming course): `bin(45)` → `'0b101101'`, `hex(382)` → `'0x17e'`, `int('17E', 16)` → `382`.
- **Linux file permissions** use octal: `chmod 755` means 111 101 101, i.e. read/write/execute for the owner and read/execute for everyone else.
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/ascii-table.png" alt="ASCII table listing decimal codes 0 to 127 with their hex values and characters; A is 65 or hex 41, a is 97 or hex 61" loading="lazy"><figcaption>The ASCII table: every character has a number, shown here in decimal and hex. Capital A is 65 (41₁₆). <span class="credit">Image: ZZT32 / Yufeng Huang, public domain</span></figcaption></figure>

:::exam Exam corner
On **UG DCIT 203 2020/21**, Q5 (a), (b) and (c) are all number systems (**10 marks**), and every one is solved in this lesson:
- (a) 17E.F6₁₆ → binary = **101111110.1111011₂** (section 4)
- (b) 1011001110.011011101₂ → hex = **2CE.6E8₁₆** (section 4)
- (c) radix **6**, and 12LM.L1 = **317.694₁₀** (section 5)

**Common mistakes that lose marks:**
- Reading division remainders **top to bottom** (wrong: read **up**)
- Grouping bits from the **left** for the whole part (wrong: always group **from the point**)
- Forgetting to pad the last group with zeros, or padding on the wrong side
- Writing "12" as one hex digit instead of **C**
- Using positive powers after the point. They're **negative**: b⁻¹, b⁻², …
- Not writing the base subscript. 101 could be five or a hundred and one!
:::

:::tip One-minute summary
- **Base** = number of digits. Each place is worth base × the place to its right.
- **Any base → decimal:** multiply each digit by its place value and add (negative powers after the point).
- **Decimal → any base:** whole part, divide and read remainders **up**; fraction, multiply and read digits **down**.
- **Binary ↔ hex:** groups of **4**. **Binary ↔ octal:** groups of **3**. Always group **from the point**.
- **Hex letters:** A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.
- **n bits** give 2ⁿ values (0 to 2ⁿ − 1). A byte = 8 bits = 0 to 255 = 2 hex digits.
:::

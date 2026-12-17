# Signed Numbers & the ALU

:::hook A computer has no minus sign
Your MoMo balance can go negative. A fridge thermometer shows −4 °C. A bank records a withdrawal as −500. But memory holds only **bits**: there's no "−" key inside a chip.

So how does a computer store **−3**, subtract, handle **28.75**, and know when an answer is **too big to fit**? This topic answers all of that. It covers **Q5(d), Q6(b)** and three mock-exam questions.
:::

## 1. Three ways to store negative numbers

Using 4 bits, with the **leftmost bit as the sign** (0 = positive, 1 = negative):

| Value | Sign-magnitude | 1's complement | **2's complement** |
|---|---|---|---|
| +3 | 0011 | 0011 | **0011** |
| −3 | 1011 | 1100 | **1101** |
| +0 | 0000 | 0000 | **0000** |
| −0 | 1000 | 1111 | *(doesn't exist)* |
| −8 | *(impossible)* | *(impossible)* | **1000** |

- **Sign-magnitude:** flip the sign bit. Easy to read, but it has **two zeros**, and adding needs special circuits.
- **1's complement:** invert every bit. It still has **two zeros**.
- **2's complement:** invert every bit, **then add 1**. Only **one zero**, and the ordinary adder just works. **Every modern computer uses this.**

## 2. Two's complement in depth

:::formal Rules
- **To negate a number:** invert all the bits, then add 1. Example: +3 = 0011 → 1100 → **1101** = −3
- **Shortcut:** copy the bits from the right up to and including the first 1, then invert everything to its left. 0011 0100 → 1100 **1100**
- **To read a value:** the leftmost bit is worth **−2ⁿ⁻¹**, and the others are worth their usual place value. 1101 = **−8** + 4 + 0 + 1 = **−3**
- **Range with n bits:** −2ⁿ⁻¹ to +2ⁿ⁻¹ − 1. 4 bits: −8 to +7. 8 bits: **−128 to +127**.
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/twos-wheel.svg" alt="Circle of the 16 four-bit patterns: 0000 to 0111 are 0 to 7 down the right side, 1000 to 1111 are minus 8 to minus 1 up the left side" loading="lazy"><figcaption>The 4-bit two's complement "wheel". Adding moves you clockwise. Crossing the bottom (7 → −8) is <strong>overflow</strong>.</figcaption></figure>

## 3. Subtraction is just addition

:::formal A − B = A + (two's complement of B) = A + B' + 1
So a CPU needs **no subtractor**. It inverts B (using XOR gates) and sets the adder's carry-in to 1. That one circuit is called an **adder/subtractor**.
:::

:::example 7 − 5 and 5 − 7 in 4 bits
**7 − 5:** 0111 + (0101 → 1010 + 1 = 1011) = **1** 0010. Ignore the carry out of the 4th bit: **0010 = 2** ✓

**5 − 7:** 0101 + (0111 → 1001) = **1110**. The leftmost bit is 1, so it's negative: −8 + 4 + 2 = **−2** ✓
:::

## 4. Overflow: when the answer doesn't fit

:::warning Overflow
**5 + 4** in 4-bit two's complement: 0101 + 0100 = **1001**, which reads as **−7**! The true answer, 9, is bigger than the largest 4-bit value (+7).

**Overflow happens only when you add two numbers with the same sign and get the opposite sign.**
Positive + positive giving negative, or negative + negative giving positive. Adding a positive and a negative can **never** overflow.

**Hardware test:** V = (carry **into** the sign bit) ⊕ (carry **out of** the sign bit).
:::

| Flag | Meaning |
|---|---|
| **C** (carry) | unsigned overflow: the result needs one more bit |
| **V** (overflow) | signed overflow: the sign came out wrong |
| **N** (negative) | the result's sign bit is 1 |
| **Z** (zero) | the result is 0 |

The ALU sets these **status flags** after every calculation. That's how a program knows whether "if (a < b)" is true.

## 5. Past exam Q6(b): a circuit for a < b (10 marks)

:::example "Create a circuit that calculates a < b, where a and b are 4-bit two's-complement values. The output is 1 when a < b. Hint: a < b means a − b < 0."
**Step 1: subtract.** Feed **a** and **b'** (each bit of b through a NOT gate) into a 4-bit adder with **Cin = 1**. That computes a − b.

**Step 2: is the result negative?** Look at the sign bit **S3** (the N flag).

**Step 3: correct for overflow.** If a − b overflows, S3 has the **wrong** sign. For example, a = 7, b = −1: a − b = 8, which doesn't fit in 4 bits, so it comes out as 1000 (−8). S3 says "negative" even though 7 > −1. So:

**a < b = N ⊕ V = S3 ⊕ (C3 ⊕ C4)**

where C3 is the carry into the last full adder and C4 is its carry out.

**The circuit:** 4 NOT gates (on b) → 4-bit ripple-carry adder (Cin = 1) → one XOR for V = C3 ⊕ C4 → one XOR for LT = S3 ⊕ V.

*Checked by computer on all 256 possible input pairs: correct every time. Using only S3, without the overflow correction, gives the wrong answer in 64 cases.*
:::

## 6. Shifts, and how bytes sit in memory

:::formal Shifts
- **Logical shift left (<<)**: move every bit left and fill with 0. Multiplies by 2.
- **Logical shift right (>>>)**: move right and fill with **0**. Divides an *unsigned* number by 2.
- **Arithmetic shift right (>>)**: move right and fill with a **copy of the sign bit**. Divides a *signed* number by 2 and keeps it negative.
:::

:::formal Endianness
A 32-bit word takes **4 bytes** of memory. In which order are they stored?
- **Big-endian:** most significant byte at the lowest address (reads "naturally", like writing a number)
- **Little-endian:** least significant byte first (Intel/AMD PCs and most phones)
:::

:::example Mock exam Q2 (10 marks): shift 0x80000004 right by one
0x80000004 = 1000 0000 … 0000 0100 is a **negative** number in two's complement (−2,147,483,644).

| | Result | Value | Big-endian bytes | Little-endian bytes |
|---|---|---|---|---|
| **Arithmetic** >> 1 | **0xC0000002** | −1,073,741,822 (exactly half ✓) | C0 00 00 02 | 02 00 00 C0 |
| **Logical** >>> 1 | **0x40000002** | +1,073,741,826 (the sign is lost) | 40 00 00 02 | 02 00 00 40 |

The arithmetic shift copied the sign bit (1), so the top hex digit went from 8 (1000) to **C** (1100). The logical shift brought in a 0, giving **4** (0100).
:::

## 7. Numbers with decimal points: floating point

To store 28.75 or 0.000001 or 6 000 000 000, computers use **scientific notation in binary**, defined by the **IEEE 754** standard.

:::formal IEEE 754 single precision (32 bits)
**[ sign: 1 bit ][ exponent: 8 bits ][ mantissa (fraction): 23 bits ]**
1. Convert to binary: 28.75 = 11100.11₂
2. **Normalise** to 1.xxx × 2ᵉ: 11100.11 = **1.110011 × 2⁴**
3. Sign = 0 (positive). Exponent = 4 + **127** (the "bias") = 131 = 10000011. Mantissa = the bits after the point: 1100110000…
4. **28.75 = 0 10000011 11001100000000000000000 = 0x41E60000**
:::

:::example Past exam Q5(d) (10 marks): how the ALU does 28.75 ÷ 14.375 and −13.625 × 2
**(i) 28.75 ÷ 14.375**
- 28.75 = 1.110011 × 2⁴ (**0x41E60000**). 14.375 = 1110.011₂ = 1.110011 × 2³ (**0x41660000**).
- To divide floating-point numbers, the ALU **XORs the signs** (0 ⊕ 0 = positive), **subtracts the exponents** (4 − 3 = 1) and **divides the mantissas** (1.110011 ÷ 1.110011 = 1.0).
- Result = 1.0 × 2¹ = **2** = 0x40000000.

**(ii) −13.625 × 2**
- −13.625 = −1101.101₂ = **−1.101101 × 2³** → sign 1, exponent 3 + 127 = 130 → **0xC15A0000**. And 2 = 1.0 × 2¹.
- To multiply, the ALU **XORs the signs** (1 ⊕ 0 = negative), **adds the exponents** (3 + 1 = 4) and **multiplies the mantissas** (1.101101 × 1.0 = 1.101101).
- Result = −1.101101 × 2⁴ = −11011.01₂ = **−27.25** = 0xC1DA0000. *(Multiplying by 2 only changes the exponent!)*

**Showing it on the monitor:** the binary result is converted back to decimal digits, and each character is sent to the display as an **ASCII code**: "2" = 0x32. For "−27.25" that's "−", "2", "7", ".", "2", "5".

*All four hex encodings were checked with a computer's own float32 conversion.*
:::

## 8. Inside the ALU

The ALU takes two operands and an **operation code**, computes every operation in parallel (add, subtract, AND, OR, XOR, shift), and a **multiplexer** passes only the one that was asked for. It also sets the **N, Z, C and V flags**. Everything in the ALU is built from the adders, multiplexers and gates of the last topic.

## 9. Mock exam: the CPU questions

:::example Q1: string-transfer instruction (10 marks)
Fetch/decode = 10 cycles, then 64 bytes × 15 cycles each.
- **Total = 10 + 64 × 15 = 970 clock cycles.**
- **Non-interruptible:** an interrupt that arrives just after the instruction starts must wait for all of it. Worst-case delay ≈ **970 cycles**.
- **Interruptible at the start of each byte:** the CPU only has to finish the current byte. Worst case ≈ **15 cycles**, about **65 times** more responsive. That's why long instructions are made interruptible.
:::

:::example Q5: a 24-bit instruction with a 6-bit opcode (10 marks)
- 6 opcode bits → 2⁶ = **64 different operations**
- The remaining **18 bits** → as an address they reach 2¹⁸ = **262,144 bytes (256 KB)** of directly addressable memory
- The **PC** must hold any address → at least **18 bits**. The **IR** holds a whole instruction → **24 bits**.
- **Immediate vs address:** as an *immediate*, the 18 bits **are** the data (0 to 262,143, or −131,072 to +131,071 as two's complement), so no memory access is needed. As an *address*, they say **where** the data is, so the CPU makes an extra memory access.
:::

:::example Q4 (DMA) and Q6 (RISC): key points for essay answers
**DMA (Direct Memory Access):**
- **Setup:** the CPU programs the DMA controller with the device, memory start address, byte count and direction.
- **Transfer:** the DMA controller takes control of the bus and moves data straight between the device and memory, while the CPU carries on with other work.
- **Completion:** the controller sends an **interrupt** to tell the CPU it's done.
- **Why it suits large transfers:** the CPU isn't involved once per byte, which saves a huge number of cycles.

**RISC (e.g. RISC-V vs the Little Man Computer):**
- Typical RISC features: simple **fixed-length** instructions, **load/store** design (only load and store touch memory), **many registers**, one simple operation per instruction.
- Port the code and you usually get **more** instructions.
- Faster? **Not automatically.** Time = instruction count × cycles per instruction × clock period. RISC wins through pipelining and fast clocks *in real hardware*, which the instruction set alone doesn't guarantee.
:::

:::exam Exam corner
Solved in this lesson: **Q5(d)** (floating point, 10 marks), **Q6(b)** (a < b circuit, 10 marks), and **mock Q1, Q2, Q4, Q5, Q6**.

**Common mistakes:**
- Forgetting the **+1** when making a two's complement
- Saying "overflow = carry out". For **signed** numbers, overflow is V, not C.
- Using the sign bit alone to compare signed numbers (Q6(b) needs N ⊕ V)
- Forgetting the exponent **bias of 127** in IEEE 754
- Mixing up arithmetic (copy the sign) and logical (fill with 0) right shifts
:::

:::tip One-minute summary
- **Two's complement:** invert + 1. The MSB is worth −2ⁿ⁻¹. Range −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1. Only one zero.
- **A − B = A + B' + 1:** one adder does both + and −.
- **Overflow:** same-sign inputs give an opposite-sign result. V = carry into MSB ⊕ carry out.
- **Signed a < b = N ⊕ V.**
- **Arithmetic right shift** keeps the sign. **Logical** fills with 0. **Big-endian** stores the MSB first.
- **IEEE 754:** sign | exponent + 127 | mantissa. Multiply: add the exponents. Divide: subtract them.
:::

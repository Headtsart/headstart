# Combinational Circuits

:::hook What happens when you press "+"?
When you type **7 + 5 =** on a calculator, no tiny person inside does the sum. The digits become binary, and a circuit called an **adder**, built from the gates you already know, produces 1100₂ = 12 in a few billionths of a second.

You've learned the tools: gates, Boolean algebra, K-maps. Now we build the **standard parts** that every computer is made from: **adders, multiplexers, decoders, encoders and comparators**. Engineers reuse them like Lego bricks.
:::

<figure class="figure figure-small"><img src="images/digital-logic/calculator.jpg" alt="A Casio fx-85WA scientific calculator" loading="lazy"><figcaption>Every calculator contains adder circuits like the ones in this lesson. <span class="credit">Photo: Christian Horvat, <a href="https://commons.wikimedia.org/wiki/File:Casio_fx-85WA_20050529.jpg" target="_blank" rel="noopener">CC BY-SA 3.0</a></span></figcaption></figure>

## 1. Combinational vs sequential

:::formal Definitions
- A **combinational circuit**'s outputs depend **only on its inputs right now**. It has no memory: same inputs, same output, every time. *(This lesson.)*
- A **sequential circuit**'s outputs also depend on what happened **before**, because it has memory. *(The last topic: flip-flops and counters.)*
:::

## 2. The half adder: adding two bits

| A | B | Carry C | Sum S |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | **1** | **0** |

The last row is 1 + 1 = **10₂**: write 0, carry 1. Look at the columns:
- **S** is 1 when the inputs differ, so **S = A ⊕ B** (XOR)
- **C** is 1 only when both are 1, so **C = AB** (AND)

## 3. The full adder: adding three bits

To add multi-bit numbers, each column must also add the **carry coming in** from the column to its right. A **full adder** adds A, B and Cin:

| A | B | Cin | Cout | S |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 |
| 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 |

:::formal Full adder equations
- **S = A ⊕ B ⊕ Cin**: S is 1 when an **odd** number of inputs are 1
- **Cout = AB + Cin(A ⊕ B)**, which simplifies to **AB + ACin + BCin**

A full adder = **two half adders + one OR gate**.
:::

:::tip Recognise it?
Cout = AB + ACin + BCin is the **majority function**, the examiners' vote from the SOP lesson. The carry is 1 when at least two of the three inputs are 1. ("Majority function" is on your course outline.)
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/adders.svg" alt="Half adder circuit with an XOR gate for S and an AND gate for C, and a full adder block with inputs A, B, Cin and outputs S and Cout" loading="lazy"><figcaption>Left: the half adder is just one XOR and one AND. Right: the full adder adds a carry input.</figcaption></figure>

## 4. Adding whole numbers: the ripple-carry adder

Chain full adders together, one per bit. Each **Cout** feeds the next adder's **Cin**:

<figure class="figure figure-diagram"><img src="images/digital-logic/ripple-adder.svg" alt="Four full adders FA3 to FA0 in a row with carries C1 to C4 passing from right to left" loading="lazy"><figcaption>A 4-bit ripple-carry adder. The final carry C4 tells you the answer didn't fit in 4 bits.</figcaption></figure>

:::playground adder
:::

:::real Ripple vs carry-look-ahead
In a ripple adder, FA3 can't finish until the carry has travelled through FA0, FA1 and FA2. For a 64-bit processor that's 64 steps of waiting. Real CPUs use **carry-look-ahead adders** (on your outline), which compute all the carries at once with extra logic. It's a trade: more gates for more speed.
:::

## 5. Multiplexers: a digital selector switch

:::plain The big idea
A **multiplexer (MUX)** has several data inputs and **one** output. **Select lines** choose which input gets through, like the input button on a TV remote that picks HDMI 1, HDMI 2 or AV.
:::

:::formal MUX equations
- **2-to-1 MUX** (1 select line S): **Y = S'·I0 + S·I1**
- **4-to-1 MUX** (2 select lines S1 S0): **Y = S1'S0'·I0 + S1'S0·I1 + S1S0'·I2 + S1S0·I3**
- In general, 2ⁿ inputs need **n** select lines.
:::

:::playground mux
:::

:::example Exam trick: build any function with a MUX
Make the **majority function F(A, B, C)** with one 4-to-1 MUX. Connect A and B to the select lines, then work out what F is in terms of C for each AB:

| A B | F | So connect |
|---|---|---|
| 0 0 | 0 (never 2 ones) | I0 = **0** |
| 0 1 | 1 only if C = 1 | I1 = **C** |
| 1 0 | 1 only if C = 1 | I2 = **C** |
| 1 1 | always 1 | I3 = **1** |

Done: no other gates needed.
:::

A **demultiplexer (DEMUX)** does the opposite: one input is sent to **one of several outputs**, chosen by the select lines. Together, a MUX and DEMUX let many signals take turns sharing **one wire**. That's how phone networks carried many calls on one cable.

## 6. Decoders: "which one?"

:::formal Decoder
An **n-to-2ⁿ decoder** has n inputs and 2ⁿ outputs. **Exactly one output is 1**: the one whose number matches the input.

| A | B | D0 | D1 | D2 | D3 |
|---|---|---|---|---|---|
| 0 | 0 | **1** | 0 | 0 | 0 |
| 0 | 1 | 0 | **1** | 0 | 0 |
| 1 | 0 | 0 | 0 | **1** | 0 |
| 1 | 1 | 0 | 0 | 0 | **1** |

D0 = A'B', D1 = A'B, D2 = AB', D3 = AB. **Each output is a minterm!**
:::

:::tip Any function from a decoder
Because a decoder produces every minterm, **one decoder + one OR gate** makes any function. A full adder's S = Σm(1, 2, 4, 7): take a 3-to-8 decoder and OR together outputs 1, 2, 4 and 7.
:::

:::real Where decoders are used
- **Memory chips**: the address decides which **one** memory location is switched on
- **7-segment displays**: a BCD-to-7-segment decoder lights the right bars
- **CPU instructions**: the opcode is decoded to activate the right operation
:::

:::example Mock exam (10 marks): cache set selection with a decoder
**"A direct-mapped cache has four sets and a block size of 16 bytes. The processor issues the 8-bit address 10010110. Identify the address fields, which set is selected, and the output pattern S0–S3."**

1. **Offset:** a block holds 16 = 2⁴ bytes, so the lowest **4 bits** choose the byte: 0110₂ = **byte 6**.
2. **Set index:** 4 = 2² sets, so the next **2 bits** choose the set: 01₂ = **set 1**.
3. **Tag:** the remaining **2 bits**: **10**. They're stored with the block to check it's the right one.
4. A **2-to-4 decoder** takes the index bits 01 and activates exactly one output: **S0 S1 S2 S3 = 0 1 0 0**.
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/cache-decoder.svg" alt="Address 10010110 split into tag 10, set index 01 and offset 0110; the index feeds a 2-to-4 decoder whose output S1 is 1" loading="lazy"><figcaption>The address is split into fields, and the decoder turns the index into "switch on set 1".</figcaption></figure>

## 7. Encoders: the reverse of a decoder

An **encoder** has 2ⁿ inputs (only one active) and produces the n-bit **number** of the active input. A **4-to-2 encoder** turns "input D2 is on" into **10**.

**Priority encoder:** what if two inputs are on at once? A priority encoder outputs the **highest-numbered** active input. It also has a "valid" output that shows whether any input is on. Your keyboard controller and a CPU's interrupt handler both use one to decide **which request to serve first**.

## 8. Comparators: is A bigger, smaller or equal?

:::formal 1-bit comparator
| | Equation | Meaning |
|---|---|---|
| A > B | **AB'** | A is 1 and B is 0 |
| A < B | **A'B** | A is 0 and B is 1 |
| A = B | **(A ⊕ B)'** = A'B' + AB | XNOR: the bits are the same |
:::

For **4-bit** numbers:
- **Equal**: every pair of bits is equal, so AND the four XNORs together
- **Greater/less**: compare from the **most significant bit** down. The first position where the bits differ decides.

(Comparing **signed** numbers is harder. That's exam question 6(b), solved in the next topic.)

## 9. Putting it together: the ALU

An **Arithmetic Logic Unit (ALU)** is the calculator inside a CPU. It's made of the parts in this lesson: an **adder** (for + and −), AND/OR/XOR gates (for logic), and a **multiplexer** that picks which result to output, based on an **operation code**. A **1-bit ALU** slice is repeated 16, 32 or 64 times for a full ALU, exactly as on your outline. More in the next topic.

:::exam Exam corner
- **Mock exam Q3** (cache + decoder, 10 marks): solved in section 6.
- Common short questions: "design a full adder from half adders", "implement F with a MUX / decoder", "write the equations of a 4-to-1 MUX".

**How to collect full marks:**
- Always give the **truth table**, the **equations** and the **circuit**.
- For "implement with a MUX", show the table of what each data input is connected to.

**Common mistakes:**
- Mixing up decoder (n → 2ⁿ) and encoder (2ⁿ → n)
- Forgetting the carry input in a full adder
- Wrong number of select lines: 8 inputs need **3**, not 8
:::

:::tip One-minute summary
- **Half adder:** S = A ⊕ B, C = AB. **Full adder:** S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B), which is the majority function.
- **Ripple-carry adder** = full adders chained by their carries. Simple but slow, so CPUs use carry-look-ahead.
- **MUX:** select lines choose one of 2ⁿ inputs. It can implement any function.
- **Decoder:** n inputs → 2ⁿ outputs, exactly one is 1 (each output is a minterm). Decoder + OR = any function.
- **Encoder:** the reverse. A **priority** encoder picks the highest active input.
- **Comparator:** A > B = AB', A < B = A'B, A = B = XNOR.
:::

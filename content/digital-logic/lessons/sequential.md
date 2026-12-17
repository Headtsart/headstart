# Flip-Flops, Registers & Counters

:::hook How can wires remember anything?
Everything you've built so far **forgets instantly**: change the inputs and the old output is gone. But your phone remembers your contacts, a calculator remembers the number you typed, and a microwave counts down the seconds.

The trick is **feedback**: feed a gate's output back into its own input, and the circuit can **hold** a value. Add a **clock** (a steady tick-tick-tick signal) to control *when* values change, and you get **sequential circuits**: flip-flops, registers, counters, and ultimately all of computer memory.
:::

<div class="figure-row">
<figure class="figure"><img src="images/digital-logic/ram-module.jpg" alt="Front and back of a 2 GB DDR2 RAM memory module with black memory chips" loading="lazy"><figcaption><strong>A RAM module.</strong> It stores data using billions of tiny memory cells, based on the same idea of feedback. <span class="credit">Photo: An-d, <a href="https://commons.wikimedia.org/wiki/File:Swissbit_2GB_PC2-5300U-555.jpg" target="_blank" rel="noopener">CC BY-SA 3.0</a></span></figcaption></figure>
<figure class="figure"><img src="images/digital-logic/crystal-oscillator.jpg" alt="A small metal quartz crystal oscillator marked 4.000" loading="lazy"><figcaption><strong>A 4 MHz quartz crystal:</strong> a clock that ticks 4 million times a second. Your phone's processor ticks about 3 billion times a second. <span class="credit">Photo: Omegatron, <a href="https://commons.wikimedia.org/wiki/File:Crystal_oscillator_4MHz.jpg" target="_blank" rel="noopener">CC BY-SA 3.0</a></span></figcaption></figure>
</div>

## 1. Key ideas

:::formal Vocabulary
- **State**: the value a circuit is currently remembering (Q)
- **Clock (CLK)**: a square wave that tells the circuit **when** to update
- **Edge-triggered**: the circuit changes only at the instant the clock **rises** (0 → 1) or falls, not while it's steady
- **Q+ (next state)**: the value Q will have after the next clock edge
:::

## 2. The SR latch: the simplest memory

Two NOR gates, each feeding its output into the other's input. The loop **holds** Q.

| S (set) | R (reset) | Q+ | Meaning |
|---|---|---|---|
| 0 | 0 | Q | **hold**: remember the old value |
| 0 | 1 | 0 | **reset** |
| 1 | 0 | 1 | **set** |
| 1 | 1 | ? | **invalid**: not allowed |

A **latch** responds whenever its inputs change. A **flip-flop** is a latch that only listens at the **clock edge**, so everything in a system changes together, in step.

## 3. The flip-flop family

| Flip-flop | Behaviour | Characteristic equation |
|---|---|---|
| **D** (data) | Q+ = D. Copies D at each clock edge. | **Q+ = D** |
| **JK** | 00 hold, 01 reset, 10 set, **11 toggle** | **Q+ = JQ' + K'Q** |
| **T** (toggle) | T = 1 flips Q, T = 0 holds | **Q+ = T ⊕ Q** |

The JK fixes the SR latch's problem: the "both 1" case now does something useful (toggle).

:::playground jk
:::

:::formal Excitation table (for design): which inputs give the change I want?
| Q → Q+ | D | J K | T |
|---|---|---|---|
| 0 → 0 | 0 | 0 X | 0 |
| 0 → 1 | 1 | 1 X | 1 |
| 1 → 0 | 0 | X 1 | 1 |
| 1 → 1 | 1 | X 0 | 0 |

With **D flip-flops, D is simply the next state**, which is why D flip-flops make design easiest.
:::

## 4. Registers

A **register** is a row of n flip-flops sharing one clock, storing an **n-bit** number. The PC and IR from the last lesson are registers.

A **shift register** passes each bit to its neighbour on every clock edge:

| Clock | Serial in | Q3 Q2 Q1 Q0 |
|---|---|---|
| start | | 0 0 0 0 |
| 1 | 1 | 1 0 0 0 |
| 2 | 0 | 0 1 0 0 |
| 3 | 1 | 1 0 1 0 |
| 4 | 1 | 1 1 0 1 |

After 4 clocks, the 4 bits that arrived **one at a time** (serially) sit **side by side** (in parallel). That's how **USB** (Universal **Serial** Bus) and network cables receive data.

## 5. Counters, frequency dividers and timers

:::formal Two kinds of counter
- **Asynchronous (ripple) counter:** T flip-flops with T = 1. Each one is clocked by the **previous** flip-flop's output. Simple, but the changes ripple through one after another.
- **Synchronous counter:** **all** flip-flops share the same clock, and logic decides which ones toggle. Faster, with no ripple delay.
- A **mod-N counter** counts 0 … N − 1 and starts again.
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/counter-timing.svg" alt="Timing diagram: CLK, then Q0 toggling every rising edge, Q1 every second edge, Q2 every fourth edge, counting 0 to 7" loading="lazy"><figcaption>A 3-bit up-counter's timing diagram. Read Q2 Q1 Q0 down any column to get the count. Each output has <strong>half the frequency</strong> of the one above it.</figcaption></figure>

:::real Timers and clocks
A 4 MHz crystal ticks 4,000,000 times a second. Count 4,000,000 ticks with a counter and you've measured **exactly 1 second**. That's how microwave timers, digital watches and the Arduino's `delay()` work (the ATmega microcontroller project is on your course outline).
:::

## 6. How to design a synchronous counter

:::formal Design method (D flip-flops)
1. List the states, and decide how many flip-flops you need: n flip-flops give 2ⁿ states.
2. Write the **state table**: current state → next state (and outputs).
3. For D flip-flops: **D = next state bit**.
4. Use a **K-map** for each D input. Unused states are **don't-cares**.
5. Draw the circuit: flip-flops + the next-state logic + the output logic.
:::

## 7. Past exam Q6(a), fully worked (10 marks)

:::example "Construct a truth table and a logic circuit that emits the repeating 2-bit sequence 00, 01, 00, 10, 00, 11. It should have 2 output bits, plus clock and clear inputs. Every 6 cycles the sequence repeats. You may use flip-flops."
**Step 1: how many states?** The output 00 appears **three times**, so the output alone can't tell the circuit what comes next. We need **6 distinct states**: a **mod-6 counter** (0 → 5). 2² = 4 is too few, and 2³ = 8 is enough, so we need **3 D flip-flops** (Q2 Q1 Q0), and states 6 and 7 are unused.

**Step 2: state table with outputs.**

| Count | Q2 Q1 Q0 | Next state | D2 D1 D0 | Output Y1 Y0 |
|---|---|---|---|---|
| 0 | 000 | 001 | 0 0 1 | **00** |
| 1 | 001 | 010 | 0 1 0 | **01** |
| 2 | 010 | 011 | 0 1 1 | **00** |
| 3 | 011 | 100 | 1 0 0 | **10** |
| 4 | 100 | 101 | 1 0 1 | **00** |
| 5 | 101 | 000 | 0 0 0 | **11** |
| 6, 7 | 110, 111 | X | X X X | XX |

**Step 3: K-maps** (with 6 and 7 as don't-cares):
- D2 = Σm(3, 4) + d(6, 7) → **D2 = Q1Q0 + Q2Q0'**
- D1 = Σm(1, 2) + d(6, 7) → **D1 = Q2'Q1'Q0 + Q1Q0'**
- D0 = Σm(0, 2, 4) + d(6, 7) → **D0 = Q0'**

**Step 4: output logic.**
- Y1 = Σm(3, 5) + d(6, 7) → **Y1 = Q2Q0 + Q1Q0**
- Y0 = Σm(1, 5) + d(6, 7) → **Y0 = Q1'Q0**

**Step 5: clock and clear.** All three flip-flops share **CLK**. **CLEAR** connects to every flip-flop's asynchronous reset, forcing state 000, which outputs 00 (the start of the sequence).

**Bonus (shows deep understanding):** if the circuit ever powers up in an unused state, it goes **110 → 111 → 100** and then follows the normal cycle. It **corrects itself**.

*Simulated by computer: the outputs are 00 01 00 10 00 11 00 01 … ✓*
:::

<figure class="figure figure-diagram"><img src="images/digital-logic/seqgen-block.svg" alt="Block diagram: next-state logic feeding three D flip-flops, feedback to the next-state logic, and output logic producing Y1 Y0; clock and clear into the flip-flops" loading="lazy"><figcaption>The complete design. Every synchronous sequential circuit has this same shape.</figcaption></figure>

Step through the circuit yourself, one clock edge at a time:

:::playground seqgen
:::

Check the K-map for D1 yourself (Q2 Q1 Q0 are A B C in the solver):

:::playground kmap
3 1,2 d:6,7
:::

:::exam Exam corner
**UG DCIT 203 2020/21 Q6(a)** (10 marks) is fully solved above. Your outline also lists **flip-flops, counters, frequency dividers, timers and registers**, all covered here.

**How to collect full marks:**
- Justify the **number of flip-flops** (states ≤ 2ⁿ)
- Show the **state table**, the **K-maps** (with don't-cares) and the **final equations**
- Explain how **clock** and **clear** are connected

**Common mistakes:**
- Using only 2 flip-flops because the output has 2 bits (the repeated 00 makes that impossible)
- Forgetting that the unused states are don't-cares
- Mixing up latches (level-sensitive) and flip-flops (edge-triggered)
- Using S = R = 1 on an SR latch
:::

:::tip One-minute summary
- **Sequential** = output depends on inputs **and** stored state. Memory comes from **feedback**.
- **SR latch:** set/reset/hold, and 11 is invalid. **D:** Q+ = D. **JK:** 11 toggles. **T:** Q+ = T ⊕ Q.
- **Register** = n flip-flops storing n bits. **Shift register** = serial ↔ parallel.
- **Counters:** ripple (asynchronous) or synchronous. Each stage halves the frequency, so counters divide frequencies and build timers.
- **Design:** states → state table → D = next state → K-maps (unused states = X) → circuit.
:::

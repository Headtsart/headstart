# The Derivative from First Principles

:::hook From "average" speed to speed "right now"
Accra to Kumasi is about 250 km. If the trip takes 5 hours, your **average** speed is 50 km/h. But the speedometer showed 80 on the highway and 0 in traffic at Nsawam. Each reading is a speed **at one instant**.

The **derivative** is the mathematical version of a speedometer: the **instantaneous rate of change**. On a graph, it's the **slope of the curve at a single point**. Today you'll build it from scratch using the limits you just learned. That's what "first principles" means, and both WIUC papers ask for it (**5 marks** each).
:::

<div class="figure-row"><figure class="figure"><img src="images/calculus/isaac-newton.jpg" alt="Portrait painting of Isaac Newton in 1689 with long grey hair" loading="lazy"><figcaption><strong>Isaac Newton</strong> (England) developed calculus in the 1660s to explain motion and gravity. <span class="credit">Photo: Godfrey Kneller, public domain</span></figcaption></figure><figure class="figure"><img src="images/calculus/gottfried-leibniz.jpg" alt="Portrait painting of Gottfried Leibniz wearing a large dark wig" loading="lazy"><figcaption><strong>Gottfried Leibniz</strong> (Germany) developed it independently, and gave us the notation dy/dx and ∫. <span class="credit">Photo: Christoph Bernhard Francke, public domain</span></figcaption></figure></div>

## 1. Average rate of change: the slope of a secant

:::formal Average rate of change of f from x = a to x = a + h
$$\frac{\Delta y}{\Delta x} = \frac{f(a+h) - f(a)}{h}$$
On a graph, this is the slope of the **secant line** through the two points $(a, f(a))$ and $(a+h, f(a+h))$.
:::

:::example A falling stone: $s(t) = 5t^2$ metres after $t$ seconds
Average speed between $t = 1$ and $t = 2$: $\dfrac{s(2) - s(1)}{2 - 1} = \dfrac{20 - 5}{1} = 15$ m/s.

Now shrink the time gap $h$:

| h | $\dfrac{s(1+h) - s(1)}{h}$ |
|---|---|
| 1 | 15 |
| 0.1 | 10.5 |
| 0.01 | 10.05 |
| 0.001 | 10.005 |

The average speeds **approach 10 m/s**. That's the stone's speed at exactly $t = 1$.
:::

<figure class="figure figure-diagram"><img src="images/calculus/secant-tangent.svg" alt="On the curve y = x squared, secant lines from P(1,1) to Q(3,9) and Q(2,4) get closer to the tangent line at P, whose slope is 2" loading="lazy"><figcaption><strong>Secant → tangent.</strong> As the second point slides towards P, the secant slopes (4, 3, 2.1, 2.01…) approach the tangent slope: the derivative.</figcaption></figure>

## 2. The derivative: let the gap shrink to zero

:::formal Definition (first principles)
$$f'(x) = \lim_{h\to 0}\frac{f(x+h) - f(x)}{h}$$
**Notation:** $f'(x)$, $\dfrac{dy}{dx}$, $y'$ and $\dfrac{d}{dx}f(x)$ all mean the same thing.

Geometrically, as $h \to 0$ the secant line becomes the **tangent line**, and $f'(x)$ is its slope.
:::

Drag the slider and watch the tangent's slope change. Tick "also draw f′(x)" to see the slope at **every** point drawn as its own curve:

:::playground graph
x^2 ; -3 ; 3 ; tangent
:::

For $f(x) = x^2$ the slope is always **double the x-value**: $f'(x) = 2x$. Section 3 proves it.

## 3. The four-step method

:::formal Finding f′(x) from first principles
1. Write out **f(x + h)**
2. Subtract: **f(x + h) − f(x)**, and simplify. The terms without h should cancel.
3. Divide by **h**, and cancel the h (this removes the $\frac{0}{0}$ problem)
4. Let **h → 0**
:::

:::example Past exam (Aug 2021, 5 marks): $f(x) = x^2 + 1$
1. $f(x+h) = (x+h)^2 + 1 = x^2 + 2xh + h^2 + 1$
2. $f(x+h) - f(x) = x^2 + 2xh + h^2 + 1 - (x^2 + 1) = 2xh + h^2$
3. $\dfrac{2xh + h^2}{h} = 2x + h$
4. $f'(x) = \lim_{h\to0}(2x + h) = \boxed{2x}$

The "+1" disappeared in step 2. Adding a constant shifts the graph up but doesn't change its slope.
:::

:::example Past exam (May 2024, 5 marks): $f(x) = \dfrac{1}{x^2}$
1. $f(x+h) = \dfrac{1}{(x+h)^2}$
2. Use a common denominator:
$$\frac{1}{(x+h)^2} - \frac{1}{x^2} = \frac{x^2 - (x+h)^2}{x^2(x+h)^2} = \frac{x^2 - x^2 - 2xh - h^2}{x^2(x+h)^2} = \frac{-2xh - h^2}{x^2(x+h)^2}$$
3. Divide by $h$: $\dfrac{-2x - h}{x^2(x+h)^2}$
4. Let $h \to 0$: $\dfrac{-2x}{x^2\cdot x^2} = \dfrac{-2x}{x^4} = \boxed{-\dfrac{2}{x^3}}$
:::

:::example $f(x) = \sqrt{x}$: rationalise
$$\frac{\sqrt{x+h} - \sqrt{x}}{h}\cdot\frac{\sqrt{x+h} + \sqrt{x}}{\sqrt{x+h} + \sqrt{x}} = \frac{(x+h) - x}{h(\sqrt{x+h} + \sqrt{x})} = \frac{1}{\sqrt{x+h} + \sqrt{x}}$$
As $h \to 0$: $\;f'(x) = \boxed{\dfrac{1}{2\sqrt{x}}}$
:::

:::tip Spot the pattern (preview of the next topic)
| $f(x)$ | $x$ | $x^2$ | $x^3$ | $x^{-2} = \frac{1}{x^2}$ | $x^{1/2} = \sqrt{x}$ |
|---|---|---|---|---|---|
| $f'(x)$ | $1$ | $2x$ | $3x^2$ | $-2x^{-3}$ | $\frac12 x^{-1/2}$ |

Bring the power down in front, then subtract 1 from the power: $\dfrac{d}{dx}x^n = nx^{n-1}$. That's the **power rule**. It saves you doing first principles every time, but **only use it when the question doesn't say "from first principles" or "using the definition"**.
:::

## 4. What the derivative tells you

:::plain Reading f′(x)
- $f'(x) > 0$: the graph is **going up** at that point
- $f'(x) < 0$: the graph is **going down**
- $f'(x) = 0$: the graph is **flat**, possibly at a peak or a valley (topic 6!)
- **Units:** if $s$ is in metres and $t$ in seconds, $\frac{ds}{dt}$ is in **m/s**. The derivative is always "units of y **per** unit of x".
:::

## 5. Equation of the tangent line

:::formal Tangent line to y = f(x) at x = a
Slope $m = f'(a)$, through the point $(a, f(a))$:
$$y - f(a) = f'(a)\,(x - a)$$
:::

:::example Tangent to $y = x^2$ at $(3, 9)$
$f'(x) = 2x$, so $m = f'(3) = 6$. Then $y - 9 = 6(x - 3)$, which gives $\boxed{y = 6x - 9}$.

Check with the grapher above: slide to x = 3 and the slope reads ≈ 6.
:::

## 6. When there's no derivative

A derivative needs a **single, clear tangent**. It fails at:
- **corners**, like $y = |x|$ at $x = 0$: the slope is −1 on the left and +1 on the right
- **breaks**, where the function isn't continuous
- **vertical tangents**, where the slope is infinite

So **differentiable ⇒ continuous**, but continuous doesn't always mean differentiable.

:::playground graph
abs(x) ; -3 ; 3 ; tangent
:::

:::real Where derivatives are used
- **Speedometers and GPS**: your phone's map app computes your speed as distance changes over tiny time intervals. That's a derivative, approximated.
- **Economics**: "marginal cost" is the derivative of the cost function, the extra cost of making **one more** item.
- **Medicine**: how fast a drug's concentration in the blood is rising or falling.
:::

:::exam Exam corner
**Solved in this lesson:** Aug 2021 B1(a) and May 2024 Q10(b), **5 marks each**.

**How to collect full marks:**
- Write the **definition** first: $f'(x) = \lim_{h\to0}\frac{f(x+h)-f(x)}{h}$
- Show all four steps. Expanding $(x+h)^2$ correctly is where marks are won.
- Keep writing "$\lim_{h\to0}$" until the last step, then substitute $h = 0$.

**Common mistakes:**
- Using the power rule when the question says "from first principles" (it scores almost nothing)
- Forgetting the brackets: $f(x+h) - f(x)$ means subtract **all** of f(x)
- Setting $h = 0$ **before** cancelling, which gives $\frac00$
:::

:::tip One-minute summary
- **Average rate** = slope of the secant $= \frac{f(a+h) - f(a)}{h}$.
- **Derivative** $f'(x) = \lim_{h\to0}\frac{f(x+h) - f(x)}{h}$ = slope of the tangent = instantaneous rate.
- **Four steps:** f(x+h) → subtract f(x) → divide by h → let h → 0.
- **Results:** $x^2 + 1 \to 2x$, $\;\frac{1}{x^2} \to -\frac{2}{x^3}$, $\;\sqrt x \to \frac{1}{2\sqrt x}$, and in general $x^n \to nx^{n-1}$.
- **Tangent line:** $y - f(a) = f'(a)(x - a)$. There's no derivative at corners or breaks.
:::

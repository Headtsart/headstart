# Limits & Continuity

:::hook The question calculus was invented to answer
A trotro's speedometer shows **60 km/h**. But speed is distance ÷ time, and at a single *instant* no time passes and no distance is covered: $\frac{0}{0}$. So what does "60 km/h *right now*" even mean?

The answer is a **limit**: measure over smaller and smaller time gaps (1 second, 0.1 s, 0.001 s…) and see what value the speed **settles towards**. Limits are the foundation of all calculus. Derivatives and integrals are both built from them.

In both WIUC ITW 218 papers, limits and continuity are worth about **10 marks** of the compulsory Section A. They're quick marks once you know the four tricks in this lesson.
:::

## 1. What a limit means

:::plain The big idea
$\lim_{x \to a} f(x) = L$ means: **as x gets closer and closer to a, f(x) gets closer and closer to L**.

It's about where f(x) is **heading**, not where it actually lands. f(a) might be different from L, or not exist at all, and the limit can still exist.
:::

Try $f(x) = \frac{x^2 - 1}{x - 1}$ at $x = 1$. Plugging in gives $\frac{0}{0}$, so f(1) is **undefined**. But look what happens nearby:

:::playground limit
(x^2 - 1)/(x - 1) ; 1
:::

From both sides, f(x) heads to **2**, so $\lim_{x\to1}\frac{x^2-1}{x-1} = 2$. The graph is the line $y = x + 1$ with a **hole** at (1, 2).

:::formal One-sided limits
- $\lim_{x\to a^-} f(x)$: approach from the **left** (x slightly less than a)
- $\lim_{x\to a^+} f(x)$: approach from the **right**
- The limit $\lim_{x\to a} f(x)$ **exists only if both one-sided limits exist and are equal.**
:::

## 2. Trick 1: just substitute

If f is a polynomial, or any "nice" function that is defined at a, the limit is simply $f(a)$:

$$\lim_{x\to 3}(x^2 + 2x) = 9 + 6 = 15$$

**Always try substitution first.** Only if you get $\frac{0}{0}$ do you need the other tricks. A result like $\frac{0}{0}$ is called an **indeterminate form**. It isn't an answer, it's a signal to simplify first.

## 3. Trick 2: factor and cancel

:::example Past exam (May 2024, 2 marks): $\lim_{t\to1}\dfrac{t^2+t-2}{t^2-1}$
Substituting gives $\frac{1+1-2}{1-1} = \frac{0}{0}$, so factor:

$$\frac{t^2+t-2}{t^2-1} = \frac{(t+2)(t-1)}{(t+1)(t-1)} = \frac{t+2}{t+1}\quad (t \ne 1)$$

Now substitute: $\dfrac{1+2}{1+1} = \boxed{\dfrac{3}{2}}$

*(The scan shows the limit point blurred. It's almost certainly t → 1, since that's the value giving 0/0.)*
:::

:::tip Why cancelling is allowed
The limit only cares about x **near** 1, never **at** 1. For every x ≠ 1, (t − 1)/(t − 1) = 1, so cancelling changes nothing that the limit can see.
:::

## 4. Trick 3: combine fractions, or rationalise

:::example Past exam (Aug 2021, 2 marks): $\lim_{t\to-2}\dfrac{\frac12+\frac1t}{2+t}$
Substitution gives $\frac{\frac12 - \frac12}{0} = \frac00$. Combine the top into one fraction:

$$\frac12 + \frac1t = \frac{t + 2}{2t} \quad\Rightarrow\quad \frac{\frac{t+2}{2t}}{2+t} = \frac{1}{2t}$$

So the limit is $\dfrac{1}{2(-2)} = \boxed{-\dfrac14}$
:::

With **square roots**, multiply top and bottom by the **conjugate**:

$$\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}\cdot\frac{\sqrt{x+4}+2}{\sqrt{x+4}+2} = \lim_{x\to0}\frac{x}{x(\sqrt{x+4}+2)} = \frac{1}{4}$$

## 5. Limits at infinity

:::formal Rule: divide by the highest power of x in the denominator
For $x \to \pm\infty$: $\dfrac{c}{x^n} \to 0$ for any constant $c$ and $n > 0$.
- Top degree < bottom degree → limit is **0**
- Same degree → limit is the **ratio of the leading coefficients**
- Top degree > bottom degree → limit is **±∞** (it doesn't exist as a number)
:::

:::example Past exams: $\lim_{x\to\infty}\dfrac{39}{x^2}$ (May 2024) and $\lim_{t\to-\infty}\dfrac{t^3-1}{t^2-1}$ (Aug 2021)
**(i)** As $x$ grows, $x^2$ grows without bound, so 39 is divided by an ever-bigger number: $\boxed{0}$

**(a)** Divide top and bottom by $t^2$:
$$\frac{t^3-1}{t^2-1} = \frac{t - \frac{1}{t^2}}{1 - \frac{1}{t^2}} \;\to\; \frac{t - 0}{1 - 0} = t \;\to\; -\infty$$
The top's degree (3) beats the bottom's (2), so the function keeps falling: the limit is $\boxed{-\infty}$. It **does not exist** as a finite number. Say exactly that in the exam.
:::

:::playground limit
(x^3 - 1)/(x^2 - 1) ; -inf
:::

## 6. Trig limits: the special one

:::formal The key trig limit (x in radians)
$$\lim_{x\to0}\frac{\sin x}{x} = 1 \qquad\text{and so}\qquad \lim_{x\to0}\frac{1-\cos x}{x} = 0$$
Very close to 0, **sin x ≈ x**. Check it in the explorer: type `sin(x)/x` with a = 0.
:::

:::example Past exam (Aug 2021): $\lim_{x\to0}\dfrac{\sin x}{\tan x}$
Write $\tan x = \frac{\sin x}{\cos x}$:
$$\frac{\sin x}{\tan x} = \sin x\cdot\frac{\cos x}{\sin x} = \cos x \;\to\; \cos 0 = \boxed{1}$$
:::

:::example Past exam (May 2024): $\lim_{x\to0}\dfrac{1-\cos x}{x\sin x}$
Substitution gives $\frac00$. Multiply top and bottom by $(1+\cos x)$ and use $1 - \cos^2 x = \sin^2 x$:
$$\frac{1-\cos x}{x\sin x}\cdot\frac{1+\cos x}{1+\cos x} = \frac{\sin^2 x}{x\sin x\,(1+\cos x)} = \frac{\sin x}{x}\cdot\frac{1}{1+\cos x}$$
$$\to\; 1\cdot\frac{1}{1+1} = \boxed{\frac12}$$
:::

:::playground limit
(1 - cos(x))/(x sin(x)) ; 0
:::

## 7. Continuity: graphs with no breaks

:::formal Definition
$f$ is **continuous at $x = a$** if all three hold:
1. $f(a)$ is defined
2. $\lim_{x\to a} f(x)$ exists (left limit = right limit)
3. $\lim_{x\to a} f(x) = f(a)$

In plain words: you can draw the graph through $x = a$ **without lifting your pen**.
:::

For **piecewise functions**, the only places a break can happen are where the formula changes. Make the pieces **meet** there.

:::example Past exam (Aug 2021, 4 marks): find c so that $g(x) = \begin{cases} x^2 & x < 4 \\ cx + 4 & x \ge 4\end{cases}$ is continuous
At $x = 4$, the left piece gives $4^2 = 16$ and the right piece gives $4c + 4$. They must be equal:
$$4c + 4 = 16 \;\Rightarrow\; c = \boxed{3}$$
:::

:::example Past exam (May 2024, 4 marks): find a and b
$f(x) = x^3$ for $x < -1$; $\;ax + b$ for $-1 \le x < 1$; $\;x^2 + 2$ for $x \ge 1$.

**At $x = -1$:** left gives $(-1)^3 = -1$, middle gives $-a + b$. So $-a + b = -1$.
**At $x = 1$:** middle gives $a + b$, right gives $1 + 2 = 3$. So $a + b = 3$.

Adding the two equations: $2b = 2 \Rightarrow b = 1$, and then $a = 2$.
$$\boxed{a = 2,\; b = 1}$$
**Check:** the middle piece is $2x + 1$: at $-1$ it gives $-1$ ✓, and at $1$ it gives $3$ ✓.
:::

See it: with $a = 2$, $b = 1$ the three pieces join smoothly. (The grapher draws one formula at a time, so here's the middle piece, $2x + 1$, between the joins.)

:::playground graph
2x + 1 ; -2 ; 2
:::

:::real Where continuity matters
Many real systems are **piecewise**: electricity tariffs (a different price per unit after a certain usage), income tax bands, delivery fees by distance. Engineers make sure the pieces **join up** (are continuous), so that using slightly more never makes the bill suddenly jump.
:::

:::exam Exam corner
**Solved in this lesson:** May 2024 Q1 (6 marks) and Q2 (4 marks), and Aug 2021 Q1 (6 marks) and Q5 (4 marks). That's **20 marks** of Section A across the two papers.

**How to collect full marks:**
- Always show the substitution that gives $\frac00$. It justifies why you factor.
- Write "lim" on **every line** until the final substitution.
- For "find the limit or show it does not exist", say **"does not exist (→ −∞)"** clearly.
- For continuity, state the condition: **left limit = right limit = f(a)**.

**Common mistakes:**
- Writing $\frac00 = 0$ or $\frac00 = 1$. It's **indeterminate**: simplify first!
- Forgetting that $\lim \frac{\sin x}{x} = 1$ needs **radians**
- Only checking **one** join in a three-piece function
:::

:::tip One-minute summary
- **Substitute first.** Use a trick only if you get $\frac00$.
- **Tricks:** factor and cancel · combine fractions · multiply by the conjugate · divide by the highest power (at ∞).
- **At ∞:** compare degrees. Top < bottom → 0 · equal → ratio of leading coefficients · top > bottom → ±∞.
- $\lim_{x\to0}\frac{\sin x}{x} = 1$, $\;\tan x = \frac{\sin x}{\cos x}$, $\;1-\cos^2x = \sin^2x$.
- **Continuous at a:** $f(a)$ defined, limit exists, and they're equal. For piecewise functions, make each join meet.
:::

# Maxima, Minima & Curve Shape

:::hook Finding the best
A business wants **maximum profit**. A farmer wants the **largest field** for a fixed length of fencing. A drug should reach its **peak** level at the right time. All of these are about finding the highest or lowest point of a function.

At a peak or a valley, the graph is momentarily **flat**: the derivative is **0**. That one idea is the key to this topic, which is worth **23 marks** across the WIUC papers.
:::

## 1. Critical numbers

:::formal Definition
A **critical number** of f is a value c where $f'(c) = 0$ **or** $f'(c)$ doesn't exist.
Local maxima and minima can **only** happen at critical numbers. But not every critical number is a max or a min!
:::

## 2. Increasing and decreasing

:::formal The first-derivative test
- $f'(x) > 0$ on an interval → f is **increasing** there
- $f'(x) < 0$ → f is **decreasing**
- At a critical number c:
  - f′ changes from **+ to −** → **local maximum**
  - f′ changes from **− to +** → **local minimum**
  - f′ **doesn't change sign** → neither (just a flat spot)
:::

Use a **sign table**: mark the critical numbers on a number line, then test one value in each interval.

:::example Past exam (Aug 2021, 10 marks): $f(x) = (x+2)(x-1)^2$
Expanding: $f(x) = x^3 - 3x + 2$, so $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$.

**Critical numbers:** $x = -1$ and $x = 1$.

| Interval | $x < -1$ | $-1 < x < 1$ | $x > 1$ |
|---|---|---|---|
| Sign of $f'$ (test −2, 0, 2) | $+$ | $-$ | $+$ |
| f is | increasing ↗ | decreasing ↘ | increasing ↗ |

**(a)** Increasing on $(-\infty, -1)$ and $(1, \infty)$. Decreasing on $(-1, 1)$.

**(b)** + to − at $x = -1$: **local max**, $f(-1) = (1)(4) = 4$. − to + at $x = 1$: **local min**, $f(1) = 0$.

**(c)** $f''(x) = 6x$: concave **down** for $x < 0$, concave **up** for $x > 0$. **Inflection point at $(0, 2)$**.
:::

:::playground graph
(x+2)(x-1)^2 ; -3 ; 2.5 ; tangent
:::

## 3. Concavity and inflection points

:::formal Second derivative
- $f''(x) > 0$ → **concave up** ∪ (holds water, like a smile)
- $f''(x) < 0$ → **concave down** ∩ (like a frown)
- An **inflection point** is where the concavity **changes**, i.e. f″ changes sign
- **Second-derivative test:** if $f'(c) = 0$ and $f''(c) > 0$ → local min; $f''(c) < 0$ → local max
:::

## 4. Past exam (May 2024, 10 marks): $f(x) = (x+2)(x-1)^3$

:::example Full solution
**(a)** Product rule: $f'(x) = (x-1)^3 + 3(x+2)(x-1)^2$. Factor out $(x-1)^2$:
$$f'(x) = (x-1)^2\big[(x-1) + 3(x+2)\big] = (x-1)^2(4x+5)$$
**Critical numbers:** $x = 1$ and $x = -\dfrac54$.

**(b)** $(x-1)^2 \ge 0$ always, so the sign of $f'$ is the sign of $(4x + 5)$:

| Interval | $x < -\frac54$ | $-\frac54 < x < 1$ | $x > 1$ |
|---|---|---|---|
| $f'$ | $-$ | $+$ | $+$ |
| f is | decreasing | increasing | increasing |

Decreasing on $(-\infty, -\frac54)$, increasing on $(-\frac54, \infty)$.

**(c)** − to + at $x = -\frac54$: **minimum**.
$$f\left(-\tfrac54\right) = \left(\tfrac34\right)\left(-\tfrac94\right)^3 = -\frac{2187}{256} \approx -8.54$$
At $x = 1$, f′ is + on both sides, so it's **neither** (a flat spot). There's **no maximum**: f → ∞.
:::

:::example Past exam (May 2024, 3 marks): max and min of $f(x) = (x^2-4)^3$
Chain rule: $f'(x) = 3(x^2-4)^2\cdot 2x = 6x(x^2-4)^2$. Critical numbers: $x = 0, \pm2$.

$(x^2-4)^2 \ge 0$, so the sign of f′ is the sign of x: − then +. So $x = 0$ is a **minimum**: $f(0) = (-4)^3 = \boxed{-64}$.

At $x = \pm2$, f′ doesn't change sign, so they're **not** extrema. There's **no maximum**, since f grows without limit.
:::

:::playground graph
(x^2 - 4)^3 ; -2.6 ; 2.6 ; tangent
:::

:::tip Closed interval? Check the endpoints too
On $[a, b]$, the **absolute** max/min is the biggest/smallest of: f at each critical number **and** f(a), f(b).
:::

:::real Where you'll see it
- **Business:** maximise profit P(x): solve P′(x) = 0
- **Engineering:** use the least material for a can that holds 330 ml
- **Data science:** "training" a model means **minimising** an error function, by following the derivative downhill
:::

:::exam Exam corner
**Solved here:** May 2024 Q3 (3 marks) and Q8 (10 marks), Aug 2021 B2 (10 marks).

**How to collect full marks:** factor f′ completely · show a sign table · give the max/min **values** (the y-values), not just the x-values · state when there is **no** max or min.

**Common mistakes:**
- Calling every critical number a max or a min
- Forgetting that a squared factor never changes sign
- Giving only x when the question asks for the value
:::

:::tip One-minute summary
- **Critical numbers:** $f' = 0$ or undefined.
- $f' > 0$ increasing, $f' < 0$ decreasing. + → − is a max, − → + is a min, no sign change is neither.
- $f'' > 0$ concave up, $f'' < 0$ concave down. An inflection point is where f″ changes sign.
:::

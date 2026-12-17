# Integration & Antiderivatives

:::hook Running the film backwards
Differentiation takes a position and gives you the velocity. But often you know the **rate** and want the **total**: a car's speedometer readings → distance travelled; water flowing out per minute → litres lost; MoMo deposits per day → total saved.

Going backwards, from a derivative to the original function, is called **integration** (or antidifferentiation). It's the second half of calculus, and the next lesson uses it to calculate areas and totals.
:::

## 1. Antiderivatives

:::formal Definition
F is an **antiderivative** of f if $F'(x) = f(x)$. The **indefinite integral** is
$$\int f(x)\,dx = F(x) + C$$
**Why + C?** $x^2$, $x^2 + 5$ and $x^2 - 100$ all have derivative $2x$. A constant disappears when you differentiate, so we must allow **any** constant when we integrate.
:::

## 2. The basic integrals

:::formal Reverse every derivative rule
| $f(x)$ | $\int f(x)\,dx$ |
|---|---|
| $x^n$ ($n \ne -1$) | $\dfrac{x^{n+1}}{n+1} + C$ (**add 1 to the power, divide by the new power**) |
| $\dfrac1x$ | $\ln\lvert x\rvert + C$ |
| $e^x$ | $e^x + C$ |
| $e^{kx}$ | $\dfrac1k e^{kx} + C$ |
| $\cos x$ | $\sin x + C$ |
| $\sin x$ | $-\cos x + C$ |
| $\sec^2 x$ | $\tan x + C$ |
| $k$ (a constant) | $kx + C$ |

Constants come out: $\int k f\,dx = k\int f\,dx$. Sums split: $\int (f + g) = \int f + \int g$.
:::

:::example Past exam (May 2024, 3 marks): $\displaystyle\int\left(5 + \frac23x^2 + \frac34x^3\right)dx$
Term by term:
$$= 5x + \frac23\cdot\frac{x^3}{3} + \frac34\cdot\frac{x^4}{4} + C = \boxed{5x + \frac29x^3 + \frac{3}{16}x^4 + C}$$
**Check by differentiating:** $5 + \frac23x^2 + \frac34x^3$ ✓. Always check your answer this way.
:::

:::example Rewrite as powers first
$$\int\sqrt{\frac{5}{x}}\,dx = \sqrt5\int x^{-1/2}\,dx = \sqrt5\cdot\frac{x^{1/2}}{1/2} + C = 2\sqrt{5x} + C$$
:::

## 3. Substitution: the chain rule backwards

:::formal u-substitution
If the integral contains a function **and its derivative** (up to a constant):
1. Let $u$ = the "inside" function
2. Find $du = u'(x)\,dx$
3. Rewrite the whole integral in u, integrate, then put x back
:::

:::example $\displaystyle\int\sqrt{x-1}\,dx$
$u = x - 1$, $du = dx$: $\;\int u^{1/2}\,du = \frac23u^{3/2} + C = \boxed{\tfrac23(x-1)^{3/2} + C}$
:::

:::example $\displaystyle\int\frac{\cos(1/t)}{t^2}\,dt$ (from Aug 2021 Q8(b))
$u = \frac1t$, $du = -\frac{1}{t^2}\,dt$, so $\frac{dt}{t^2} = -du$:
$$\int\cos u\,(-du) = -\sin u + C = \boxed{-\sin\left(\tfrac1t\right) + C}$$
:::

:::example $\displaystyle\int 200e^{-t/5}\,dt$ (from Aug 2021 B3)
Using $\int e^{kt}dt = \frac1k e^{kt}$ with $k = -\frac15$: $\;200\cdot(-5)e^{-t/5} + C = \boxed{-1000e^{-t/5} + C}$
:::

:::warning Common traps
- $\int x^{-1}dx$ is **not** $\frac{x^0}{0}$. It's $\ln|x|$.
- $\int \sin x\,dx = -\cos x$. The minus sign goes the **opposite** way from differentiation.
- **Don't forget + C** on indefinite integrals. It costs a mark.
:::

:::exam Exam corner
**Solved here:** May 2024 Q7(i) (3 marks), plus the antiderivatives you need for Q7(ii), Aug 2021 Q8 and B3 (finished in the next lesson).

**Always check** an integral by differentiating your answer.
:::

:::tip One-minute summary
- $\int x^n = \frac{x^{n+1}}{n+1} + C$ (n ≠ −1) · $\int\frac1x = \ln|x|$ · $\int e^{kx} = \frac1ke^{kx}$
- $\int\cos = \sin$ · $\int\sin = -\cos$ · always add **+ C**
- **Substitution:** u = the inside function, du = u′dx, rewrite everything in u
:::

# Implicit & Logarithmic Differentiation

:::hook When y won't stand alone
Most functions arrive as $y = \ldots$. But a circle is $x^2 + y^2 = 25$, which you can't write as one neat "y =" (it has a top half **and** a bottom half). And how would you differentiate $x^x$, where the variable is in the base **and** the power?

Two techniques handle these: **implicit differentiation** and **logarithmic differentiation**. Together they're worth **33 marks** across the two WIUC papers, more than any other topic.
:::

## 1. Implicit differentiation

:::formal Method
1. Differentiate **both sides** with respect to x
2. Every time you differentiate something containing **y**, multiply by $\dfrac{dy}{dx}$ (the chain rule, because y depends on x)
3. Collect the $\dfrac{dy}{dx}$ terms on one side, factor, and solve
:::

| Expression | Derivative with respect to x |
|---|---|
| $y^2$ | $2y\,y'$ |
| $y^4$ | $4y^3\,y'$ |
| $xy$ | $y + x\,y'$ (product rule!) |
| $\cos y$ | $-\sin y\cdot y'$ |

:::example Past exam (May 2024, 4 marks): $x^2 + y^2 = 25$
**(a)** $2x + 2y\,y' = 0 \Rightarrow \boxed{\dfrac{dy}{dx} = -\dfrac{x}{y}}$

**(b)** At $(3, 4)$ the slope is $-\frac34$. Tangent: $y - 4 = -\frac34(x - 3) \Rightarrow \boxed{3x + 4y = 25}$
:::

:::playground graph
sqrt(25 - x^2) ; -5 ; 5 ; tangent
:::

*(This graph shows the top half of the circle. Slide to x = 3 and the slope reads −0.75 ✓)*

:::example Past exam (Aug 2021, 10 marks): $y^2 + xy - x^2 = 11$ at $P(2,3)$
**Check the point:** $9 + 6 - 4 = 11$ ✓

**(a)** Differentiate: $2y\,y' + (y + x\,y') - 2x = 0$, so $y'(2y + x) = 2x - y$:
$$y' = \frac{2x - y}{2y + x}\quad\Rightarrow\quad y'(2,3) = \frac{4-3}{6+2} = \frac18$$
Tangent: $y - 3 = \frac18(x - 2) \Rightarrow \boxed{y = \tfrac18x + \tfrac{11}{4}}$ (or $x - 8y + 22 = 0$)

**(b)** Differentiate $y' = \frac{2x-y}{2y+x}$ with the quotient rule:
$$y'' = \frac{(2 - y')(2y + x) - (2x - y)(2y' + 1)}{(2y+x)^2}$$
At $(2, 3)$ with $y' = \frac18$:
$$y'' = \frac{\left(\frac{15}{8}\right)(8) - (1)\left(\frac54\right)}{64} = \frac{15 - \frac54}{64} = \boxed{\frac{55}{256}}$$
*(Checked numerically: 0.21484 ✓)*
:::

:::example Past exam (May 2024, 5 marks): $y''$ if $x^4 + y^4 = 16$
$4x^3 + 4y^3y' = 0 \Rightarrow y' = -\dfrac{x^3}{y^3}$

Quotient rule: $y'' = -\dfrac{3x^2\cdot y^3 - x^3\cdot 3y^2\,y'}{y^6}$. Substitute $y' = -\frac{x^3}{y^3}$ and multiply the top and bottom by y:
$$y'' = -\frac{3x^2y^4 + 3x^6}{y^7} = -\frac{3x^2(y^4 + x^4)}{y^7} = \boxed{-\frac{48x^2}{y^7}}$$
The trick in the last step: $x^4 + y^4 = 16$ from the original equation.
:::

:::example Past exam (Aug 2021, 5 marks): tangent to $y + x\cos y = \pi - 3$ at $(3, \pi)$
**Note:** the paper prints "$\pi^2 - 3$", but $(3,\pi)$ only lies on the curve if the right side is $\pi - 3$ (check: $\pi + 3\cos\pi = \pi - 3$). The constant doesn't affect the slope anyway.

Differentiate: $y' + \cos y - x\sin y\cdot y' = 0 \Rightarrow y' = \dfrac{-\cos y}{1 - x\sin y}$

At $(3, \pi)$: $y' = \dfrac{-(-1)}{1 - 3(0)} = 1$. Tangent: $\boxed{y = x + \pi - 3}$
:::

## 2. Logarithmic differentiation

:::formal When to use it, and how
Use it for **variable to a variable power** ($x^x$, $x^{\ln x}$) or for messy products and quotients.
1. Take $\ln$ of both sides, and use $\ln(a^b) = b\ln a$ to bring the power down
2. Differentiate implicitly: the left side becomes $\dfrac{1}{y}\,y'$
3. Multiply by y, then substitute the original function back in
:::

:::example Past exam (May 2024, 4 marks): $y = \sqrt{x^x}$
$y = x^{x/2}$, so $\ln y = \frac{x}{2}\ln x$

Differentiate (product rule on the right): $\dfrac{y'}{y} = \frac12\ln x + \frac{x}{2}\cdot\frac1x = \frac12(\ln x + 1)$
$$\boxed{y' = \tfrac12\sqrt{x^x}\,(\ln x + 1)}$$
:::

:::example Past exam (Aug 2021, 5 marks): $f(x) = x^{\ln x}$
$\ln f = \ln x\cdot\ln x = (\ln x)^2$

$\dfrac{f'}{f} = 2\ln x\cdot\dfrac1x$, so $\;f'(x) = \dfrac{2\ln x}{x}\,x^{\ln x} = \boxed{2\ln x\cdot x^{\ln x - 1}}$
:::

:::warning Why the power rule fails here
$\frac{d}{dx}x^x \ne x\cdot x^{x-1}$. The power rule needs a **constant** power. And it isn't $x^x\ln x$ either, because that rule needs a **constant** base. When both base and power vary, use logs.
:::

:::exam Exam corner
**Solved here:** May 2024 Q4, Q6, Q9(b) and Aug 2021 Q3, Q6, Q7, which is **33 marks**.

**How to collect full marks:**
- Show $\frac{dy}{dx}$ appearing **every time** you differentiate a y-term
- For tangent lines: find the slope, substitute the point, and use $y - y_1 = m(x - x_1)$
- For $y''$: substitute the expression for $y'$, then simplify using the original equation

**Common mistakes:**
- $\frac{d}{dx}(y^2) = 2y$. Wrong! It's $2y\,y'$.
- Forgetting the product rule on $xy$
- Logarithmic differentiation: forgetting to multiply by y at the end
:::

:::tip One-minute summary
- **Implicit:** differentiate both sides, attach $y'$ to every y-term, then solve for $y'$.
- **Tangent:** $m = y'$ at the point, then $y - y_1 = m(x - x_1)$.
- **$y''$:** differentiate $y'$ again, substitute $y'$, and use the original equation to simplify.
- **Logarithmic:** take ln of both sides, bring the power down, differentiate, then multiply by y.
:::

# Differentiation Rules

:::hook Shortcuts that save you pages
First principles works, but doing it for $\frac{x}{3 + e^x}$ would take a page of algebra. Mathematicians used first principles once for each **type** of function, found the patterns, and turned them into **rules**. With about ten rules you can differentiate almost anything in about a minute.

These rules carry the most marks in the course: **May 2024 Q5 (10 marks)** and **Aug 2021 Q4 (6 marks)**, and you'll need them again in every later topic.
:::

## 1. The basic rules

:::formal Rules
| Rule | Function | Derivative |
|---|---|---|
| Constant | $c$ | $0$ |
| Power | $x^n$ | $nx^{n-1}$ (works for **any** power n) |
| Constant multiple | $c\,f(x)$ | $c\,f'(x)$ |
| Sum / difference | $f \pm g$ | $f' \pm g'$ |
:::

:::example Rewrite as powers first
$$y = 3x^4 - \frac{5}{x^2} + 2\sqrt{x} = 3x^4 - 5x^{-2} + 2x^{1/2}$$
$$y' = 12x^3 + 10x^{-3} + x^{-1/2} = 12x^3 + \frac{10}{x^3} + \frac{1}{\sqrt x}$$
**Tip:** always turn roots and fractions into powers **before** differentiating.
:::

## 2. Exponential, logarithm and trig derivatives

:::formal Learn this table
| $f(x)$ | $f'(x)$ | | $f(x)$ | $f'(x)$ |
|---|---|---|---|---|
| $e^x$ | $e^x$ | | $\sin x$ | $\cos x$ |
| $a^x$ | $a^x \ln a$ | | $\cos x$ | $-\sin x$ |
| $\ln x$ | $\dfrac1x$ | | $\tan x$ | $\sec^2 x$ |
| | | | $\sec x$ | $\sec x\tan x$ |
| | | | $\csc x$ | $-\csc x\cot x$ |
| | | | $\cot x$ | $-\csc^2 x$ |

Memory aid: the "co-" functions (cos, csc, cot) all have a **minus sign** in their derivatives.
:::

$e^x$ is the only function that is its own derivative: its slope at every point equals its height. That's why it describes things that grow in proportion to their size, like compound interest and population.

## 3. The product rule

:::formal Product rule
$$(uv)' = u'v + uv'$$
"The derivative of the first times the second, plus the first times the derivative of the second."
:::

:::example Past exam (May 2024, 4 marks): $y = x^2\ln(2x)$
$u = x^2$, so $u' = 2x$. $\;v = \ln(2x) = \ln 2 + \ln x$, so $v' = \frac1x$.
$$y' = 2x\ln(2x) + x^2\cdot\frac{1}{x} = \boxed{2x\ln(2x) + x}$$
:::

## 4. The quotient rule

:::formal Quotient rule
$$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$$
Memory aid: **"low d-high minus high d-low, over low squared"**. The order matters because of the minus sign.
:::

:::example Past exam (May 2024, 3 marks): $f(x) = \dfrac{x}{3+e^x}$
$u = x$, $u' = 1$; $\;v = 3 + e^x$, $v' = e^x$
$$f'(x) = \frac{1\cdot(3+e^x) - x\cdot e^x}{(3+e^x)^2} = \boxed{\frac{3 + e^x - xe^x}{(3+e^x)^2}}$$
:::

:::example Past exam (Aug 2021, 6 marks): $f'(x)$ and $f''(x)$ for $f(x) = \dfrac{x^2}{1+2x}$
**First derivative:** $u = x^2$, $u' = 2x$; $\;v = 1 + 2x$, $v' = 2$
$$f'(x) = \frac{2x(1+2x) - 2x^2}{(1+2x)^2} = \frac{2x + 2x^2}{(1+2x)^2} = \boxed{\frac{2x(1+x)}{(1+2x)^2}}$$
**Second derivative:** apply the quotient rule again, with $u = 2x + 2x^2$ ($u' = 2 + 4x$) and $v = (1+2x)^2$ ($v' = 4(1+2x)$ by the chain rule):
$$f''(x) = \frac{(2+4x)(1+2x)^2 - (2x+2x^2)\cdot4(1+2x)}{(1+2x)^4}$$
Cancel one factor of $(1+2x)$:
$$= \frac{(2+4x)(1+2x) - 4(2x + 2x^2)}{(1+2x)^3} = \frac{2 + 8x + 8x^2 - 8x - 8x^2}{(1+2x)^3} = \boxed{\frac{2}{(1+2x)^3}}$$
:::

:::example Past exam (May 2024, 3 marks): $y = \dfrac{1-\sec x}{\tan x}$
**Smart move:** simplify first using $\sec x = \frac{1}{\cos x}$ and $\tan x = \frac{\sin x}{\cos x}$. Multiply top and bottom by $\cos x$:
$$y = \frac{\cos x - 1}{\sin x}$$
Quotient rule:
$$y' = \frac{(-\sin x)\sin x - (\cos x - 1)\cos x}{\sin^2 x} = \frac{-\sin^2x - \cos^2x + \cos x}{\sin^2 x} = \frac{\cos x - 1}{\sin^2 x}$$
Since $\sin^2 x = 1 - \cos^2 x = (1-\cos x)(1+\cos x)$:
$$y' = \frac{-(1-\cos x)}{(1-\cos x)(1+\cos x)} = \boxed{-\frac{1}{1+\cos x}}$$
(Using the quotient rule directly on sec and tan gives $\frac{\sec x(1-\sec x)}{\tan^2 x}$, which is the same thing. Either form earns the marks.)
:::

## 5. The chain rule: a function inside a function

:::formal Chain rule
$$\frac{d}{dx}f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)$$
"Differentiate the **outside**, keep the inside the same, then **multiply by the derivative of the inside**."
:::

:::example Chain rule in action
| Function | Outside / inside | Derivative |
|---|---|---|
| $(x^2-4)^3$ | $u^3$, $u = x^2 - 4$ | $3(x^2-4)^2\cdot 2x$ |
| $e^{-t/5}$ | $e^u$, $u = -t/5$ | $-\frac15 e^{-t/5}$ |
| $\sin(3x)$ | $\sin u$, $u = 3x$ | $3\cos(3x)$ |
| $\ln(2x)$ | $\ln u$, $u = 2x$ | $\frac{1}{2x}\cdot 2 = \frac1x$ |
| $\sqrt{x^2+1}$ | $u^{1/2}$ | $\frac{1}{2\sqrt{x^2+1}}\cdot 2x = \frac{x}{\sqrt{x^2+1}}$ |
:::

Check any derivative you find: type the function into the grapher, tick **"also draw f′(x)"**, and compare its shape with your answer.

:::playground graph
x/(3 + e^x) ; -3 ; 6 ; tangent
:::

:::real Where you'll see it
- **Physics:** if position is $s(t)$, then velocity is $s'(t)$ and acceleration is $s''(t)$.
- **Finance:** $A = P e^{rt}$ grows at a rate of $rPe^{rt}$ (chain rule).
- **Machine learning:** training a neural network is basically the **chain rule applied millions of times** (it's called "back-propagation").
:::

:::exam Exam corner
**Solved here:** May 2024 Q5(i)–(iii) (**10 marks**) and Aug 2021 Q4 (**6 marks**).

**How to collect full marks:**
- **Name the rule** and write out u, u′, v, v′ before substituting
- Simplify the numerator at the end, but don't expand the denominator
- For $f''$, cancel common factors before expanding

**Common mistakes:**
- Quotient rule written upside down ($uv' - u'v$)
- Forgetting the chain rule's "× derivative of the inside"
- $\frac{d}{dx}\cos x = \sin x$. Wrong! It's $-\sin x$.
- $\frac{d}{dx}\ln(2x) = \frac{1}{2x}$. Wrong! It's $\frac1x$.
:::

:::tip One-minute summary
- **Power:** $x^n \to nx^{n-1}$. Rewrite roots and fractions as powers first.
- $e^x \to e^x$, $\;\ln x \to \frac1x$, $\;\sin \to \cos$, $\;\cos \to -\sin$, $\;\tan \to \sec^2$, $\;\sec \to \sec\tan$
- **Product:** $u'v + uv'$. **Quotient:** $\frac{u'v - uv'}{v^2}$. **Chain:** outside′ × inside′.
:::

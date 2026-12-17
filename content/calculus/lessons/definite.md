# Definite Integrals & Net Change

:::hook Adding up infinitely many tiny pieces
A tank leaks water at a changing rate. How much leaks in 10 minutes? If the rate were constant, you'd multiply: rate × time. But it **changes**, so chop the 10 minutes into tiny slices, multiply rate × time in each slice, and add them all up. As the slices get infinitely thin, that sum becomes a **definite integral**: the **area under the rate graph**.

This is where calculus pays off: totals, areas, distances and volumes. It's worth **34 marks** across the WIUC papers.
:::

## 1. The definite integral and the Fundamental Theorem

:::formal Fundamental Theorem of Calculus
If F is any antiderivative of f, then
$$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$$
No "+ C" is needed, because it cancels in F(b) − F(a).
:::

:::plain What it means
$\int_a^b f(x)\,dx$ = the **signed area** between the graph and the x-axis from a to b. Area **above** the axis counts as **+**, and area **below** counts as **−**.
:::

<figure class="figure figure-diagram"><img src="images/calculus/riemann-area.svg" alt="The area under y = x squared from 0 to 3 filled with six rectangles; the rectangle total is 11.375 and the exact integral is 9" loading="lazy"><figcaption><strong>A definite integral is an area</strong>: the limit of the total area of thinner and thinner rectangles.</figcaption></figure>

## 2. Past exam integrals, step by step

:::example May 2024 Q7(ii): $\displaystyle\int_1^4\sqrt{\frac5x}\,dx$
$$\sqrt5\int_1^4 x^{-1/2}dx = \sqrt5\Big[2\sqrt x\Big]_1^4 = \sqrt5\,(4 - 2) = \boxed{2\sqrt5 \approx 4.472}$$
:::

:::example May 2024 Q7(iii): $\displaystyle\int_0^\pi(4\sin\theta - 3\cos\theta)\,d\theta$
$$\Big[-4\cos\theta - 3\sin\theta\Big]_0^\pi = \big(-4(-1) - 0\big) - \big(-4(1) - 0\big) = 4 + 4 = \boxed{8}$$
:::

:::example Aug 2021 Q8(a): $\displaystyle\int_3^4\sqrt{x-1}\,dx$
$$\Big[\tfrac23(x-1)^{3/2}\Big]_3^4 = \tfrac23\left(3^{3/2} - 2^{3/2}\right) = \tfrac23\left(3\sqrt3 - 2\sqrt2\right) = \boxed{2\sqrt3 - \tfrac43\sqrt2 \approx 1.578}$$
:::

:::example Aug 2021 Q8(b): $\displaystyle\int_2^3\frac{\cos(1/t)}{t^2}\,dt$
Antiderivative from the last lesson: $-\sin(1/t)$.
$$\Big[-\sin\tfrac1t\Big]_2^3 = -\sin\tfrac13 + \sin\tfrac12 = \boxed{\sin\tfrac12 - \sin\tfrac13 \approx 0.152}$$
*(Calculator in **radian** mode!)*
:::

*All four values were checked numerically.*

## 3. Net change: integrating a rate gives a total

:::formal Net Change Theorem
$$\int_a^b F'(t)\,dt = F(b) - F(a)$$
The integral of a **rate of change** is the **total change**.
- Integrate velocity → **displacement** (net change in position)
- Integrate a flow rate → **total volume**
:::

:::example Past exam (Aug 2021 B1(b), 5 marks): displacement in the first 5 minutes, $v = t^3 - 4t$
$$\text{Displacement} = \int_0^5(t^3 - 4t)\,dt = \Big[\tfrac{t^4}{4} - 2t^2\Big]_0^5 = \tfrac{625}{4} - 50 = \boxed{106.25}$$
**Note:** $v < 0$ for $0 < t < 2$ (it moves backwards first), so the **total distance** travelled would be $\int_0^5|v|\,dt$, which is larger. The question asks for displacement.
:::

:::playground graph
x^3 - 4x ; 0 ; 5
:::

:::example Past exam (Aug 2021 B3, 10 marks): the leaking tank
Water flows out at $200e^{-t/5}$ L/min, and the tank starts with 1000 L. How much is left after 10 minutes?

**Water out** $= \displaystyle\int_0^{10}200e^{-t/5}\,dt = \Big[-1000e^{-t/5}\Big]_0^{10} = -1000e^{-2} + 1000 = 1000(1 - e^{-2}) \approx 864.66$ L

**Left in the tank** $= 1000 - 864.66 = \boxed{1000e^{-2} \approx 135.3 \text{ litres}}$
:::

## 4. Areas from a graph

:::example Past exam (May 2024 Q10(a), 5 marks): $\displaystyle\int_{-4}^{2}[f(x) + 2x + 5]\,dx$
**Note:** the paper doesn't state the areas of regions A, B and C. This question is from Stewart's *Calculus*, where **each region has area 3**. We use that here. If your paper gives different areas, the method is the same.

**Split:** $\int_{-4}^2 f\,dx + \int_{-4}^2(2x+5)\,dx$
- $\int_{-4}^2 f\,dx$: A is below the axis (−3), B is above (+3), C is below (−3), so the total is **−3**
- $\int_{-4}^2(2x+5)\,dx = \Big[x^2 + 5x\Big]_{-4}^2 = (4 + 10) - (16 - 20) = 18$

**Answer:** $-3 + 18 = \boxed{15}$
:::

:::real Where you'll see it
- **Water and electricity bills:** total usage = the integral of the usage rate
- **Medicine:** the total exposure to a drug is the area under the concentration–time curve
- **Physics:** work done = the integral of force over distance
:::

:::exam Exam corner
**Solved here:** May 2024 Q7(ii)(iii), Q10(a) and Aug 2021 Q8, B1(b), B3: **34 marks** in total.

**How to collect full marks:** show the antiderivative in square brackets, substitute the top limit **minus** the bottom limit, and give exact answers (√, e) **and** decimals.

**Common mistakes:** subtracting in the wrong order · calculator in degree mode for trig · forgetting that areas below the axis count as negative · adding + C to a definite integral
:::

:::tip One-minute summary
- $\int_a^b f = F(b) - F(a)$ = signed area (below the axis counts as negative).
- Integral of a rate = total change: velocity → displacement, flow rate → volume.
- **Tank:** out = 1000(1 − e⁻²) ≈ 864.7 L, left ≈ 135.3 L.
:::

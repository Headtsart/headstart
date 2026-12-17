# Rates of Change, Motion & Related Rates

:::hook The derivative at work
A derivative is a **rate**: how fast something changes. Position changing gives **velocity**, velocity changing gives **acceleration**. When a balloon is inflated, its radius and volume both grow, and their rates are **linked**.

This topic turns derivatives into answers to real questions: *How fast? When does it stop? How quickly are two cars separating?* It's worth **12 marks** across the WIUC papers.
:::

## 1. Motion along a line

:::formal Position, velocity, acceleration
| Quantity | Formula | Meaning | Units (m, s) |
|---|---|---|---|
| Position | $s(t)$ | where it is | m |
| Velocity | $v = \dfrac{ds}{dt}$ | how fast, and which direction | m/s |
| Acceleration | $a = \dfrac{dv}{dt} = \dfrac{d^2s}{dt^2}$ | how fast the velocity changes | m/s² |

- $v > 0$: moving forward · $v < 0$: moving backward · $v = 0$: momentarily **at rest** (turning around)
- **Speed** = $|v|$
:::

:::example Past exam (May 2024, 6 marks): $s = t^3 - 3t$
**(i)** $v(t) = 3t^2 - 3$ m/s and $a(t) = 6t$ m/s²

**(ii)** $a(2) = 6(2) = \boxed{12 \text{ m/s}^2}$

**(iii)** $v = 0 \Rightarrow 3t^2 = 3 \Rightarrow t = \pm1$. Time can't be negative, so $\boxed{t = 1 \text{ s}}$.
:::

Slide the tangent along the position graph. The slope **is** the velocity: flat at $t = 1$, where the particle turns around.

:::playground graph
x^3 - 3x ; 0 ; 2.5 ; tangent
:::

## 2. Related rates

:::plain The big idea
When two quantities are connected by an equation, their **rates** are connected too. Differentiate the equation with respect to **time** t (implicitly) and you get an equation linking the rates.
:::

:::formal The 5-step method
1. **Draw a picture** and name the changing quantities
2. Write down what's **given** (rates and values) and what you **want**
3. Write an **equation** connecting the quantities (Pythagoras, area, volume, …)
4. **Differentiate with respect to t**, with a $\frac{d}{dt}$ on every changing quantity
5. **Substitute** the numbers **after** differentiating, then solve
:::

<figure class="figure figure-diagram"><img src="images/calculus/two-cars.svg" alt="A right-angled triangle: one car travels 50 miles west, the other 120 miles south, and the distance between them is the hypotenuse, 130 miles" loading="lazy"><figcaption><strong>Step 1 is always a picture.</strong> The exam's two-car problem: the distance between the cars is the hypotenuse.</figcaption></figure>

:::example Past exam (Aug 2021, 6 marks): two cars
One car drives **south at 60 mi/h**, the other **west at 25 mi/h**, from the same point. How fast is the distance between them increasing after **2 hours**?

1. Let $x$ = the west distance, $y$ = the south distance, $z$ = the distance between the cars (the hypotenuse of a right angle).
2. Given $\frac{dx}{dt} = 25$ and $\frac{dy}{dt} = 60$. After 2 h, $x = 50$ and $y = 120$. Want $\frac{dz}{dt}$.
3. Pythagoras: $z^2 = x^2 + y^2$. At 2 h, $z = \sqrt{50^2 + 120^2} = \sqrt{16900} = 130$.
4. Differentiate: $2z\dfrac{dz}{dt} = 2x\dfrac{dx}{dt} + 2y\dfrac{dy}{dt}$
5. $130\,\dfrac{dz}{dt} = 50(25) + 120(60) = 1250 + 7200 = 8450$

$$\frac{dz}{dt} = \frac{8450}{130} = \boxed{65 \text{ mi/h}}$$
:::

:::example Classic: a growing circular puddle
The radius grows at 2 cm/s. How fast is the area growing when r = 10 cm?

$A = \pi r^2 \Rightarrow \dfrac{dA}{dt} = 2\pi r\dfrac{dr}{dt} = 2\pi(10)(2) = 40\pi \approx 125.7$ cm²/s
:::

:::warning Substitute last!
Put numbers in **after** differentiating. If you substitute x = 50 first, x becomes a constant, and its rate would wrongly become 0.
:::

:::real Where you'll see it
- **Traffic and GPS:** how fast two vehicles approach each other (that's how collision-warning systems work)
- **Engineering:** how fast a water tank's level rises as it's filled
- **Economics:** how a change in price changes revenue over time
:::

:::exam Exam corner
**Solved here:** May 2024 Q9(a) (6 marks) and Aug 2021 Q2 (6 marks).

**How to collect full marks:** state the units in every answer, draw the diagram for related rates, and reject negative times with a reason.

**Common mistakes:** mixing up velocity and speed · substituting before differentiating · forgetting units
:::

:::tip One-minute summary
- $v = s'$, $\;a = v' = s''$. At rest when $v = 0$.
- **Related rates:** picture → equation → $\frac{d}{dt}$ of everything → substitute → solve.
- The two cars: $z\,z' = x\,x' + y\,y'$ gives 65 mi/h.
:::

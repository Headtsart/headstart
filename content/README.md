# How to add content

All study material lives in this `content/` folder. You never need to touch the JavaScript to add a course, topic, lesson or quiz.

```
content/
├── courses.json                 List of all courses on the home screen
└── <course-id>/
    ├── course.json              Course description + list of topics
    ├── lessons/<topic-id>.md    One lesson per topic (Markdown)
    ├── quizzes/<topic-id>.json  One quiz per topic
    └── past-questions.json      Exam bank for the whole course
```

## 1. Add a course

In `courses.json`, add an entry (or set `"ready": true` on an existing one):

```json
{ "id": "calculus", "title": "Calculus", "emoji": "📈", "color": "#db2777",
  "blurb": "Limits, differentiation and integration.", "ready": true }
```

Then create the folder `content/calculus/` with a `course.json`. Copy `digital-logic/course.json` and edit it.

## 2. Add a topic

In the course's `course.json`, each topic looks like:

```json
{ "id": "differentiation", "title": "Differentiation", "summary": "One line shown in the topic list.",
  "ready": true, "minutes": 20 }
```

- `"ready": false` shows the topic as **Coming soon**, which gives students a preview of the course roadmap.
- When `ready` is `true`, these two files **must** exist: `lessons/<id>.md` and `quizzes/<id>.json`.

## 3. Write a lesson (Markdown)

Normal Markdown works: `# Heading`, `**bold**`, tables, lists, `code`.

Plus **special boxes**:

```
:::hook Why should I care?
A real-life situation that makes the topic interesting.
:::
```

| Box type | Use it for |
|---|---|
| `hook` | Opening: why this matters, in real life |
| `plain` | The idea in simple everyday words |
| `formal` | Definitions and rules as the lecturer/exam writes them |
| `example` | Worked example, step by step |
| `real` | Where you'll see this in the real world |
| `exam` | How it appears in past questions + common mistakes |
| `tip` | Tips and summaries |
| `warning` | Common mistakes |

And **interactive widgets**:

```
:::playground gates
:::

:::playground truthtable
(A + B)'C
:::
```

And **images**. Put the file in `images/<course-id>/`, then paste this into the lesson on one block with no blank lines:

```html
<figure class="figure"><img src="images/calculus/speedometer.jpg" alt="Describe the picture for screen readers" loading="lazy"><figcaption>Your caption. <span class="credit">Photo: Author, CC BY-SA 4.0</span></figcaption></figure>
```

- Add `figure-small` to the class for portraits or small objects, or `figure-diagram` for diagrams that should show full size.
- To show two images side by side, wrap two figures in `<div class="figure-row">…</div>`.
- Keep photos around 900px wide and under 200 KB, because students pay for data.
- Good free sources are https://commons.wikimedia.org and https://unsplash.com. Note the author and licence in `images/CREDITS.md`.

**Recipe for every lesson:** hook → plain explanation → formal version → worked example → where you'll see it → exam corner → one-minute summary. See `digital-logic/lessons/boolean-algebra.md` for a full example.

## 4. Write a quiz

```json
{
  "title": "Topic name",
  "questions": [
    {
      "id": "calc-01",
      "q": "What is the derivative of `x²`?",
      "options": ["x", "2x", "x²/2", "2"],
      "answer": 1,
      "explain": "Bring the power down and subtract one: **2x**.",
      "source": "Optional, e.g. MATH 122 2023 Q1"
    }
  ]
}
```

- `answer` is the **position** of the right option, counting from **0** (first = 0, second = 1, …).
- Options are shuffled automatically. Add `"keepOrder": true` for questions like 0/1 or True/False.
- **Always write an `explain`.** It's what turns a wrong answer into learning.
- Give every question a unique `id`. The app uses it to remember which questions each student got wrong.

## 5. Add past questions

In `past-questions.json`:

```json
{ "topic": "kmaps", "source": "UG DCIT 203, 2020/21 Q4(c)", "marks": 6,
  "text": "Simplify ... using a K-map.", "solvedIn": "kmaps" }
```

- `topic` must match a topic `id`. The exam bank groups and ranks topics by how often they're asked.
- `solvedIn` (optional) adds a link to the lesson that contains the worked solution.

## 6. Publish

Bump `VERSION` in `sw.js`, then run `firebase deploy`.

**Tip:** JSON is strict: use double quotes and no comma after the last item. If a page shows "Could not load…", paste the file into https://jsonlint.com to find the error.

# ML Interview Prep — how to add a question

Live site: questions only, at https://sagarika-ramesh.github.io/ml-interview-questions/q/<code>/ (the root 404s on purpose)
Repo: https://github.com/Sagarika-Ramesh/ml-interview-questions (GitHub Pages, `main` branch, root folder)

When Sagarika gives a new ML interview question, **append** it to this site in exactly the
style below. Don't redesign anything; she iterated a long time to land on this look.

## Privacy model (read first)

Each question is shared ONE AT A TIME with people who comment "ML" on a reel. The full list must stay
private; single question pages are public to anyone with their link.
- Every question lives at an **unguessable code URL**: `q/<code>/index.html`, where `<code>` is 10 random
  lowercase letters/digits (`python3 -c "import secrets,string;print(''.join(secrets.choice(string.ascii_lowercase+string.digits) for _ in range(10)))"`).
  Never use a readable slug like `questions/underfitting/` for a new question.
- There is **no home page**: the repo root has NO `index.html`, so the site root returns 404. Never add one
  (and no custom `404.html` that lists or links questions).
- The **full list** is `saga_verse/index.html` (site path `/ml-interview-questions/saga_verse/`, Sagarika's
  chosen name): her private link and the only page that links to the questions. Never link to it from
  any other page.
- No question page links anywhere else (no top breadcrumb, no bottom "back" link) or shows a question number.
- Every page has `<meta name="robots" content="noindex, nofollow">`.
- `questions/<old-slug>/` folders are redirect stubs for the first three questions, whose old links were
  already shared. Don't add new ones.
- While the repo itself is public, anyone can still browse its folders. Real privacy for the list needs a
  private repo (GitHub Pro keeps Pages on the same URL). Don't change repo visibility yourself.

## File layout

```
(no index.html at the root on purpose: the site root must 404)
saga_verse/index.html              PRIVATE full list of question cards (Sagarika's link only)
q/<code>/index.html                one page per question, at an unguessable code URL
q/fzab5f0rb5/                      robust to outliers: THE REFERENCE PAGE; copy its structure
questions/<old-slug>/index.html    redirect stubs for already-shared links (first three questions only)
assets/style.css                   ALL shared styles (append new rules at the end)
assets/site.js                     code highlighting, copy buttons, flip cards, parameter tooltips
tools/figure_helpers.py            SVG helper functions for both figure styles (illustrations + 3b1b graphs)
```

**Where the content lives:** each question is ONE self-contained `q/<code>/index.html`: the answer, every
section, tables, code, formulas, follow-ups, cheat sheet AND all illustrations/graphs (inline SVG). There are
no image files, data files or database. Shared look and behaviour come from `assets/`. To find a question's
code, open `saga_verse/index.html` (each `href="../q/…/"` is one question) or read the `<title>` in each
`q/<code>/index.html`. A question's public link is `https://sagarika-ramesh.github.io/ml-interview-questions/q/<code>/`.

## Steps to add a question

1. `git clone https://github.com/Sagarika-Ramesh/ml-interview-questions.git` (or `git pull`).
2. Generate a new 10-character code and copy `q/fzab5f0rb5/index.html` to `q/<code>/index.html`;
   replace the content, keeping every structural piece listed under "Page structure".
3. On the private list `saga_verse/index.html`, add an `<li>` with an `a.qitem` card (href `../q/<code>/`)
   to the `ol.qlist` (number `0N`, title, one-line teaser, meta tags such as topic, "N illustrations",
   "N follow-ups"), and update the "N so far, more coming" count. There is no public home page to update.
4. Check it locally (`python3 -m http.server`) in light and dark mode, and at phone width
   (375px, no page-level horizontal scroll).
5. If you changed `assets/style.css` or `assets/site.js`, bump the `?v=` on every page (see "Cache busting").
   Add any new parameter names to `PARAM_TIPS` in `assets/site.js`.
6. Commit and push to `main`; Pages rebuilds in about a minute. Check the live URL (and that the root still
   404s), then give Sagarika the new question's full link (that is the link she shares).

## Page structure (question page)

- Top bar: just "ML Prep Series" on the left (`nav.crumbs`). NO link back to the home page and NO question
  number anywhere on a question page (not in the top bar, the card, ids or HTML comments): each page is shared
  on its own with people who comment "ML", so it must not lead to, or hint at, the other questions; on the right a `div.topbar-right`
  holding the colour legend (`ul.legend`: pink = Code, yellow = Key content, blue = Note) and the Beige | Dark switch.
- `header.qcard` (yellow outline): "ML interview question" (`.qnum`, no number) plus topic chips, `h1.qtitle` with one key word
  wrapped in `span.squiggle`, then **"Under 60-second answer"** (`.short`), an interview-ready summary.
- `ul.toc toc-q`: pill links to each section.
- The first content section starts with the "Start here" kicker, then `h3#big-picture` "The big picture"
  and the overview diagram (`figure.diagram.illus`), before anything else. Sagarika found a busy
  mind map hard to read: prefer a simple top-down flow with large text (15–16px), few words per box and
  a clear order (see the overfitting page: what it is → detect it → prevent it, split into four boxes).
  Since it comes first, avoid acronyms in it that haven't been spelled out yet. When the fixes have an order,
  number them in the diagram (the underfitting page: 1 enrich the data … 6 train longer).
- **Add illustrations generously; Sagarika loves them.** Wherever a concept, workflow or comparison is
  easier to see than to read (fits, k-fold rotation, a tuning workflow flowchart, keep/drop features,
  shrinking weights, deep vs shallow trees, dropout, bagging vs boosting, early stopping), add a **small
  doodle**: `figure.diagram.illus.doodle`, hand-drawn cream line art on the slate panel with the `#rough`
  filter, Kalam handwriting labels, coral/teal/amber accents and a short caption (see the overfitting page;
  the page needs the hidden `<svg>` defs block with `#rough`). Draw your own version of any reference
  chart in this style; never paste someone else's image.
- Content `section`s, each with a `.kicker` (handwritten label), an `h2`, then prose, tables,
  code, figures and callouts as needed.
- **Tables and code start collapsed.** Wrap every `div.tbl-wrap` (plus its `p.tbl-note`, if any) in
  `<details class="fold fold-table"><summary><span class="fold-kind">Table</span>What the table is</summary> … </details>`
  and every `figure.code` in
  `<details class="fold fold-code"><summary><span class="fold-kind">Code · Pattern</span>the code-head label</summary> … </details>`
  (use the block's own tag: Pattern, Trap, Fix or Note). The summary must say what the table or code is.
- **Every table gets a brief lead-in right before it, with no duplicate information.** Tables start
  collapsed, so never put a heading directly above a table. The lead-in explains the idea in a sentence or
  two (the why, not the rows), then says "Look at the table for …". If the table already describes the items,
  do NOT repeat them in prose or in a bullet list next to it: pick one place for each fact. Headings must be
  plain and descriptive (e.g. "Reduce model complexity", not "Reduce complexity: the parameters to turn").
- End each content section with its own **decision chart** (an `h3` that is just the question, e.g. "Which data to fix?", with NO "Decision chart:" prefix, plus a
  `figure.diagram.illus` built with `tools/figure_helpers.py`), placed inside the section it belongs to
  (e.g. "which loss?" in the loss section), never collected at the bottom.
- **Follow-ups interviewers ask** (`#followups`): hint "Try answering out loud, then tap a card
  to check.", then `.flashes.flashes-wide` holding `button.flash.flash-wide` flip cards.
  Front: `<span class="fn">1.</span>` plus the question. Back: `<span class="bq">1. question</span>`
  plus the answer.
- **Cheat sheet** (`#cheatsheet`), no box around it. It covers EVERY area on the page (e.g. data, loss,
  model, training/regularisation, evaluation) with short, concrete lines. It does **not** have to be a
  "Key steps" list: pick the form that fits the question (a comparison, short definitions, formulas,
  "say this / avoid this", …). Use the vertical numbered list (`ol.steps.steps-v`) only when the answer
  really is a sequence of steps, and don't add a "Key steps" heading by default. No mind map
  and no decision charts here. NO flash cards in the cheat sheet.
- A `footer`, then `<p class="signature">Sagarika</p>`. No `nav.pager` / back link.

## Visual rules

- **Two themes with a Beige | Dark switch** (beige is the default; the choice is saved in localStorage
  under `mlprep-skin` by `assets/theme.js`):
  - **Beige** (`<html data-skin="beige">`): page `#f3e7c9`, cream cards `#fbf5e3`, dark-brown ink `#2f2616`,
    muted `#6b5c43`, plum accent `#7a3f8f`. Tokens are in the "BEIGE THEME" block at the end of `assets/style.css`.
  - **Dark** (`<html data-theme="dark">`): the original charcoal `#14151b` look with purple accent.
  - EVERY page must load `assets/theme.js` in `<head>` (so the right theme paints first) and put
    `<div class="topbar-right">` + `ul.legend` + `div.skin-switch` (Beige/Dark buttons) in its top bar,
    exactly as on the private list page and the reference question page. Check new pages in BOTH themes.
  Fonts: Source Serif 4 body, Bricolage Grotesque headings, Kalam handwriting accents, JetBrains Mono code.
  Code panels stay dark (`#1f1c17`); illustration panels stay slate; graph panels stay near-black.
  Box outlines on beige: pink `#c2185b` (code), deep gold `#b07d0a` (key content), blue `#2a6db0` (notes).
- **Outline boxes, transparent fill:**
  - **Pink** (`.code`): every code block. Code-head tags: `Trap` (red), `Fix`/`Pattern` (green),
    `Note` (purple).
  - **Yellow**: key content, meaning the question card, tables (`.tbl-wrap`) and the list cards on the private list page.
  - **Blue** (`.callout`): notes, tips, warnings and other asides.
  - Follow-ups and the cheat sheet are NOT boxed in yellow.
- **Concept illustrations** (`figure.diagram.illus` + `svg.il`): explainer style on a slate
  panel `#47577a` with cream `#f3ecdc` cards (3px `#22252e` outline, soft drop shadow), dark
  mono label chips, coral `#ff6b5e` / teal `#4fb3a5` tags, dashed rounded group boxes, tan
  `#c9a063` rope connectors with ink outline, and a bold dark caption box below (`<em>` turns
  part of it coral). Take only the STYLE from reference images, never their subject.
  Sagarika was annoyed when database cylinders from her style example were copied into a diagram.
- **Graphs with axes or curves** (`figure.diagram.graph` + `svg.g3`): 3Blue1Brown style.
  Near-black panel `#0c0c0e`, faint blue grid, arrowed light-grey axes with ticks, 4px curves in
  the 3b1b palette (blue `#58C4DD`, yellow `#F7D96F`, red `#FC6255`, green `#83C167`), and
  STIX Two Text italic math labels. Caption is italic serif below.
  **Every graph is labelled:** a title at the top-left inside the panel (22px, `#f2f2f2`,
  e.g. "Three loss functions compared"; extend the viewBox upward, e.g. `0 -46 740 …`), plus
  descriptive axis titles in `#cfcfcf` ("feature x", a rotated "target y", "residual r = y − ŷ",
  "loss L(r)"), as well as the short math labels at the arrow tips and a legend where needed.
- **Follow-up flip cards**: rectangles (6px radius) stacked one below the other, a see-through
  pastel yellow tint (on beige: about 18% front / 28% back, gold border) with the normal ink text colour.
  NOT a near-solid yellow; she called that "eww". Numbering is plain bold "1." in dark gold with a
  space after. "tap to flip ↻" is a glowing, shimmering amber gradient.
- Use flip cards only for genuinely tricky ideas, never simple recall facts.
- Signature: "Sagarika" in Great Vibes, right-aligned below the footer, ink-brown
  `#6e5b3e` in beige, greyish white `#e9e9ec` in dark.

## Writing rules

- **Cache busting.** Pages link `assets/style.css?v=…` and `assets/site.js?v=…`. Whenever you change either
  file, bump the `?v=` value on EVERY page (the private list + each question), or visitors keep the old copy for a while.
- **Parameter tooltips.** Hovering (or tapping, on a phone) a parameter name shows what it means plus an
  example, in a blue-outlined note. The text lives in `window.PARAM_TIPS` at the top of `assets/site.js`
  (`name: ["what it means", "example"]`). `site.js` tags inline `<code>` that is exactly a parameter name
  (`<code>alpha</code>`) or contains `name=value` pairs, and keyword arguments inside code blocks. When a
  new question uses a parameter that isn't in `PARAM_TIPS`, add an entry; put parameter names in prose
  inside `<code>` so they get the tooltip.
- Spell out every acronym on first use with the short form in brackets:
  "Local Outlier Factor (LOF)", "mean squared error (MSE)".
- Plain, clear sentences. Code examples in Python (scikit-learn, PyTorch, LightGBM).
- **Numbers come from running the code.** Every score, error or count in code comments, tables, figures,
  tooltips and notes must come from actually running the example (scikit-learn toy data or a bundled
  dataset such as breast cancer), never invented. Use fixed `random_state`s so they reproduce.
- **When Sagarika pastes a script or answer with no instruction, she wants it optimised and handed back**
  (tighter, ordered, no "I"), not published to the site word for word. Ask before putting it on the page.
- **The "Under 60-second answer" gives advice, not a story.** Under a minute spoken; it doubles as
  Sagarika's reel voiceover. The underfitting page's answer is the model to follow. No "I": say "To fix it, enrich the data…", "Check that…", "Move to…", as direct
  recommendations. Definition → how to detect → fixes as "First, … Second, … Finally, …" imperatives, each with a concrete example → "re-check with
  cross-validation". Cut filler such as "In bias–variance terms" or "Picture…" (the illustrations do the picturing).
- **Fixes go in a sensible order** (for underfitting: enrich the data → check scaling/encoding → engineer
  features → more complex model → less regularisation → train longer), and the page sections, big-picture
  diagram and cheat sheet follow the same order.
- **Say "benchmark", not "target", for the error level to beat** (baseline, human-level, noise floor);
  "target" means the y column.
- **Formulas.** Wherever a major formula gives important context, show it: the loss or metric the page relies
  on (MSE, cross-entropy…), the decomposition behind the concept (bias–variance), every regularisation knob
  in its loss (where `alpha`, `C`, `λ`, dropout `p` actually sit), model update rules (boosting, gradient
  descent) and feature transforms (standardising, polynomial terms). Never mention a parameter like `alpha`
  without showing the formula it lives in. Use a `figure.formula` block (yellow outline = key content)
  with the maths in `div.eq`
  (HTML with `<i>`, `<sub>`, `<sup>`, `span.frac` for fractions, `span.eq-line` per line; STIX Two Text),
  a `dl.symbols` key that explains every symbol in plain words, and an optional `p.formula-note` tying it to
  the page (e.g. "lower alpha to fix underfitting", with the example's numbers). Every formula starts collapsed
  like tables and code: wrap it in `<details class="fold fold-formula"><summary><span class="fold-kind">Formula</span>what the
  formula is</summary> … </details>`. Never put one
  between a table's lead-in and its table. The underfitting page `q/z52pk5lnif/` is the reference.
- **Every number names its metric** ("validation MSE 2.3", "validation accuracy 0.981"), in prose,
  figures and tooltips. Never a bare "(2.3)".
- Each question page: an under 60-second answer, sections that go deeper, plenty of figures (the underfitting
  page has 14: big picture, doodles, graphs, a decision chart per section), folded formulas, tables where
  comparisons help, pink code blocks with Trap/Fix, about 5–6 follow-ups, and a cheat sheet. When the fixes
  are an ordered process, the cheat sheet uses a numbered "Fix it, in this order" list (`ol.steps.steps-v`).

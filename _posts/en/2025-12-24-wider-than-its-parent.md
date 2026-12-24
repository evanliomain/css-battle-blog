---
title: "Wider than its parent: a block with two tabs between two bars in 105 characters"
ref: 2025-12-24
permalink: /2025/12/24/wider-than-its-parent/
description: "How one border on html, body and p, and margins that pull p out of body, draw the blue block and the two bars of the December 24, 2025 CSS Battle target."
target: /assets/targets/2025-12-24.png
target_url: https://cssbattle.dev/play/H9JrvODFbvSNLt55U6CA
colors: ["#302562", "#0098d1"]
player: emohdaziz
chars: 105
score: 747.04
match: 100
code: |
  <p><stYle>*{border-block:2cm solid#0098d1;margin:-35 115;*{background:#302562;margin:6%45;*{margin:-50-70
---

The December 24 target shows a large blue block in the middle of a dark purple background. A narrower tab sticks out above it and below it, and two blue bars touch the top and bottom edges. Mohamed Ali draws everything with one border, shared by three nested boxes: html, body and p. Only the margins change from one box to the next, and those of p are negative: it is wider than body, its parent.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see what goes past the canvas.

{% include animations/2025-12-24.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* body > p, with nothing to display */
<stYle>
* {                                 /* html, body and p */
  border-block: 2cm solid#0098d1;   /* 75px at the top, 75px at the bottom */
  margin: -35 115;                  /* html: 170px wide, past the canvas */
  * {                               /* body and p */
    background: #302562;            /* the canvas */
    margin: 6%45;                   /* body: 10.2px and 45px */
    * {                             /* p */
      margin: -50-70                /* p sticks out of body */
```

## How it works

### 1. Three boxes, three rules

The browser adds html, head and body. The `<stYle>` tag ends up inside p: tag names ignore case, so it is a normal style tag. head and style are not displayed. Three boxes are left, one inside the other: html, body and p.

Each nested `*` goes one level deeper:

- the first one matches html, body and p;
- the second one needs a parent: it matches body and p;
- the third one needs a parent and a grandparent: it matches p.

When several rules set the margin of the same box, the last one wins. So each box has its own margin, and all three share the border.

### 2. The same border three times

`border-block` puts a border at the top and at the bottom, not on the sides. `2cm` is 75.59px, and Chrome draws it at 75px.

No width and no height is written anywhere. The width of each box is what its margins leave, and the borders give most of the height.

| | x | y | size |
| --- | --- | --- | --- |
| html | 115 to 285 | -35 to 335.38 | 170 × 370.38px |
| body | 160 to 240 | 50.19 to 250.19 | 80 × 200px |
| p | 90 to 310 | 75.19 to 225.19 | 220 × 150px |

On screen, the edges fall on whole pixels: the shapes are sharp.

### 3. html makes the two bars

115px on each side leave 400 − 2 × 115 = 170px. The top margin of -35px moves html up, above the canvas. Its top border goes from y = -35 to y = 40, so 40px are visible.

At the bottom, the border goes from y = 260 to y = 335. The canvas stops at 300: 40px are visible there too.

### 4. body makes the tabs

`6%` is a share of the width of the parent, even for the top and bottom margins. Inside html, that is 6% of 170 = 10.2px. This is the purple gap between a bar and a tab.

On the sides, 170 − 2 × 45 = 80px: the width of the tabs.

### 5. p makes the block

p has nothing to display, so its height inside the borders is 0. Its two borders touch: 75 + 0 + 75 = 150px. The line between them, at y = 150, cannot be seen, as both have the same color.

A negative margin makes a box grow past its parent. With -70px on each side, p is 80 + 2 × 70 = 220px wide.

The -50px at the top and at the bottom do two things:

- p moves up by 50px, over the top border of body;
- p counts for only 150 − 50 − 50 = 50px in body. So body is 75 + 50 + 75 = 200px high.

p is painted after body. It hides 50px of each border of body, and 25px are left above it and below it: the two tabs.

### 6. One background for the canvas

html has no background, so the one of body goes to the whole canvas. I tried a see-through red on body: its box looks the same as the rest of the canvas, so the color is not painted a second time there.

p has the same background, but it only lies under its own borders. With `red` on p, no pixel changes.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| top bar | 115 to 285 | 0 to 40 | 170 × 40px |
| top tab | 160 to 240 | 50 to 75 | 80 × 25px |
| block | 90 to 310 | 75 to 225 | 220 × 150px |
| bottom tab | 160 to 240 | 225 to 250 | 80 × 25px |
| bottom bar | 115 to 285 | 260 to 300 | 170 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `border-block` leaves the sides alone. With `border` (99 characters), html, body and p also get borders on the left and on the right, and 34,050 pixels change.
- `2cm` is one character shorter than `75px`, which gives the same picture in 106 characters.
- `6%45` needs no space: the `%` ends the first value. With `10 45`, the same picture takes 106 characters. With `45` alone (103 characters), the gap is 45px high, and 18,200 pixels change.
- `-50-70` needs no space either: the minus sign starts a new value. With the space, the same picture takes 106 characters.
- The -50px matter as much as the -70px. With `0-70` (103 characters), body is 300px high and p is 50px lower: 15,700 pixels change.
- Without the -35px, `margin:0 115` (103 characters), everything is 35px lower, and 19,300 pixels change.
- `<p>` gives the third box for three characters. Without it (102 characters), only the two borders of body are left in the middle, 50px apart, and 25,000 pixels change.
- The rules are nested. With `}*>*{` and `}p{` in place of the two `;*{`, the same picture takes 107 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, `-50px -70px` needs its space back, and the same picture takes 116 characters.
- No space before the `#` of the border. With it, the same picture takes 106 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 116 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: no pixel differs.

html goes down to y = 335, so the page can be scrolled. My render hides the scrollbar. With a scrollbar of 15px, the window is only 385px wide, and the right edges of the shapes move 15px to the left. 4,580 pixels change, without counting the scrollbar itself.

The page must have no doctype. With one, the margins without a unit are ignored, and 67,144 pixels change. With `px` added, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

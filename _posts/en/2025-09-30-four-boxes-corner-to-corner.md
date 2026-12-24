---
title: "Four boxes, corner to corner: a zigzag staircase in 131 characters"
ref: 2025-09-30
permalink: /2025/09/30/four-boxes-corner-to-corner/
description: "How four nested boxes with no room inside, and two shadows each, draw the zigzag staircase of the September 30, 2025 CSS Battle target."
target: /assets/targets/2025-09-30.png
target_url: https://cssbattle.dev/play/Kyu8JDW0V39c8sZOlo63
colors: ["#9382e4", "#b6ebe7", "#3f595e"]
player: ludvig
chars: 131
score: 714.77
match: 100
code: |
  <dl><p><STYLE>*{background:#9382E4;height:2;margin:2 61%0 22%;padding:58 0 0 70;box-shadow:-30q 30q#B6EBE7,0 3.5ch#3F595E;p{font:0'
---

The September 30 target shows a zigzag staircase on a light purple background. Four pale turquoise Ls go down from the top left to the bottom right, with a small dark grey-green square at each of the three places where they meet. Ludvig nests four empty boxes. Each one starts at the bottom right corner of the one before. The boxes have the color of the background, and only their shadows show: a turquoise one for the L, a dark one for the square.

Use **Teaching colors** to see which box each shadow comes from.

{% include animations/2025-09-30.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                     /* two boxes, plus html and body */
<STYLE>
* {
  background: #9382E4;
  height: 2;
  margin: 2 61%0 22%;       /* on the sides, only html gets it */
  padding: 58 0 0 70;       /* moves the next box */
  box-shadow:
    -30q 30q#B6EBE7,        /* the L */
    0 3.5ch#3F595E;         /* the square */
  p {
    font: 0'                /* 3.5ch is now 0 */
```

## How it works

### 1. Four boxes, one inside the other

The browser adds html and body. The p is inside the dl, and the `<STYLE>` tag ends up inside the p. head and style are not displayed. Four boxes are left, and the `*` rule gives them all the same margins, padding, height and shadows. In my Chrome, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 88 to 158 | 2 to 62 | 70 × 60px |
| body | 158 to 228 | 62 to 122 | 70 × 60px |
| dl | 228 to 298 | 122 to 182 | 70 × 60px |
| p | 298 to 368 | 182 to 242 | 70 × 60px |

Each box starts exactly where the one before ends, 70px further right and 60px lower.

### 2. A percentage of nothing

The side margins of html are counted on the 400px of the page: 22% is 88px, and 61% is 244px. The left padding takes 70px. That makes 88 + 70 + 244 = 402px, more than the page has. So nothing is left for the content of html: its width is 0.

The margins of body are counted on the content of html. 22% of 0 is 0, and so is 61% of 0. The rule is the same, but body has no side margins, and neither do dl and p. Their content is 0px wide too. All the width of a box is its left padding, 70px. The next box starts after it.

### 3. 60px down each time

The page has no doctype, so it is in quirks mode, where lengths without a unit are read as pixels.

- The height of a box is 58px of padding plus `height:2`: 60px.
- The next box starts after the 58px of padding, plus its own 2px margin: 60px lower.

The two sums are equal, so the boxes touch by their corners. The 2px margin also puts html at y = 2.

### 4. Two shadows make an L and a square

A shadow has the size of its box, and it is not drawn under the box itself. For html:

- the turquoise shadow moves 30q to the left and 30q down. That is 28.35px, for 28px on the target. The box cuts its top right corner, and an L is left;
- the dark shadow goes straight down by `3.5ch`, three and a half times the width of a 0: 28px in my Chrome. Only a strip of 28px shows under the box.

The first shadow of the list is painted on top. The turquoise one covers most of the dark strip, and a square is left on the right.

The backgrounds hide nothing here. If only html keeps its background, not one pixel changes. The one of html goes to the whole canvas.

### 5. No square after the last L

p would add a fourth square, from x = 340 to x = 368. The target has only three.

`p{font:0'` gives p a text size of 0. A `ch` depends on the text size, so for p, `3.5ch` is 0px. Its dark shadow stays exactly under the box, and is not drawn. The turquoise shadow is in `q`, so it does not change.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| L of html | 60 to 130 | 30 to 90 |
| L of body | 130 to 200 | 90 to 150 |
| L of dl | 200 to 270 | 150 to 210 |
| L of p | 270 to 340 | 210 to 270 |
| squares | 130 to 158, 200 to 228, 270 to 298 | 62 to 90, 122 to 150, 182 to 210 |

The Ls are 28px thick, and the squares are 28 × 28px.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The percentages apply to html only, without a second rule. With `margin:2 244 0 88` (131 characters too), body, dl and p move 88px more each time, and 15,504 pixels change. Adding `*{margin:2 0;` for them gives the same picture back, in 144 characters.
- The 61% has to fill the page. With 60% (131 characters too), the content of html is 2px wide. The margins of body are no longer 0, it moves 0.44px to the right, and 87 pixels change.
- `3.5ch` is two characters longer than `7vw`, but `font:0'` can turn it off. With `7vw`, p needs its own `box-shadow:-30q 30q#B6EBE7`, and the same picture takes 148 characters.
- Without `;p{font:0'` (121 characters), the fourth square shows, and 812 pixels change.
- `font` needs a family after the size. A single `'` opens a string with an empty name, and the end of the code closes it. With `font:0 a`, the same picture takes 132 characters.
- The turquoise shadow comes first. With the two shadows swapped (131 characters too), the dark strips cover the Ls, and 3,528 pixels change.
- `30q` is one character shorter than `28px`. With `-28px 28px`, the code takes 133 characters.
- `<dl>` can hold a p. With `<p><p>` (130 characters), the second p closes the first one. They end up one below the other, and 7,866 pixels change. With a single `<p>` (127 characters), a step is missing, and 3,799 pixels change.
- Without `height:2` (122 characters), quirks mode stretches html and body down to the bottom of the canvas, and 19,671 pixels change.
- With a top margin of 0 (131 characters too), html starts at y = 0 and the steps are only 58px high. 3,561 pixels change.
- The lengths of the margin, the padding and the height have no unit. With `px`, the same picture takes 139 characters.
- No space before a `#`, and none after the `%`. With a space before each `#`, the same picture takes 133 characters. With one after `61%`, it takes 132.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 142 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 745 pixels differ from the target. All of them are in lines one pixel wide, along the edges of the turquoise Ls. The cause is the `30q`: it gives 28.35px, and the target has 28px. With `-7vw 7vw`, which gives 28px in the same number of characters, no pixel differs.

The page must have no doctype. With one, the lengths without a unit are ignored, and 20,269 pixels change. With a doctype and `px`, I get the same picture as without one. The CSS Battle judge gives the official code a 100% match.

---
title: "One shadow in common: two blue corners and a gray disc in 195 characters"
ref: 2025-08-11
permalink: /2025/08/11/one-shadow-in-common/
description: "How html and body share one gray shadow, and swap the others with a variable, to draw the August 11, 2025 CSS Battle target."
target: /assets/targets/2025-08-11.png
target_url: https://cssbattle.dev/play/Dt65i8CbiqEa3dtEsJ1f
colors: ["#b673a6", "#d9d9d9", "#619ebf"]
player: h_blierzt
chars: 195
score: 662.36
match: 100
code: |
  <stylE>*{background:#B673A6;margin:150 412-68-230;border-radius:32q;color:619EBF;box-shadow:var(--s,9lh 0 0-32q,5in 0 0-32q,9lh 0#D9D9D9),5in 0#D9D9D9;*{margin:-9%248 198-70;--s:35pc 32q,25pc 32q
---

The August 11 target shows two blue blocks on a purple-pink background, at the bottom left and at the bottom right. Each one has a light gray band along its top and its inner side, and a blue disc on its corner. A small gray disc sits between them, a bit higher. H_Bliertz parks html and body on the left of the canvas, and draws everything with their shadows. The two boxes read the same list. A variable swaps the first three shadows for two others on body, and the last shadow is common to both.

Use **Wide view** to see the two boxes outside the canvas, and **Teaching colors** to see where each shadow comes from.

{% include animations/2025-08-11.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html and body */
  background: #B673A6;          /* the canvas */
  margin: 150 412-68-230;       /* html: 218 × 218px, off the canvas */
  border-radius: 32q;           /* 30.24px */
  color: 619EBF;                /* the blue of the shadows */
  box-shadow:
    var(--s,                    /* html has no --s, it uses this: */
      9lh 0 0-32q,              /* left blue block */
      5in 0 0-32q,              /* right blue block */
      9lh 0#D9D9D9),            /* left gray block */
    5in 0#D9D9D9;               /* html: right gray block, body: disc */
  * {                           /* body */
    margin: -9%248 198-70;      /* about 40 × 40px */
    --s: 35pc 32q, 25pc 32q     /* its two blue discs */
```

## How it works

### 1. Two boxes on the left of the canvas

The page has two visible boxes, html and body inside it. `*` styles both, and the nested `*` matches only what is inside html, so body.

For html, the side margins leave 400 − 412 + 230 = 218px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 150 + 68 = 218px.

| | x | y | size |
| --- | --- | --- | --- |
| html | -230 to -12 | 150 to 368 | 218 × 218px |
| body | -300 to -260 | 130.39 to 170 | 40 × 39.61px |

Both are entirely outside the canvas. Only the background of html shows: it goes to the whole canvas.

### 2. Two gray blocks

`9lh` is nine times the height of a line. In my Chrome a line is 18px high here, so 9lh is 162px. `5in` is 5 × 96 = 480px.

The two gray shadows of html have its size and its round corners. They go from x = -68 to x = 150, and from x = 250 to x = 468. Both start at y = 150. Their outer corners and their bottom corners are off the canvas, so each block shows a single round corner.

### 3. Two blue blocks, smaller

`9lh 0 0-32q` makes the same move, then has a blur of 0 and a spread of -32q. 1q is a quarter of a millimeter, so 32q is 30.24px. The shadow loses 30.24px on each side. Its radius loses 30.24px too, and nothing is left of it: the corner is square.

These two shadows have no color, so they take the one of the text, `619EBF`. The first shadow of a list goes on top: the blue ones are written before the gray ones, and a gray band about 30px wide shows around them.

### 4. body is a disc

A margin in % is a part of the width of the parent, even at the top. 9% of 218px is 19.62px, and body goes up by that much.

- Width: 218 − 248 + 70 = 40px.
- Height: in quirks mode, body fills html too, minus its own margins. That is 218 + 19.61 − 198 = 39.61px, with the 19.61px that my Chrome uses.

The radius of 30.24px is more than half of the box. The browser scales it down until two corners fit on a side, and body is a disc.

### 5. A variable swaps the shadows

`var(--s,…)` reads `--s`. If it does not exist, everything after the first comma is used, the other commas included. html has no `--s`: it gets the three shadows of the fallback, plus the last one. That makes four.

body has its own `--s`, with two shadows. They take the place of the three others, and the last one stays. That makes three:

| shadow of body | moves by | lands at x | y |
| --- | --- | --- | --- |
| `35pc 32q`, blue | 560px, 30.24px | 260 to 300 | 160.63 to 200.24 |
| `25pc 32q`, blue | 400px, 30.24px | 100 to 140 | 160.63 to 200.24 |
| `5in 0#D9D9D9`, gray | 480px, 0 | 180 to 220 | 130.39 to 170 |

So `5in 0#D9D9D9` makes the right gray block from html, and the gray disc from body. The blue discs cover the square corners of the blue blocks. body is painted after html, so its shadows go on top.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| gray blocks | 0 to 150, 250 to 400 | 150 to 300 |
| blue blocks | 0 to 120, 280 to 400 | 180 to 300 |
| blue discs | 100 to 140, 260 to 300 | 160 to 200 |
| gray disc | 180 to 220 | 130 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids a second `box-shadow`. With one full list for html and another for body, the same picture takes 206 characters.
- The gray shadow of 480px stays outside the variable, so it is written once for both boxes. With it in the fallback and in `--s`, the same picture takes 208 characters.
- Four shadows are blue, and the color is written once, in `color`. Written in each of the four shadows, the same picture takes 210 characters.
- `619EBF` has no `#`: quirks mode accepts that in `color`. With the `#`, the same picture takes 196 characters.
- `32q` is there five times: the radius, two spreads and two offsets. With `30px`, the code takes 200 characters. The two values are not equal: 794 pixels change.
- `9lh` is two characters shorter than `162px`, and it is there twice: with `162px`, the same picture takes 199 characters. `5in` is there twice too: with `30pc`, 197 characters.
- `35pc` and `25pc` are one character shorter than `560px` and `400px`: with those, the same picture takes 197 characters.
- `-9%248` needs no space after the `%`. With `-20 248`, the same picture takes 196 characters.
- A minus sign or a `#` can start a new value without a space. With all the spaces, the same picture takes 203 characters.
- The order of the list matters. With the gray 9lh shadow first in the fallback (195 characters too), it covers the left blue block, and 14,097 pixels change.
- Without the two spreads and the blurs, `9lh 0,5in 0` (183 characters), the blue blocks cover the gray ones, and 14,486 pixels change.
- Without `--s` (173 characters), body uses the fallback too. It keeps its gray disc, loses its blue ones, and 2,085 pixels change.
- The -68 is useful even though html ends below the canvas. With `412 0-230` (194 characters), body has no height left and the three discs disappear. 4,141 pixels change.
- The second rule is nested. Written after the first one, `}* *{`, the same picture takes 197 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 212 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 205 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 911 pixels differ from the target. 396 of them are on the straight edges of the blue blocks: 32q is 30.24px, and the target has its edges at 30px. The 515 others are on the edges of the discs and of the round corners, less than 1px away from the curve. With `30px` in place of `32q`, the straight edges are identical and 500 pixels differ, all on the curves.

The page must have no doctype. With one, the margins and the color of the text are ignored, and 45,983 pixels change. Adding `px` and the `#` is not enough: body has no height, the three discs disappear, and 4,123 pixels change. The CSS Battle judge gives the official code a 100% match.

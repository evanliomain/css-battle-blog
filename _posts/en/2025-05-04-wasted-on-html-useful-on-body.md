---
title: "Wasted on html, useful on body: two brackets back to back in 114 characters"
ref: 2025-05-04
permalink: /2025/05/04/wasted-on-html-useful-on-body/
description: "How one list of three shadows, shared by html and body, draws and opens the two brackets of the May 4, 2025 CSS Battle target."
target: /assets/targets/2025-05-04.png
target_url: https://cssbattle.dev/play/e5B6sphVhoO1v8La01b6
colors: ["#fae29e", "#4a9a86", "#4c4c6b"]
player: h_blierzt
chars: 114
score: 734.95
match: 100
code: |
  <stylE>*{background:#FAE29E;margin:65%75-50;box-shadow:0-55vw#4A9A86,0-5lh#4C4C6B,0 2in#FAE29E;*{margin:-97%40 260
---

The May 4 target shows two brackets lying back to back on a pale yellow background. The green one is open at the top, the dark purple one is open at the bottom. H_Bliertz gives the same three shadows to html and to body: a green one, a purple one and a yellow one. The green and purple shadows of html draw two full rectangles. body hides the middle of the first one, and its yellow shadow hides the middle of the second one.

Use **Teaching colors** to see the yellow shapes, and **Wide view** to see the shadows that miss the canvas.

{% include animations/2025-05-04.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html and body */
  background: #FAE29E;          /* the canvas, and the color that hides */
  margin: 65%75-50;             /* html: 250 × 90px, at the bottom */
  box-shadow:
    0-55vw#4A9A86,              /* a green copy, 220px higher */
    0-5lh#4C4C6B,               /* a purple copy, 90px higher */
    0 2in#FAE29E;               /* a yellow copy, 192px lower */
  * {                           /* body */
    margin: -97%40 260          /* 170 × 72.5px, over the green */
```

## How it works

### 1. A box at the bottom

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both. The second one, inside the first, matches what is inside html, so body: it only changes the margins.

A margin in % is a share of the width of the parent, even at the top. For html, that is the 400px of the canvas: `65%` is 260px. The two margins of 75px leave 400 − 2 × 75 = 250px of width.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. The one at the bottom is negative, so it adds up: 300 − 260 + 50 = 90px. html goes 50px past the bottom of the canvas.

| | x | y | size |
| --- | --- | --- | --- |
| html | 75 to 325 | 260 to 350 | 250 × 90px |
| body | 115 to 285 | 17.5 to 90 | 170 × 72.5px |

The background of html colors the whole canvas. html itself is yellow on yellow: nobody sees it.

### 2. Two shadows draw two rectangles

The shadows have no blur: each one is a plain copy of the box, moved up or down.

- `0-55vw` moves up by 55% of the width of the canvas, 220px. The green copy goes from y = 40 to y = 130.
- `0-5lh` moves up by five line heights. In my Chrome, a line is 18px high, so that is 90px. The purple copy goes from y = 170 to y = 260.

Both are 250 × 90px, the full size of a bracket.

### 3. body opens the green one

On the sides, 40px of margin leave 250 − 2 × 40 = 170px. For the top margin, the parent is now html: 97% of 250px is 242.5px. body starts at 260 − 242.5 = 17.5.

In quirks mode, body fills html too, minus its own margins. So its bottom edge is 260px above the one of html: 350 − 260 = 90, wherever its top is.

body is painted after the shadows of html. Its yellow background hides the middle of the green rectangle, from y = 40 to y = 90. What is left is a bracket open at the top.

### 4. The third shadow opens the purple one

`0 2in` moves a yellow copy down by 192px. It does not do the same thing on the two boxes:

- on html, the copy starts at 260 + 192 = 452. That is outside the canvas;
- on body, it starts at 17.5 + 192 = 209.5 and ends at 90 + 192 = 282. It covers the middle of the purple rectangle, down to its bottom edge and past it.

My Chrome paints this copy from y = 210 on. That is where the opening starts on the target.

The two other shadows of body go up, and body is already at the top. The green copy ends at 90 − 220 = -130, the purple one at 90 − 90 = 0, right at the edge of the canvas. Neither of them is seen.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| green bracket | 75 to 325 | 40 to 130 | 250 × 90px |
| its opening | 115 to 285 | 40 to 90 | 170 × 50px |
| purple bracket | 75 to 325 | 170 to 260 | 250 × 90px |
| its opening | 115 to 285 | 210 to 260 | 170 × 50px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The three shadows are written once for both boxes. With the yellow one moved to body, `box-shadow:0 2in#FAE29E` in the second rule, the same picture takes 125 characters.
- The yellow shadow is only there for the purple opening. Without it (101 characters), 8,500 pixels stay purple: 170 × 50px.
- body needs the background too. With `background:0` added to its rule, the 170 × 50px of the green opening are filled in.
- The top margin of body also places its yellow shadow. With `-96%` (114 characters too), the purple opening starts 2px too low, and 340 pixels change. With `-98%`, it starts 3px too high, and 510 pixels change.
- A `%` ends the value: the next number can follow with no space. `65%75` replaces `260 75`, and `-97%40` replaces `-242 40`. With either of these longer spellings, the same picture takes 115 characters.
- A minus sign and a `#` do not need a space before them either. With `75 -50`, the same picture takes 115 characters.
- `-55vw` is one character shorter than `-220px`, `-5lh` one shorter than `-90px`, and `2in` two shorter than `192px`. With each of these pixel values, the picture stays the same.
- The `-50` sets the height of html. With `0` in its place (113 characters), html is only 40px high, both rectangles are too, and 21,600 pixels change.
- The `260` stops body at y = 90. Without it (110 characters), the bottom margin takes the value of the top one, body goes far past the bottom of the canvas, and 16,660 pixels change.
- The rules are nested. With `*{` and `* *{` written side by side, the same picture takes 116 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 123 characters. One of the added characters is a space, because `75px-50px` would be read as a single value.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 124 characters.
- The capital E of `<stylE>` changes nothing in my render: with `<style>`, the picture and the length are the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives the target exactly: no pixel differs.

html goes past the bottom of the window, so the page can scroll. If your browser shows a scrollbar that takes room, the widths change: with a 15px one, html is 235px wide, and 12,970 pixels change, the scrollbar included.

The page must have no doctype. With one, the margins without a unit make both `margin` declarations invalid, and the two brackets disappear. Adding `px` is not enough: html is only 17.5px high, and 25,120 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "The second ring goes back 200px: an H with two rings in 143 characters"
ref: 2025-03-19
permalink: /2025/03/19/the-second-ring-goes-back-200px/
description: "How one border on html, body and two empty img, with a margin of -445px, draws the three bars and the two rings of the March 19, 2025 CSS Battle target."
target: /assets/targets/2025-03-19.png
target_url: https://cssbattle.dev/play/JTTHq39YUTnR0Wl9hDjF
colors: ["#66dbb8", "#1a353c"]
player: selenit
chars: 143
score: 702.36
match: 100
code: |
  <img><img><style>*{background:#66DBB8;border:solid 32q#1A353C;margin:-8%85;*{margin:137-30;*{padding:30;border-radius:1in;margin:-75-445 90%125
---

The March 19 target shows two dark petrol blue rings on a mint green background. A horizontal bar joins them. From the top and the bottom of each ring, a vertical bar goes to the edge of the canvas. Ilya Streltsyn gives the same border to four boxes. html and body make the bars, and two empty img make the rings. Both img have the same margins, and a margin of -445px brings the second one 200px back.

Use **Teaching colors** to tell the four boxes apart, and **Wide view** to see the borders that end up outside the canvas.

{% include animations/2025-03-19.html lang=page.lang %}

## The code, spaced out

```css
<img><img>                      /* no src: two empty boxes on one line */
<style>
* {                             /* html, body and the two img */
  background: #66DBB8;          /* the canvas, and the color that hides */
  border: solid 32q#1A353C;     /* 30.24px, painted 30px thick */
  margin: -8% 85;               /* html: -32px and 85px */
  * {                           /* body and the two img */
    margin: 137 -30;            /* body: over the sides of html */
    * {                         /* the two img */
      padding: 30;              /* 120 × 120px with the border */
      border-radius: 1in;       /* 96px: more than enough for a circle */
      margin: -75 -445 90% 125  /* top, right, bottom, left */
```

## How it works

### 1. Three nested stars, four boxes

The browser adds html, head and body. The two img and the `<style>` tag go in body, side by side. head and style are not displayed. Four boxes are left: html, body and the two img.

Each `*` is nested in the one before:

- the first `*` matches everything;
- the second one matches what is inside another element: body and the img, not html;
- the third one goes one level deeper: the img, not body.

The background and the border are written once, for all four boxes. The margin is written again at each level, and the deepest rule wins.

These are the boxes I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 85 to 315 | -32 to 560 | 230 × 592px |
| body | 85 to 315 | 135 to 393 | 230 × 258px |
| first img | 240 to 360 | 90 to 210 | 120 × 120px |
| second img | 40 to 160 | 90 to 210 | 120 × 120px |

### 2. html makes the vertical bars

With 85px on each side, html is 400 − 2 × 85 = 230px wide. Its left border goes from x = 85 to x = 115, and its right border from x = 285 to x = 315.

A vertical margin in percent is measured on the width too: -8% of 400 is -32px. html starts 32px above the canvas, and its top border, 30px thick, stays out of sight. The bottom border is far below, from y = 530 to y = 560.

### 3. body makes the horizontal bar

There are 170px between the two sides of html. With -30px on each side, body grows to 170 + 2 × 30 = 230px. Its side borders lie exactly over those of html.

The top border of body makes the bar that joins the rings. The inside of html starts at y = -32 + 30 = -2. With 137px more, the bar starts at y = 135 and ends at y = 165.

### 4. An img without a picture makes a ring

The img have no `src`. Their content is 0 × 0px, but the padding and the border still count: 2 × 30 + 2 × 30 = 120px, in both directions.

`1in` is 96px, more than half of 120px. The browser reduces the radius to 60px, and the box becomes a circle. The hole has a radius of 60 − 30 = 30px.

The img are painted after html and body. Their background has the color of the canvas, so the two holes stay green. With see-through img, the bars show in the holes, and 4,349 pixels change.

### 5. The first ring pulls the second one back

The inside of body starts at x = 115 and y = 165. The first img has 125px on its left and -75px at its top. It starts at x = 115 + 125 = 240 and y = 165 − 75 = 90. This is the ring on the right.

The two img are on a line of text, like two words. The next one starts where the previous one ends, margins included. The first one takes 125 + 120 − 445 = -200px. So the second one, with the same margins, starts 200px further left: 240 − 200 = 40.

The negative width does something else. Inside body, the line is only 170px wide. With `0` in place of `-445`, each img needs 245px: the second one goes to the next line, at x = 240 too, below the canvas for the most part.

### 6. The bottom margin pushes a border out

body also has a bottom border, and the target does not show it. Without a bottom margin on the img, it goes from y = 210 to y = 240, and it draws a second horizontal bar.

`90%` is measured on the inside of body: 90% of 170 is 153px. This margin makes the line taller, and body with it. The bottom border now goes from y = 210 + 153 = 363 to y = 393, below the canvas.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| vertical bars | 85 to 115, 285 to 315 | 0 to 300, behind the rings |
| horizontal bar | between the rings | 135 to 165 |
| left ring | 40 to 160 | 90 to 210 |
| right ring | 240 to 360 | 90 to 210 |
| holes | 70 to 130, 270 to 330 | 120 to 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One margin is enough for the two rings, thanks to `-445`. The shortest code I wrote with a second margin for the second img, `margin:-75;+*{margin:-75 125 90%`, gives the same picture in 154 characters.
- The two img are glued together. A space between them (144 characters) is a space of text: the second ring moves 4px to the right, and 1,971 pixels change.
- `img` needs neither a `src` nor a closing tag, and it stays on the line. With two p's (139 characters), each one is a block on its own row, 490px wide, and 15,380 pixels change.
- The `%` saves a space: the next number can touch it. `-8%85` takes one character less than `-32 85`, which gives the same picture in 144 characters.
- `-8%` hides the top border of html. With `-7%` and `133` to keep the bar in place (143 characters too), 2 rows of this border show at the top, and 340 pixels change.
- `90%` hides the bottom border of body. With `0` (142 characters), this border shows, and 5,316 pixels change.
- The minus signs save spaces too: `137-30` and `-75-445` are each read as two values.
- `32q` is 30.24px, and it takes one character less than `30px`, which gives the same picture in 144 characters.
- `1in` takes one character less than `60px`, which gives the same picture in 144 characters.
- The rules are nested. Side by side, with `* *{` and `img{`, the same picture takes 147 characters.
- The margins and the padding have no unit: without a doctype, the page is in quirks mode, which reads them as pixels. With `px`, the same picture takes 159 characters.
- No space before the `#` of the border. With it, the same picture takes 144 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 154 characters.

## If you try it at home

In my Chrome (version 159, on macOS, when this was written), 1,290 pixels differ from the target. They are all on the edges of the rings and of their holes, less than 1px away from the curve. The straight edges of the bars are identical. A headless Chrome 134, from March 2025, gives me 1,253 different pixels.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 56,137 pixels change. With `px` and a doctype, I get the same picture. The CSS Battle judge gives the official code a 100% match.

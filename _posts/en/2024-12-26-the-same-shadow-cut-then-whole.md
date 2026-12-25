---
title: "The same shadow, cut then whole: a set square in 106 characters"
ref: 2024-12-26
permalink: /2024/12/26/the-same-shadow-cut-then-whole/
description: "How html and body, two boxes that never show, share one shadow to draw the set square of the December 26, 2024 CSS Battle target."
target: /assets/targets/2024-12-26.png
target_url: https://cssbattle.dev/play/7UaGZIxtoRFookRFmD6y
colors: ["#fae29e", "#5393bd"]
player: selenit
chars: 106
score: 745.65
match: 100
code: |
  .<style>*{margin:5%70 80 130;box-shadow:-32q 32q#FAE29E;*{background:#5393BD;margin:72%9%26 6;rotate:45deg
---

The December 26 target shows a pale yellow set square on a blue background: a vertical bar, a horizontal bar, and a slope at 45° between them. Ilya Streltsyn draws it with html and body, two boxes that never show. They share one shadow, moved to the left and down. Under html, most of it is cut, and an L is left. Under body, nothing is cut: it is a whole bar, and a 45° turn makes it the slope.

Use **Teaching colors** to tell the two shadows apart, and **Wide view** to see what happens to html without the dot at the start of the code.

{% include animations/2024-12-26.html lang=page.lang %}

## The code, spaced out

```css
.                                    /* a bit of text for body */
<style>
* {                                  /* html, and body too */
  margin: 5% 70 80 130;              /* html: 200 × 200px */
  box-shadow: -32q 32q #FAE29E;      /* 30.24px to the left, 30.24px down */
  * {                                /* body */
    background: #5393BD;             /* goes to the canvas */
    margin: 72% 9% 26 6;             /* body: 176 × 30px */
    rotate: 45deg                    /* turns the box and its shadow */
```

## How it works

### 1. Two empty boxes

The first `*` matches every element. The nested one only matches what is inside another element, so not html. head and style are not displayed. Two boxes are left: html, which gets the first rule, and body, which gets both.

The page has no doctype, so it is in quirks mode. Margins need no unit, and html and body fill the height they are given, minus their margins. A margin in % is counted on the width of the parent, even at the top: `5%` of 400 is 20px, and `72%` of 200 is 144px.

| | html | body |
| --- | --- | --- |
| margin, top | 20px | 144px |
| margin, right | 70px | 18px |
| margin, bottom | 80px | 26px |
| margin, left | 130px | 6px |
| size | 200 × 200px | 176 × 30px |
| x | 130 to 330 | 136 to 312 |
| y | 20 to 220 | 164 to 194 |

These are the positions before the turn. html has no background, so the browser takes the one of body and paints the whole canvas with it. The boxes themselves show nothing. Everything yellow is a shadow.

### 2. html: a shadow cut into an L

`32q` is 32 quarters of a millimeter, or 30.24px. The shadow of html is a 200 × 200px copy of its box, moved by that much to the left and down.

A shadow is never painted under its own box, even when the box is transparent. Here, the two overlap a lot: 200 − 30.24 = 169.76px in each direction. All that part is missing. Only a strip on the left and a strip at the bottom are left. That is the L, with bars 30.24px thick.

### 3. body: a shadow that stays whole

body has the same shadow, with the same offset. But body is only 30px high. A shadow that goes down by 30.24px is already completely out from under it. There is nothing to cut: the shadow is a full bar of 176 × 30px.

So the height of body does two things. It gives the thickness of the slope, and it keeps the shadow in one piece.

### 4. The turn sends the bar to the left

`rotate:45deg` turns body around its center, (224, 179). The shadow is part of the drawing, so it turns too. The offset turns with it: 30.24px to the left and 30.24px down become 42.76px straight to the left.

The bar is now tilted at 45°, right next to the invisible box of body. Its center is at (181.24, 179).

Its two ends are square, and they have to hide in the L:

- at the top, the end is inside the vertical bar. Its highest corner is at x = 129.62, only 0.38px before the edge of the bar;
- at the bottom, the end is on the horizontal bar. Its lowest corner is at y = 251.83, 1.59px below the bar. It is a tiny tip, 2 rows of pixels in my Chrome.

### 5. What the dot does

The dot is text. It makes the browser open body, and it gives body some content. Without it, body is empty, and in my Chrome html is 318px high instead of 200. Its shadow grows too, the bottom of the L goes off the canvas, and the slope ends in the void. body doesn't move.

A plain space is not enough: the parser drops it, and I get the same picture as without the dot.

### 6. Against the target

| | computed | on the target |
| --- | --- | --- |
| vertical bar, x | 99.76 to 130 | 100 to 130 |
| vertical bar, top | 50.24 | 50 |
| horizontal bar, y | 220 to 250.24 | 220 to 250 |
| horizontal bar, right end | 299.76 | 300 |
| slope, y where it meets x = 130 | 106.55 to 148.97 | 107 to 149 |
| slope, x where it meets y = 220 | 201.03 to 243.45 | 201 to 243 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadow is written once for two boxes. If only html has it, and body is a yellow box placed where the slope goes, `&{background:#5393BD;margin:5%70 80 130;box-shadow:-32q 32q#FAE29E;*{background:#FAE29E;margin:72%61 26-37;rotate:45deg`, the code takes 127 characters with the dot and the tag, and 425 pixels change.
- The background is in the rule of body. In the first rule (106 characters too), html gives it to the canvas, and body paints its own box in blue. It hides a piece of the horizontal bar, and 1,409 pixels change.
- The dot costs one character. Without it (105 characters), 5,976 pixels change.
- The 6 on the left of body costs two characters, with its space. Without it (104 characters), the left margin is `9%` like the right one, body is 164px wide, the top end of the slope comes out of the vertical bar, and 1,550 pixels change.
- `32q` is one character shorter than `30px` or `10vh`. With `-30px 30px` (108 characters), 871 pixels change, along the edges and at the two ends of the slope.
- `72%` ends with its own separator. With `144 9%`, the same picture takes 107 characters. The same goes for `9%`: with `18` in its place, 107 too.
- `5%70` works the same way. With `20 70`, the same picture takes 107 characters.
- `45deg` is the shortest spelling I found for this turn. With `50grad`, the same picture takes 107 characters, and with `.125turn`, 109.
- With `transform:rotate(45deg)`, the same picture takes 117 characters.
- No space before the `#` of the shadow. With it, the same picture takes 107 characters.
- The margins need no unit in quirks mode. With `px`, the same picture takes 116 characters.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 108 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 116 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 710 pixels differ from the target:

- 668 are on the edges of the shapes, because the shadows do not fall on whole pixels. 4 of them belong to the tip under the horizontal bar;
- 2 more are the second row of that tip;
- 33 are inside the L, along the ends of the slope, and differ by a single level out of 255;
- 7 are the dot. My Chrome paints it in black, near (164, 117), to the right of the slope. The target has no dot.

The rest does not depend on the font as long as the line of the dot fits in the 30px of body. With 20px on html instead of 16px, only 16 pixels change, all around the dot. With 40px, the line is 46px high, body grows, and 8,567 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 29,402 pixels change. Adding `px` is not enough: html is 188px high, body is only 18px high, and 5,706 pixels change. With a height of 200px on html and 30px on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

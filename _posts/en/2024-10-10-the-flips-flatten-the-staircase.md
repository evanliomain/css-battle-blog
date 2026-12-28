---
title: "The flips flatten the staircase: three discs and three rectangles in 157 characters"
ref: 2024-10-10
permalink: /2024/10/10/the-flips-flatten-the-staircase/
description: "How three nested boxes, with the same two borders and the same flip, draw the three discs and the three rectangles of the October 10, 2024 CSS Battle target."
target: /assets/targets/2024-10-10.png
target_url: https://cssbattle.dev/play/AfhbabYvyhJcXscqCios
colors: ["#62306d", "#e38f66", "#aa445f"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 157
score: 689.58
match: 100
code: |
  <p><style>&{translate:25vw 40q;background:#62306D}*{scale:1-1;border-block:dotted 75q#E38F66;border-top:solid 110px#AA445F;height:65;width:70;*{margin:-90 65
---

The October 10 target shows two rows of three shapes on a purple background. At the top, a crimson rectangle stands between two orange discs. At the bottom, it is the other way round: a disc between two rectangles. James Whitehead puts three boxes one inside the other. Each one is a rectangle, a gap and a disc, and each one is 20px lower than its parent. That makes a staircase. Then the same rule flips every box, and the staircase becomes two straight rows.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see the staircase go past the canvas.

{% include animations/2024-10-10.html lang=page.lang %}

## The code, spaced out

```css
<p>                                  /* body > p, empty: the third box */
<style>
& {                                  /* html */
  translate: 25vw 40q;               /* 100px right, 37.8px down */
  background: #62306D                /* the canvas */
}
* {                                  /* html, body and p */
  scale: 1-1;                        /* same width, height flipped */
  border-block: dotted 75q#E38F66;   /* top and bottom: one big dot */
  border-top: solid 110px#AA445F;    /* the top one becomes a rectangle */
  height: 65;                        /* the gap between the two */
  width: 70;
  * {                                /* body and p */
    margin: -90 65                   /* 90px up, 65px right */
```

## How it works

### 1. A rectangle, a gap, a disc

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p. The `*` rule gives the same thing to all three.

`border-block` is the top border and the bottom border together. Both are dotted and orange. `border-top` comes after it, and replaces the top one with a solid crimson border of 110px.

`75q` is 70.87px. My Chrome uses 70px for the border. A dot is as wide as the border is thick, and the box is 70px wide too: there is room for one dot. That is the disc.

Without the flips, each box is, from top to bottom:

- a rectangle, 70 × 110px;
- an empty gap, 65px high;
- a disc, 70px wide.

That is 110 + 65 + 70 = 245px. The boxes have no background, so the gap stays purple.

### 2. A staircase

A child starts inside the borders of its parent. So body starts 110px lower than the top of html, right under the rectangle. `margin:-90 65` lifts it by 90px: 110 − 90 = 20px are left. It also pushes it 65px to the right.

p does the same thing in body. I removed the scale to check: the three boxes start at y = 37.8, 57.8 and 77.8. The three rectangles are at the top, the three discs at the bottom, and each box is 20px lower than the one before.

### 3. Three flips that add up

`scale:1-1` is two values, 1 and -1. The first one keeps the width. The second one flips the height. Each box flips around its own center, with everything inside it.

- html flips once. It is upside down: its disc is at the top.
- body flips with html, then by itself. Two flips: it is upright, and its rectangle is at the top.
- p flips with html, with body, then by itself. Three flips: it is upside down again.

So one rule gives a disc, a rectangle, a disc in the top row, and the opposite in the bottom row.

### 4. The step turns over too

The 20px of the staircase are inside the boxes that flip. In html, which is upside down, 20px down becomes 20px up: body is higher than html. In body, which is upright, 20px down is really down: p is 20px lower than body, back at the height of html.

| | x | y | at the top |
| --- | --- | --- | --- |
| html | 100 to 170 | 37.8 to 282.8 | the disc |
| body | 165 to 235 | 17.8 to 262.8 | the rectangle |
| p | 230 to 300 | 37.8 to 282.8 | the disc |

The rectangle is 40px taller than the disc. With body 20px higher than the two others, the rectangle at the top goes past the discs by 20px on both sides. It is the same in the bottom row.

### 5. 5px in common

The boxes are 70px wide, but they move by 65px only. Two neighbors share 5px. A child is painted over its parent, so the shape on the right is always in front: the rectangle at the top cuts the left disc, and the right disc covers the edge of the rectangle.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left disc | 100 to 170, visible to 165 | 37 to 107 |
| top rectangle | 165 to 235 | 17 to 127 |
| right disc | 230 to 300 | 37 to 107 |
| left rectangle | 100 to 170 | 172 to 282 |
| bottom disc | 165 to 235, visible to 230 | 192 to 262 |
| right rectangle | 230 to 300 | 172 to 282 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `scale:1-1;` costs 10 characters and makes the two rows. Without it (147 characters), the staircase is left, and 41,990 pixels change.
- The 1 matters. With `scale:-1` (156 characters), each box is flipped from left to right too: body goes to the left of html, p comes back over html, and 34,957 pixels change.
- No space in `1-1`. With it, the same picture takes 158 characters.
- `border-block` is one character shorter than `border-bottom`, which gives the same picture in 158 characters. The top border it adds is replaced right away.
- So the order matters. With `border-top` before `border-block` (157 characters too), every shape is a disc, and 23,115 pixels change.
- `border` is even shorter, but it also puts a dotted border on the left and on the right. Each box is 210px wide (151 characters), and 41,567 pixels change.
- `75q` is one character shorter than `70px`, which gives the same picture in 158 characters.
- The margin is in its own nested `*`, so html doesn't get it. Without the nesting (155 characters), html moves too, 65px to the right and 90px up, and 50,810 pixels change.
- The -90 undoes most of the 110px border. With `margin:0 65` (155 characters), body is 110px higher than html, and 14,482 pixels change.
- The background is only for html. On `*` (157 characters too), body and p are filled with purple, and they hide their parent in the 5px they share. 1,310 pixels change: 741 in these two strips, and 569 others by a single level out of 255.
- `<p>` is a third of the picture for 3 characters. Without it (154 characters), the column on the right disappears, and 11,717 pixels change.
- `25vw` is one character shorter than `100px`, which gives the same picture in 158 characters.
- The height, the width and the margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 165 characters.
- The last rule is nested. Written after the other one, as `}* *{`, the same picture takes 159 characters.
- No space before the `#` of the borders. Each one would cost a character, for the same picture in 158.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 167 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,165 pixels differ from the target. `40q` is 37.8px, and the target puts its shapes at a whole number of pixels, 0.8px higher. 420 of these pixels are the top and bottom edges of the rectangles. The 745 others are on the edges of the discs. With `37px` in place of `40q` (158 characters), the rectangles are identical, and 680 pixels are left, all on the edges of the discs, less than 0.8px away from the curve.

The page must have no doctype. With one, the height, the width and the margins without a unit are ignored, and 50,530 pixels change. With `px` on these four values, the picture is the same with a doctype. The CSS Battle judge gives the official code a 100% match.

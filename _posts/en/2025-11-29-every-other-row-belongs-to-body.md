---
title: "Every other row belongs to body: a brick wall in 120 characters"
ref: 2025-11-29
permalink: /2025/11/29/every-other-row-belongs-to-body/
description: "How one border-image shared by html and body, and a half turn on body, draw the eight bricks of the November 29, 2025 CSS Battle target."
target: /assets/targets/2025-11-29.png
target_url: https://cssbattle.dev/play/8rJhdtt1IyLTs3p32RDZ
colors: ["#fae8df", "#be6565"]
player: ludvig
chars: 120
score: 727.45
match: 100
code: |
  <STYLE>*{margin:85 25%15;*{background:#D512;margin:-70 0 70;scale:-1}border-image:120/30%30%30%60%conic-gradient(#BE6565
---

The November 29 target shows a brick wall on a very pale pink background. There are four rows, each with a long brick and a short one, and they swap sides from one row to the next. Ludvig gives html and body the same border image, which draws four bricks in the corners of each box. body then moves up by 70px and makes a half turn: its two rows slip between those of html.

Use **Teaching colors** to tell the bricks of html from those of body.

{% include animations/2025-11-29.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {                           /* html and body */
  margin: 85 25%15;           /* html: 200 × 200px */
  * {                         /* body */
    background: #D512;        /* the canvas: a translucent orange */
    margin: -70 0 70;         /* same size as html, 70px higher */
    scale: -1                 /* half turn: long bricks on the right */
  }
  border-image:               /* html and body again */
    120                       /* corners of 120px in the image */
    /30%30%30%60%             /* painted 60px high, 120 or 60px wide */
    conic-gradient(#BE6565    /* one color: a plain image */
```

## How it works

### 1. Two boxes of the same size

The browser adds html, head and body. The style tag goes into head, and neither of them is displayed. Two boxes are left: html, and body inside it.

The first `*` matches both. The nested `*` needs a parent, so it does not match html. It gives body its own margin.

For html, `margin:85 25%15` means 85px at the top, 25% on the sides and 15px at the bottom. 25% of the 400px of the canvas is 100px, so html is 400 − 2 × 100 = 200px wide. The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins. 300 − 85 − 15 = 200px.

body fills html, minus its own margins. They are -70px at the top and 70px at the bottom, so they cancel out: body is 200px high too, but it starts 70px higher.

| | x | y | size |
| --- | --- | --- | --- |
| html | 100 to 300 | 85 to 285 | 200 × 200px |
| body | 100 to 300 | 15 to 215 | 200 × 200px |

### 2. An image with nothing but corners

`conic-gradient(#BE6565` has a single color, so it makes a plain image, as large as the box: 200 × 200px.

`border-image` cuts this image into nine pieces: four corners, four sides and a middle. The `120` puts the cuts 120px away from each edge. Each corner is a piece of 120 × 120px. But 120 + 120 is more than 200: nothing is left for the sides, and they are not painted. The middle is not painted either, because the word `fill` is not there.

I checked the size of the pieces with an image that is red over its first 100px and blue after. In the top corners of html, 50px of the 60px are red: 100px out of 120, stretched to 60.

### 3. Corners stretched into bricks

After the slash come the sizes of the painted border: top, right, bottom, left. They are percentages of the box:

- 30% of 200 is 60px, for the top, the right and the bottom;
- 60% of 200 is 120px, for the left.

Each corner is stretched to fit. On the left, the bricks are 120 × 60px. On the right, they are 60 × 60px. Between the two, 200 − 120 − 60 = 20px are left.

No border is declared: its style is `none` and its width is 0. The image is painted anyway, inside the box, and it takes no room. This is why body can fill the whole of html.

### 4. A half turn for body

The `border-image` is written after the nested rule, but it still belongs to the first `*`. So it applies to html and to body, and body has the same four bricks.

`scale:-1` flips body left to right and top to bottom. This is the same as a half turn: with `rotate:180deg`, no pixel changes. body turns around its own center, (200, 115), so it stays in place. Its long bricks go to the right, and its short ones to the left.

### 5. Four rows

Each box makes two rows, one at its top and one at its bottom, with 200 − 2 × 60 = 80px between them. body is 70px higher, so one of its 60px rows fits in the gap of html, with 10px on each side. In the same way, the first row of html fits in the gap of body.

On the target, I measure:

| row | y | left brick | right brick | box |
| --- | --- | --- | --- | --- |
| 1 | 15 to 75 | x = 100 to 160 | x = 180 to 300 | body |
| 2 | 85 to 145 | x = 100 to 220 | x = 240 to 300 | html |
| 3 | 155 to 215 | x = 100 to 160 | x = 180 to 300 | body |
| 4 | 225 to 285 | x = 100 to 220 | x = 240 to 300 | html |

### 6. A translucent orange for the background

`#D512` is short for `#DD551122`: an orange with an alpha of 34 out of 255, about 13%. Behind it, the page is white. In my Chrome, the result is `#fae8df`, a very pale pink.

html has no background, so the one of body goes to the whole canvas. It is not painted a second time in the box of body: the color is the same everywhere. The half turn does not touch it either. With a red to blue gradient in its place, and no bricks, the canvas is the same with and without `scale:-1`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `border-image` for two boxes, thanks to `*`. With `&` in place of the first `*` (120 characters too), only html has bricks: rows 1 and 3 are gone, and 21,600 pixels change.
- The `border-image` comes last, so its parenthesis is never closed. Placed before the nested rule, it needs a `)`, and the same picture takes 121 characters.
- The second rule is nested. With two rules side by side, the second one starting with `* *{`, the same picture takes 123 characters.
- `120` only has to be at least half of the image, so 100 or more. With `99` (119 characters), 2px are left between the corners. The sides come back, stretched over the gaps, and 10,400 pixels change.
- The four sizes are in percent, and need no space between them. With `60px 60px 60px 120px`, the same picture takes 129 characters.
- The fourth size makes the long bricks. Without it (117 characters), the left takes the size of the right, all the bricks are 60px wide, and 14,400 pixels change.
- `25%` is also there for the missing space: `25%15` is read as two values. With `100 15`, the same picture takes 121 characters.
- No space after any `%`: with one after each of the five, the same picture takes 125 characters.
- `conic-gradient` is one character shorter than `linear-gradient`, which gives the same picture.
- `scale:-1` also flips body top to bottom, which cannot be seen: its two rows are the same. A flip from left to right only, `scale:-1 1`, gives the same picture in 122 characters, and `rotate:180deg` in 125. Without `scale` (111 characters), all the long bricks are on the left, and 4,800 pixels change.
- The two 70 of body work together. With `margin:0` (113 characters), body is exactly over html. Long and short bricks fill each other's gaps, only two full bars are left, and 24,000 pixels change. With `-70 0 0` (119 characters), body is 270px high, its bricks are 81px high, and 7,800 pixels change.
- The background has to be on body only. On both boxes, with `background:#D512` in the first rule (120 characters too), the one of html takes the canvas and body paints its own on top, over 200 × 200px: 18,400 pixels change.
- `#D512` is two characters shorter than a 6-digit color such as `#FAE8DF`, which gives the same picture in 122 characters.
- No `border` is needed. With `border:solid;` added (133 characters), body has to fit inside a 3px border, it is only 194px wide and high, and 2,340 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 128 characters.
- Nothing is closed at the end. With `)}</STYLE>` added, the same picture takes 130 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the eight bricks are identical to the target, down to the pixel. The background is one level away: `#fae8df` in my render, `#fae7df` in the target. This makes 76,800 pixels that differ, by 1 level of green out of 255. With `#FAE7DF` in place of `#D512`, no pixel differs from the target.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 44,800 pixels change. Adding `px` is not enough: html and body then have no height, there is no brick at all, and 43,200 pixels change. The CSS Battle judge gives the official code a 100% match.

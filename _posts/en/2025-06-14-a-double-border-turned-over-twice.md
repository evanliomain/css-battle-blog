---
title: "A double border turned over twice: a square spiral in 110 characters"
ref: 2025-06-14
permalink: /2025/06/14/a-double-border-turned-over-twice/
description: "How one double border on html, body and p, two flips and four margins without a space draw the square spiral of the June 14, 2025 CSS Battle target."
target: /assets/targets/2025-06-14.png
target_url: https://cssbattle.dev/play/bT5gudVnaZSI0TN0lB5X
colors: ["#6592cf", "#f7cb71"]
player: wvYqvf1Y8cUV15EJ55lbS5uQOLJ3
chars: 110
score: 740.2
match: 100
code: |
  <p><style>*{margin:60 90;background:#6592CF;border:64q double#F7CB71;border-top:0;*{scale:-1;margin:0-60-20-20
---

The June 14 target shows a golden yellow square spiral on a blue background. Its line is 20px thick, and so is the space between two turns. suie San gives the same `double` border, without a top side, to html, body and p. Each box draws two U shapes, one inside the other. body is turned over, p is turned over again, and the U shapes join into a single line.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2025-06-14.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty */
<style>
* {                             /* html, body and p */
  margin: 60 90;                /* html: 220 × 180px */
  background: #6592CF;          /* the canvas, and the color that hides */
  border: 64q double#F7CB71;    /* 60px: a line, a gap, a line */
  border-top: 0;                /* open at the top */
  * {                           /* body and p */
    scale: -1;                  /* the same as a half turn */
    margin: 0-60-20-20          /* 0 -60px -20px -20px */
```

## How it works

### 1. One border, two lines

`1q` is a quarter of a millimeter, 0.945px. `64q` is 60.47px, and the browser rounds a border down to whole pixels: 60px. `double` cuts it into three equal parts: a 20px line, a 20px gap, a 20px line. That is exactly the rhythm of the spiral.

`border-top:0` opens the box at the top. What is left is two U shapes, one inside the other.

### 2. html, the largest box

60px at the top and bottom, 90px on each side: html is 400 − 2 × 90 = 220px wide. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 60 = 180px. Inside its borders, there is an area of 100 × 120px.

### 3. body slides over the borders

`*{…}` inside `*{…}` matches everything that is inside another element, so body and p, but not html. They get their own margins: 0 at the top, -60px on the right, -20px at the bottom and on the left.

A negative margin makes the box larger than the room it has:

- width: 100 + 20 + 60 = 180px;
- height: 120 + 20 = 140px, since body fills html too in quirks mode.

On the left, body covers the inner line of html. On the right, it covers the whole border of html.

### 4. The first flip

`scale:-1` flips the box left to right and top to bottom. The result is the same as a half turn around its center. body stays in the same place, but its two U shapes now open at the bottom.

Its outer line runs along the top of the spiral. On the right, it lands on the outer line of html, and the two make a single bar.

### 5. The second flip

p is inside body, so it is flipped with it. Its margins are the same as the ones of body, but in the flipped body, the 60px are on the left and the 20px on the right. Its size is 60 + 20 + 60 = 140px by 60px. It has no content, so its height is only the one of its bottom border.

Then p gets its own `scale:-1`. Two half turns cancel out: p opens at the top, like html. Its lines start where the ones of body are cut off, at y = 140. Its inner U has no height left: it is just a bar of 60 × 20px, the inner end of the spiral.

| | x | y | size | opens at the |
| --- | --- | --- | --- | --- |
| html | 90 to 310 | 60 to 240 | 220 × 180px | top |
| body | 130 to 310 | 60 to 200 | 180 × 140px | bottom |
| p | 130 to 270 | 140 to 200 | 140 × 60px | top |

### 6. What the backgrounds hide

The background of html goes to the whole canvas. body and p have the same color, and they cover a part of the box below. Almost everywhere, the covered lines are under another line. There are only two exceptions, two squares of 20 × 20px:

- at (250, 80), the background of body hides a piece of the inner line of html;
- at (170, 160), the background of p hides a piece of the inner line of body.

With body and p see-through, only these 800 pixels change. But each square would link two turns of the spiral.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `double` draws two turns with one border. With `solid` (109 characters), the spiral is a full block with a small slit, and 14,800 pixels change.
- `64q` is one character shorter than `60px` or `15vw`. Each of these gives the same picture in 111 characters. It relies on the rounding: with `63q` (110 characters), the border is 59px thick, and 1,782 pixels change.
- `border-top:0` comes after the full border. Before it (110 characters too), the top side comes back on all three boxes, and 20,800 pixels change. With `border:double#F7CB71;border-width:0 64q 64q`, the same picture takes 116 characters.
- `scale:-1` does the job of `rotate:180deg` or `rotate:.5turn`. With either of them, the same picture takes 115 characters.
- One rule flips both boxes. Without `scale` (101 characters), 3,200 pixels change.
- `0-60-20-20` needs no space: the minus sign is enough to start a new number. With spaces, the same picture takes 113 characters.
- That only works without units. After `px`, a minus sign would be read as a part of the unit. With `60px 90px` and `0-60px -20px -20px`, the same picture takes 122 characters.
- The fourth value of the margin makes left and right different. With `0-60-20` (107 characters), body is as wide as html, the boxes no longer shift, and 4,000 pixels change.
- The background is on `*`, not only on html. With `&{background:#6592CF}` (112 characters), body and p are see-through, and the 800 pixels of the two squares change.
- `<p>` costs three characters. Without it (107 characters), the center of the spiral is missing, and 2,800 pixels change.
- The nested `*` is shorter than a second rule. With `}* *{`, the same picture takes 112 characters.
- No space before the `#` of the border color. With one, the same picture takes 111 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 120 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 56,560 pixels change. Adding `px` is not enough: html and body no longer fill the height, html is only 140px high, and 8,400 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "Each box turns once more: a square snake in 143 characters"
ref: 2025-11-17
permalink: /2025/11/17/each-box-turns-once-more/
description: "How one border and one half turn, shared by html, body and p, draw the snaking line of the November 17, 2025 CSS Battle target."
target: /assets/targets/2025-11-17.png
target_url: https://cssbattle.dev/play/kc4dQiMabuiAleahvC4G
colors: ["#fef7f5", "#555fd9"]
player: to1ne
chars: 143
score: 702.36
match: 100
code: |
  <p><style>*{scale:-1;background:#fef7f5;margin:30;border:solid#555fd9;border-width:20 0 20 2.5ch;padding:20 120;*{margin:0-70 0-140;*{font:2ex"
---

The November 17 target shows a thick blue-violet line on a very pale pink background. It goes back and forth in square turns, from the top left to the bottom left. to1ne draws it with three nested boxes, html, body and p, and gives them the same border, with no right side. The three boxes also share the same half turn, and the half turns add up: one for html, two for body, three for p. So the closed side is on the right, then on the left, then on the right again.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see them go past the canvas while they turn.

{% include animations/2025-11-17.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty */
<style>
* {                             /* html, body and p */
  scale: -1;                    /* half a turn each */
  background: #fef7f5;          /* the canvas, and the color that hides */
  margin: 30;                   /* html: 340 × 240px */
  border: solid#555fd9;
  border-width: 20 0 20 2.5ch;  /* top, right, bottom, left */
  padding: 20 120;
  * {                           /* body and p */
    margin: 0-70 0-140;         /* 0, -70, 0, -140 */
    * {                         /* p */
      font: 2ex"                /* smaller font, so a smaller ch */
```

## How it works

### 1. Three nested boxes

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The rules are nested. The first `*` matches everything. The second one matches what is inside html: body and p. The third one matches what is inside body: p.

Each box has a border at the top, at the bottom and on the left. The right side is 0px wide. `2.5ch` is 2.5 times the width of a 0: 20px in my Chrome for html and body.

### 2. All on the same left edge

First, without the half turns. html is 30px away from each edge: 400 − 2 × 30 = 340px wide, 300 − 2 × 30 = 240px high. Its padding leaves 80px in the middle, from x = 170 to x = 250.

body has to fit in there. Its margins are negative, so they add up: 80 + 140 + 70 = 290px. The left border and the left padding of html take 20 + 120 = 140px, and the margin takes exactly those 140px back. So body starts at x = 30, like html.

p is in the same situation inside body, with the same margin. It also starts at x = 30. The left side of each box covers a part of the left side of its parent.

For the heights, each level loses the borders and the padding: 240, then 240 − 2 × 40 = 160, then 160 − 2 × 40 = 80px.

| without the half turns | x | y | size |
| --- | --- | --- | --- |
| html | 30 to 370 | 30 to 270 | 340 × 240px |
| body | 30 to 320 | 70 to 230 | 290 × 160px |
| p | 30 to 287 | 110 to 190 | 257 × 80px |

It looks like a comb: one side on the left, and six bars.

### 3. p is too narrow for its padding

body leaves 290 − 20 − 2 × 120 = 30px for p. With its margins, p could be 30 + 140 + 70 = 240px wide. But its two paddings already take 240px, and there is still its left border. A box cannot be narrower than its borders and its padding: p is 240px plus the width of its border, and its content is 0px wide.

That is what the font is for. In my Chrome, `2ex` is a font size of 14.36px. `2.5ch` is then 17.94px, and the browser rounds a border down to a whole pixel: 17px. p is 257px wide. With the normal font, its border is 20px and p is 260px wide.

### 4. One, two, three half turns

`scale:-1` flips a box from left to right and from top to bottom. It is the same as half a turn around its center. A box takes everything it contains along.

- html turns around (200, 150). Its closed side goes to the right.
- body turns with html, then around its own center. Its side is back on the left.
- p turns with html, with body, then around its own center. Its side is on the right.

| with the half turns | half turns | x | closed side |
| --- | --- | --- | --- |
| html | 1 | 30 to 370 | right |
| body | 2 | 80 to 370 | left |
| p | 3 | 80 to 337 | right |

The three boxes are centered on y = 150, so they keep their heights on the canvas.

The common edge moves too. html and body now share their right edge, x = 370. body and p share their left edge, x = 80. This is where the line goes from one box to the next.

### 5. The backgrounds open the line

Each box is painted over its parent, with a background in the color of the canvas.

- body hides 20 × 120px of the right side of html. Without its background, those 2,400 pixels turn blue-violet.
- p hides 20 × 40px of the left side of body. Without its background, 800 pixels turn blue-violet.

What is left is a single line. On the target, from the outside to the inside, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| html, bars | 30 to 370 | 30 to 50, 250 to 270 | 340 × 20px each |
| html, side | 350 to 370 | 50 to 70, 230 to 250 | 20 × 20px each |
| body, bars | 80 to 370 | 70 to 90, 210 to 230 | 290 × 20px each |
| body, side | 80 to 100 | 90 to 110, 190 to 210 | 20 × 20px each |
| p, bars | 80 to 338 | 110 to 130, 170 to 190 | 258 × 20px each |
| p, side | 320 to 338 | 130 to 170 | 18 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `scale:-1` is written once and applied three times. Without it (134 characters), the comb stays a comb, and 12,560 pixels change. `rotate:180deg` gives the same picture in 148 characters.
- `margin:0-70 0-140` is written once for body and p. Without the -70, `margin:0 0 0-140` (142 characters), body is only 260px wide, it starts at x = 110, and 6,560 pixels change.
- `2.5ch` gives two widths with one value, because it follows the font. With `border:5vw solid#555fd9;border-right:0`, and `border-left-width:17` for p in place of the font, the same picture takes 146 characters.
- Without the last rule (131 characters), the inner side is 3px wider on the right, and 240 pixels change.
- The `"` is needed: `font` wants a font name after the size. The quote opens an empty name, and the end of the code closes it. Without it (142 characters), the declaration is ignored, and the same 240 pixels change. With a letter as the name, `2ex a`, the same picture takes 144 characters.
- `font` is shorter than `font-size`. With `font-size:2ex`, the same picture takes 147 characters.
- `2ex` is one character shorter than `14px`, which gives the same picture in 144 characters.
- The background is on the three boxes. With `&{background:#fef7f5}` for html only, the code is longer, 145 characters, and the 3,200 hidden pixels come back.
- `<p>` makes the third box. Without it (140 characters), the inner part of the line is gone, and 10,960 pixels change.
- No space is needed before a minus sign: with `0 -70 0 -140`, the same picture takes 145 characters. None is needed before the `#` either: with it, 144.
- The lengths have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 157 characters.
- Nothing is closed at the end. With `"}}}</style>` added, the same picture takes 155 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 80 pixels differ from the target. They are all in one column, x = 337, from y = 110 to y = 190. The border of p is 17px wide there, and the one of the target is 18px. With `border-left-width:18` in place of the font, no pixel differs.

The page must have no doctype. With one, the lengths without a unit are ignored, and 42,006 pixels change. With `px` added, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

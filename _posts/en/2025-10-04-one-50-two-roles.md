---
title: "One 50, two roles: a broken frame around a square in 101 characters"
ref: 2025-10-04
permalink: /2025/10/04/one-50-two-roles/
description: "How one border and one margin with a variable, shared by html, body and an empty title, draw the four bars and the square of the October 4, 2025 CSS Battle target."
target: /assets/targets/2025-10-04.png
target_url: https://cssbattle.dev/play/ql4S4Pg1Gr9DrcCuZK4x
colors: ["#4763b1"]
player: eguiluz
chars: 101
score: 752.75
match: 100
code: |
  <h2><style>*{border-block:2.5ch solid#4763b1;margin:var(--m,40 70)50;*{rotate:90deg;--m:-70;*{--m:110
---

The October 4 target shows four separate blue bars on a white background, one along each side, like a frame with its corners missing. A small blue square sits in the center. David Eguiluz gives html, body and an empty title the same border, at the top and at the bottom only. They also share one margin declaration: a variable followed by 50. Depending on the box, this 50 is the bottom margin or the side margins.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see body stick out of the canvas before it turns.

{% include animations/2025-10-04.html lang=page.lang %}

## The code, spaced out

```css
<h2>                                 /* an empty title, in body */
<style>
* {                                  /* html, body and h2 */
  border-block: 2.5ch solid#4763b1;  /* top and bottom: 20px, 30px on h2 */
  margin: var(--m, 40 70)50;         /* html: 40 70 50 */
  * {                                /* body and h2 */
    rotate: 90deg;                   /* a quarter turn each */
    --m: -70;                        /* body: -70 50 */
    * {                              /* h2 */
      --m: 110                       /* h2: 110 50 */
```

## How it works

### 1. Three boxes, one inside the other

The browser adds html, head and body. The h2 opens body, and the `<style>` tag ends up inside the h2. head and style are not displayed, so three boxes are left: html, body and h2.

`*` matches all three. The `*` nested in it matches what is inside html: body and h2. The third one matches what is one level deeper: h2.

Here are the boxes I measure, before and after the rotation:

| | x | y | size |
| --- | --- | --- | --- |
| html | 70 to 330 | 40 to 260 | 260 × 220px |
| body, before | 120 to 280 | -10 to 310 | 160 × 320px |
| body, after | 40 to 360 | 70 to 230 | 320 × 160px |
| h2, before and after | 170 to 230 | 120 to 180 | 60 × 60px |

### 2. A border that follows the font

`border-block` sets the top and bottom borders, and leaves the sides alone. `2.5ch` is two and a half times the width of a 0. In my Chrome, a 0 is 8px wide on html and body, and 12px wide in the h2: by default, a title has a bigger, bold font, here 24px instead of 16px.

So the same border is 20px thick on html and body, and 30px thick on h2.

### 3. One margin, three results

`var(--m,40 70)` reads the variable `--m`, or takes `40 70` when it does not exist. The 50 comes after it, outside the parentheses.

| | `--m` | margin | top | sides | bottom |
| --- | --- | --- | --- | --- | --- |
| html | none | `40 70 50` | 40px | 70px | 50px |
| body | -70 | `-70 50` | -70px | 50px | -70px |
| h2 | 110 | `110 50` | 110px | 50px | 110px |

On html, the fallback holds two values, so the 50 is the third one: the bottom. On body and h2, the variable holds only one value, so the 50 is the second one: the sides.

The page has no doctype, so it is in quirks mode: the margins without a unit are read in pixels.

### 4. The widths, then the heights

The widths go from the outside to the inside. html is 400 − 2 × 70 = 260px wide, body 260 − 2 × 50 = 160px, and h2 160 − 2 × 50 = 60px.

The heights go the other way:

- h2 has no visible text, only its two borders: 2 × 30 = 60px;
- body holds h2 and its margins, 110 + 60 + 110 = 280px, plus its own borders: 320px;
- html holds body and its negative margins, 320 − 2 × 70 = 180px, plus its own borders: 220px.

In quirks mode, html also fills the height of the window minus its margins, but that is only 300 − 40 − 50 = 210px. Its content needs 220px, so it is 220px high.

The bars of html are in place: at the top from y = 40 to y = 60, at the bottom from y = 240 to y = 260.

### 5. A quarter turn for body

`rotate:90deg` turns body around its center, (200, 150), the center of the canvas. The box of 160 × 320px becomes 320 × 160px on screen. Its two bars were lying at the top and at the bottom, partly outside the canvas. They are now standing, on the left and on the right.

html is not in the nested rule, so its own bars stay flat.

### 6. A half turn for the square

The two borders of h2 have nothing between them. They touch, and make a square of 60 × 60px.

h2 turns with body, and it also has its own `rotate:90deg`. Both have the same center, so the turns add up to 180deg. The top border of h2 ends up at the bottom, and the square looks the same.

On the target, I measure:

| | x | y | size | drawn by |
| --- | --- | --- | --- | --- |
| top bar | 70 to 330 | 40 to 60 | 260 × 20px | html |
| bottom bar | 70 to 330 | 240 to 260 | 260 × 20px | html |
| left bar | 40 to 60 | 70 to 230 | 20 × 160px | body |
| right bar | 340 to 360 | 70 to 230 | 20 × 160px | body |
| square | 170 to 230 | 120 to 180 | 60 × 60px | h2 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids writing `margin` three times. With `margin:40 70`, `margin:-70 50` and `margin:110 50`, the same picture takes 102 characters.
- The fallback saves one declaration. With `--m:40 70` on `*` and `var(--m)50`, the same picture takes 105 characters.
- The 50 works for all three boxes. Without it (99 characters), body and h2 get margins of -70px and 110px on their sides too, and 12,800 pixels change.
- `2.5ch` is longer than `5vw`, but it grows with the font. With `5vw` (99 characters), the borders of h2 are only 20px thick: the square becomes a rectangle, body and html are 10px less high, and 10,300 pixels change.
- `<h2>` brings the bigger, bold font. With `<p>` (100 characters), a 0 is 8px wide everywhere, and the same 10,300 pixels change.
- `border-block` draws two sides out of four. With `border` (95 characters), the sides are painted too, and 22,000 pixels change. With `border:solid#4763b1;border-width:2.5ch 0`, the same picture takes 110 characters.
- Without `--m:110` (91 characters), h2 inherits the -70 of body. The square leaves the center and lands on the right bar, and 14,400 pixels change.
- Without `rotate:90deg` (88 characters), the bars of body stay flat at the top and at the bottom, and 9,600 pixels change. Moved to the first rule (101 characters too), it turns html as well, and 27,200 pixels change.
- `rotate` is a property of its own. With `transform:rotate(90deg)`, the same picture takes 112 characters.
- The rules are nested. Written side by side, as `*{`, `* *{` and `h2{`, they give the same picture in 104 characters.
- No space is needed after the parenthesis of `var()`, nor before the `#`. With either of these spaces, the same picture takes 102 characters.
- The margins have no unit. With `px`, the same picture takes 111 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 112 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 48,800 pixels change. With a doctype and `px` on the margins, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

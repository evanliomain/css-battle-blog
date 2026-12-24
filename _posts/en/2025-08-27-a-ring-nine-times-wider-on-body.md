---
title: "A ring nine times wider on body: a red ring with one square corner in 133 characters"
ref: 2025-08-27
permalink: /2025/08/27/a-ring-nine-times-wider-on-body/
description: "How one gradient, one border and a font that grows from html to body draw the cut red ring of the August 27, 2025 CSS Battle target."
target: /assets/targets/2025-08-27.png
target_url: https://cssbattle.dev/play/Ybm5yqlaYrriKz9LOImm
colors: ["#3f4869", "#e25c57"]
player: jrojko
chars: 133
score: 712.6
match: 100
code: |
  <style>*{margin:30 55 60 95;background:radial-gradient(1q,#3F4869 40px,0,#E25C57.97ch,#3F4869)fixed;border:solid 11q#3F4869;font:9em'
---

The August 27 target shows a red ring on a slate blue background. Its top right quarter is replaced by a block with a square corner. A vertical slit and a horizontal slit set this block apart from the ring. Juraj Rojko writes a single rule for html and body. The radius of the ring depends on the font size, and the font of body is nine times larger. So html shows a ring, and body, a small box, is filled with red.

Use **Teaching colors** to tell html, body and their borders apart.

{% include animations/2025-08-27.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                        /* html and body */
  margin: 30 55 60 95;     /* top, right, bottom, left, in px */
  background: radial-gradient(
    1q,                    /* a circle, less than 1px in radius */
    #3F4869 40px,          /* the blue hole */
    0,                     /* a color hint: no fade */
    #E25C57.97ch,          /* 69.84px on html, 628.56px on body */
    #3F4869                /* blue again, at once */
  ) fixed;                 /* centered on the window */
  border: solid 11q#3F4869; /* 10px, the slits */
  font: 9em'               /* 144px, then 1296px */
```

## How it works

### 1. Two boxes, one rule

There is no HTML besides the `<style>` tag. The browser adds html, head and body. `*` matches all of them, but head and style are not displayed. Two boxes are left:

| | x | y | size |
| --- | --- | --- | --- |
| html | 95 to 345 | 30 to 240 | 250 × 210px |
| body | 200 to 280 | 70 to 170 | 80 × 100px |
| body, inside its border | 210 to 270 | 80 to 160 | 60 × 80px |

The page has no doctype, so it is in quirks mode: margins without a unit count as pixels, and both boxes fill the height they are given, minus their margins. html is 400 − 55 − 95 = 250px wide and 300 − 30 − 60 = 210px high. Its 10px border leaves 230 × 190px inside. The same margins, applied again, give body 230 − 55 − 95 = 80px by 190 − 30 − 60 = 100px.

### 2. A gradient with a sharp ring

`1q` is a quarter of a millimeter, 0.945px. One length alone means a circle. This tiny size does not matter for the blue and the red, which have their own positions in `px` and in `ch`. It only matters for the last color, which has no position. It would end up at 0.945px, but a stop cannot come before the previous one. It moves to the end of the red, and the red stops with a sharp edge.

### 3. The lone 0

Between two colors, a length alone is a *color hint*: it says where the middle of the change is. Without it, the middle is halfway, and the blue slowly turns red. Here the hint is at 0. It cannot come before the 40px of the blue, so it moves to 40px too. The whole change happens there: blue up to 40px, red right after.

### 4. The same center for both

With `fixed`, the gradient is centered on the window, at (200, 150), and not on the box. The middle of html is at (220, 135), and the one of body at (240, 120), but it changes nothing: the two gradients share the same center.

The background of html goes to the whole canvas. The one of body stays in its box.

### 5. The font makes the block

`ch` is the width of a 0. In my Chrome, that is half the font size here. `9em` means nine times the font size of the parent, and it applies on both levels:

| | font size | 1ch | .97ch |
| --- | --- | --- | --- |
| html | 9 × 16 = 144px | 72px | 69.84px |
| body | 9 × 144 = 1296px | 648px | 628.56px |

On html, the red goes from 40px to 69.84px: a ring. On body, it goes from 40px to 628.56px, far past its box. So body is red everywhere, except in the 40px hole, which does not depend on the font. This is why the inner corner of the block follows the hole of the ring.

body is painted over html, and its background is opaque. It hides the part of the ring behind it.

### 6. The borders make the slits

`11q` is 10.39px, and Chrome rounds the border down to 10px. It has the color of the canvas. On body, the left border hides the ring from x = 200 to 210, and the bottom border from y = 160 to 170. These are the two slits. The top and right borders of body fall on the blue, and so does the whole border of html. Its only effect is to push body by 10px.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| ring, outside | from 130 | 80 to 220 |
| hole of the ring | 160 to 240 | 110 to 190 |
| block | 210 to 270 | 80 to 160 |
| vertical slit | 200 to 210 | from 80 |
| horizontal slit | up to 270 | 160 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule draws both shapes. With `9pc` in place of `9em` (133 characters too), the font is 144px on both boxes. body then only shows its own quarter of the ring, and 1,067 pixels change: the part of the block outside the ring.
- Another way to get two radii is a variable: `var(--a,70px)` in the gradient, no `font`, and `}&>*{--a:3in` at the end. This takes 144 characters, and 34 pixels change, because 70px is not exactly 69.84px.
- The hint costs two characters, `0,`. Without it (131 characters), both fades come back and 10,738 pixels change. Giving the red two positions, `#E25C57 0 .97ch`, gives the same picture in 134 characters.
- `1q` does two jobs: it makes a circle, and it stops the red. With `circle`, the last color needs a `0` to stop the red, and the same picture takes 139 characters.
- `fixed` takes five characters. Without it (128 characters), each gradient is centered in its own box, the ring of html repeats over the canvas, and 22,332 pixels change.
- `.97ch` starts with a dot, so no space is needed after `#E25C57`. `1ch` needs one, and saves only one character (132). The ring then has a radius of 72px, and 677 pixels change.
- `font` needs a font family. The single quote opens an empty name that is never closed: one character is enough. Without it (132 characters), the declaration is not valid, the font stays at 16px, `.97ch` is far below 40px, and all the red disappears. With `font-size:9em`, the same picture takes 137 characters.
- `11q` is one character shorter than `10px`, which gives the same picture in 134 characters. There is no space before the `#` either: with it, 134 characters.
- The margins have no unit. With `px`, the same picture takes 141 characters.
- Nothing is closed at the end. With `'}</style>` added, the same picture takes 143 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 290 pixels differ from the target. All of them are on the edges of the two circles, less than 1px away from the curve. The straight edges are identical.

The page must have no doctype. With one, the margins without a unit are ignored: the block and the slits disappear, a full ring is left, and 1,681 pixels change. Adding `px` is not enough: body is only 20px high, just its two borders, and 2,328 pixels change. The CSS Battle judge gives the official code a 100% match.

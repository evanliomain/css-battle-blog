---
title: "Three equal dashes, two cut short: a disc between two columns in 131 characters"
ref: 2026-01-13
permalink: /2026/01/13/three-equal-dashes-two-cut-short/
description: "How one gradient and one clipped dashed border draw the January 13, 2026 CSS Battle target."
target: /assets/targets/2026-01-13.png
target_url: https://cssbattle.dev/play/8cVtvhpdnVUSsC118WZh
colors: ["#45b45b", "#194247"]
player: emohdaziz
chars: 131
score: 714.77
match: 100
code: |
  <style>&{background:radial-gradient(1Q,#194247,25px,#45b45b)0-95px;*{border:64Q dashed#194247;margin:-40 10;clip-path:inset(74Q 11q
---

The January 13 target shows a dark teal disc at the top center of a green background. On each side, there is a column of three blocks: a square, a tall rectangle, a square. Mohamed Ali draws the disc with a gradient on html, and all six blocks with the dashed border of body. The dashes all have the same length. A clip cuts the first and the last one short, and this makes the squares.

**Wide view** shows the box of body, which is taller than the canvas. **Teaching colors** separate the side borders from the top and bottom ones.

{% include animations/2026-01-13.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                              /* html */
  background:
    radial-gradient(
      1Q,                        /* a circle with a radius of 0.945px */
      #194247,                   /* dark teal */
      25px,                      /* a color hint, past the end of the radius */
      #45b45b                    /* green */
    )
    0 -95px;                     /* the disc moves up from y = 150 to 55 */
  * {                            /* body */
    border: 64Q dashed #194247;  /* 60px thick, on the four sides */
    margin: -40 10;              /* 380 × 380px, from (10, -40) */
    clip-path: inset(74Q 11q     /* cuts 69.92px and 10.39px */
```

## How it works

### 1. Two rules, two elements

At the top level of the style sheet, `&` matches the root element, html. The nested `*` matches everything inside html. Of these elements, only body is displayed: head and style are not.

So html gets the background, and body gets the border. body has no background, so the green of html shows everywhere the border doesn't paint.

### 2. A gradient of one pixel

`1Q` is 0.945px. With a single length, the gradient is a circle, and this is its radius. By default, the colors would go from dark teal to green inside this radius. In my render, that leaves a trace of only four pixels.

### 3. The 25px between two commas

A length alone between two colors is a color hint. It tells where the middle of the blend goes. Here, it is at 25px, but the last color should be at the end of the radius, 0.945px. A position can't come before the previous one, so the green moves to 25px too. Writing `#45b45b 25px` gives exactly the same picture.

The hint is now on top of the green stop. The first half of the blend takes all the space, and the second half has none. In that case, the first color fills everything before the hint: dark teal up to 25px, then green, with a sharp edge.

If the green were further away, the hint would make a real blend. With `#45b45b 50px`, the disc becomes a blurred spot.

### 4. The disc goes up

The background of html covers the whole canvas. In quirks mode, html is 400 × 300px here, so one tile of the gradient has this size, with its center at (200, 150).

`0-95px` is two values, 0 and −95px. The tile goes up by 95px, and the disc is now centered at (200, 55). This tile ends at y = 205. The background repeats, so the next one paints the rest in green. Its own disc is centered at y = 355, below the canvas.

### 5. A body taller than the canvas

The page has no doctype, so it is in quirks mode. There, the margins need no unit, and body fills the height of the window minus its margins: 300 + 2 × 40 = 380px. Its width is 400 − 2 × 10 = 380px. The box goes from (10, −40) to (390, 340), and its border is inside.

### 6. Three dashes per side

`64Q` is 60.47px, and Chrome rounds this border down to 60px. In my render, each dash is 120px long, twice the thickness. A side starts and ends with a full dash, and the gaps share what is left.

On 380px, there are three dashes and two gaps: 3 × 120 + 2 × 10 = 380. From top to bottom, the left and right sides have dashes at:

| | y | height |
| --- | --- | --- |
| first | −40 to 80 | 120px |
| second | 90 to 210 | 120px |
| third | 220 to 340 | 120px |

This is why the margin is −40: the height sets the gaps. With `margin:0 10`, body is 300px high. Only two dashes fit, 60px apart.

### 7. The clip

`inset(74Q 11q` cuts the box of body, border included. It removes 69.92px at the top and bottom, and 10.39px on the left and right. What is left goes from x = 20.39 to 379.61, and from y = 29.92 to 270.08.

- The top border ends at y = 20, and the bottom one starts at y = 280. Both are gone.
- The left border went from x = 10 to 70. It now starts at 20.39. The right one is its mirror image.
- The first dash keeps only y = 30 to 80, and the third one y = 220 to 270. The second one is not cut in height.

On the target, the columns go from x = 20 to 70 and from 330 to 380. The squares are 50 × 50px, at y = 30 and y = 220. The rectangles are 50 × 120px, at y = 90. The disc is 50px wide, centered at (200, 55).

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border draws the six blocks. The word `dashed` makes the gaps: with `solid` (130 characters), each column is a single bar, and 2,000 pixels change.
- The hint makes a sharp edge with one length. `#194247 25px,#45b45b` is the more common way to write it: it gives the same picture, for the same 131 characters.
- Without the hint (126 characters), the disc is gone, and 1,976 pixels change.
- `1Q` makes the gradient a circle. Without it (128 characters), it is an ellipse that reaches the corners of the tile. The colors blend all the way, and 98,389 pixels change.
- `1Q` is one character shorter than `1px`. With `1px`, the same picture takes 132 characters.
- No space before the minus sign. With `0 -95px`, the same picture takes 132 characters. With no position at all (125 characters), the disc stays at the center of the canvas, and 3,952 pixels change.
- `64Q` relies on the rounding of borders. With `60px`, the same picture takes 132 characters.
- `74Q 11q` saves 2 characters over `70px 10px`, and is less than half a pixel away from it.
- `inset()` needs its second value. With `74Q` alone (127 characters), it cuts 69.92px on every side, the columns disappear, and 22,000 pixels change. With `74Q 0` (129 characters), the columns are 60px wide, and 4,840 pixels change.
- The margin is needed. Without it (117 characters), body keeps its default margin of 8px, there are only two blocks per side, and 18,068 pixels change.
- The `10` too. With `margin:-40` (128 characters), body is 480px wide, the columns are partly off the canvas, and 30,800 pixels change.
- No unit in the margin. With `-40px 10px`, the same picture takes 135 characters.
- `&` is shorter than `html`, with which the same picture takes 134 characters. The nested `*` is shorter than a `body` rule: with `}body{`, the same picture also takes 134 characters.
- No space before the `#` of the border color. With one, the same picture takes 132 characters.
- Nothing is closed at the end. With `)}}</style>`, the same picture takes 142 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 513 pixels differ from the target by more than 8 levels on a channel. 440 of them are two columns one pixel wide, at x = 20 and x = 379, where the clip falls inside a pixel and Chrome blends the two colors. With `70px 10px` in the clip (133 characters), the six blocks are exactly the ones of the target. The 73 others are on the outline of the disc. The two colors are exactly the ones of the target.

The page must have no doctype. With one, and with `-40px 10px` as the margin, body is only 120px high, and the clip removes all of it. html is 40px high, so the discs repeat every 40px. The CSS Battle judge gives the official code a 100% match.

---
title: "A pill that looks shorter than it is: a toggle switch in 120 characters"
ref: 2024-12-29
permalink: /2024/12/29/a-pill-that-looks-shorter-than-it-is/
description: "How a 270px pill hides its right end in the background green, in the December 29, 2024 CSS Battle target."
target: /assets/targets/2024-12-29.png
target_url: https://cssbattle.dev/play/2HeCYxDP8hLbNLg9TMVE
colors: ["#7c9a81", "#fff9c5", "#efcb5c"]
player: jrojko
chars: 120
score: 727.45
match: 100
code: |
  <style>*{background:radial-gradient(1q,#EFCB5C 37q,#7C9A81 0 81em,#FFF9C5)74q;*{margin:105 65;font:5%a;border-radius:53q
---

The December 29 target looks like a toggle switch on a gray-green background. A very pale yellow pill is round on the left and hollowed on the right by a circle. A yellow disc sits in the hollow. Juraj Rojko draws a much longer pill, which goes on past the disc. Its right end is there, but it is painted in the green of the background.

Use **Teaching colors** to see the hidden end of the pill, and **Wide view** to see the tile that fills its left side.

{% include animations/2024-12-29.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                        /* html and body */
  background:
    radial-gradient(
      1q,                  /* a tiny circle: only its shape matters */
      #EFCB5C 37q,         /* the yellow disc, radius 35px */
      #7C9A81 0 81em,      /* green, up to 1296px on html, 64.8px on body */
      #FFF9C5)             /* pale yellow after that */
    74q;                   /* the tile moves right by 69.9px */
  * {                      /* body */
    margin: 105 65;        /* 270 × 90px, in the middle */
    font: 5% a;            /* 1em = 0.8px */
    border-radius: 53q     /* round ends */
```

## How it works

### 1. Two boxes with the same center

There is only a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The nested one only matches what is inside html, so only body gets the margins, the small font and the round ends.

The page has no doctype, so it is in quirks mode. There, margins work without a unit, and html and body fill the height, minus their margins.

| | x | y | size | 1em |
| --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px | 16px |
| body | 65 to 335 | 105 to 195 | 270 × 90px | 0.8px |

The margins are the same on both sides, so both boxes are centered on (200, 150).

### 2. One disc, painted twice

A `q` is a quarter of a millimeter, 0.945px. `74q` is 69.9px. It is alone after the gradient, so it is the horizontal position. The vertical one is then centered.

It moves the tile of each box by the same distance. The two boxes have the same center, so the two gradients do too: x = 200 + 69.9 = 269.9, y = 150.

`37q`, 35px, does not depend on the font. So html and body paint the same yellow disc in the same place. The one of body covers the one of html.

### 3. The green that shrinks

After the yellow, the green goes on up to `81em`. This length follows the font.

- On html, it is 81 × 16 = 1296px. Everything is green around the disc, and this background goes to the whole canvas.
- On body, `font:5%a` asks for 5% of 16px, and 81 × 0.8 = 64.8px. The green is a circle around the disc, and the rest is pale yellow.

If I ask for the font size of body, my Chrome answers 6px: that is its minimum. But the `em` of the gradient still follows the 0.8px: in the computed gradient, I read `64.8px`. With a minimum of 12px in the settings, no pixel changes.

The green asks for the position 0. A position can't come before the previous one, so it is pushed to 37q, and the edge of the disc is sharp. The pale yellow has no position. It would be at the end of the radius, `1q`. It is pushed to 81em, and this edge is sharp too.

### 4. The left comes from the tile next door

A tile has the size of body: 270 × 90px. `74q` moves it to the right, so it starts at x = 134.9. To its left, the background repeats. When I turn off the repeat on body, nothing pale is left between x = 65 and x = 135.

This second tile has its own disc and its own green circle, centered 270px further left, at x = −0.1. They stay outside body, so only the pale part shows.

### 5. Two edges, one point of the tile

body is exactly one tile wide. So its left edge and its right edge show the same point of the tile. Both are 65.1px away from a center:

- the right edge, x = 335, from the center at 269.9;
- the left edge, x = 65, from the center at −0.1.

`81em` is 64.8px, so the green stops 0.3px before each edge. With `82em`, 65.6px, it goes 0.5px too far. On the right, that would be fine. On the left, the same 0.5px bites the tip of the pill: 8 pixels turn almost green there, from y = 146 to y = 153.

### 6. The radius takes the last two corners

The green circle almost reaches the right edge in the middle, but not in the corners. They are 79px away from its center. Without the radius, two pale corners are left on the right.

`border-radius:53q` asks for 50.1px. Two of them are more than the 90px of the height, so the browser reduces them to 45px. Both ends of body become half discs. The left one is the round end we see. The right one cuts off the two pale corners.

body is now a whole pill, 270px long. On the line y = 150, it is pale over 140px, then green and yellow over 130px. This green is the green of html, so the pill seems to stop at x = 205.

I give each pixel of the target the closest of the three colors. The target and my render change color at the same places:

| | target | my render |
| --- | --- | --- |
| left tip of the pill, on y = 150 | x = 65 | x = 65 |
| bottom of the hollow, on y = 150 | x = 205 | x = 205 |
| disc, on y = 150 | x = 235 to 305 | x = 235 to 305 |
| disc, on x = 270 | y = 115 to 185 | y = 115 to 185 |
| pill, on x = 150 | y = 105 to 195 | y = 105 to 195 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One background does two jobs. With `#7C9A81` alone in the first rule and the gradient in the second one, the font is not needed any more: `radial-gradient(1q,#EFCB5C 37q,#0000 0 69q,#FFF9C5`. This code takes 127 characters, and 109 pixels change.
- The green has to stop in `em`. With `65px` (120 characters too), html gets its own green circle, the canvas turns pale yellow, and 94,757 pixels change.
- The font has to be on body only. In the first rule (120 characters too), it shrinks the `em` of html as well, and 101,402 pixels change.
- `font` needs a size and a family, and `a` is enough. Without it (119 characters), the declaration is ignored, there is no pill, and 12,374 pixels change. With `font-size:5%`, the same picture takes 124 characters.
- The `%` ends the number, so the name can touch it. With a space, `5% a`, the same picture takes 121 characters.
- With `4%a`, the green circle is too small, and 2,566 pixels change. With `6%a`, it is too big, and 1,877 pixels change.
- `74q` is one character shorter than `70px`, which changes 266 pixels. With `at 76%` inside the gradient instead (124 characters), each box gets its own center. The disc of html then sticks out past the right end of body, and 527 pixels change.
- Without `74q` (117 characters), the disc is in the middle of the pill, with a pale end on each side, and 15,140 pixels change.
- `37q` is one character shorter than `35px`, for the same picture.
- The `0` makes the edge of the disc sharp. Without it (118 characters), the yellow fades into the green, and 104,045 pixels change. With `37q` in its place, the same picture takes 122 characters.
- `1q` lets the pale yellow go without a position. With `circle` (124 characters), the green fades into it, and 12,374 pixels change. It then needs a `0` after the pale yellow, and the same picture takes 126 characters. With `0` in place of `1q` (119 characters), my Chrome paints the whole canvas pale yellow.
- The radius only has to be 45px or more. With `48q`, `99q` or `1in`, I get the same picture, in 120 characters too. `47q` is a bit too small, and 213 pixels change. With `45px`, the same picture takes 121 characters.
- `50%` would make ellipses: 2,056 pixels change, in 120 characters too.
- One radius for the four corners is enough. With `53q 0 0 53q` (128 characters), the two pale corners come back on the right, and 609 pixels change.
- The margins have no unit. With `px`, the same picture takes 124 characters.
- The rules are nested. With `*{` and `* *{` written one after the other, the same picture takes 122 characters. With `body{` in place of the nested `*{`, it takes 123.
- No space between the `)` and `74q`. With one, the same picture takes 121 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 130 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its green is mostly `#7c9a82`, and its yellow `#efcb5b`. With each pixel given to the closest of the three colors, 117 pixels differ from the target in my Chrome (version 159 when this was written). All of them are on the curves, less than 0.5px away from the edges.

If you zoom in, you may find the end of the pill. In my Chrome, the 0.3px left by `81em` make a very faint pale line near x = 334, between y = 129 and y = 170: 45 pixels are not exactly green. With `83em`, none of them is left, but the green bites the left tip. The target has no such line. I left it out of the animation.

The page has no text, but the green circle depends on the default font size. With 20px on html in place of 16px, its radius is 81px, and 2,379 pixels change. The font itself changes nothing: with 16px monospace, I get the same picture.

Everything fits in the window, so the page does not scroll.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 29,868 pixels change. With `px`, body still has no height, and 21,353 pixels change. With heights of 300px and 90px as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

---
title: "The moon sits in the tile next door: a bitten yellow disc in 110 characters"
ref: 2024-12-30
permalink: /2024/12/30/the-moon-sits-in-the-tile-next-door/
description: "How one gradient on html and body, moved 282px to the right to save a minus sign, draws the bitten moon of the December 30, 2024 CSS Battle target."
target: /assets/targets/2024-12-30.png
target_url: https://cssbattle.dev/play/dmhYyUbE3JlOnzQkC6v4
colors: ["#3f4869", "#978963", "#efcb5c"]
player: h_blierzt
chars: 110
score: 740.2
match: 100
code: |
  <stylE>*{background:radial-gradient(1q,#3F4869,59em,#978963 0 1in,#EFCB5C)94vh;*{font:7%a;clip-path:circle(69q
---

The December 30 target shows a yellow disc on a dark slate blue background, like a moon. A round bite is missing on its left, and an olive band follows the bite. H_Bliertz gives the same gradient to html and to body. On html, it is plain blue. On body, it draws the bite and the band. The gradient moves so far to the right that its own disc leaves the canvas. The one we see belongs to the next copy of the background, on the left.

Use **Wide view** to see the two tiles, and **Teaching colors** to tell the blue of body from the blue of html.

{% include animations/2024-12-30.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                        /* html and body */
  background:
    radial-gradient(
      1q,                  /* a tiny circle: only its shape matters */
      #3F4869,             /* blue from the center */
      59em,                /* a hint: 944px on html, 66.1px on body */
      #978963 0 1in,       /* olive, up to 96px */
      #EFCB5C)             /* yellow after that */
    94vh;                  /* the tile moves right by 282px */
  * {                      /* body */
    font: 7% a;            /* 1em = 1.12px */
    clip-path: circle(69q  /* a disc, radius 65.2px */
```

## How it works

### 1. Two boxes

There is only a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The nested one only matches what is inside html, so only body gets the small font and the cut.

The page has no doctype, so it is in quirks mode, where html and body fill the height. body keeps its default margin of 8px.

| | x | y | size | 1em |
| --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px | 16px |
| body | 8 to 392 | 8 to 292 | 384 × 284px | 1.12px |

Both boxes are centered on the same point, (200, 150), the center of the canvas.

### 2. One line, two lengths

`59em` is where the blue stops.

- On html, it is 59 × 16 = 944px. No point of a tile is further than 250px from its center. So html is all blue, and its background goes to the whole canvas.
- On body, `font:7%a` asks for 7% of 16px, and 59 × 1.12 = 66.08px. The blue is a disc, with olive and yellow around it.

If I ask for the font size of body, my Chrome answers 6px: that is its minimum. But the `em` of the gradient still follows the 1.12px: in the computed gradient, I read `66.08px`. I also ran it with a minimum of 12px in the settings, and no pixel changes.

### 3. A hint, a 0, and no position

`59em` stands alone between two commas. It is a color hint: it says where the blend between the blue and the olive is halfway.

The olive asks for the position 0. A position can't come before the previous one, so it is pushed to 66.08px, like the hint. There is no room left for a blend, and the edge is sharp.

The olive goes on up to `1in`, 96px. The yellow has no position. It would be at the end of the radius, `1q`, which is less than 1px. It is pushed to 96px, so this edge is sharp too.

### 4. The disc leaves the canvas

`94vh` is 94% of the height of the canvas: 282px. It is alone after the gradient, so it is the horizontal position. The vertical one is then centered.

A tile has the size of body, 384 × 284px. Without this position, its center is at x = 200. With it, the center is at 200 + 282 = 482, outside the canvas. Of this disc, body only shows the edge of the olive band, from x = 386 to x = 392.

But a background repeats. Just to the left, there is another tile, with a disc of its own. Its center is 384px before the other: 482 − 384 = 98. This is the one that makes the bite.

### 5. Why go the long way round

For a disc centered at x = 98, the direct way is 102px to the left: `-34vh`. With tiles of 384px, going 282px to the right gives exactly the same picture. `94vh` has no minus sign, so it is one character shorter.

The seam between the two tiles is at x = 290. Both tiles are yellow there, so it doesn't show, and the moon stops at x = 265 anyway.

### 6. body becomes a disc

`circle(69q` cuts body into a disc. A `q` is a quarter of a millimeter, so 69q is 65.2px. With no position given, the center is the one of body: (200, 150).

What is left of body is a round window over the tile:

- the blue disc comes in from the left. It has the color of html, so it looks like a bite;
- the olive follows it, 30px wide on the line y = 150;
- the rest is yellow.

The disc and the bite have almost the same radius: 65.2px and 66.1px.

I give each pixel of the target the closest of the three colors. On the line y = 150, the target and my render change color at the same places:

| | target | my render |
| --- | --- | --- |
| blue to olive | 164 | 164 |
| olive to yellow | 194 | 194 |
| yellow to blue | 265 | 265 |
| top and bottom of the moon | y = 85 and 215 | y = 85 and 215 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `94vh` is one character shorter than `-34vh` and than `282px`. Each of these gives the same picture in 111 characters.
- It works because the background repeats. With ` no-repeat` after `94vh` (120 characters), the canvas is white up to x = 282, there is no moon, and 84,600 pixels change.
- Without `94vh` (106 characters), the window falls inside the blue disc: 65.2px is less than 66.1px. The canvas is all blue, and 11,874 pixels change.
- One background does two jobs. With `#3F4869` alone in the first rule, and the gradient in the second one, the font is not needed any more: `radial-gradient(1q,#0000,70q,…`. This code takes 117 characters, and 8 pixels change.
- The hint has to be in `em`. With `66px` (110 characters too), html gets its own discs, the canvas turns yellow, and 93,682 pixels change.
- The font has to be on body only. In the first rule (110 characters too), it shrinks the `em` of html as well, and 95,314 pixels change.
- So does the cut. In the first rule, it needs its `)`, and the code takes 111 characters. My Chrome then cuts html too: all is white outside the disc, and 106,875 pixels change.
- `font` needs a size and a family, and `a` is enough. Without it (109 characters), the declaration is ignored, body is all blue, and 11,874 pixels change. With `font-size:7%`, the same picture takes 114 characters.
- The `%` ends the number, so the name can touch it. With a space, `7% a`, the same picture takes 111 characters.
- The `0` makes the edge of the bite sharp. Without it (108 characters), the blue fades into the olive, and 5,008 pixels change. With `59em` in its place, the same picture takes 113 characters.
- The hint saves nothing by itself. `#3F4869 59em` gives the same picture, in 110 characters too.
- `1q` lets the yellow go without a position. With `circle` (114 characters), the olive fades into the yellow, and 8,516 pixels change. It then needs a `0` after the yellow, and the same picture takes 116 characters.
- `1in` is one character shorter than `96px`, for the same picture.
- `69q` is one character shorter than `65px`. With `65px` (111 characters), 448 pixels change, all on the edge of the moon.
- The rules are nested. With `*{` and `* *{` written one after the other, the same picture takes 112 characters. With `body{` in place of the nested `*{`, it takes 113.
- No space between the `)` and `94vh`. With one, the same picture takes 111 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 121 characters. That is why `clip-path` comes last: with `font` after it, the `)` is needed, and the same picture takes 111 characters.
- The capital `E` of `<stylE>` saves nothing: `<style>` gives the same picture in 110 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its yellow is mostly `#efcb5b`, and its olive `#978964`. With each pixel given to the closest of the three colors, 213 pixels differ from the target in my Chrome (version 159 when this was written). All of them are on the curves, less than 0.8px away from the edges.

The page has no text, but the bite depends on the default font size. With 20px on html in place of 16px, its radius is 82.6px, and 1,711 pixels change. The font itself changes nothing: with 16px monospace, I get the same picture. The margin of 8px counts too: with `margin:0` on body, the bite moves 16px to the left, and 2,976 pixels change.

Everything fits in the window, so the page does not scroll.

The page must have no doctype. With one, html is only 8px high and body has no height. The canvas is all blue, and 11,874 pixels change. With heights of 300px and 284px as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

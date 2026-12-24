---
title: "No shadow under the box: a black half ring and gray pillars in 180 characters"
ref: 2025-07-04
permalink: /2025/07/04/no-shadow-under-the-box/
description: "How three shadows of html and one gradient on body draw the black half ring, the gray pillars and the block of the July 4, 2025 CSS Battle target."
target: /assets/targets/2025-07-04.png
target_url: https://cssbattle.dev/play/lj2GGgGMz8AYl16ORzpo
colors: ["#5a9f48", "#d9d9d9", "#000000"]
player: eguiluz
chars: 180
score: 671.94
match: 100
code: |
  <style>&{background:#5a9f48;margin:0 125 125;color:D9D9D9;box-shadow:63q 0,-63q 0,0 50vh 0-5vw;*{margin:20-75;background:radial-gradient(1Q at bottom,#d9d9d9 75px,#000 0 45vh,#0000
---

The July 4 target shows a thick black half ring on a green background, with a gray half disc inside. Two gray pillars come down from the top, go behind the ring and stick out 20px below it. A gray block stands at the bottom, in the middle. David Eguiluz makes the pillars and the block with three shadows of html. A browser never paints a shadow under its own box: that is what keeps the middle green. The half ring and the half disc are one gradient on body.

Use **Teaching colors** to tell the three shadows apart.

{% include animations/2025-07-04.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  background: #5a9f48;          /* goes to the whole canvas */
  margin: 0 125 125;            /* html: 150 × 175px, at the top */
  color: D9D9D9;                /* the color of the shadows, no # */
  box-shadow:
    63q 0,                      /* right pillar */
    -63q 0,                     /* left pillar */
    0 50vh 0-5vw;               /* bottom block: 150px down, 20px less on each side */
  * {                           /* body */
    margin: 20-75;              /* 300 × 135px, wider than html */
    background: radial-gradient(
      1Q at bottom,             /* centered on the bottom edge */
      #d9d9d9 75px,             /* gray half disc */
      #000 0 45vh,              /* black, from 75px to 135px */
      #0000                     /* then nothing */
```

## How it works

### 1. html is a box with nothing to show

`&` outside any other rule matches html. The margins leave 400 − 2 × 125 = 150px of width. The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins. That gives 300 − 125 = 175px.

The background of html goes to the whole canvas. The box itself has nothing else to paint, but it still has a size, and shadows.

| | x | y | size |
| --- | --- | --- | --- |
| html | 125 to 275 | 0 to 175 | 150 × 175px |
| body | 50 to 350 | 20 to 155 | 300 × 135px |

### 2. Two shadows make the pillars

A shadow is a copy of the box. `63q` moves it by 63 × 96 ÷ 101.6 = 59.53px, to the right for the first one, to the left for the second one.

Each copy is 150px wide, so most of it falls under html. A browser cuts that part out, even when the box is see-through. Only the 59.53px that stick out are painted: one pillar on each side.

You can see the cut at the bottom of the half ring. Between y = 155 and y = 175, the middle is green, although both shadows pass there.

### 3. The third shadow makes the block

It goes down by `50vh`, which is 150px. Its last length, `-5vw`, shrinks it by 20px on every side. So it is 150 − 2 × 20 = 110px wide, from x = 145 to x = 255, and it goes from y = 170 to y = 305.

The first 5px are under html, so they are not painted. The block shows from y = 175, and it runs past the bottom of the canvas.

### 4. One color for the three shadows

None of the shadows has a color, so they all take the one of `color`. `D9D9D9` has no `#`: quirks mode accepts that in `color`.

### 5. body holds the half ring

`*` inside `&{…}` matches everything in html. Only body is displayed. `20-75` is read as two values, 20 and -75. The negative margins make body wider than html: 150 + 2 × 75 = 300px. The 20px at the top and at the bottom bring it down to 175 − 2 × 20 = 135px.

The gradient is centered in the middle of the bottom edge, at (200, 155). body stops there, so only the top half of the circles shows:

- gray up to 75px. The half disc is 150px wide, exactly like html;
- black from there to `45vh`, which is 135px. The `0` is smaller than the 75px before it, so the browser brings it up to 75px, and the edge is sharp;
- `#0000`, transparent, for the rest. The pillars come back into view.

body is painted over the shadows of html. The arms of the ring are 60px thick, and they hide the pillars behind them.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| pillars | 65 to 125, 275 to 335 | from 0 to 175, behind the ring |
| ring, at its base | 65 to 125, 275 to 335 | 155 |
| ring, at the top | 200 | 20 to 80 |
| block | 145 to 255 | 175 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `color` gives one gray to three shadows. With `#d9d9d9` written in each shadow and no more `color`, the same picture takes 188 characters. Without any color (167 characters), the shadows are black, and 25,276 pixels change.
- `D9D9D9` works without its `#` in `color`. With it, the same picture takes 181 characters.
- `63q` is one character shorter than `60px`, and it is there twice. With `60px`, the code takes 182 characters. The pillars are 0.47px wider, and 326 pixels change.
- `-5vw` is one character shorter than `-20px`: the same picture takes 181 characters. Without that last length (174 characters), the block is 150px wide, and 5,000 pixels change.
- The size `1Q` is tiny on purpose. The last stop has no position, so it goes to the end of the gradient, 0.945px, and the browser brings it up to 135px: the ring gets a sharp edge. Without `1Q` (177 characters), the ring is an ellipse that fades out, and 15,591 pixels change.
- The last color has to be transparent. Without `,#0000` (174 characters), the black fills body to its edges, and 11,866 pixels change. With the green `#5a9f48` (182 characters), body hides the pillars above the ring, and 6,726 pixels change.
- Without ` at bottom` (170 characters), the center goes up to the middle of body, and 18,010 pixels change.
- `#000 0` saves the second 75px. With `#000 75px`, the same picture takes 183 characters.
- `45vh` is one character shorter than `135px`, and `1Q` one shorter than `1px`. Each of these gives the same picture in 181 characters.
- The margins have no unit: quirks mode reads them as pixels. That also saves a space: `20-75` is two values, but `20px-75px` is not. With `px` and that space, the same picture takes 189 characters. With `px` and no space (188 characters), the margin of body is ignored, and 16,136 pixels change.
- `0-5vw` needs no space either. With a space there and in `20 -75`, the same picture takes 182 characters.
- Nothing is closed at the end, not even the parenthesis. With `)}}</style>` added, the same picture takes 191 characters. The parenthesis has to be there: with `}}</style>` alone (190 characters), the gradient is lost, and 28,634 pixels change.

## If you try it at home

In my Chrome (version 159 when this was written), 650 pixels differ from the target. 335 of them are in the columns x = 65 and x = 334, the outer edges of the pillars. Because of the 59.53px, these columns are a mix of gray and green. The 315 others are on the curves, less than 0.6px away from the two circles. With `60px` in place of `63q`, the two columns are right, and 329 pixels still differ, all on the curves.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 53,910 pixels change. Adding `px` and the `#` is not enough: html is only 20px high, body has no height at all, and 51,510 pixels change. The CSS Battle judge gives the official code a 100% match.

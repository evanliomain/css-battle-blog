---
title: "Two rings too many, turned off the canvas: a white cross and six rings in 151 characters"
ref: 2025-08-07
permalink: /2025/08/07/two-rings-turned-off-the-canvas/
description: "How one border-image on html and body, and a turn of 0.8 radians, draw the white cross and the six rings of the August 7, 2025 CSS Battle target."
target: /assets/targets/2025-08-07.png
target_url: https://cssbattle.dev/play/0VNq91mJTcvFqX8rrcAj
colors: ["#f88889", "#ffffff"]
player: selenit
chars: 151
score: 694.85
match: 100
code: |
  <style>*{*{margin:0-137;--s:433;font:203%a;rotate:-.8rad}border-image:100%var(--s,212)/35vw 202q radial-gradient(5ch 80q,#F88889 42%,#fff 0%99%,#F88889
---

The August 7 target shows a white cross on a salmon pink background. Two pairs of white rings sit on its vertical line. Two more rings are cut by the edges of the canvas, one at the bottom left, one at the top right. Ilya Streltsyn gives html and body the same border image, with one ring in the middle. html makes the cross and the two pairs. body makes four more rings, two too many, and a turn sends those two off the canvas.

Use **Teaching colors** to tell html from body, **Canvas only** to see the first steps larger, and **Wide view** to see body turn.

{% include animations/2025-08-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  * {                           /* body */
    margin: 0-137;              /* 674px wide, 137px out on each side */
    --s: 433;                   /* its own cut */
    font: 203%a;                /* a bigger font, so a bigger ch */
    rotate: -.8rad              /* almost an eighth of a turn */
  }
  border-image:                 /* html and body again */
    100%var(--s,212)            /* cuts: the whole height, then 212 or 433px */
    /35vw 202q                  /* corners painted 140px high, 190px wide */
    radial-gradient(
      5ch 80q,                  /* html: 40 × 75.6px, body: 81.2 × 75.6px */
      #F88889 42%,              /* the hole */
      #fff 0%99%,               /* the ring */
      #F88889                   /* the background */
```

## How it works

### 1. One ring in the middle of the image

The first `*` matches html and body. The nested `*` needs a parent, so it leaves html out: only body gets a margin, a variable, a font and a turn. head and style are not displayed.

On html, the gradient is as large as the canvas, 400 × 300px. `5ch` is five times the width of a 0, which is 40px in my Chrome. `80q` is 80 quarters of a millimeter, or 75.6px. So 100% is an ellipse, 40px to each side and 75.6px up and down. It is pink up to 42%, white up to 99%, then pink again up to the edges.

`0%` is lower than the 42% just before. A stop cannot go back, so the white starts at 42% and the edge is sharp.

### 2. An image with nothing but corners

`border-image` cuts the image into nine pieces: four corners, four sides and a middle. The first cut is `100%`: the top corners take the whole height, and so do the bottom ones. The second one is 212px, from the left and from the right.

212 + 212 = 424, more than the 400px of the image. The left and right pieces overlap, and nothing is left for the sides. The middle is not painted either, because the word `fill` is not there. Only four corners are left, each with a piece of 212 × 300px.

### 3. The oval becomes round

After the slash come the sizes of the painted corners. `35vw` is 35% of 400, so 140px high. `202q` is 190.9px, and my Chrome paints the corners 190px wide.

The piece shrinks more in height than in width:

| | piece | corner | white ring, to its outer edge |
| --- | --- | --- | --- |
| width | 212px | 190px | 39.6 → 35.5px |
| height | 300px | 140px | 74.8 → 34.9px |

The tall ellipse becomes almost a circle. Its center is 200px from the left of the image, 12px before the cut. After the squeeze, 11px are left between the center and the edge of the corner. Each corner shows a bit more than half of a ring.

No border is declared and the computed `border-width` is 0px. The image is painted anyway, inside the box.

### 4. The cross is the page

Between the corners, 400 − 2 × 190 = 20px are left in width, and 300 − 2 × 140 = 20px in height. Nothing is painted there. No background is declared, so the page shows, and it is white. The rings are white too: they run into the vertical line.

### 5. On body, the ring is whole

The margins of -137px make body 400 + 2 × 137 = 674px wide. It is 300px high, like html: without a doctype, the page is in quirks mode, and body fills the height. The painted corners keep the same size, 140px by 190px, but the image is now 674px wide. Two values have to change with it:

- the cut. The center of the image is at 337px. With `--s:433`, the piece goes 96px past the center and holds the whole ring. html has no `--s`, so `var(--s,212)` gives it 212;
- the width of the ring. 433px are squeezed into 190px. `font:203%a` gives body a font of 32.48px, and `5ch` becomes 81.2px. After the squeeze, the outer edge of the white is 35.3px from the center.

Without the turn, body would have one ring in each corner, all four cut by the sides of the canvas.

### 6. A turn that moves two rings and hides two

`-.8rad` is a turn of 45.8° counterclockwise, around the center of the canvas. Before the turn, the center of each ring is 189px to the side and 80px up or down. The line from the center of the canvas to a ring makes an angle of 22.9° with the horizontal. Twice this angle is 45.9°. So:

- the top left ring lands where the bottom left one was;
- the bottom right ring lands where the top right one was;
- the two others leave the canvas. I compute their centers at (274, -41) and (126, 341), and their radius is 35px: they are 6px outside.

A ring looks the same at any angle, so nothing looks turned.

### 7. Pink on pink

The corners of body are tilted, and they are painted over html. But they are pink, like the corners of html. I gave them another color to check: on the canvas, they touch neither the cross nor the four rings in the middle. Only the two rings can be seen.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| vertical line | 190 to 210 | 0 to 300 |
| horizontal line | 0 to 400 | 140 to 160 |
| top pair | 144 to 256 | 35 to 105 |
| bottom pair | 144 to 256 | 195 to 265 |
| ring on the left edge | 0 to 46 | 195 to 265 |
| ring on the right edge | 354 to 400 | 35 to 105 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient for two boxes, thanks to `*`. With one `border-image` for html and one for body, and no variable, the same picture takes 221 characters.
- The value of html is in the fallback of `var()`. With `--s:212` declared on `*` and `var(--s)` in the `border-image`, the same picture takes 155 characters.
- Changing only the cut on body, with `border-image-slice:433` and no variable, gives the same picture in 158 characters. The `border-image` then has to come first, and its parenthesis has to be closed.
- The two boxes need two cuts. With 212 for both (134 characters), 250px of the image of body are left between the cuts. Its top and bottom sides come back, cover the cross, and 27,715 pixels change. With 433 for both (134 characters), html gets four whole, narrow rings, and 15,070 pixels change.
- The `border-image` comes last, so its parenthesis is never closed. Placed before the nested rule, the same picture takes 152 characters.
- The second rule is nested. With two rules side by side, `* *{…}*{…}`, the same picture takes 153 characters.
- `ch` is the only length that follows the font. With `40px` (152 characters) or without the font (140 characters), the two rings of body are too narrow, and 3,222 pixels change. They also look tilted.
- `font:203%a` is shorter than `font-size:203%`, which gives the same picture in 155 characters. The `a` is there because `font` needs a family name. With `2em a` (151 characters too), `5ch` is 80px on body and 164 pixels change.
- Without the turn (137 characters), the two extra rings are on the canvas, and 4,296 pixels change. Without the minus sign (150 characters), the rings land in the two other corners, and 8,342 pixels change.
- `-.8rad` is as long as `-46deg`, which changes 251 pixels.
- `0-137` is read as two values, with no space. With one, the same picture takes 152 characters. With `-137` alone (150 characters), body is 574px high, its rings leave the canvas, and 4,170 pixels change.
- `202q` is one character shorter than `190px`, which gives the same picture. With `191px` (152 characters), the vertical line is 18px wide and 1,265 pixels change. With `201q` (151 characters), it is 22px wide and 1,240 pixels change.
- `35vw` is one character shorter than `140px`, which gives the same picture.
- `#fff 0%99%` puts two stops in one. With `42%99%`, the same picture takes 152 characters. Without the `99%` (148 characters), the white fades to pink, and 12,496 pixels change.
- No space after a `%`. With one after `100%` and one after `0%`, the same picture takes 153 characters.
- No color is declared for the cross, and no background: the white comes from the page, the pink from the gradient.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 161 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 788 pixels differ from the target. All of them are along the edges of the rings, less than 1px away from the curve. The cross is identical.

The page must have no doctype. With one, html and body no longer fill the height of the window: the page is almost all white, and 94,034 pixels change. Adding `px` to the margin does not bring the picture back. The CSS Battle judge gives the official code a 100% match.

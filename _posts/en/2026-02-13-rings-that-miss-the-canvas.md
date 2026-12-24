---
title: "html's rings miss the canvas: a letter B in 139 characters"
ref: 2026-02-13
permalink: /2026/02/13/rings-that-miss-the-canvas/
description: "How one background shared by html and body draws the February 13, 2026 CSS Battle target, a letter B, with rings that land off the canvas."
target: /assets/targets/2026-02-13.png
target_url: https://cssbattle.dev/play/Qf6DKBFTnMa8GQdpRTgc
colors: ["#0098d1", "#2f434e"]
player: emohdaziz
chars: 139
score: 706.34
match: 100
code: |
  <style>*{*{margin:40 115;border-left:solid 53Q#0098d1}background:5in -9%/171%54.3%radial-gradient(1Q at 0,#2f434e 21Q,#0098d1 0 53Q,#2f434e
---

The February 13 target shows a letter B in pieces, in blue on a dark gray blue: a straight bar on the left, and two half rings on the right, which don't touch it. Mohamed Ali makes the bar with the left border of body, and the half rings with a repeated background. html has that background too, for the dark color, and its rings are there as well. But they all land outside the canvas.

Turn on **Wide view** to see the rings that miss the canvas. With **Teaching colors**, body and html get different colors.

{% include animations/2026-02-13.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                  /* html and body */
  * {                                /* body only */
    margin: 40 115;                  /* a 170 × 220 box, at (115, 40) */
    border-left: solid 53Q #0098d1;  /* the bar, 50px wide */
  }
  background:
    5in -9% / 171% 54.3%             /* position / size of the tile */
    radial-gradient(1Q at 0,         /* centered on the left edge */
      #2f434e 21Q,                   /* dark up to 19.84px */
      #0098d1 0 53Q,                 /* blue up to 50.08px */
      #2f434e                        /* dark again */
```

## How it works

### 1. Two stars, two boxes

The outer `*` matches every element, html and body included. The nested `*` means "any element inside another one". html is inside nothing, so body gets the margins and the border, and html doesn't.

The `background` comes after the nested block, but it still belongs to the outer `*`. So html and body both have it.

### 2. The bar is a border

CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px in `margin`. In that mode, body also fills the height of the window, minus its margins. body is 400 - 115 - 115 = 170px wide and 300 - 40 - 40 = 220px high.

Its left border is `53Q`, or 50.08px. My Chrome rounds it down to 50px. The bar goes from x = 115 to x = 165, and 120px are left for the inside of body.

### 3. A tile with half a ring

The background is sized and placed in the inside of body, without the border: 120 × 220. One tile is 171% of 120 = 205.2px wide, and 54.3% of 220 = 119.46px high.

`at 0` puts the center of the gradient on the left edge of the tile, halfway down. The color is dark up to 19.84px, blue up to 50.08px, then dark. The left half of the ring would be outside the tile, so only the right half is drawn.

`1Q` is the radius of the gradient, less than 1px. The stops are lengths, so they can go past it. The last color has no position: it would be at 100%, which is this tiny radius. A stop can't come before the previous one, so it moves to `53Q`, and the edge is sharp.

### 4. Go too far, come back by two tiles

On the target, the half rings start at x = 235, 70px after the bar. The code says `5in`, which is 480px. That is far past body. But a background repeats in both directions, so there is a tile every 205.2px. Two tiles to the left, a copy starts at 480 - 2 × 205.2 = 69.6px.

The next copy to the left is outside body, ring included. So is the next one to the right.

### 5. Two tiles make two bowls

For a position in %, the browser takes a share of the room left by the tile: 220 - 119.46 = 100.54px. `-9%` of it is -9.05px, so the tile goes up a little. The center of the first half ring is at y = 90.68.

The tile below it brings the second half ring, 119.46px lower, at y = 210.14. The rings above and below these two are fully outside body.

### 6. The rings that miss the canvas

The background of html covers the whole canvas. The code is the same, but html is 400 × 300, so its tile is 684 × 162.9. Its rings start at x = 480, past the right edge. One tile to the left, they start at 480 - 684 = -204 and end near x = -154, before the left edge.

So on the canvas, html only shows the dark color. I checked by giving html other colors: the 82,600 pixels around body all take the color of the last stop.

This is what `5in` is for. With `74Q`, or 69.92px, the half rings of body stay in place, to a third of a pixel. But html draws its own at x = 69.92, and two extra half rings show up behind the bar.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One background for two elements saves the dark color of the page. If only html or only body has it, the browser uses it for the whole canvas, and body has no half rings of its own: only the bar is left.
- The nested block comes first. With the `background` first, the same picture takes 140 characters: the block no longer needs its `}`, but the gradient needs its `)` and a `;`.
- The nested `*` is three characters shorter than `body`.
- `5in` is one character shorter than `70px`, and two shorter than `480px`. `70px` also brings the rings of html onto the canvas, and 6,973 pixels change. `480px` gives the same picture.
- `1Q` is four characters shorter than `circle`. And with `circle`, the last color fades all the way to the far corner of the tile, unless it gets a ` 0`. The same picture then takes 145 characters.
- The `0` in `#0098d1 0 53Q` means "right after the previous stop". It is two characters shorter than `21Q`.
- `53Q` is one character shorter than `50px`, and it is there twice: for the bar and for the outer edge of the ring.
- `-9%` is one character shorter than `-9px`, and no pixel changes by more than 8 between the two.
- A `%` can touch the next value: `171%54.3%radial-gradient` saves two spaces. A `#` can touch the length before it, as in `53Q#0098d1`.
- The space in `5in -9%` has to stay. Without it, `5in-9` reads as one number with a strange unit, and the whole background is lost.
- In quirks mode, the margins need no unit. With `px` on both, the same picture takes 143 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 149 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 657 pixels are more than 8 levels away from the target. The bar and the flat areas are exact. 122 of these pixels are in the column x = 234: the half rings start at 234.6 in the code, and at 235 on the target. The other 535 are along the curves. On the target, the centers of the half rings are at y = 90 and y = 210, and the code puts them at 90.68 and 210.14. When I give body the exact positions (`70px -10px/100%120px`), 222 pixels are left, all along the curves. The CSS Battle judge gives the official code a 100% match.

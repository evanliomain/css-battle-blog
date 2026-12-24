---
title: "A ring that changes color with the font: two bent pipes in 168 characters"
ref: 2026-01-28
permalink: /2026/01/28/a-ring-that-changes-color-with-the-font/
description: "How a smaller font on body turns light arches into dark U's in the January 28, 2026 CSS Battle target."
target: /assets/targets/2026-01-28.png
target_url: https://cssbattle.dev/play/IelG3AfXdK0yZrjmfuVV
colors: ["#b6ebe7", "#9382e4", "#5e2bb7"]
player: emohdaziz
chars: 168
score: 680.66
match: 100
code: |
  <style>*{background:radial-gradient(1Q,#b6ebe7,5vw,#9382e4 0 2.78lh,#5e2bb7 0 53Q,#b6ebe7)400%30lh/35ch 60vw;*{margin:45%40 0;box-shadow:0 32Q 0 32Q#5e2bb7;font:1ch/.5"
---

The January 28 target shows two purple pipes, mirrored, on a pale turquoise background. Each one comes up from the bottom edge, bends over in a light purple arch, then dips into a dark purple U. Mohamed Ali writes a single background for html and body. body has a font half the size, and that is enough to turn the light arches into dark U's.

With **Teaching colors**, the arches, body, the U's and the shadow each have their own color. **Wide view** shows the whole tiles, and the part of the shadow below the canvas.

{% include animations/2026-01-28.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  background: radial-gradient(
    1Q,                          /* a tiny circle */
    #b6ebe7,
    5vw,                         /* pale up to 20px */
    #9382e4 0 2.78lh,            /* light: only on html */
    #5e2bb7 0 53Q,               /* dark: up to 50.08px */
    #b6ebe7                      /* pale beyond */
  ) 400% 30lh / 35ch 60vw;       /* position / tile size */
  * {                            /* body */
    margin: 45% 40 0;
    box-shadow: 0 32Q 0 32Q #5e2bb7;   /* the two bars */
    font: 1ch / .5 "             /* half the font, short lines */
```

## How it works

### 1. Two boxes, no element

The code only has a `<style>`. The browser puts it in the head, which is not displayed. That leaves html and body.

The outer `*` gives the background to both. The inner `*` reads as `* *`: any element inside another one. html is not inside anything, so only body gets the margins, the shadow and the font.

### 2. One text, two sizes

The background mixes units that follow the font (`lh`, `ch`) and units that don't (`vw`, `Q`).

- On html, the font is the default one. In my Chrome, `1lh` is 18px and `1ch` is 8px.
- On body, `font:1ch/.5"` sets the font size to `1ch` of html, so 8px, and the line height to half of that. `1lh` is now 4px, and `1ch` is 4px.

| | html | body |
| --- | --- | --- |
| `2.78lh` | 50.04px | 11.12px |
| `30lh` | 540px | 120px |
| `35ch` | 280px | 140px |
| `5vw` | 20px | 20px |
| `53Q` | 50.08px | 50.08px |
| `60vw` | 240px | 240px |

### 3. A ring with hard edges

`1Q` is the radius of the circle, less than 1px. The stops are all given as lengths, so they go far past it. The last color has no position. It normally sits at the end of the radius, but a stop can't come before the previous one, so it starts at 53Q.

- `5vw`, alone between two colors, is a hint: it moves the middle of the blend. The next color asks for `0`, which is too early, so it is pushed to 20px as well. No room is left for a blend: everything inside 20px is pale.
- The `0` of the dark color is also pushed, to the end of the light one.

On html, the light color goes from 20 to 50.04px. The dark one only has 0.04px left.

On body, the light color would stop at 11.12px, but it can't start before 20. Its width is zero. The dark color takes the whole ring, from 20 to 50.08px.

### 4. The same position for both

With a percentage, the shift is the free space, box minus tile, times the percentage.

- html: (400 - 280) × 4 = 480px. The tiles repeat every 280px, so there is one at x = 200 and one at x = -80. The rings are centered at x = 60 and 340.
- body starts at x = 40 and is 320px wide: (320 - 140) × 4 = 720px, so x = 760. The tiles repeat every 140px, so there is one at x = 60 and one at x = 200. The rings are centered at x = 130 and 270.

Vertically, html starts at y = 0 and body at y = 180. `30lh` puts a tile at y = 540 for html, and at y = 180 + 120 = 300 for body. One row is 240px high, so both boxes have a row from y = 60 to 300. All the centers are at y = 180.

### 5. body cuts the rings

The margin `45%40 0` starts body at 45% of 400 = 180px from the top, and leaves 40px on each side. The page has no doctype: in my Chrome, body then stretches down to y = 300 by itself. It is 320 × 120px.

- Its top edge goes right through all the centers. The rings of body only show their lower half: the two U's.
- Its background is opaque. From x = 40 to 360, it hides the lower half of the rings of html: the arches are left.

### 6. A shadow for the bars

`box-shadow:0 32Q 0 32Q` has no blur. Its last length grows it by 30.24px on every side, and the second one moves it down by the same amount. So its top stays at y = 180, level with body.

It sticks out of body on the left and on the right, from x = 9.76 to 40 and from x = 360 to 390.24, and runs past the bottom of the canvas. These are the two bars. They also cover what was left of the lower half of the light rings.

### 7. On the target

The arches and the U's are 30px thick, with an outer radius of 50px and an inner one of 20px. The arches are centered at (60, 180) and (340, 180), the U's at (130, 180) and (270, 180). The bars go from x = 10 to 40 and from x = 360 to 390, down from y = 180.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes.

- The background is written once for two boxes. With `&` instead of the first `*` (168 characters too), body has no background: the U's are gone, the lower half of the light rings comes back, and 9,744 pixels change.
- The units do the sorting. With `50px` instead of `2.78lh` (166 characters), the U's are light too, and 6,596 pixels change. With `60px` instead of `30lh` (168 characters), the U's are gone, and 6,612 pixels change.
- `2.78lh` has to stay just under `53Q`. With `2.8lh` (167 characters), the light rings go up to 50.4px, and 116 pixels change.
- The lone `"` at the end is an empty font name. Without it (167 characters), my Chrome drops the whole `font`: body keeps the font of html, the U's are gone, and 6,612 pixels change. With a letter, `.5 a` needs a space: the same picture takes 169 characters.
- The line height counts. With `font:1ch"` (165 characters), the U's leave y = 180, and 8,860 pixels change.
- A `0` stop saves writing the position again. With `#9382e4 5vw 2.78lh`, the same picture takes 170 characters. With `#5e2bb7 2.78lh 53Q`, it takes 173.
- `1Q` gives the last color no room to blend. Without it (165 characters), the gradient fades across the whole tile, and 99,046 pixels change.
- The bottom margin has to be `0`. With `45%40` (166 characters), the bottom gets 45% too, and body has no height left. The shadow becomes a solid band, and 16,628 pixels change.
- `45%` needs no space after it. With `180 40`, the same picture takes 169 characters. So it does with a space after `400%`, or before the `#` of the shadow.
- `60vw` is one character shorter than `240px`, which gives the same picture.
- `*` is short for body. With `body` in its place, the same picture takes 171 characters.
- Nothing is closed at the end. With `"}}</style>`, the same picture takes 179 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 700 pixels differ from the target by more than 8 on one channel.

- 240 are along the outer edges of the bars, in two columns of 120. The shadow sticks out by 0.24px on each side. With `30px` instead of `32Q` in both places (170 characters), these columns match the target.
- The 460 others are on the curves. A clean drawing with the radii of the target still differs from it on 749 pixels, all of them on the curves.

The 0.04px of dark color left on html do show: 16 pixels on the outer edge of the arches are dark purple in my render.

The page is taller than the canvas. If your browser shows a scroll bar that takes some width, the percentages change: with a 15px bar, the arches move 60px to the left, the U's too, and part of a third U shows up on the right. With a doctype, body no longer stretches: even with `40px`, it has no height, and the shadow is a solid band. The CSS Battle judge gives the official code a 100% match.

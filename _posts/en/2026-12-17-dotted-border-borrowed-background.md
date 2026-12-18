---
title: "Dotted border, borrowed background: nine dots in 96 characters"
lang: en
ref: 2026-12-17
permalink: /2026/12/17/dotted-border-borrowed-background/
description: "How one shared margin, a 40px dotted border on the body and a body background taken over by the canvas draw the December 17, 2026 CSS Battle target: a 3 × 3 grid of dots on cream, with a coral dot in the middle."
target: /assets/targets/2026-12-17.png
target_url: https://cssbattle.dev/play/iXx3qPrkl1J8xUuoxiPN
colors: ["#3d405b", "#e07a5f", "#cb53"]
player: levito
chars: 96
score: 760.21
match: 100
code: |
  <style>*{margin:30 55;*{border:5ch dotted#3D405B;background:radial-gradient(1q,#E07A5F 5vw,#CB53
---

The December 17 target is a 3 × 3 grid of dots on a cream background: eight slate blue dots around a coral one. Each dot is 40 wide, and they are 70 apart. Veit Lehmann draws the eight outer dots with a single `dotted` border on the `body`. The coral dot and the cream come from the `body`'s background, which the canvas takes over because `html` has none.

**Wide view** shows the background tiles around the canvas, and **teaching colors** tell `html` from the `body`.

{% include animations/2026-12-17.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html, and below */
  margin: 30 55;                   /* html: 290 × 240 at (55, 30) */
  * {                              /* = * *: the body (and the hidden head) */
    border: 5ch dotted #3D405B;    /* 40px dots, three per side */
    background: radial-gradient(1q, #E07A5F 5vw, #CB53;
                                   /* goes to the canvas: coral disc, cream around */
```

## How it works

### 1. One margin, two boxes

The page has no doctype, so it runs in quirks mode, where `30 55` means 30px top and bottom, 55px left and right. `*` reaches `html` first. In quirks mode, `html` fills the height of the canvas, so its margins leave a 290 × 240 box at (55, 30).

The nested rule `*{…}` inside `*{…}` means `* *`: every element that has an ancestor. The only visible one is the `body`. It also gets `margin:30 55`, this time inside `html`. Quirks mode stretches the `body` to the height of `html` minus its own margins: 240 − 60 = 180. Its width is 290 − 110 = 180. So the `body` is a 180 × 180 square at (110, 60), centered on (200, 150). I measured both boxes in Chrome.

### 2. Eight dots from one border

`5ch` is five times the width of a zero in the default 16px font, which is 8px: 40px. A `dotted` border draws discs as wide as the border. On a 180 side, with dots of 40, Chrome fits three: one in each corner and one in the middle, with gaps of 30 (40 + 30 + 40 + 30 + 40 = 180). The corner dots are shared by two sides, so the four sides make 8 dots, not 12. Their centers are at x 130, 200, 270 and y 80, 150, 220, as in the target. The middle of the grid is the `body`'s empty content box.

### 3. The background goes to the canvas

When `html` has no background, the `body`'s background is not painted on the `body`. It moves to the canvas and covers all of it, even outside the `body`. If I give `html` a white background, the cream stays inside the 180 square and the rest of the canvas turns white.

This background is still placed on `html`'s box: one tile of 290 × 240 at (55, 30), centered on (200, 150), repeated in every direction. I checked it with a bigger disc: the next tiles have their centers at x −90 and 490, and y −90 and 390. With a disc of radius 20, those copies never reach the canvas.

### 4. A sharp disc

`radial-gradient(1q, …)` starts with a single length, so the gradient is a circle of radius 1q, which is 0.945px. The coral `#E07A5F` runs to `5vw`, which is 20px on a 400 canvas. The last color, `#CB53`, has no position, so it would sit at 100%: 0.945px. A color stop can never come before the one in front of it, so it is pushed to 20px. Two stops at the same place make a sharp edge. Past the end, the last color fills everything. The result is a coral disc of radius 20 at (200, 150), and `#CB53` around it.

### 5. A see-through cream

`#CB53` is a hex color with four digits: rgb(204, 187, 85), a mustard yellow, with an alpha of 0x33 / 0xff = 0.2. The canvas under it is white. 255 − 0.2 × (255 − 204) = 244.8, and the same sum gives 241.4 and 221: the cream of the target, one unit away at most. Chrome renders it as rgb(245, 242, 221).

## Golf notes

- One `margin` written once sizes both `html` and the `body`, and the quirks-mode height rule does the vertical part for free.
- The eight outer dots are one `border` declaration. `5ch` is 40px in 3 characters.
- No `html` background means the `body`'s fills the canvas: one background makes both the cream and the center disc.
- `1q` as the circle's size makes the last stop collapse onto `5vw`, for a sharp edge with no second position.
- `#CB53` is the cream in 4 characters instead of 7, thanks to the white canvas under it.
- The code ends inside the gradient: no `)`, no closing braces.

The official code gives the same picture in my local Chrome, with a few dot edges a little different from the target's anti-aliasing.

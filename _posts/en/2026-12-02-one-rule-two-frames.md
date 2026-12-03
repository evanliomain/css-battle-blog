---
title: "One rule, two frames: a white T in 109 characters"
lang: en
ref: 2026-12-02
permalink: /2026/12/02/one-rule-two-frames/
description: "How one CSS rule, applied to both html and body, draws the December 2, 2026 CSS Battle target: a white T between two maroon bands, framed in beige."
target: /assets/targets/2026-12-02.png
target_url: https://cssbattle.dev/play/Qtlk0LoQocik610IUXKR
colors: ["#fcfcfc", "#823d3d", "#c9b37b"]
player: krhek
chars: 109
score: 741.54
match: 100
code: |
  <style>*{background:image(#FCFCFC)0%36%/1%50vw space#823D3D;border-inline:solid 75pt#C9B37B;*{margin:90-40 50
---

The December 2 target is a 200px wide column in the middle of a beige canvas. It has a maroon band at the top and one at the bottom, and a white T between them. Wojciech Russek's solution is one CSS rule that applies to every element. On `html`, it draws the beige sides, the maroon and a white band. The body gets the same rule, plus margins: its beige borders land on the white band and cut it into a T.

Use **Wide view** to see that `html` goes past the bottom of the canvas, and **Teaching colors** to tell the two frames apart.

{% include animations/2026-12-02.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                   /* every element: html, head, style, body */
  background:
    image(#FCFCFC)                    /* a flat white image */
    0% 36% / 1% 50vw                  /* tiles of 2 × 200px on html, placed 36% down */
    space                             /* tiles are never cut */
    #823D3D;                          /* maroon: the color of the canvas */
  border-inline: solid 75pt #C9B37B;  /* 100px beige borders, left and right */
  * {                                 /* every descendant: body (and head, style) */
    margin: 90 -40 50;                /* 90 on top, -40 on the sides, 50 at the bottom */
  }
}
```

## How it works

### 1. One rule for html and body

`*` matches every element. On the canvas, two of them show: `html` and `body`. Both get the same background and the same borders. The nested `*` matches only elements inside another one, so the margin goes to `body`, never to `html`.

There is no doctype, so the page is in quirks mode. That is why `margin:90-40 50` works with no unit: the numbers are read as px. The `-` starts a new value, so the three values are 90, −40 and 50.

### 2. html: beige sides on a maroon canvas

`border-inline:solid 75pt#C9B37B` puts a border on the left and on the right. 1pt is 4/3 px, so 75pt = 100px. On `html`, which is 400px wide, the borders go from x = 0 to 100 and from 300 to 400.

The background of `html` is painted on the whole canvas. Its color, #823d3d, is the maroon.

In Chrome, `html` is 340px tall here, 40px more than the canvas. I measured it with getBoundingClientRect. The extra 40px are off the canvas, but they count for the position of the band.

### 3. A white band, placed at 36%

`image(#FCFCFC)` is a flat white image with no size of its own. `/1%50vw` gives each tile a size: 1% of the 200px between the borders is 2px, and 50vw is 200px. So the tiles are 2 × 200.

`space` repeats the tiles only as many times as they fit whole. Across, 100 tiles fit exactly in 200px: they touch, and make one solid band from x = 100 to 300. Down, only one 200px tile fits in 340px. When only one tile fits, `background-position` places it: 36% of 340 − 200 = 140 is 50.4. The band goes from y = 50.4 to 250.4.

I checked the edge in a render at 4 times the size: the white starts at y = 50.5, the nearest quarter pixel.

### 4. body: 280 × 160

`margin:90-40 50` is 90px on top, −40px on the left and on the right, and 50px at the bottom. The content of `html` is 200px wide, from x = 100 to 300. With −40px on each side, the body is 280px wide, from x = 60 to 340.

In quirks mode, the empty body is stretched to the height of the window, minus its margins: 300 − 90 − 50 = 160. It goes from y = 90 to 250. I measured a 280 × 160 box at (60, 90).

### 5. The body cuts the band

The body has the same 100px beige borders as `html`. They go from x = 60 to 160 and from 240 to 340, from y = 90 to 250. They hide the white band on both sides. What is left of the white is a T:

- the bar, from (100, 50.4) to (300, 90), above the body;
- the stem, the 80px between the two borders, from (160, 90) to (240, 250).

The maroon shows above the band, from y = 0 to 50.4, and below the body, from y = 250 to 300. The band ends at 250.4: that 0.4px strip does not show in the render.

The body also gets the white background of the rule. Under its borders, it is hidden. In its 80 × 160 content, its own white tile covers the white of the band. I removed the body's background in a test: the drawing does not change.

## Golf notes

- One rule draws two frames: `html` gives the bar of the T and the beige sides, and `body` reuses the same borders to cut the stem.
- `space` on a 1% tile acts like `repeat-x` here: the tiles fill the width and stay alone in the height. `repeat-x` renders the same, with 3 more characters. With the default `repeat`, the white fills the whole column, top to bottom.
- `36%` is the closest whole percentage. 35% puts the band at y = 49, and 37% at y = 51.8: both leave wrong pixels.
- `75pt` is 100px in 4 characters, one less than `100px`.
- `0%36%` needs no space in the middle: the `%` ends the first value.
- The style tag and both rules are never closed. The browser closes them at the end of the page.

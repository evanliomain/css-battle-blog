---
title: "A bar too long, tucked under the blue: a barbell in 101 characters"
ref: 2026-02-14
permalink: /2026/02/14/a-bar-too-long/
description: "How one empty box, parked off the canvas, draws the February 14, 2026 CSS Battle target, a barbell, with four shadows."
target: /assets/targets/2026-02-14.png
target_url: https://cssbattle.dev/play/JPVE4Jns85UEDSezOXL4
colors: ["#ff5d20", "#2869fe", "#030504", "#fff9f1"]
player: emohdaziz
chars: 101
score: 752.75
match: 100
code: |
  <style>&{margin:115 505 115-245;box-shadow:7cm 0#f40d,513Q 0#2869fe,4in 0 0-5vw#030504,0 0 0 9in#fa31
---

The February 14 target shows a barbell on a cream background: an orange block on the left, a blue block on the right, and a thin black bar between them. Mohamed Ali draws it with one empty box, html, parked on the left of the canvas. Its four shadows make everything you see. The bar is 20px too long, and the extra length is tucked under the blue block.

html is off the canvas, so turn on **Wide view** to see it. With **Teaching colors**, the cream and the bar get stronger colors.

{% include animations/2026-02-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                            /* html */
  margin: 115 505 115 -245;    /* 140 × 70, at (-245, 115) */
  box-shadow:
    7cm 0 #f40d,               /* orange block, 264.57px right */
    513Q 0 #2869fe,            /* blue block, 484.72px right */
    4in 0 0 -5vw #030504,      /* black bar, 384px right, 20px smaller on each side */
    0 0 0 9in #fa31            /* cream, 864px bigger on each side */
```

## How it works

### 1. A box parked off the canvas

`&` outside any other rule means the root of the page, html. body gets nothing from this rule, and it stays invisible.

CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px in `margin`. The four values are the top, the right, the bottom and the left. The width of html is 400 - 505 + 245 = 140px. In quirks mode, html also fills the height of the window, minus its margins: 300 - 115 - 115 = 70px.

So html has the size of the two big blocks. It goes from x = -245 to x = -105, all of it on the left of the canvas.

### 2. Why it is off the canvas

A shadow is never painted under its own box, even when the box is transparent. html cuts the same hole in its four shadows. Here, the hole is 105px away from the canvas, so it never shows.

I tried html at x = 20, the place of the orange block, with the other shadows moved to match. The orange shadow is then exactly under its box, and the cream has its hole there too. The orange block becomes a white hole of 9,800 pixels.

### 3. The cream: a very big shadow

The last shadow has no offset, but it grows by `9in`, 864px, on every side. Its right edge is at -105 + 864 = 759, well past the canvas. It covers all of it.

`#fa31` is the short form of `#ffaa3311`: an orange yellow at 6.7% opacity. Over the white page, it gives the cream `#fff9f1`.

### 4. The bar: a shrunk shadow

The black shadow moves by `4in`, 384px. Its spread is negative: `-5vw` is 5% of 400, so 20px less on every side. The 140 × 70 of html become 100 × 30.

A spread removes the same amount in both directions. The height is right, but the bar needs only 80px of width on the target. The extra 20px have to be hidden.

### 5. The blue hides the end

The first shadow of the list is painted on top, and the last one at the bottom. The blue is written before the black, so it is painted over it.

The bar goes from x = 159 to x = 259. The blue block starts at 239.72. It is opaque and hides the last 19.28px of the bar.

### 6. The orange is see-through

`#f40d` is `#ff4400` at 86.7% opacity. Over the cream, it gives `#ff5d20`.

Over the black, it would be darker. With `3in` in place of `4in`, the bar starts at x = 63, and it shows through the orange as a `#dd3b00` strip. So the extra length is better off under the blue, which is opaque.

In the official code, the orange block goes from 19.57 to 159.57, and it covers the bar by 0.57px only. The overlap is a single column of pixels, x = 159. It is `#7f2302` in my render, a mix of the edge of the orange and the black under it.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The two alpha colors save two characters each. `#f40d` stands in for `#ff5c21`, the orange of the target, and `#fa31` for `#fff9f1`, the cream. With both written in full, the code takes 105 characters, and 30 pixels change, all in the column where the orange meets the bar.
- The cream as a shadow is two characters shorter than as a background. With `background:#fa31` in place of the last shadow, the same picture takes 103 characters.
- The place of html is chosen for the three offsets. From x = -245, `7cm` and `513Q` put the two blocks less than half a pixel from their place on the target. `4in` makes the bar start 1px early, under the edge of the orange.
- `7cm` is two characters shorter than `265px`, and `4in` two shorter than `384px`. `513Q` is one shorter than `485px`. The unit works in both cases, `Q` or `q`.
- `5in` would be one character shorter than `513Q`, but the blue block would start at x = 235, and 700 pixels change.
- `-5vw` is one character shorter than `-20px`.
- The order of the shadows counts. With the black one written first, the length is the same, but the bar is painted over both blocks, and 630 pixels change.
- `9in` has room to spare. `6in`, `7in` and `8in` have the same length and give the same picture. `5in` stops at x = 375, and 7,150 pixels change.
- A minus sign can touch the number before it: `115-245` and `0-5vw` both read as two values. A `#` can too, as in `0#f40d` and `9in#fa31`.
- In quirks mode, the margins need no unit. With `px` on the four numbers, the same picture takes 110 characters: eight for the units, and one for a space, because `115px-245px` reads as one number with a strange unit.
- `&` is three characters shorter than `html`.
- Nothing is closed. With the brace and the `</style>`, the same picture takes 110 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 280 pixels are more than 8 levels away from the target. They are all in four columns, on the left and right edges of the two blocks. The target has these edges at 20, 160, 240 and 380. The official code puts them at 19.57, 159.57, 239.72 and 379.72, so my render has blended pixels there. With `265px` and `485px`, 30 of them are left, where the orange then covers the bar by a full pixel. The orange is also one level away from the target in two channels, `#ff5d20` instead of `#ff5c21`, too little to see. The CSS Battle judge gives the official code a 100% match.

---
title: "The hole closes on body: an arch in 135 characters"
ref: 2025-08-16
permalink: /2025/08/16/the-hole-closes-on-body/
description: "How one round gradient with a hole draws both the arc and the full rectangle of the August 16, 2025 CSS Battle target, thanks to a font size of 0."
target: /assets/targets/2025-08-16.png
target_url: https://cssbattle.dev/play/YBxqvS1odgHQqqZLULTu
colors: ["#d96c7b", "#4c455b", "#f3ead2"]
player: selenit
chars: 135
score: 710.47
match: 100
code: |
  <style>*{padding:0 30 30;background:radial-gradient(1q,#0000 3.9lh,#D96C7B 0 25vw,#4C455B)content-box,#F3EAD2;*{margin:135 70 5;font:0'
---

The August 16 target shows an arch on a gray-purple background. At the top, a pink arc goes around a cream half-disc. At the bottom, a pink rectangle has a cream edge on the left, on the right and at the bottom. Ilya Streltsyn gives html and body the same round gradient, with a hole in the middle. The size of the hole depends on the font. On body, the font is 0: the hole closes, and the gradient becomes a plain pink rectangle.

Use **Teaching colors** to tell the gradient and the color of each box apart, and **Wide view** to see the copies of the gradient around the canvas.

{% include animations/2025-08-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html and body */
  padding: 0 30 30;            /* nothing at the top, 30px elsewhere */
  background:
    radial-gradient(1q,        /* a circle, sized in px and not in % */
      #0000 3.9lh,             /* the hole: 70.2px on html, 0 on body */
      #D96C7B 0 25vw,          /* pink up to 100px, on both boxes */
      #4C455B)content-box,     /* then gray-purple; only in the content */
    #F3EAD2;                   /* cream, under the gradient */
  * {                          /* body */
    margin: 135 70 5;          /* 200 × 130px, over the bottom half */
    font: 0'                   /* font size 0, so lh is 0 too */
```

## How it works

### 1. One background for two boxes

The browser adds html, head and body. The `<style>` tag goes in head, which is not displayed. Two boxes are left: html and body.

The first `*` matches both. The second one is nested, so it means `* *`: an element inside another one. That leaves html out, and only body gets the margins and the font.

The background has two layers: a cream color, and a round gradient on top of it. From the center outwards, the gradient is:

- transparent up to `3.9lh`: the cream shows through;
- pink up to `25vw`, a quarter of the 400px of the canvas: 100px;
- gray-purple after that.

The pink starts at `0`. A color stop can't come before the previous one, so the browser moves it to `3.9lh`. The edge is sharp.

### 2. The ring of html

`lh` is the line height of the box. On html, I measure 18px in my Chrome, so `3.9lh` is 70.2px. The ring goes from 70.2px to 100px.

`content-box` puts the gradient in the content of the box, inside the padding. The page has no doctype, so html fills the 400 × 300px of the window. The padding takes 30px on the left, on the right and at the bottom: the content is 340 × 270px. Its center is at (200, 135). Without padding, it would be at y = 150.

### 3. Copies in the strips

`content-box` also cuts the gradient at the edge of the content. On html, that would leave three cream strips of 30px. But the background of html is painted on the whole canvas, and a gradient repeats by default. Copies of it fill the strips.

The next copy starts at y = 270. Its ring starts 35px lower, at y = 305, outside the canvas. Only gray-purple shows in the strips. With `no-repeat`, they turn cream: 28,200 pixels change.

### 4. body covers the bottom half

body sits in the content of html, with its own margins:

- width: 340 − 2 × 70 = 200px, the width of the ring;
- height: 270 − 135 − 5 = 130px, since body fills html without a doctype;
- top: y = 135, right at the center of the ring.

So body hides the bottom half of the ring. The top half stays: it is the arc and the cream half-disc.

The padding of body is the same as the one of html. Its content is 140 × 100px. The gradient stays inside, and the cream color shows in the padding: that is the edge on three sides.

### 5. The hole closes

If body kept the font of html, its gradient would have the same hole of 70.2px. In a content of 140 × 100px, almost everything would be cream, with a bit of pink in the corners.

`font:0'` sets the font size of body to 0. I then measure `1lh` = 0px on body. `3.9lh` is 0 too, and the hole is gone.

`25vw` does not depend on the font. The pink still goes 100px away from the center. The corners of the content are at √(70² + 50²) = 86.02px. So the whole content is pink, and the gray-purple never shows on body.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| arc, outside | 100 to 300 | 35 to 135 | 200 × 100px |
| half-disc | 130 to 270 | 65 to 135 | 140 × 70px |
| cream edge, outside | 100 to 300 | 135 to 265 | 200 × 130px |
| pink rectangle | 130 to 270 | 135 to 235 | 140 × 100px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `;font:0'` costs 8 characters and saves a second background for body. Without it (127 characters), body keeps the hole, and 12,740 pixels change.
- The hole has to be in a unit that follows the font. `70px` is one character shorter than `3.9lh`, but it stays 70px on body: 12,738 pixels change.
- `font` needs a size and a family. The `'` opens an empty name, and the end of the file closes it. `font:0` alone is not valid, and the hole stays: 12,740 pixels change. With a letter, `font:0 a`, the same picture takes 136 characters. With `font-size:0`, it takes 139.
- `#0000` lets the cream of the second layer through. With `#F3EAD2` written in the gradient too, the same picture takes 137 characters.
- `#D96C7B 0 25vw` gives both ends of the pink at once, and the `0` avoids writing `3.9lh` again. With `3.9lh` there, the same picture takes 139 characters. Without the `0` (133 characters), the edges blur, and 21,945 pixels change.
- `1q` makes the gradient a circle, less than 1px in radius. The last color has no position, so it would end there, before the pink does: the browser moves it to 100px, and the edge is sharp. Without `1q,` (132 characters), the pink fades out slowly, and 82,992 pixels change.
- `25vw` is one character shorter than `100px`. With `100px`, the same picture takes 136 characters.
- Without `content-box` (124 characters), the gradient covers the padding too. The cream edge is gone, the center of html goes down to y = 150, and 17,080 pixels change.
- The nested `*` is enough to match body. With `body`, the same picture takes 138 characters.
- The margins and the padding have no unit: without a doctype, the browser reads them as pixels. With `px`, the same picture takes 145 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 146 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 267 pixels differ from the target. All of them are on the two curves of the arc, the inner one and the outer one. The straight edges are identical. The curves of my render have only the three colors of the code, while the target also has in-between colors along them.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 45,102 pixels change. Adding `px` is not enough: html and body no longer fill the height, body is only 30px high, and 36,712 pixels change. The CSS Battle judge gives the official code a 100% match.

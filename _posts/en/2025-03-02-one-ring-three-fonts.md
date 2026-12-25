---
title: "One ring, three fonts: a bar and two hooks in 169 characters"
ref: 2025-03-02
permalink: /2025/03/02/one-ring-three-fonts/
description: "How one ring-shaped gradient, sized by the font of html, body and p, draws the bar and the two hooks of the March 2, 2025 CSS Battle target."
target: /assets/targets/2025-03-02.png
target_url: https://cssbattle.dev/play/ciQWaJc07UdCnDpstf5p
colors: ["#84b9c7", "#1a353c"]
player: selenit
chars: 169
score: 679.9
match: 100
code: |
  <p><style>*{background:radial-gradient(1q,#84B9C7 32q,#1A353C 0 60px,#84B9C7)0 0/25ch 16.67lh fixed;*{margin:90 130 46;font:1em/1%a;*{margin:0-90;height:60;font:.1q/205'
---

The March 2 target shows a very dark blue horizontal bar on a light grayish blue background. Below it are two mirrored hooks. Each one is the lower half of a ring, with a straight leg on its inner side. Ilya Streltsyn paints everything with a single gradient, the image of a ring, given to three boxes. The size of this image depends on the font, and each box has its own font. In html, the image shows rings. In body, it becomes vertical stripes. In p, it becomes horizontal stripes.

Use **Teaching colors** to see which box paints what.

{% include animations/2025-03-02.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p > style */
<style>
* {                             /* every element: html, body and p show */
  background:
    radial-gradient(1q,         /* a circle */
      #84B9C7 32q,              /* light up to 30.24px */
      #1A353C 0 60px,           /* dark up to 60px */
      #84B9C7)                  /* light again */
    0 0 / 25ch 16.67lh          /* image size: it follows the font */
    fixed;                      /* tied to the canvas, not to the box */
  * {                           /* what is inside html: body and p */
    margin: 90 130 46;          /* body: 140 × 164px */
    font: 1em/1% a;             /* image: 200 × 2.67px */
    * {                         /* what is inside body: p */
      margin: 0 -90;            /* p: 320px wide */
      height: 60;
      font: .1q/205 '           /* image: 1.13 × 320.38px */
```

## How it works

### 1. Three boxes

The browser puts the p in body, and the style tag in the p. Three boxes are displayed: html, body and p. The first `*` matches all of them. The second one is inside the first, so it matches what is inside html. The third one matches what is one level deeper: here, p and the style tag, which is not displayed.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 130 to 270 | 90 to 254 | 140 × 164px |
| p | 40 to 360 | 90 to 150 | 320 × 60px |

The page has no doctype, so it is in quirks mode. There, body fills the height of html, minus its margins: 300 − 90 − 46 = 164px. The p has no margin at the top, so it starts at the same height as body. Its side margins of -90px make it stick out: 140 + 2 × 90 = 320px.

p is painted over body, and body over html.

### 2. The image: a ring

`1q` is the radius of the gradient. It is tiny, 0.94px, but the colors have their own positions, and they go further: light up to 32q, or 30.24px, then dark up to 60px. The last color has no position. It would go at the end of the radius, at 0.94px, but a color can't come before the previous one. So it starts at 60px, with a sharp edge.

A single length also makes the shape a circle.

### 3. html: two rings

The image is `25ch` wide and `16.67lh` high. `ch` is the width of a 0, and `lh` is the line height. With the default font, I measure 8px and 18px in my Chrome. The image is 200 × 300.06px, with the ring in its center. The canvas holds two of them side by side: one ring is centered at x = 100, the other at x = 300, both at y = 150.

### 4. body: the legs

On body, the line height is 1% of 16px, or 0.16px. The width of the 0 is still 8px. The image is still 200px wide, but it is only 2.67px high.

The ring does not shrink, because it is in `q` and `px`. The image only keeps a thin slice from its middle, and that slice is repeated all the way down. In such a thin slice, the edges of the ring are almost straight. This gives vertical stripes: dark from 30.24 to 60px on both sides of x = 100 and x = 300.

`fixed` ties the background to the canvas, for all the boxes. body doesn't move the stripes, it only acts as a window on them. From x = 130 to 270, it shows two: from 130 to 160, and from 240 to 270. These are the legs. They stop with body, at y = 254.

Each leg also takes the place of the inner arm of a ring.

### 5. p: the bar

The font size of p is 0.1q, less than a tenth of a pixel. The 0 is now so narrow that `25ch` is 1.125px. The line height is 205 times the font size, and `16.67lh` is 320.38px.

This time, the image is a thin slice cut from top to bottom. Repeated from left to right, it gives horizontal stripes. Its center is at y = 160.19, so the first dark stripe goes from 160.19 − 60 = 100.19 to 160.19 − 30.24 = 129.95. That is the bar. The next one starts at y = 190.43, below p, so it is not shown.

The rest of p is light: 10px above the bar, 20px below. It hides the upper half of the two rings and the top of body. That is why the hooks start with a straight edge, at y = 150.

On the target, I measure:

- the bar from x = 40 to 360, and from y = 100 to 130;
- the hooks from y = 150, with the bottom of the rings at y = 210 and the bottom of their holes at y = 180;
- the legs from x = 130 to 160 and from 240 to 270, down to y = 254.

The bar of the code is less than 0.2px away from the one of the target.

## Golf notes

Below, "the same picture" means that no pixel changes in my Chrome 159, compared with my render of the official code.

- The gradient is written once, and the three sizes come from the fonts. With `50%` as the size and a `background-size` in body and in p, instead of the fonts, the code takes 177 characters, and only the bar moves, by a fraction of a pixel: 640 pixels change.
- `1q` does two jobs: it makes a circle and it brings the last color back to 60px. With `circle` and a 0 after the last color, the same picture takes 175 characters. With the 0 but without `circle` (168 characters), the rings are ellipses, and 25,882 pixels change.
- `0 60px` puts two positions on the dark color. The 0 comes before 32q, so the browser moves it up to 32q. With `32q 60px`, the same picture takes 171 characters.
- `32q` is one character shorter than `30px`. With `30px`, the code takes 170 characters, and 48 pixels change.
- `25ch` is one character shorter than `200px`, but above all it follows the font. With `200px` (170 characters), the image of p stays as wide as the one of html, and 8,628 pixels change.
- `fixed` is needed. Without it (163 characters), each image starts at the corner of its own box, and 18,240 pixels change.
- `font` sets the line height in few characters. On body, with `line-height:1%`, the same picture takes 171 characters.
- `a` is the name of a font that doesn't exist: `font` needs a name. No space is needed after the `%`. With one, the same picture takes 170 characters.
- At the very end, a lone `'` is enough as a font name. It opens an empty string, and the end of the file closes it. With `205 a`, the same picture takes 170 characters. Without any name (168 characters), the browser ignores the whole `font`, p shows vertical stripes like body, and 9,920 pixels change.
- `.1q` is one character shorter than `.1px`. With `.1px`, the same picture takes 170 characters.
- No space before the minus of `0-90`, before the `#`, or after the parenthesis. With the first one, the same picture takes 170 characters, with the three before the `#`, 172, and with the last one, 170.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 179 characters.
- Nothing is closed at the end. With `'}}}</style>` added, the same picture takes 181 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 896 pixels differ from the target. The bar accounts for 640 of them: the row just above it is slightly tinted, and its last row is a little lighter than on the target. The other 256 are on the curves of the rings. Chrome 134, released in March 2025, gives exactly the same picture as my Chrome 159.

The page must have no doctype. With one, the margins and the height without a unit are ignored. Only the two whole rings are left, and 12,292 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "On body, the disc misses the corners: four stars in 92 characters"
ref: 2024-10-27
permalink: /2024/10/27/on-body-the-disc-misses-the-corners/
description: "How one tiled radial gradient and a font of 56% leave the four orange stars of the October 27, 2024 CSS Battle target between dark discs."
target: /assets/targets/2024-10-27.png
target_url: https://cssbattle.dev/play/OqZcHQ24KWAILNcWnJk3
colors: ["#191210", "#eca03d"]
player: gunnar
chars: 92
score: 766.44
match: 100
code: |
  <style>*{font:56%a;margin:35 70;background:50%/69q 50%radial-gradient(1q,#191210 8em,#ECA03D
---

The October 27 target shows four small orange stars on a brown, almost black background, in two rows of two. Each star has four hollow sides, two long tips on the left and on the right, and two shorter ones. Gunnar Bittersmann never draws a star. They tile a dark disc on html and on body. On html, the disc is big enough to cover its whole tile. On body, it is smaller and misses the corners. Where four corners touch, the orange that is left makes a star.

Use **Teaching colors** to tell the discs of html from those of body.

{% include animations/2024-10-27.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                       /* html and body */
  font: 56%a;             /* 8.96px on html, 5.02px on body */
  margin: 35 70;          /* html: 260 × 230px, body: 120 × 160px */
  background:
    50% /                 /* one tile in the center */
    69q 50%               /* 65.2px wide, half as high as the box */
    radial-gradient(
      1q,                 /* a circle */
      #191210 8em,        /* dark up to 71.7px, or 40.1px on body */
      #ECA03D             /* then orange, at once */
```

## How it works

### 1. One rule, two boxes

The browser adds html, head and body. The `<style>` tag goes into head, and neither of them is displayed. `*` matches all the elements, so two boxes are left: html, and body inside it. They get the same declarations.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is in pixels, and html and body fill the height, minus their margins:

| | x | y | size |
| --- | --- | --- | --- |
| html | 70 to 330 | 35 to 265 | 260 × 230px |
| body | 140 to 260 | 70 to 230 | 120 × 160px |

### 2. The font shrinks twice

A font size in percent is measured on the font of the parent. html takes 56% of the 16px of the browser. body takes 56% of what html has:

| | font size | `8em` |
| --- | --- | --- |
| html | 56% of 16 = 8.96px | 71.7px |
| body | 56% of 8.96 = 5.02px | 40.1px |

For body, my Chrome reports a font size of 6px, its minimum. The em still follows the real size: in the computed gradient, I read 71.68px on html and 40.1408px on body.

`font` also needs a font name. Here it is `a`. No font has to exist under that name.

### 3. A dark disc, then orange

`1q` is a quarter of a millimeter, or 0.945px. A single length asks for a circle. The orange has no position, so it would be at the end of this tiny radius. It can't come before the dark color, so the browser moves it to `8em`. The dark color stops there, the orange starts there, and the edge is sharp.

The code never says how far the orange goes. It takes all that the disc doesn't cover.

### 4. html: the disc covers its tile

A tile is `69q` wide, so 65.2px, and half as high as its box. On html, that makes 65.2 × 115px. Its corners are 66.1px away from its center.

The disc has a radius of 71.7px. It covers the whole tile, corners included, and the orange never shows. The background of html goes to the whole canvas. With the rule on html alone, all 120,000 pixels of my render are `#191210`.

### 5. body: the corners are left

On body, the tile has the same width, but half of 160px is 80px. Its corners are 51.6px away from its center, and the disc stops at 40.1px. A bit of orange is left in each corner.

The disc is much wider than the tile: 40.1px on each side of the center, for 32.6px of room. It is just as high as the tile: 40.1px for 40px. So the disc is cut on the left and on the right, and it only just reaches the top and the bottom.

### 6. Four corners make a star

`50%` puts one tile in the center of body. The others repeat around it, and body cuts them. Inside body, there are four points where four tiles touch:

- x = 200 ± 32.6, so 167.4 and 232.6;
- y = 150 ± 40, so 110 and 190.

The next ones are at x = 102.2 and x = 297.8, or at y = 30 and y = 270, out of body.

At each point, four orange corners make a star. Each of its sides is a piece of a different disc: that is why they are hollow. At the top and at the bottom, the tip is where two discs side by side meet, 16.6px from the center of the star. So a star is 33.2px high.

### 7. Two long tips

On the left and on the right, a tip is between two discs one above the other. Their centers are 80px apart, and the two radii add up to 80.3px. The discs cross, barely, and the gap between them gets thinner and thinner. The orange stops 3.4px before x = 200, so there is 6.7px of dark between the two stars of a row.

The outer tips would stop at x = 138.2 and x = 261.8 in the same way. body starts at 140 and ends at 260: it cuts the last 1.8px.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left stars | 140 to 198 | 93 to 127, 173 to 207 |
| right stars | 201 to 260 | 93 to 127, 173 to 207 |

The two inner tips fade out little by little. The outer ones stop at once, at x = 140 and x = 260.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The font is what makes the two sizes. Without it and with `40px` in place of `8em` (83 characters), the discs of html are small too. Orange bands go across the canvas, and 28,352 pixels change.
- Without the font and with nothing else changed (82 characters), the discs have a radius of 128px on both boxes. The picture is plain dark, and the 2,688 pixels of the stars change.
- With a plain color on html and the gradient on body only, `background:#191210;*{background:…`, no font is needed and `40px` is enough. The code takes 104 characters, and 224 pixels change, all on the edges of the stars.
- The percent applies again at each level. With `5q a` (92 characters too), both boxes have the same em, and 34,260 pixels change.
- The font could be on body only. With `*{font:31.36%a}` nested in the rule, the same picture takes 97 characters.
- `56%` and `8em` go together. With `7em` (92 characters too), the disc of html is 62.7px and no longer reaches the corners. Eight small stars appear around body, its own four grow, and 3,908 pixels change.
- One percent counts. With `55%`, the two stars of a row join, and 1,048 pixels change. With `57%`, they get smaller, and 928 pixels change.
- The width of the tile is the same on both boxes. With `54%` in place of `69q`, the space after it goes away too, and the code takes 91 characters. On body, the tile is almost the same. On html, it is 140.4px wide, its corners show, and 8,408 pixels change.
- `69q` is one character shorter than `65px`. With `65px` (93 characters), 336 pixels change, all on the edges of the stars.
- The second `50%` is worth `80px` on body. The same picture takes 94 characters with `80px`, and 93 with `5pc`: a `%` ends the size, and a unit needs a space before `radial-gradient`. Without it (89 characters), the tiles are as high as their box, and 70,416 pixels change.
- The first `50%` centers the tiles. With `0` (90 characters), each row has one whole star between two cut ones, and 3,712 pixels change.
- The margins of html count too. On body only, `*{margin:70 140}` (95 characters), the tiles of html are 150px high, their corners show, and 6,864 pixels change.
- The margin needs its two values. With `35` (89 characters), body is 260px wide. There are four stars per row, and 2,664 pixels change.
- `1q` makes the sharp edge. Without it (89 characters), or with `circle` (96 characters), the orange fades into the dark color, and 2,688 pixels change. With `circle` and a `0` after the orange, the same picture takes 98 characters.
- `1q` is one character shorter than `1px`, which gives the same picture in 93 characters.
- The name of the font is one character. Without it (91 characters), the declaration is not valid, and the picture is plain dark. With `font-size:56%`, the same picture takes 96 characters.
- A `%` ends a number, so nothing is needed after it. With a space in `56%a`, or before `radial-gradient`, the same picture takes 93 characters.
- The gradient comes last, so its parenthesis stays open. With the position and the size after it, the same picture takes 93 characters.
- The margins have no unit. With `px`, the same picture takes 96 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 102 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 398 pixels differ from the target. All of them are on the edges of the stars, less than 1px away from the discs. The long tips show it best: they are thinner than a pixel, and my render drops their last pixels. Between the two stars of a row, I get 12 dark columns, and the target has 3.

The page must have no doctype. With one, the margins without a unit are ignored, body has no height, and the four stars disappear: 2,688 pixels change. Adding `px` is not enough, and the same number of pixels change. With `height:160px` as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

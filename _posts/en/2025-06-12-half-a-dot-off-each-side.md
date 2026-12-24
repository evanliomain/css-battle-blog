---
title: "Half a dot off each side: three half discs in 87 characters"
ref: 2025-06-12
permalink: /2025/06/12/half-a-dot-off-each-side/
description: "How a single rule for html and body, with a dotted border and a clip-path, draws the three stacked half discs of the June 12, 2025 CSS Battle target."
target: /assets/targets/2025-06-12.png
target_url: https://cssbattle.dev/play/E9dPyo7ZbeuFZFaO1mIn
colors: ["#2d3464", "#59a3b7"]
player: selenit
chars: 87
score: 774.56
match: 100
code: |
  <style>*{background:#2D3464;border:dotted 40vw#7EE9;margin:-80-65%0;clip-path:inset(5pc
---

The June 12 target shows three turquoise half discs on a midnight blue background, one below the other. The first two have their flat side at the top, the last one at the bottom. Ilya Streltsyn draws them with a single rule, shared by html and body: a dotted border with 160px dots, and a clip-path that cuts the dots in half. The same margin gives html and body two different widths, and both put a dot in the middle.

Use **Wide view** to see the two boxes, both much wider than the canvas, and **Teaching colors** to tell their dots apart.

{% include animations/2025-06-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html and body are the ones that show */
  background: #2D3464;         /* html: the canvas */
  border: dotted 40vw#7EE9;    /* dots 160px across, 60% opaque */
  margin: -80 -65% 0;          /* 80px up, and much wider */
  clip-path: inset(5pc         /* 80px off each side: half a dot */
```

## How it works

### 1. One rule, two boxes

`*` matches every element. head and style are not displayed, so two boxes are left: html, and body inside it. Both get the same background, border, margin and clip-path.

The page has no doctype, so it is in quirks mode, and `-80` is read as -80px. The three values of `margin:-80-65%0` are the top, the sides and the bottom.

| | x | y | size |
| --- | --- | --- | --- |
| html | -260 to 660 | -80 to 480 | 920 × 560px |
| body | -490 to 890 | 0 to 320 | 1380 × 320px |

### 2. The same percentage, two widths

A negative margin on the sides makes a box wider. The percentage is counted on the width of the parent.

- html: 65% of the 400px of the canvas is 260px. html is 400 + 2 × 260 = 920px wide. Its two 160px borders leave 600px inside.
- body: 65% of these 600px is 390px. body is 600 + 2 × 390 = 1380px wide.

Both boxes stay centered on x = 200, the middle of the canvas.

### 3. The heights come from the borders

body is empty. Its height is the one of its two borders: 2 × 160 = 320px.

html starts at y = -80, so its inside starts at y = 80. There, body moves up by 80px too, and starts at y = 0. It then takes 320 − 80 = 240px of room in html. With its two borders, html is 560px high.

### 4. Dots as big as the border

`40vw` is 40% of the 400px of the canvas: 160px. A dotted border is a row of round dots, each as wide as the border: here, discs 160px across.

There is a dot in each corner, and my Chrome spreads the other ones evenly between them. I measure the centers:

| | centers, x | centers, y |
| --- | --- | --- |
| html | -180, 200, 580 | 0, 400 |
| body | -410, -105, 200, 505, 810 | 80, 240 |

The rows of html have a dot every 380px, the ones of body a dot every 305px. Both have an odd number of dots, so one of them is at x = 200. The next ones are off the canvas: the closest, on body, stop at x = -25 and start again at x = 425.

On the left and right sides of body, the dots overlap and make two tall pills, also off the canvas.

### 5. The clip-path cuts the dots in half

`5pc` is 5 × 16 = 80px, half a dot. `inset(5pc)` removes 80px on each side of the box.

- On body, y = 80 to 240 is left. The top dot keeps its lower half, from 80 to 160. The bottom dot keeps its upper half, from 160 to 240.
- On html, y = 0 to 400 is left. The top dot is centered on y = 0, the top edge of the canvas. Its lower half goes from 0 to 80.

So html gives the top half disc, and body gives the two others.

### 6. The clip-path also cuts the background of body

body is painted over html, and its box starts at y = 0. Without a clip-path, its background hides the dot of html, and its own dots are whole. With the clip-path, the background of body starts at y = 80, right where the half disc of html ends.

### 7. One color, even where boxes overlap

`#7EE9` is #77EEEE at 60%, since 99 in hexadecimal is 0.6 of FF. Over the #2D3464 background, my Chrome shows #59a3b7.

Two of these dots, one over the other, would give a lighter color: #6bd0d8, when I remove the clip-path and the background of body. In the official code, the three half discs do not overlap, so all three have the same color.

### 8. The canvas stays blue

The background of html goes to the whole canvas, but the clip-path of html cuts it too. With a larger inset on html, I get white around the clipped area. Here, html keeps x = -180 to 580 and y = 0 to 400: the whole canvas is inside.

On the target, I measure:

| | x | y | flat side |
| --- | --- | --- | --- |
| first half disc | 120 to 280 | 0 to 80 | top |
| second half disc | 120 to 280 | 80 to 160 | top |
| third half disc | 120 to 280 | 160 to 240 | bottom |

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes at all.

- One rule for two boxes: no selector other than `*`. With the clip-path written for body only, `;*{clip-path:inset(5pc`, the same picture takes 89 characters.
- The percentage gives each box its own width. With `margin:-80-260 0` (88 characters), html does not move, but body is 1120px wide and has four dots per row, none of them in the middle. 52,848 pixels change.
- 65% puts an odd number of dots in every row. With `-60%`, the rows of body have four dots, and 47,306 pixels change. With `-66%`, the middle dot of html is gone, and 25,879 pixels change. Both take 87 characters.
- The `0` at the end is the bottom margin. Without it (86 characters), it is -80px too: html is 480px high, its bottom dot moves up to y = 320, and a fourth half disc shows at the bottom. 6,957 pixels change.
- Without the clip-path (67 characters), the dots of body are whole and hide the one of html. 13,225 pixels change.
- `40vw` is one character shorter than `160px`, and `5pc` one shorter than `80px`. Each of these gives the same picture in 88 characters.
- In quirks mode, the margin needs no unit, but the clip-path does. With `inset(80` (86 characters), my Chrome drops the clip-path, and the same 13,225 pixels change.
- `#7EE9` takes 5 characters. With `#59A3B7`, the color it gives over the background, the code takes 89 characters, and no channel moves by more than 2.
- `-80-65%0` needs no spaces: the minus sign and the `%` separate the values. With `-80 -65% 0`, the same picture takes 89 characters.
- No space before the `#` of the border. With it, the same picture takes 88 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 97 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,257 pixels are more than 8 off the target in one channel, and 516 are more than 20 off. The largest difference is 81. All 2,257 are less than 10px away from the edge of one of the three circles. The target file I have is a JPEG. Its flat colors are one level away from mine: (45, 51, 99) and (89, 164, 183), against (45, 52, 100) and (89, 163, 183).

The page must have no doctype. With one, the margin is dropped, and 98,448 pixels change. With a doctype and `margin:-80px -65%0`, I get the same picture as the official code. The CSS Battle judge gives the official code a 100% match.

---
title: "A 90px notch squeezed to 80px: a ribbon under a red block in 123 characters"
ref: 2024-12-09
permalink: /2024/12/09/a-90px-notch-squeezed-to-80px/
description: "How html and body, with the same 90px border and a page squeezed to 89% of its width, draw the notched ribbon and the red block of the December 9, 2024 CSS Battle target."
target: /assets/targets/2024-12-09.png
target_url: https://cssbattle.dev/play/WgdukMssXEcCK6bI8nW5
colors: ["#f1dbc0", "#a52f28", "#c3463d"]
player: levito
chars: 123
score: 723.86
match: 100
code: |
  <style>*{margin:-9%90-30;border:96q solid#C3463D}&{margin:90-2 30-1450;border-color:A52F28#0000;background:#C714;scale:89%1
---

The December 9 target shows a dark red ribbon on a beige background. It comes from the left edge and ends on the right with a V-shaped notch. A lighter red block lies over it on the left. Veit Lehmann gives the same 90px border to html and to body. The one of html makes the ribbon, the one of body makes the block. But the notch of the target is 80px wide, not 90px. So the whole page is squeezed in width, around a point far outside the canvas.

Use **Teaching colors** to tell the borders apart, and **Wide view** to see a small map of the whole html box: most of it is to the left of the canvas.

{% include animations/2024-12-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html and body */
  margin: -9% 90 -30;              /* body: 150px up, 90px on the sides */
  border: 96q solid#C3463D         /* 90px, the lighter red */
}
& {                                /* html */
  margin: 90 -2 30 -1450;          /* 1852 × 180px */
  border-color: A52F28 #0000;      /* top and bottom dark red, sides see-through */
  background: #C714;               /* the beige, on the whole canvas */
  scale: 89% 1                     /* narrower, same height */
```

## How it works

### 1. What the target asks for

On the target, I measure:

| | x | y |
| --- | --- | --- |
| dark red ribbon | 0 to 300 | 90 to 270 |
| bottom of the notch | 220 | 180 |
| lighter red block | 0 to 140 | 30 to 210 |

The notch is 80px deep and 180px high.

### 2. Two boxes, two rules

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

`*` matches both. `&`, outside any other rule, matches html only. In my Chrome, this `&` weighs no more than `*`: it wins because it comes later. So html gets its own margins and its own border colors. body keeps the first rule. html keeps the thickness and the style of the border.

### 3. A border that fills html

The page has no doctype, so it is in quirks mode, where a margin without a unit is read in pixels. html is 90px from the top and 30px from the bottom: 300 − 90 − 30 = 180px. On the sides, the margins are negative, so html sticks out of the canvas, by 2px on the right and by 1,450px on the left. It is 400 + 2 + 1450 = 1,852px wide.

`96q` is 90.7px, and Chrome draws a border of 90px. The top border and the bottom border take the 180px, and nothing is left between them.

`border-color` has two values: dark red for the top and the bottom, `#0000`, see-through, for the sides. Where two borders meet, the browser cuts the corner along a line that goes from the outer corner to the inner corner. The two lines on the right meet halfway up, 90px from the edge. The see-through border between them is a triangle: this is the notch. There is the same one on the left, far from the canvas.

### 4. body climbs over the ribbon

A margin in % counts from the width of the parent, even at the top. The inside of html is 1852 − 2 × 90 = 1,672px wide, and 9% of that is 150.48px. body starts from the middle of html, at y = 180, and goes up to y = 29.52. Chrome paints it from y = 30.

Its top and bottom borders take 180px too, down to y = 210. Its four borders have the same color, so there is no notch: body is a full rectangle.

The -30px at the bottom have a job too. body goes up by 150px but it is 180px high: 30px would still stick out below and make html higher. The -30px cancel them.

### 5. Squeezed around a far point

At this point, the heights are right, but not the widths. The notch is 90px deep instead of 80px, and everything is too far to the right.

`scale:89%1` is short for `89% 1`: 89% of the width, all of the height. The scale works around the center of html, and that center is not on the canvas: it is halfway between -1450 and 402, at x = -524. Every point gets closer to it, so everything slides to the left. body is inside html, and it moves too.

A point at x goes to -524 + 0.89 × (x + 524):

| | before | after | target |
| --- | --- | --- | --- |
| tips of the ribbon | 402 | 300.14 | 300 |
| bottom of the notch | 312 | 220.04 | 220 |
| right edge of the block | 222 | 139.94 | 140 |

Before, the three values are 90px apart. After, they are 80.1px apart, which is what the target needs. The two side margins of html then put them in the right place.

### 6. The beige

`#C714` is #CC7711 with an alpha of 4 out of 15: an orange that is almost see-through. Over the white page, my Chrome paints it `#f1dbc0`. The background of html goes to the whole canvas. It is not painted a second time in the box of html: the beige is the same inside the notch and around it.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border serves two boxes. With a whole border written for each of them, `border:96q solid` for html and `border:96q solid#C3463D` for body, the same picture takes 140 characters.
- Without the scale (112 characters), the ribbon and the block go too far to the right, and 32,622 pixels change. With `scale:89%` (122 characters), the height shrinks too, and 8,422 pixels change.
- `89%1` needs no space, thanks to the `%`. `.89 1` gives the same picture in 124 characters.
- The scale also saves two border widths. Without it, `border-width:90 80` can make the right notch, after a `border:solid#C3463D`. With `-9%80-30` for body and `90 25%30-1527` for html, that takes 128 characters. 458 pixels change, all of them on the notch and on the right edge of the block.
- The -1450 does two jobs: it places the center of the scale, and it gives the width that `-9%` counts from. With `-1400` (123 characters too), the tips land at x = 302.89, body starts 4.5px lower, and 3,982 pixels change.
- `-9%90` is two characters shorter than `-150 90`, which gives the same picture in 125 characters.
- The `-30` matters. With `-9%90 0` (122 characters), html is 209.5px high, and 13,311 pixels change.
- `&` has to come after `*`. With the two rules swapped (123 characters too), html loses its margins and its border colors, and 98,016 pixels change. `html` in place of `&` gives the same picture in 126 characters.
- `96q` is one character shorter than `90px`. The border needs its unit: with `90` (122 characters), the whole declaration is ignored, and 55,365 pixels change.
- `A52F28` has no `#`: quirks mode accepts it in `border-color`. With the `#`, the same picture takes 124 characters.
- `#0000` starts right after the first color, without a space. With ` transparent`, the same picture takes 130 characters.
- Without the `#0000` (118 characters), the ribbon has no notch, and 7,526 pixels change.
- `#C714` is two characters shorter than a full color. With `#F1DBC0`, the code takes 125 characters, and 245 pixels change, all of them on the edges.
- Four spaces are missing in the margins: three before a minus sign, which starts a new number, and one after the `%`. With them, the same picture takes 127 characters.
- The margins have no unit. With `px`, the same picture takes 138 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 132 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 65,126 pixels differ from the target. Almost all of them are the beige: 64,635 pixels, by 1 level out of 255. The target has `#f0dac1` where I get `#f1dbc0`. With `#F0DAC1` as the background, 491 pixels are left:

- 180 on the right edge of the block, by 8 levels at most. This edge is at x = 139.94, so its last pixels are blended a little;
- 311 on the two slanted edges of the notch, all less than 1px away from them, by 124 levels at most.

The page does not scroll, and the default font changes nothing: with a 60px monospace font on every element, I get the same picture.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 89,578 pixels change. Here, adding `px` and the `#` is enough: I get the same picture again. The CSS Battle judge gives the official code a 100% match.

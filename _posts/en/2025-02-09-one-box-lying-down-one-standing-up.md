---
title: "One box lying down, one standing up: a cross with a round hole in 114 characters"
ref: 2025-02-09
permalink: /2025/02/09/one-box-lying-down-one-standing-up/
description: "How html and body, two boxes with the same center and the same background, draw the navy cross with a round hole of the February 9, 2025 CSS Battle target."
target: /assets/targets/2025-02-09.png
target_url: https://cssbattle.dev/play/z9kr3x6xxNNMIUWrRC7K
colors: ["#243d83", "#6592cf"]
player: eguiluz
chars: 114
score: 734.95
match: 100
code: |
  <style>*{margin:75 40;background:radial-gradient(1Q,#243d83 25px,#0000 0 30vw,#243d83)space#6592cf;*{margin:-61 85
---

The February 9 target shows a navy cross on a light blue background. A large round hole cuts it into four pieces, and a small navy disc sits in the center. David Eguiluz draws it with html and body only. html is a box lying down, body is a box standing up, and both have the same center. They get the same background, so their circles fall on top of each other.

Use **Teaching colors** to see which box draws which piece.

{% include animations/2025-02-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                      /* html and body */
  margin: 75 40;         /* html: 320 × 150px */
  background:
    radial-gradient(
      1Q,                /* a circle */
      #243d83 25px,      /* the disc */
      #0000 0 30vw,      /* transparent up to 120px */
      #243d83            /* navy beyond */
    )
    space                /* only one tile on the canvas */
    #6592cf;             /* the light blue, under the gradient */
  * {                    /* body only */
    margin: -61 85       /* 150 × 272px */
```

## How it works

### 1. Two boxes, two directions

The browser adds html, head and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The second `*` is nested in the first one, so it needs a parent that matches too: among the two boxes, only body has one.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given.

- html gets `75 40`. It loses 40px on each side of the canvas, and 75px at the top and at the bottom: 320 × 150px.
- body starts from the inside of html. It loses 85px on each side: 320 − 170 = 150px. The -61 is negative, so body sticks out of html by 61px at the top and at the bottom: 150 + 122 = 272px.

| | margin | size | x | y |
| --- | --- | --- | --- | --- |
| html | `75 40` | 320 × 150px | 40 to 360 | 75 to 225 |
| body | `-61 85` | 150 × 272px | 125 to 275 | 14 to 286 |

### 2. The same center

In each margin, left and right are equal, and so are top and bottom. So html is centered in the canvas, and body is centered in html. Both have their center at (200, 150).

A radial gradient starts at the center of its box if nothing else is asked. Its radii here are 25px and 30vw, or 120px. They don't depend on the box. So the circles of html and those of body are the same, in the same place.

### 3. The box cuts the circle

The gradient is navy up to 25px, transparent up to 120px, then navy again. The large circle is 240px across, and it does not fit in either box:

- html is wide enough, but it is only 150px high. The circle goes out at the top and at the bottom, and navy is left on the left and on the right. In the middle, each piece is 160 − 120 = 40px thick.
- body is high enough, but it is only 150px wide. Navy is left at the top and at the bottom. In the middle, each piece is 136 − 120 = 16px thick.

The four pieces never touch. The inner corners of the cross, like (125, 75), are 106px away from the center, so they are inside the hole.

### 4. A tiny radius, a sharp edge

`1Q` is a quarter of a millimeter, or 0.945px. A single length asks for a circle. The first stops have their own positions, so they don't use this radius. The last navy has no position, so it would be at 100% of the radius, 0.945px. A stop can't be before the previous one: the browser moves it to 120px. Transparent stops there, and navy starts there, with no fade.

The `0` after `#0000` works the same way. It is moved to 25px, and the edge of the disc is sharp.

### 5. A single tile on the canvas

The background of html goes to the whole canvas. That is how `#6592cf` fills everything. The gradient would go there too: its tile is 320 × 150px, the size of html, and it would repeat all around.

`space` only paints the whole tiles that fit in the box. Here, exactly one fits, so it is painted once, over html. I checked it by giving `repeat` back to each box. On html, 39,828 pixels change. On body, none: its background stays inside its box, and its tile already fills it.

### 6. What body hides

body is painted over html, and it has its own light blue. It covers the middle of html, a square of 150 × 150px. In this square, html only had light blue and its disc. Its navy pieces stop at x = 106.33 and start again at x = 293.67, outside body.

The disc is hidden, but body draws the same one in the same place. In the square, the picture is the same with or without the background of body. body only adds the top and the bottom pieces: without its background, 7,300 pixels change, and all of them are there.

### 7. Against the target

| | computed | on the target |
| --- | --- | --- |
| left and right pieces | x = 40 and 360, y = 75 to 225 | the same |
| top and bottom pieces | x = 125 to 275, y = 14 and 286 | the same |
| hole | x = 80 to 320, y = 30 to 270 | the same |
| disc | x = 175 to 225, y = 125 to 175 | the same |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The second box costs 16 characters: `;*{margin:-61 85`. Without them (98 characters), body gets `75 40` too. It is 240px wide and 0px high, and the top and bottom pieces are missing.
- `*{` is shorter than leaving the rule and naming body. With `}body{` in place of `;*{`, the same picture takes 117 characters.
- The margins have no unit, thanks to quirks mode. With `px` on the four numbers, the same picture takes 122 characters.
- `space` is shorter than `no-repeat`, which gives the same picture in 118 characters. With no keyword (109 characters), the tile repeats around html, and 39,828 pixels change. `round` is as short as `space`, but it lets the tile repeat too, and the same number of pixels change.
- `#0000` lets the light blue under the gradient show through. With `#6592cf` a second time, the same picture takes 116 characters.
- `1Q` is shorter than `circle`, and it makes the edge of the hole sharp. With `circle` (118 characters), the last navy goes to the corner of the box. It fades in slowly, and 21,800 pixels change. It needs a `0` after the last color, and then the same picture takes 120 characters.
- Without `1Q,` (111 characters), the gradient is an ellipse, and 28,752 pixels change. With a radius of `0` (113 characters), the whole cross is navy, with no hole.
- `1q` is the same unit, and gives the same picture in 114 characters too.
- The `0` after `#0000` stands for a second `25px`. With `25px`, the same picture takes 117 characters. With nothing (112 characters), the navy of the disc fades out up to the edge of the hole, and 42,140 pixels change.
- `30vw` is one character shorter than `120px`.
- `-61` is exact. With `-60` or `-62`, body is 2px shorter or 2px taller, and 300 pixels change.
- No space after the bracket of the gradient, and none before `#6592cf`. Each of these spaces would give the same picture in 115 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 124 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its light blue is mostly `#6591ce`, and its navy `#253d83`. To compare, I give each pixel the closer of the two colors. In my Chrome (version 159 when this was written), 178 pixels then differ from the target. All of them are on the edges of the hole and of the disc, less than 0.5px away from the curve. The straight edges are identical.

The page has no text, and nothing depends on the font: with a 60px monospace font, I get the same picture.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 25,456 pixels change. With `px` on the margins, the boxes are still 0px high, and all the navy is missing. They also need a `height`, 150px for html and 272px for body, and then the picture is the same. The CSS Battle judge gives the official code a 100% match.

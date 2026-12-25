---
title: "One ring, read twice past its middle: an m in 101 characters"
ref: 2025-03-13
permalink: /2025/03/13/one-ring-read-twice-past-its-middle/
description: "How a single border-image, cut past the middle of a ring, draws the lowercase m of the March 13, 2025 CSS Battle target."
target: /assets/targets/2025-03-13.png
target_url: https://cssbattle.dev/play/fm5FDossTdq3Rx56XsfN
colors: ["#31798f", "#ffe8bd"]
player: selenit
chars: 101
score: 752.75
match: 100
code: |
  <style>*{border-image:radial-gradient(5%3q,#0000 8.4q,#31798F 0%665%,#FFE8BD)49%41/33%50%0;*{zoom:5.6
---

The March 13 target shows a large teal lowercase m on a cream background. It has three vertical legs and two round arches that meet over the middle leg. Ilya Streltsyn draws it with a single ring, used as a border image. The image is cut past its middle, from the left and from the right. Each part holds the hole of the ring, so each part gives an arch.

Use **Teaching colors** to tell the left part of the m from the right part.

{% include animations/2025-03-13.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                       /* html, and body inside it */
  border-image:
    radial-gradient(
      5%3q,               /* the two radii of an ellipse */
      #0000 8.4q,         /* the hole, see-through */
      #31798F 0%665%,     /* the ring */
      #FFE8BD             /* cream all around */
    )
    49%41                 /* slice: top and bottom, then sides */
    /33%50%0;             /* width: top, sides, bottom */
  * {                     /* body */
    zoom: 5.6             /* also counts for its 8px margin */
```

## How it works

### 1. Two boxes, one zoom

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

`*` matches every element, so html and body get the same border image. The second `*` is inside the first one: it matches what is inside another element. Of the two boxes, that is only body. So body has `zoom:5.6`, and html has none.

body keeps its default margin of 8px, and the zoom turns it into 44.8px. The page has no doctype, so it is in quirks mode: html and body fill the height of the window, minus their margins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 44.8 to 355.2 | 44.8 to 255.2 | 310.4 × 210.4px |

Neither box has a border. The image still shows, because its widths are percentages of the box. A number without a unit would be a multiple of the border, so a multiple of zero.

### 2. A ring that is nearly a circle

`5%3q` gives the two radii of an ellipse: 5% of the width, and 3q high. 1q is a quarter of a millimeter, about 0.945px. The stops are then counted along the horizontal radius, and the vertical one follows in proportion. On body:

| | written | horizontal radius | vertical radius |
| --- | --- | --- | --- |
| ellipse | `5%3q` | 15.5px | 15.9px |
| hole | `8.4q` | 44.4px | 45.5px |
| outside of the ring | `665%` | 103.2px | 105.6px |

The hole is `#0000`, which is see-through. Then comes the teal, with two positions. `0%` is before the previous stop, so it is moved to it: the edge is sharp. `665%` is 6.65 times the radius. The last color has no position. It would be at 100%, but that is before 665%, so it starts there too: another sharp edge.

The image of body is a single ring in its center, on cream. It is as high as body: its top and bottom are even cut by 0.4px.

### 3. Cut above and below the center

A border image is cut into nine pieces: four corners, four sides and a middle. `49%` is the cut from the top and from the bottom: 103.1px out of 210.4px. Between these two cuts, only a band 4.2px high is left. The center of the ring is in it.

### 4. Cut past the middle

`41` is the cut from the left and from the right. It has no unit: it counts the pixels of the image, and the zoom applies to it. That makes 41 × 5.6 = 229.6px, and half of the image is only 155.2px.

So the left part and the right part overlap. Both contain the whole hole of the ring. Between them, nothing is left for the top side, the bottom side and the middle: these three pieces are not painted.

### 5. Six pieces, two of them flat

The widths after the slash say where the pieces go: `33%` of the height at the top, `50%` of the width on each side, `0` at the bottom.

| piece | in the image | on the canvas |
| --- | --- | --- |
| two top corners | 229.6 × 103.1px | 155.2 × 69.4px |
| left and right sides | 229.6 × 4.2px | 155.2 × 141px |
| two bottom corners | 229.6 × 103.1px | 155.2 × 0px |

The top corners shrink by nearly the same ratio both ways: 0.676 across and 0.673 down. The arches stay round. Each corner shows the whole inside of an arch, and stops at the center of body, x = 200.

The band goes the other way: it is stretched from 4.2px to 141px. At this height, the edges of the ring are almost vertical, so the stretched band gives straight legs. The left piece has a leg 40px wide, and the first 20px of the middle one. The right piece is its mirror image.

The bottom corners have no height, so nothing closes the m. The legs stop where body stops.

### 6. The same 41 leaves html plain

html gets the same image without the zoom. Its `5%` is 20px, so its ring is a flat ellipse: 266px wide and 151px high. It starts 67px from the left edge.

There, `41` is just 41px. The cuts stop before the ring, and the pieces of html only have cream in them. The two top corners cover the first 99px, and the two sides the rest. The whole canvas is cream.

body is painted next. The holes of its arches are see-through, and the cream of html shows in them.

### 7. Against the target

I rendered the code eight times bigger to measure its edges, to the nearest 0.125px:

| | render | target |
| --- | --- | --- |
| left leg | 79.9 to 119.6 | 80 to 120 |
| middle leg | 179.8 to 220.3 | 180 to 220 |
| right leg | 280.4 to 320.1 | 280 to 320 |
| bottom of the legs | 255.3 | 255 |
| top of the arches | 44.8 | 45 |
| top of the holes | 85 | 85 |

At the normal size, all the straight edges fall on the right pixels.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule gives the m and the background. With `&{background:#FFE8BD` for html, the border image for body only, and `#0000` as its last color, the same picture takes 118 characters.
- The zoom must be on body only. Without it (90 characters), body does not reach its ring either: the canvas is plain cream, and the 28,034 pixels of the m are gone. With the zoom on html too (99 characters), 52,868 pixels change.
- The side slice is a number, not a percentage. `74%` is nearly the same cut on body, but on html it also takes in the ring. With `49%74%` (102 characters), 33,346 pixels change.
- `49%` leaves the band that makes the legs. With `50%` (101 characters), there is no band: the legs are gone, the bottom of the canvas is white, and 77,618 pixels change.
- The `0` at the end of the widths leaves the m open. Without it (100 characters), the bottom gets `33%` too, the arches come back upside down, and 7,838 pixels change.
- The percentages of the widths are needed. With `33 50 0` (101 characters), nothing is painted: the canvas is white.
- `#0000` is two characters shorter than `#FFE8BD`. With the cream in the hole, the same picture takes 103 characters.
- The teal is written once, with two positions. With `#31798F 0,#31798F 665%`, the same picture takes 109 characters.
- `*{` for body is three characters shorter than `body{`, which gives the same picture in 104 characters.
- No space is needed after a `%` or after a `)`. Each of the six left out here saves a character.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 111 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 268 pixels differ from the target. All of them are on the curves of the arches, less than 0.6px away from them. The gradient has sharp edges, so my render has only two colors, while some pixels of the target are blended. The straight edges are identical.

The page must have no doctype. With one, html is only 44.8px high and body is 0px high: a cream strip is left at the top, and 102,000 pixels change. With a doctype, `height:100vh` on html and `height:calc(100% - 16px)` on body, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

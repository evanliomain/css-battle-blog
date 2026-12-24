---
title: "The same ring, 130px lower on body: an open ring and a small arc in 107 characters"
ref: 2025-06-04
permalink: /2025/06/04/the-same-ring-130px-lower-on-body/
description: "How one gradient, shared by html and body, draws the open ring and the small arc of the June 4, 2025 CSS Battle target."
target: /assets/targets/2025-06-04.png
target_url: https://cssbattle.dev/play/Jeqm4CNTOuY14H2IsD7R
colors: ["#5a9f48", "#282828"]
player: eguiluz
chars: 107
score: 744.26
match: 100
code: |
  <style>*{margin:8%75-260;background:500vw -81mm/300%radial-gradient(1Q,#5a9f48 25vw,#282828 0 130px,#5a9f48
---

The June 4 target shows a black ring on a green background. The top of the canvas cuts it in half, and a gap 100px wide opens it at the bottom. Lower down, there is a small black arc, as wide as the gap. David Eguiluz draws all of it with one gradient, given to html and to body. The ring of body lands 130px lower. body is narrow: it shows a piece of its own ring, and it hides a piece of the other one.

Use **Teaching colors** to tell the two rings apart, and **Wide view** to see the two boxes, which go far below the canvas.

{% include animations/2025-06-04.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 8%75-260;             /* top, sides, bottom */
  background:
    500vw -81mm                 /* position: 2000px, -306px */
    / 300%                      /* size: 3 times the width of the box */
    radial-gradient(1Q,         /* a circle, radius under 1px */
      #5a9f48 25vw,             /* green up to 100px */
      #282828 0 130px,          /* black from 100 to 130px */
      #5a9f48                   /* green after that */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and style are not displayed, so two boxes are left. The page has no doctype, so it is in quirks mode, where margins need no unit.

`margin:8%75-260` holds three values: 8% at the top, 75px on the sides, -260px at the bottom. A percentage counts from the width of the parent, even at the top. It is 8% of 400 = 32px for html, and 8% of 250 = 20px for body.

In quirks mode, the two boxes also fill the height they are given, minus their margins. A negative margin makes them longer:

- html fills 300 − 32 + 260 = 528px. In my Chrome, it is 20px taller than that. Those 20px come from the top margin of body: with 50px there, html is 578px high.
- body fills the same 528px, minus its own margins: 528 − 20 + 260 = 768px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 75 to 325 | 32 to 580 | 250 × 548px |
| body | 150 to 250 | 52 to 820 | 100 × 768px |

### 2. A ring in a gradient

The gradient is green up to `25vw`, which is 100px. Then comes `#282828 0 130px`. The `0` is smaller than the stop before it, so it is raised to 100px: black starts right there, with no fade. It ends at 130px.

The last green has no position. By default, it sits at 100% of the radius. Here the radius is `1Q`, a quarter of a millimeter: 0.945px. That is less than 130px, so this stop is raised too, to 130px. The outer edge is sharp as well.

With `circle` in place of `1Q`, the radius goes to the farthest corner. The last green goes there too, and the black fades out over a long distance.

### 3. A tile three times as wide as the box

`300%` is the width of the tile, counted from the box. The height is not given, and a gradient has no size of its own, so the tile is as high as the box. The ring sits in the middle of it.

- html: a tile of 750 × 548px;
- body: a tile of 300 × 768px.

The ring is 260px wide. It fits in both tiles.

### 4. 500vw centers two different tiles

`500vw` is 2000px, far out of the canvas. But the background repeats, so only what is left after the full turns counts:

- html: 2000 = 2 × 750 + 500. A tile lands 500px to the right, and the one before it 250px to the left, from x = -175 to x = 575. Its center is at x = 200.
- body: 2000 = 6 × 300 + 200. The tile before lands 100px to the left, from x = 50 to x = 350. Its center is at x = 200 too.

The repetition is needed. With `no-repeat`, the canvas is all white.

### 5. One shift up, two heights

`-81mm` is -306.14px. The center of a ring is at the top of its box, moved by this shift, plus half of the height of the box:

- html: 32 − 306.14 + 274 = -0.14px, the top edge of the canvas;
- body: 52 − 306.14 + 384 = 129.86px.

The second ring is 130px lower: 20px because body starts lower, and 110px because it is 220px taller.

### 6. body shows one ring and cuts the other

html is the root of the page: its background goes to the whole canvas. So its ring is not cut by its box, and the lower half shows from x = 70 to x = 330.

The background of body stays inside body. Between x = 150 and x = 250, only the bottom of its ring shows: the small arc. The top of this ring is above y = 52, where body starts.

body is painted over html, and its green is opaque. It hides the bottom of the big ring over 100px. This is why the ends of the ring are vertical: they are the two sides of body.

On the target, I measure:

| | position |
| --- | --- |
| big ring, at the top of the canvas | x from 70 to 100, and from 300 to 330 |
| gap | x from 150 to 250 |
| small arc, sides | x from 150 to 250 |
| small arc, in the middle | y from 230 to 260 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule with `*` gives both boxes their margins and their background. With a see-through body, the big ring is closed at the bottom, the small arc is gone, and 6,412 pixels change.
- `8%` gives two different margins, 32px and 20px. With `32` (108 characters), both rings go down by 6px and 3,220 pixels change. With `20` (108 characters too), both go up by 6px, and 3,220 pixels change as well.
- `-260` makes the boxes longer, and so lowers the rings. Without it (103 characters), 26,206 pixels change.
- `1Q` sets a tiny radius, so the last color needs no position. With `circle` and a `0` after the last color, the same picture takes 113 characters. With `circle` and no `0` (111 characters), 80,712 pixels change.
- `#282828 0 130px` puts two positions on one color, and the `0` saves writing `25vw` again. With `25vw` there, the same picture takes 110 characters.
- `25vw` is one character shorter than `100px`, and `500vw` one shorter than `2000px`. Each of these gives the same picture in 108 characters.
- `-81mm` is one character shorter than `-306px`. The two are 0.14px apart: with `-306px`, 460 pixels change, all of them less than 1px away from the edges of the rings.
- `300%` keeps the rings whole. Without it (103 characters), the tiles are as wide as the boxes. The tile of html, 250px, is too narrow for a 260px ring, parts of two other rings come in on the sides, and 7,358 pixels change.
- No space after a `%` or before a minus sign in `8%75-260`, and none in `300%radial-gradient`. With these three spaces, the same picture takes 110 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 117 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 589 pixels differ from the target. All of them are on the edges of the two rings, less than 1px away from the curves. The vertical cuts are in the right place.

The page must have no doctype. With one, the margins without a unit are ignored, and 22,274 pixels change. Adding `px` is not enough: html and body no longer fill the height, they are 0px high, and the canvas is all white. The CSS Battle judge gives the official code a 100% match.

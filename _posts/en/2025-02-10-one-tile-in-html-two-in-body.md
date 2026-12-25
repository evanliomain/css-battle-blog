---
title: "One tile in html, two in body: a disc between two hollow blocks in 104 characters"
ref: 2025-02-10
permalink: /2025/02/10/one-tile-in-html-two-in-body/
description: "How a single background and a single margin in % give html one tile and body two, to draw the blue disc and the two hollow blocks of the February 10, 2025 CSS Battle target."
target: /assets/targets/2025-02-10.png
target_url: https://cssbattle.dev/play/f768fZLSnli0cVpuSHnF
colors: ["#328fc1", "#fff"]
player: selenit
chars: 104
score: 748.45
match: 100
code: |
  <style>*{background:radial-gradient(1q,#328FC1 25px,#fff 0 30vw,#328FC1)50%/80vw 159q space;margin:0-22%
---

The February 10 target shows a small blue disc in the center of a white background. On each side stands a blue block. Its inner edge is straight, and its outer edge is hollowed out by an arc. Ilya Streltsyn gives the same tiled background and the same margin to html and to body. As the margin is in %, body ends up wider than html. There is room for one tile in html, and for two in body.

Use **Teaching colors** to tell the tiles of html from those of body, and **Wide view** to see the two boxes, which are both wider than the canvas.

{% include animations/2025-02-10.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                      /* html and body */
  background:
    radial-gradient(
      1q,                /* a circle */
      #328FC1 25px,      /* the disc */
      #fff 0 30vw,       /* white up to 120px */
      #328FC1            /* blue beyond */
    )
    50% /                /* centered, if there is only one tile */
    80vw 159q            /* a tile of 320 × 150.24px */
    space;               /* only whole tiles, spread out */
  margin: 0-22%          /* html: 576px wide, body: 829.44px */
```

## How it works

### 1. One margin, two widths

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it. `*` matches both, so they get the same background and the same margin.

A margin in % is counted on the width of the parent. For html, that is the 400px of the canvas: 0.22 × 400 = 88px. For body, it is the width of html: 0.22 × 576 = 126.72px. The margins are negative, so each box grows on both sides:

| | margin on each side | width | x |
| --- | --- | --- | --- |
| html | -88px | 576px | -88 to 488 |
| body | -126.72px | 829.44px | -214.72 to 614.72 |

The page has no doctype, so it is in quirks mode, where html and body fill the height of the window: 300px each.

### 2. A tile with a cut circle

The tile is 80vw wide, or 320px, and 159q high. A `q` is a quarter of a millimeter, or 0.945px, which makes 150.24px.

`1q` is the radius of the gradient. With a single length, the gradient is a circle, even in a wide tile. The stops go much further than this tiny radius: blue up to 25px, white up to 120px. The last blue has no position, so it would be at 100% of the radius, 0.945px. As this is before 120px, the browser moves it to 120px, and the edge is sharp.

The tile is only 150.24px high. It cuts the white circle, which is 240px across, at the top and at the bottom. Two blue shapes are left, on the left and on the right.

### 3. In html, room for one

`space` only paints whole tiles, and puts the free room between them. In html, two tiles would take 640px, more than 576. So there is only one, and the position counts: `50%` puts it in the middle, from x = 40 to x = 360. Its disc is in the center of the canvas.

It works the same way in height. Two rows would take 300.47px, and the boxes are 300px high. The second row does not fit, by 0.47px. The only row is centered too, from y = 74.88 to y = 225.12.

The background of html goes to the whole canvas, but its tile is still placed from the box of html. I checked it with a transparent body and html at position `0`: the center of the disc is at x = 72, which is -88 + 160.

### 4. In body, room for two

body is 829.44px wide, and two tiles take 640px. They both fit. `space` pushes them to the two ends of body, and the free room is in the middle: 829.44 − 640 = 189.44px.

| | x | center of its circles |
| --- | --- | --- |
| left tile | -214.72 to 105.28 | -54.72 |
| right tile | 294.72 to 614.72 | 454.72 |

With two tiles, the horizontal position does not count anymore: with `0` or `9vw` in place of `50%` on body, the picture is the same.

### 5. html shows through the hole

body is painted over html. Its two tiles have no transparent part, so they hide what is under them, and mostly the two blue shapes of html. In the hole, from x = 105.28 to x = 294.72, the tile of html shows: its disc, and white around it.

Without the background of body, 10,000 pixels change. The disc stays, but the blocks are the ones of html: straight on the outside, hollow on the inside. body brings the opposite shape.

The blue blocks are the inner ends of the two tiles of body. Their straight edges are the edges of the tiles. The arcs come from the white circles, centered outside the canvas: -54.72 + 120 = 65.28 on the left, 454.72 − 120 = 334.72 on the right. The discs of these two circles are outside the canvas.

Above and below the tiles, nothing is painted. That is 60,000 pixels, half of the canvas: the white there is the white of an empty page.

### 6. Against the target

| | computed | on the target |
| --- | --- | --- |
| left block, straight edge | x = 105.28 | x = 105 |
| right block, straight edge | x = 294.72 | x = 295 |
| blocks, top and bottom | y = 74.88 to 225.12 | y = 75 to 225 |
| left arc, middle | x = 65.28 | x = 65 |
| right arc, middle | x = 334.72 | x = 335 |
| disc | x = 175 to 225 | x = 175 to 225 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The `%` gives two widths with one declaration. In px, body needs its own margin: with `margin:0-88;*{margin:0-127` at the end, the same picture takes 118 characters.
- With `0-88` alone (103 characters), body is only 752px wide. The hole shrinks to 112px, and 23,884 pixels change.
- The hole between the tiles depends on the 22%. With `21%`, it is 166.56px wide and 7,046 pixels change. With `23%`, it is 212.64px wide and 6,174 pixels change. The target needs 190px.
- `space` does two jobs, one tile in html and two in body. With `no-repeat` (108 characters), body has one tile too. It hides the one of html exactly, and 10,000 pixels change. With no keyword (98 characters), the tiles repeat everywhere, and 51,231 pixels change.
- `159q` is just enough for a single row. `158q` is 149.29px (104 characters too): two rows fit, and 24,666 pixels change. Two rows of `150px` fit as well (105 characters), and 24,274 pixels change.
- `1q` is shorter than `circle`, and it also makes the outer edge of the white sharp. With `circle` (108 characters), the last blue goes to the corner of the tile, white fades into blue, and 14,512 pixels change. It needs a `0` after the last color, and then the same picture takes 110 characters.
- Without `1q,` (101 characters), the gradient is an ellipse, and 32,769 pixels change. A radius of `0` (103 characters) does not work either: the whole band is blue, and 43,518 pixels change.
- The `0` after `#fff` stands for a second `25px`. With `25px`, the same picture takes 107 characters. With nothing (102 characters), the blue fades into the white, and 43,443 pixels change.
- `30vw` is one character shorter than `120px`, and `80vw` one shorter than `320px`. Each of these gives the same picture in 105 characters. `80%` (103 characters) is counted on each box: the tiles get wider, and 21,992 pixels change.
- `50%` is for html. With `0` in its place (102 characters), the tile of html starts at x = -88, and one of its blue shapes shows in the hole instead of the disc. 6,402 pixels change.
- No space between `0` and `-22%`, and none after the bracket of the gradient. Each of these spaces would give the same picture in 105 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 113 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 259 pixels differ from the target. 255 of them are on the edges of the disc and of the arcs, less than 1px away from the curve. The 4 others are at the ends of the straight edges, at x = 105 and x = 294: there, the tip of the blue shapes of html sticks out from under the tiles of body. The page has no text, and nothing depends on the font: with a 60px monospace font, I get the same picture.

The page is wider than the canvas, so it scrolls sideways. If the scroll bar takes some room, 15px in my test, the boxes are only 285px high. The shapes move up by 7.5px, and 3,584 pixels change above the bar.

The page must have no doctype. With one, html and body are 0px high, only the bottom half of the tile of html is left, at the top of the canvas, and 24,720 pixels change. With `height:100%` added, the picture is the same as without a doctype. The CSS Battle judge gives the official code a 100% match.

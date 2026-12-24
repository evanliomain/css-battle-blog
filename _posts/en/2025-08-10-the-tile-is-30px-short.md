---
title: "The tile is 30px short: an L and its brace in 128 characters"
ref: 2025-08-10
permalink: /2025/08/10/the-tile-is-30px-short/
description: "How one gradient, sized in ex and shared by html and body, draws the braced L and the yellow triangle of the August 10, 2025 CSS Battle target."
target: /assets/targets/2025-08-10.png
target_url: https://cssbattle.dev/play/yT5lXIVMPINavklNk3hq
colors: ["#ebe77e", "#328fc1", "#243d83"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:linear-gradient(45deg,#EBE77E 67q,#0000 0 99q,#328FC1 0)100%0/69ex 69ex space#243D83;*{margin:40 90;font:1%'
---

The August 10 target shows a big navy L on a blue background. A diagonal brace joins its two bars, and a pale yellow triangle sits in the corner. Ilya Streltsyn gives the same gradient tile to html and to body. On html, the tile is so big that only its blue part reaches the canvas. On body, it is a little smaller than the box, and the strip it leaves bare is the L.

Use **Wide view** to see where the tile of html starts, and **Teaching colors** to tell the two blues apart.

{% include animations/2025-08-10.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                           /* html and body */
  background:
    linear-gradient(45deg,    /* from the bottom left corner */
      #EBE77E 67q,            /* yellow, up to 63.3px */
      #0000 0 99q,            /* nothing, up to 93.5px */
      #328FC1 0)              /* blue, all the rest */
    100%0 / 69ex 69ex         /* a square tile, top right */
    space                     /* whole tiles only */
    #243D83;                  /* under the tile: the L */
  * {                         /* body */
    margin: 40 90;            /* 220 × 220px */
    font: 1%'                 /* a tiny font: 69ex shrinks */
```

## How it works

### 1. One gradient, three bands

At `45deg`, on a square tile, the gradient goes from the bottom left corner to the top right corner. One q is a quarter of a millimeter, about 0.945px:

- yellow from the corner to `67q`, which is 63.3px;
- `#0000`, fully transparent, up to `99q`, which is 93.5px;
- blue after that.

A `0` in a stop means "right where the previous one ends". So the edges are sharp.

These distances run along the diagonal. Along the sides of the tile, they are multiplied by √2: the yellow triangle has two sides of 89.5px, and the blue starts 132.3px from the corner.

### 2. On html, only the blue reaches the canvas

html keeps the default 16px font. In my Chrome, `69ex` is then 495.4px. `100%0` puts the tile in the top right corner, so it goes from x = -95.4 to 400, and from y = 0 to 495.4. It covers the whole canvas.

Its yellow corner is far below, on the left. The nearest point of the canvas is the bottom left one, 205.6px away along the diagonal of the gradient. The blue starts at 93.5px, so html is all blue.

### 3. body is a 220px square

The nested `*` matches what is inside html, so body. The margins have no unit: without a doctype, the page is in quirks mode, and they are read as pixels. The width is 400 − 2 × 90 = 220px. In quirks mode, body also fills the height: 300 − 2 × 40 = 220px.

### 4. A tiny font for a smaller tile

body gets the same background, but also `font:1%'`. The quote opens an empty font name, and the end of the code closes it.

1% of 16px is 0.16px. In my Chrome, `1em` is indeed 0.16px on body. But the `ex` does not shrink that much: `1ex` is 2.69px, the same as with a 6px font. So `69ex` is 185.8px on body, and 495.4px on html.

On the target, the tile fits a square of 190px, from x = 120 to 310 and from y = 40 to 230.

### 5. space leaves the L bare

By default, the tile would repeat and fill body. With `space`, only whole tiles are drawn. There is room for one: it stays where `100%0` puts it, in the top right corner. On html, not even one whole tile fits, but in my Chrome the tile is still drawn, cut by the edges of the canvas.

On the target, 220 − 190 = 30px are left on the left and at the bottom. There, the background color `#243D83` shows: that is the L.

### 6. The brace is a gap

The same navy shows through the transparent band of the tile. It draws the diagonal, which joins the two bars.

The blue of the tile is the same as the one of html, so the top right part of body blends into the canvas.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| upright bar | 90 to 120 | 40 to 260 |
| bottom bar | 90 to 310 | 230 to 260 |
| yellow triangle | 120 to 210 | 140 to 230 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One background does two jobs, and `font:1%'` is what makes the difference. Without it (119 characters), body gets the 495.4px tile too, the whole canvas is blue, and 22,821 pixels change.
- A size in pixels would be the same on both boxes. With `190px 190px` and no font (121 characters), html shows several tiles, and 40,995 pixels change.
- With a font name of one letter, `font:1%a` has the same length and gives the same picture. `font-size:1%` needs no name, but the code takes 132 characters. With `font:1%` alone (127 characters), the declaration is ignored, and the canvas is all blue.
- `space` stops the repetition. `no-repeat` gives the same picture in 132 characters. With neither (122 characters), the bars of the L disappear under the other tiles, and 14,747 pixels change.
- The second `69ex` is needed. With only one (123 characters), the tile is as tall as its box. body loses its bottom bar, and 12,029 pixels change.
- `100%0` needs no space after the `%`. With `0 0` (126 characters), the upright bar goes to the right, and 17,764 pixels change.
- `#0000` lets the background color through. `transparent` gives the same picture in 134 characters, and the navy written again, `#243D83`, in 130.
- Each `0` in the gradient saves two characters. With `67q` in place of the first one, or `99q` in place of the second one, the same picture takes 130 characters.
- The rules are nested. With `* *{` after the first rule, the same picture takes 130 characters.
- The margins have no unit. With `px`, the same picture takes 132 characters.
- No space before the `#` of the background color. With it, the same picture takes 129 characters.
- Nothing is closed at the end. With `'}}</style>`, the same picture takes 139 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 3,200 pixels differ from the target. The tile of body is 185.8px instead of 190px, so the bars of the L are 34.2px thick instead of 30px, and the brace and the triangle move too. With a tile of 190px on body, only 90 pixels differ, all on the slanted side of the yellow triangle.

The page must have no doctype. With one, the whole canvas is blue, even with `px` on the margins. The CSS Battle judge gives the official code a 100% match.

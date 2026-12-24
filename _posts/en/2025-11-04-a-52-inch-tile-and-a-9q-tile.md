---
title: "A 52-inch tile and a 9q tile: three rings and three bars in 123 characters"
ref: 2025-11-04
permalink: /2025/11/04/a-52-inch-tile-and-a-9q-tile/
description: "How html and body share one gradient, with a very tall tile and a very thin one, to draw the rings and bars of the November 4, 2025 CSS Battle target."
target: /assets/targets/2025-11-04.png
target_url: https://cssbattle.dev/play/tRh3L59qSLA4fqIE7jxr
colors: ["#000", "#00d47e"]
player: selenit
chars: 123
score: 723.86
match: 100
code: |
  <style>*{margin:71-37;*{--s:9q}background:radial-gradient(circle,#0000 1%,0,#000 2%5vw,#0000 0)50%/27.4%var(--s,52in#00D47E
---

The November 4 target shows three identical black rings in a row on a bright green background. Each hole holds a piece of a black bar: on the left half in the first ring, in the middle in the second, on the right half in the third. Ilya Streltsyn draws all of it with one gradient, on html and on body. Only the height of the tile changes: 52 inches on html, which gives the rings, and 9q on body, which gives the bars.

Use **Teaching colors** to tell html from body, and **Wide view** to see both boxes go past the canvas.

{% include animations/2025-11-04.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html and body */
  margin: 71 -37;           /* 474 × 158px, then 548 × 16px */
  * {                       /* body only */
    --s: 9q                 /* a height, 8.5px */
  }
  background:
    radial-gradient(
      circle,               /* reaches the corners of the tile */
      #0000 1%,             /* a see-through hole */
      0,                    /* a color hint: sharp edge */
      #000 2% 5vw,          /* black up to the larger of the two */
      #0000 0               /* see-through again */
    )
    50% / 27.4%             /* centered, width of a tile */
    var(--s, 52in #00D47E   /* html: a height and a color */
```

## How it works

### 1. Two boxes from one margin

The browser adds html, head and body. Only html and body are displayed. The page has no doctype, so it is in quirks mode: margins need no unit, and both boxes fill the height they are given, minus their margins.

| | x | y | size |
| --- | --- | --- | --- |
| html | -37 to 437 | 71 to 229 | 474 × 158px |
| body | -74 to 474 | 142 to 158 | 548 × 16px |

The negative side margins make html wider than the canvas, and body wider than html. Both stay centered at (200, 150).

### 2. One variable, two meanings

The nested `*` matches everything inside html, so body, but not html. There, `--s` is `9q`, or 8.5px: only the height of the tile.

On html, `--s` does not exist. `var()` then takes what comes after the comma, `52in#00D47E`: a height of 4992px and a background color. This green goes to the whole canvas. body gets no color, so the rings stay visible around its bars.

### 3. The tile of html

`27.4%` is the width of a tile. On html, it is 27.4% of 474px: 129.88px. The height is 4992px.

A `circle` without a size goes to the farthest corner. From the center of the tile, that is 64.94px sideways and 2496px down: a radius of 2496.8px. The percentages count along this radius:

- `1%` is 25px, the edge of the hole;
- `2%` is 49.9px, the outer edge of the ring.

`5vw` is 20px. It comes after `2%`, but a position can't go back, so it moves to 49.9px. The `0` of the last color moves there too. Past it, everything is see-through.

### 4. The 0 between two commas

A length alone between two colors is a color hint. It tells where the middle of the blend goes. Here, `0` can't come before `1%`, so it moves to 1%. The middle of the blend is then at its very start: the black is full from 25px on, with a sharp edge.

Without this `0`, the rings fade from green to black.

### 5. Three rings

`50%` puts a tile in the center of html. The background repeats from there, every 129.88px. The rings are centered at x = 70.12, 200 and 329.88. The next ones, at x = -59.75 and 459.75, are off the canvas.

### 6. The tile of body

On body, a tile is 27.4% of 548px: 150.15px wide, and 8.5px high. The radius to the corner is only 75.2px. So `1%` is 0.75px, and `2%` is 1.5px.

This time, `5vw` is after `2%`. The black goes on up to 20px. It would be a disc 40px wide, but the tile only keeps a slice 8.5px high. It looks like a bar, with ends that are slightly round.

### 7. Three bars

body is 16px high. One tile is in the middle, and the tiles above and below fill the rest. Together, the slices make a bar of 40 × 16px.

Sideways, the bars are 150.15px apart, against 129.88px for the rings. So they don't have the same centers:

| | ring | bar | visible in the hole, on the target |
| --- | --- | --- | --- |
| left | 70.12 | 49.85 | x = 45 to 70 |
| middle | 200 | 200 | x = 180 to 220 |
| right | 329.88 | 350.15 | x = 330 to 355 |

The rest of the side bars is black on black, over the rings. On the target, the rings are 100px wide, their holes 50px, and the bars go from y = 142 to y = 158.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The fallback sets the height and the color of html without a rule for it. With `--s:52in#00D47E` declared in the first rule and a plain `var(--s`, the same picture takes 127 characters.
- Without the nested rule (114 characters), body takes the fallback too. It paints green over the rings and draws pieces of rings, and 4,272 pixels change.
- The hint is short for a second black. With `#000 0,#000 2%5vw`, the same picture takes 128 characters. Without the hint (121 characters), 17,444 pixels change.
- `2%5vw` holds one size for each box. Without `5vw` (120 characters), the bars disappear, and 1,456 pixels change. Without `2%` (121 characters), the rings disappear, and 17,560 pixels change.
- The height of 52in sets the size of the rings. With `26in` (123 characters too), they are half as large, and 21,212 pixels change.
- `27.4%` gives a different width on each box. With `130px`, which needs a space after it (124 characters), the three bars are centered in the rings, and 1,732 pixels change.
- The side margins make that difference. With `71 0` (122 characters), html and body are both 400px wide, the tiles are 109.6px wide on both, and 15,392 pixels change.
- Without `circle,` (116 characters), the gradient is an ellipse with the proportions of the tile. The rings become three vertical bars, and 40,876 pixels change.
- Without the last color (115 characters), the black never stops, and 97,840 pixels change.
- The nested rule comes before the background, whose parenthesis can stay open. With the nested rule at the end, the same picture takes 124 characters.
- `5vw` is one character shorter than `20px`, and `52in` two shorter than `4992px`. The same picture takes 124 and 125 characters.
- No space in `71-37`, in `2%5vw`, after `27.4%` or before the `#`. Each of these spaces gives the same picture in 124 characters.
- The margins have no unit. With `71px -37px`, the same picture takes 128 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,364 pixels differ from the target:

- 1,272 are on the edges of the rings, less than 1px away from the circles;
- 80 are at the ends of the bars, which are slightly round in my render and straight on the target;
- 12 make three tiny dots, very dark green, in the middle of the bars. This is the 1% hole of the gradient, 1.5px wide on body. The target does not have them.

html and body go past the window, so a scrollbar can appear at the bottom. With a visible one, 15px high, html is only 143px high and body 1px. The bars become thin lines, and 15,268 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 31,354 pixels change. With `71px -37px` as well, the boxes no longer fill the height: body is 0px high, the bars are gone, and 27,648 pixels change. With `height:158px` on html and `height:16px` on body too, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

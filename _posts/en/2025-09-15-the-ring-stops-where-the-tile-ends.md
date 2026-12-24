---
title: "The ring stops where the tile ends: a half ring between two bars in 123 characters"
ref: 2025-09-15
permalink: /2025/09/15/the-ring-stops-where-the-tile-ends/
description: "How a radial gradient centered on the edge of its tile, and the two side borders of body, draw the September 15, 2025 CSS Battle target."
target: /assets/targets/2025-09-15.png
target_url: https://cssbattle.dev/play/kyF75pkUNfm7tkADFdKO
colors: ["#fff0f1", "#84b9c7", "#f1a4ab"]
player: h_blierzt
chars: 123
score: 723.86
match: 100
code: |
  <stylE>&>*{background:radial-gradient(1q at 100%,#F231,5ch,#84B9C7 0 5lh,#F231)245px;border-inline:solid 53q#D346;margin:60
---

The September 15 target shows a blue-grey half ring, open to the right, between two salmon pink vertical bars. The background is a very pale pink. H_Bliertz draws everything with one rule on body. The bars are its left and right borders. The half ring is a radial gradient whose center sits on the edge of its tile: the tile only has room for half of it.

Use **Teaching colors** to tell the parts of the gradient apart, and **Wide view** to see the tiles go past the canvas.

{% include animations/2025-09-15.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
& > * {                         /* body */
  background:
    radial-gradient(
      1q at 100%,               /* center on the right edge of the tile */
      #F231,                    /* very pale pink, see-through */
      5ch,                      /* a color hint, 40px in my Chrome */
      #84B9C7 0 5lh,            /* blue-grey, up to 90px in my Chrome */
      #F231                     /* the same pink, up to the edges */
    ) 245px;                    /* the tile moves right */
  border-inline: solid 53q#D346;  /* the two bars, 50px wide */
  margin: 60                    /* body: 280 × 180px */
```

## How it works

### 1. One box, two borders

Outside any other rule, `&` matches html, so `&>*` matches its children: head and body. head is not displayed, so only body counts.

The page has no doctype, so it is in quirks mode. There, `60` is read as 60px, and body fills the height of the window. With 60px on each side, it is 400 − 2 × 60 = 280px wide and 300 − 2 × 60 = 180px high.

`border-inline` sets the left and right borders only. `53q` is 50.08px, and Chrome rounds a border down to a whole pixel: 50px. The bars go from x = 60 to 110 and from x = 290 to 340.

### 2. The background leaves body

html has no background. In that case, the canvas takes the one of body, and body itself paints nothing. The tile then has the size of html, 400 × 300px, and it repeats over the whole canvas.

I checked it by giving html a white background: the gradient stays inside body, and its tile shrinks.

### 3. Half a ring in each tile

`at 100%` puts the center of the gradient at the right edge of the tile, halfway down. The right half of the ring would be past the edge, so it is not painted. The tile holds a half ring, cut straight by its own edge.

Then `245px` moves the tile to the right. It now goes from x = 245 to x = 645. The tile before it goes from x = -155 to x = 245, and its half ring ends exactly there. That is the one I see. The half ring of the next tile is outside the canvas.

The left part of the canvas comes only from this repetition. With `no-repeat`, everything left of x = 245 loses its background: 245 × 300 = 73,500 pixels change.

### 4. Two sharp edges

`5ch`, alone between two colors, is a color hint. It tells where the middle of the blend goes. The blue asks for position `0`, but a position can't come before the previous one, so it moves to `5ch` too. The hint and the blue are at the same place, there is no room for a blend, and the pink stays flat up to 40px.

Without this `0`, the blue only starts at 90px, and the blend is visible: 40px from the center, I measure a color halfway between the pink and the blue.

`1q` is the radius of the gradient, 0.945px. The last color has no position, so it should be at the end of this radius. It can't come before `5lh`, so it moves to 90px. The ring has two sharp edges, and the pink fills the rest.

### 5. Two see-through colors

The fourth digit of `#F231` is its opacity: 1/15, or 6.7% of a bright red. Over the white of the page, it gives the very pale pink. `#D346` has an opacity of 6/15, or 40%. It lies over the pale pink, and the two together give the salmon pink. Over white alone, in the `no-repeat` render, the bar is a little lighter: `#f1adb4` instead of `#f1a4ab`.

The bars and the ring never overlap: 45px separate them on each side.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left bar | 60 to 110 | 60 to 240 |
| half ring | 155 to 245 | 60 to 240 |
| hole of the ring | 205 to 245 | 110 to 190 |
| right bar | 290 to 340 | 60 to 240 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. A pixel counts as changed when a channel moves by more than 2 levels out of 255.

- `&>*` is one character shorter than `body`: with it, the same picture takes 124 characters. `*` or `&` alone (121 characters) also hits html, whose margins move the tiles: 47,820 pixels change with `*`, 44,368 with `&`.
- The tile edge cuts the ring for free. With a center `at 245px` and no shift (119 characters), the ring is whole, and its right half changes 10,212 pixels, some of them under the right bar.
- `border-inline` makes both bars at once. With `border` and `border-block:0`, the same picture takes 131 characters.
- The two colors with transparency take 4 digits. With `#FFF0F1` twice in place of `#F231`, the code takes 127 characters. With `#F2A3AB` in place of `#D346`, it takes 125. In both cases, no channel moves by more than 1 level.
- The `0` of the blue takes two characters, with its space. Without it (121 characters), the blue blends with the pink, and 12,144 pixels change.
- The hint costs nothing: `#F231 5ch` gives the same picture, in 123 characters too. Without any `5ch` (119 characters), the hole of the ring is filled with blue, and 2,512 pixels change.
- Without the last `#F231` (117 characters), the blue goes on up to the edges of the tile: 107,276 pixels change.
- `1q` makes the gradient a circle, and a tiny one. Without it (120 characters), it becomes an ellipse with a long blend after the blue, and 115,815 pixels change.
- `1q`, `5ch`, `5lh` and `53q` are each one character shorter than `1px`, `40px`, `90px` and `50px`. With the four values in pixels, the same picture takes 127 characters.
- `100%` is one character shorter than `right`, which gives the same picture in 124.
- The margin has no unit: with `px`, the same picture takes 125 characters.
- No space before the `#` of the border. With it, the same picture takes 124 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 132 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 210 pixels differ from the target by more than 2 levels. All of them are on the two curves of the ring, less than 1px away from them. The straight edges are at the same place. The two pinks are at most 1 level away from the ones of the target. In my render they are not quite flat: Chrome mixes very close shades, like `#fff0f1` and `#fff1f2`.

The page must have no doctype. With one, the margin without a unit is ignored and body has no height: the bars disappear, and 31,676 pixels change. Adding `px` is not enough: body still has no height, html is only 60px high, so the tile is too, and 31,216 pixels change. The CSS Battle judge gives the official code a 100% match.

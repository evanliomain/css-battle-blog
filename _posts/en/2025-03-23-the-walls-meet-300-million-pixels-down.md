---
title: "The walls meet 300 million pixels down: a house in 204 characters"
ref: 2025-03-23
permalink: /2025/03/23/the-walls-meet-300-million-pixels-down/
description: "How one radial gradient read with two font sizes, and a polygon with one very distant point, draw the house of the March 23, 2025 CSS Battle target."
target: /assets/targets/2025-03-23.png
target_url: https://cssbattle.dev/play/edD6zjatmfADIzKbSTW4
colors: ["#ffffff", "#1a353c", "#e0b673"]
player: selenit
chars: 204
score: 657.23
match: 100
code: |
  <style>*{*{margin:53 45%136;font:8.5%a}background:radial-gradient(1q at bottom,#fff 53q,#1A353C 0 30em,#E0B673)0 10.25em/100%16.3lh}&{clip-path:polygon(45%41q,55%41q,80%173q,75%174q,0 1e8%,25%174q,20%173q
---

The March 23 target shows a dark green house on a white background. Its roof is a trapezoid, wider than the walls, and the walls go down to the bottom of the canvas. There is a white half disc under the roof, and a narrow vertical strip above it, white at the top, then sand. Ilya Streltsyn writes a single gradient for html and body, but gives body a tiny font: the same values draw the house on one, and the strip on the other. A polygon then cuts the outline, with both walls going toward a single point, 300 million pixels down.

Use **Teaching colors** to tell the white of html from the white of body, and **Wide view** to see the tiles of the background.

{% include animations/2025-03-23.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, body, and the hidden elements */
  * {                           /* body: everything inside html */
    margin: 53 45%136;          /* 40 × 111px */
    font: 8.5%a                 /* 1em = 1.36px; no font is called "a" */
  }
  background:                   /* the same text for html and body */
    radial-gradient(
      1q at bottom,             /* center: middle of the bottom edge */
      #fff 53q,                 /* white up to 50.08px */
      #1A353C 0 30em,           /* green up to 480px, or 40.8px */
      #E0B673                   /* then sand */
    )
    0 10.25em                   /* the tiles start at 164px, or 13.94px */
    / 100%16.3lh                /* the height of a tile */
}
& {                             /* html */
  clip-path: polygon(
    45%41q, 55%41q,             /* top of the roof */
    80%173q, 75%174q,           /* right edge of the roof */
    0 1e8%,                     /* the bottom of both walls */
    25%174q, 20%173q            /* left edge of the roof */
```

## How it works

### 1. Two boxes, one background

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches every element. The second one, nested in the first, matches everything inside html, so body. `background` is written after this nested rule, but it still belongs to the first `*`: html and body both have it.

The page has no doctype, so it is in quirks mode. The margins without a unit are read in pixels, and the two boxes fill the height, minus their margins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 180 to 220 | 53 to 164 | 40 × 111px |

For body, `45%` of 400px is 180px on each side, and 300 − 53 − 136 = 111px.

### 2. The same values, two sizes

`font:8.5%a` makes the font of body much smaller. A `q` never moves: `53q` is 50.08px everywhere. But `em` and `lh` follow the font of each box. This is what I measure:

| | html | body |
| --- | --- | --- |
| `1em` | 16px | 1.36px |
| `30em`, the end of the green | 480px | 40.8px |
| `10.25em`, the start of the tiles | 164px | 13.94px |
| `1lh`, the height of a line | 18px | 6px with Arial |
| `16.3lh`, the height of a tile | 293.4px | 97.8px with Arial |

For the last two lines, I take Arial for body. The code asks for a font called `a`, which doesn't exist, so the browser uses its default one. In my Chrome, that one gives a line of 8px, and the picture is not the right one (see the end of the post).

### 3. On html, a half disc and a lot of green

The gradient has its center in the middle of the bottom edge of a tile. Only the upper half of the white disc fits in the tile.

The background repeats. A tile starts at y = 164, so the one above ends there, with its half disc: center (200, 164), radius 50.08px. The lower tile goes from 164 to 457. On the canvas, only its top part shows, and it is all green.

Sand starts 480px from the center. On the canvas, the farthest point of a tile is 355px away from its center, so html never shows any sand.

The background of html goes to the whole canvas, 400 × 300px.

### 4. On body, a strip

On body, the green should end at 40.8px. But the white only ends at 50.08px. A color stop can't come before the previous one, so the green has no room left. White is directly followed by sand.

A tile ends 13.94px below the top of body, at y = 66.94. Its last 13.94px are close to its center: they are all white. The next tile starts with sand. It is 97.8px high, so its own center is at y = 164.7. That is 0.7px below the one of html. The top of the white disc shows at the bottom of the strip, and goes on with the half disc of html on both sides.

### 5. A height in `lh`

From html to body, `em` is divided by almost 12, but `lh` only by 3. The tiles need this: on html, they must be high enough to keep the next half disc away from the canvas, but not so high that sand gets in.

- With `97px`, the tiles are right for body, but too short for html. A second half disc appears in the walls.
- With `71.4em`, they are right for body too, but 1,142px high on html. The center of the lower tile is so far away that the walls turn sand.

### 6. A polygon with a very distant point

`clip-path` cuts html, and body with it. In my render, it cuts the background of the canvas too. Outside the polygon, nothing is painted, and the white of the page shows.

The top of the roof goes from x = 180 to x = 220. The slanted edges go down to x = 80 and x = 320, then a very flat edge comes back to the walls, at x = 300 and x = 100.

A house needs two more points for the bottom of the walls. Here there is only one: `0 1e8%`. `1e8` is 100,000,000, so this point is 300,000,000px down, on the left edge. Both walls go toward it. It is so far away that they lean by less than 0.001px over the canvas: they look vertical, at x = 100 and x = 300.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top of the roof | 180 to 220 | 39 |
| bottom of the roof | 80 to 320 | 164 |
| walls | 100 to 300 | 164 to 300 |
| half disc | 150 to 250 | 114 to 164 |
| strip, white | 180 to 220 | 53 to 67 |
| strip, sand | 180 to 220 | 67 to the half disc |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gradient is written once for two boxes. The shortest version I wrote with one gradient for html and another for body takes 239 characters.
- `0 1e8%` replaces the two bottom corners of the walls. With `75%100%,25%100%`, the same picture takes 213 characters.
- `1e8%` has four characters, like `100%`. With `100%`, both walls really go to the bottom left corner of the canvas, and 22,850 pixels change. With `1e4%`, the walls still lean a little, and 292 pixels change. Written in full, `100000000%` gives the same picture in 210 characters.
- `1q` is the radius of the gradient, but every stop is farther away. So the last color, with no position, starts right after the previous one. With `circle` (208 characters), it is pushed to the farthest corner. The strip becomes a blend from green to sand, and 3,319 pixels change. It takes `circle` and a `0` after the last color, 210 characters, to get the same picture.
- The `0` before `30em` starts the green right after the white. Without it (202 characters), white slowly blends into green, and 38,610 pixels change.
- Without `30em` (199 characters), nothing holds the sand back: the whole house turns sand, and 38,610 pixels change.
- Without the font (193 characters), body has the same values as html. The strip is all green, and 4,440 pixels change.
- `font:8.5%a` needs a font name, but any name will do. With `font-size:8.5%`, the same picture takes 208 characters.
- `clip-path` has its own `&` rule. Moved into the first `*` (202 characters), it also cuts body with a tiny polygon, and 3,416 pixels change.
- The third margin sets the bottom of the strip. Without `136` (201 characters), the strip goes down into the walls, and 3,320 pixels change.
- The rules are nested. With `*{` and `* *{` written side by side, the same picture takes 206 characters.
- The margins have no unit. With `px`, the same picture takes 208 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 214 characters.

## If you try it at home

The height of a line depends on the font, so this code does not look the same everywhere. In my Chrome (version 159, on macOS, when this was written), the default font gives body a line of 8px. The tiles of body are 130.4px high instead of 97.8px. The sand goes down over the half disc, to y = 147 instead of y = 114, and 1,899 pixels differ from the target.

With `font:8.5%arial`, the line is 6px high. Then 583 pixels differ, all on the edges of the shapes: the straight and slanted edges are less than 0.6px away from the target. In a headless Chrome 134, from March 2025, the official code has a line of 6px on the same computer, and the same 583 pixels differ.

The page must have no doctype. With one, the margins without a unit are ignored and body has no height: the strip disappears, and 3,844 pixels change. Adding `px` gives the same result. The CSS Battle judge gives the official code a 100% match.

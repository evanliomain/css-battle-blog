---
title: "Half a tile further right: four discs and three dashes in 106 characters"
ref: 2025-12-09
permalink: /2025/12/09/half-a-tile-further-right/
description: "How one repeated gradient on html and body, shifted by half a tile, draws the four discs and three dashes of the December 9, 2025 CSS Battle target."
target: /assets/targets/2025-12-09.png
target_url: https://cssbattle.dev/play/3RYACXy9MNuT3xQuDLK4
colors: ["#eed9d9", "#668884"]
player: emohdaziz
chars: 106
score: 745.65
match: 100
code: |
  <stYle>*{*{margin:145 55;--y:25px,#0000}background:5lh/15ex radial-gradient(1Q,#eed9d9,var(--y,5vw,#668884
---

The December 9 target shows four pale pink discs in a row on a grey-green background. A short horizontal dash sits between each disc and the next, without touching them. Mohamed Ali writes a single gradient for html and body, and it repeats in tiles. html paints the discs. body starts half a tile further right, so its own discs land between the others, and body is so thin that only a dash is left of each.

Use **Teaching colors** to tell html and body apart, and **Wide view** to see the tiles and dashes that go past the canvas.

{% include animations/2025-12-09.html lang=page.lang %}

## The code, spaced out

```css
<stYle>
* {                         /* html and body */
  * {                       /* body */
    margin: 145 55;         /* a strip of 290 × 10px */
    --y: 25px, #0000        /* another end for the gradient */
  }
  background: 5lh / 15ex    /* offset / width of a tile */
    radial-gradient(
      1Q, #eed9d9,          /* pink from the center */
      var(--y, 5vw, #668884 /* html has no --y: 20px, then green */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head is not displayed, so two boxes are left. The outer `*` matches both, the nested `*` matches body.

The margins have no unit: without a doctype, the page is in quirks mode, and they are read as pixels. In that mode, body also fills the height of html, minus its margins. So body is 400 − 2 × 55 = 290px wide and 300 − 2 × 145 = 10px high. It goes from x = 55 to x = 345, and from y = 145 to y = 155. html has no margin and takes the whole canvas.

### 2. A tile 110px wide

In `5lh/15ex`, the first value is the position of the background, the second is its size.

- `15ex` is the width of a tile. An ex depends on the font: it gives 107.7px in my Chrome. On the target, the discs are 110px apart, so the numbers below use 110px.
- The height is not given. A gradient has no height of its own, so the tile takes the full height of the box: 300px on html, 10px on body.
- `5lh` is five line heights: 90px in my Chrome. This is the horizontal position. The vertical one is not given, so it is `center`.

On html, a tile starts at x = 90 and ends at x = 200. The background repeats on both sides, so other tiles start at -20, 200 and 310. The centers of these four tiles are at x = 35, 145, 255 and 365.

### 3. A sharp edge from a hint

On html, `--y` does not exist. `var()` uses its fallback, which is everything after the first comma, and the gradient becomes:

```css
radial-gradient(1Q, #eed9d9, 5vw, #668884)
```

A length alone between two colors is a hint: it says where the middle of the color change should be. `5vw` is 20px. But the gradient ends at a radius of `1Q`, which is 0.945px. The last color should be there, before the hint. Stops cannot go backwards, so it is pushed to 20px, like the hint. There is no room left for a color change: it is pink up to 20px, then green at once.

Each tile of html gets a disc with a radius of 20px.

### 4. body starts half a tile further

body gets the same background, with the same position of 90px. But this position is counted from the edge of body, at x = 55. The tile starts at 55 + 90 = 145 instead of 90.

55px is half of 110px. The centers of the tiles of body are at x = 90, 200 and 310, right in the middle between two discs.

### 5. A larger disc, seen through a slit

On body, `--y` holds `25px,#0000`. The hint and the last color are both replaced:

```css
radial-gradient(1Q, #eed9d9, 25px, #0000)
```

The edge is now 25px from the center, and beyond it the gradient is transparent. That would be a disc 50px wide, but body is only 10px high. A dash of 50 × 10px is left. Its ends are arcs of a large circle, but over this height they curve by only 0.5px.

body is painted over html. Its transparent parts let the discs of html show through.

### 6. Why the row ends with discs

The next tiles would have dashes centered at x = -20 and x = 420. They would show 5px on each edge of the canvas. But body stops at x = 55 and x = 345, so they are not painted. When I widen body to the whole canvas and keep the tiles in place, these two bits of 5 × 10px appear.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| discs | 15 to 55, 125 to 165, 235 to 275, 345 to 385 | 130 to 170 | 40 × 40px each |
| dashes | 65 to 115, 175 to 225, 285 to 335 | 145 to 155 | 50 × 10px each |

There are 10px between a disc and a dash.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient is written for two boxes. With a second gradient in a `background-image` on body, and no variable, the same picture takes 139 characters.
- The variable holds a comma, so it replaces a length and a color at once. Without `--y` (91 characters), body paints the gradient of html: its green covers the middle of the discs, the dashes are only 40px long, and 1,260 pixels change.
- The end of the gradient on body has to be transparent. With `#668884` in place of `#0000` (108 characters), body cuts a band through the discs, and 900 pixels change.
- The 55px margin makes the shift. With `margin:145 0` (105 characters), the dashes are centered on the discs and stick out on both sides. 2,010 pixels change.
- `1Q,` is what makes the edges sharp. Without it (103 characters), the gradient goes to the corner of the tile and the colors fade slowly. 119,992 pixels change.
- The position is needed too. With `0` in place of `5lh` (104 characters), the row moves to the right, body cuts the last dash, and 5,844 pixels change.
- `15ex` is one character shorter than `110px`. `5lh` is one shorter than `90px`, and `5vw` one shorter than `20px`: these last two give the same picture in 107 characters.
- The nested rule comes first, and the gradient last. The other way round, the gradient needs its two closing parentheses and a semicolon, and the same picture takes 108 characters.
- `*{*{` is shorter than two separate rules. With `body{` and `*{` side by side, the same picture takes 109 characters.
- The margins have no unit. With `px`, the same picture takes 110 characters.
- Nothing is closed at the end. With `))}</style>` added, the same picture takes 117 characters.
- `<stYle>` has a capital letter, but tag names ignore case in HTML. `<style>` gives the same picture, in 106 characters too.

## If you try it at home

In my Chrome (version 159 when this was written), the row is a little too tight: 15ex is 107.7px there, and the target has a disc every 110px. 1,368 pixels differ from the target. With `110px` in place of `15ex`, the dashes are identical to the target and 280 pixels still differ, all on the edges of the discs, less than 1px away from the circle.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and the discs become vertical bands: 45,738 pixels change. Adding `px` is not enough: html is then 145px high, body has no height, there are two rows of discs and no dash, and 17,090 pixels change. The CSS Battle judge gives the official code a 100% match.

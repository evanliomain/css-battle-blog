---
title: "Just too wide to fit twice: two pentagons in 128 characters"
ref: 2025-04-06
permalink: /2025/04/06/just-too-wide-to-fit-twice/
description: "How one conic gradient on html and body, in a tile that fits only once, draws the two pentagons of the April 6, 2025 CSS Battle target."
target: /assets/targets/2025-04-06.png
target_url: https://cssbattle.dev/play/REquL3hKgzDAib5fOsL2
colors: ["#2a2753", "#c3c441", "#e25c57"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:0 0/50.1%130%conic-gradient(from 48deg,#2A2753 73.3%,var(--a,#C3C441)0)space;*{scale:-1;margin:0;--a:#E25C57
---

The April 6 target shows two pentagons on a dark navy background. The yellow-green one fills the top left and points down. The coral one fills the bottom right and points up: it is the same shape, turned by half a turn. James Whitehead paints a single conic gradient on html and on body. Its tile is a tiny bit wider than half of the canvas, so there is room for only one. body is then turned over, and its color comes from a variable.

Use **Teaching colors** to tell the two navy backgrounds apart, and **Wide view** to see the whole tile, which is taller than the canvas.

{% include animations/2025-04-06.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html, then body */
  background:
    0 0 / 50.1% 130%        /* top left, a tile of 200.4 × 390px */
    conic-gradient(
      from 48deg,           /* the turn starts at 48° */
      #2A2753 73.3%,        /* navy, up to 311.88° */
      var(--a, #C3C441) 0   /* the rest: yellow-green, or --a */
    )
    space;                  /* only whole tiles: one fits */
  * {                       /* body */
    scale: -1;              /* half a turn */
    margin: 0;              /* the whole canvas */
    --a: #E25C57            /* coral */
```

## How it works

### 1. One turn, two colors

The tile is 50.1% of 400px wide and 130% of 300px high: 200.4 × 390px. A conic gradient turns around the center of its tile. Here, that is the point (100.2, 195).

The turn starts at 48°, counted clockwise from the top. Navy takes 73.3% of it: 0.733 × 360 = 263.88°, so it stops at 48 + 263.88 = 311.88°. The other color takes what is left, up to 48° on the next turn. Its `0` is before 73.3%, so it counts as 73.3%: the edge is sharp.

This leaves a wedge that opens upward, with 48.12° on the left of the vertical and 48° on the right. It is almost symmetrical.

### 2. A wedge cut into a pentagon

The wedge is cut by the top, left and right edges of the tile. That makes five sides: three straight ones, and two slanted ones that meet at the center.

The slanted sides reach the edges of the tile at these heights:

- on the left, 195 − 100.2 ÷ tan 48.12° = 105.16;
- on the right, 195 − 100.2 ÷ tan 48° = 104.78.

The page has no doctype, so it is in quirks mode, where html and body fill the height of the window: 300px. The last 90px of the tile are not painted. The 130% are there to put the center, and so the tip, at y = 195.

### 3. Room for only one tile

By default, a background repeats. With `space`, only whole tiles are repeated. Two tiles would need 2 × 200.4 = 400.8px, and html is 400px wide. The second one does not fit, by 0.8px.

I rendered html alone to see what is left. The tile stays where `0 0` puts it, at the top left. The right half, 60,000 pixels, is white: nothing is painted there.

With 50%, two tiles fit exactly, and html alone shows two pentagons side by side. In that case, the position does not count anymore: with `9vw 0` in place of `0 0`, the picture is the same. With 50.1%, `9vw` does move the tile, by 36px.

In height, the tile is taller than the box, so not even one whole tile fits. In my Chrome, it is still painted once, from the position, and cut at the bottom.

### 4. body, the same thing in coral

Every box matches the first `*`. The nested `*` only matches what is inside another element: body, but not html. It also matches head and style, but they are not displayed.

In `var(--a,#C3C441)`, the yellow-green is a fallback. It is used on html, where `--a` does not exist. On body, `--a` is coral.

`margin:0` removes the 8px margin of body. Its box is then the same as the one of html, 400 × 300px, and so is its tile.

### 5. Turned over

`scale:-1` multiplies both directions by -1, from the center of body, (200, 150). It gives the same picture as half a turn. Every point (x, y) goes to (400 − x, 300 − y):

- the tip goes from (100.2, 195) to (299.8, 105);
- the tile goes from 199.6 to 400, on the right half.

The empty half of body is now on the left. It is transparent, so html shows through it. Each box paints the half that the other one leaves empty, its navy included.

The two tiles overlap from 199.6 to 200.4. body is painted over html. At five times the normal size, I see body start at 199.6, and html alone end at 200.4. At normal size, the change falls exactly at x = 200, as on the target.

### 6. Against the target

I fitted a line through each slanted side of the target. Here is where these lines go, next to the computed points:

| | computed y | target y |
| --- | --- | --- |
| yellow-green, at x = 0 | 105.16 | 104.98 |
| yellow-green, at x = 200 | 105.14 | 104.52 |
| yellow-green, the tip | 195 | 194.74 |
| coral, at x = 200 | 194.86 | 194.53 |
| coral, at x = 400 | 194.84 | 194.97 |
| coral, the tip | 105 | 104.74 |

The straight sides are in the same place: the edges of the canvas, and x = 200.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient is written for two boxes. With a second one on body, in a `background-image`, the same picture takes 175 characters.
- `scale:-1` is 5 characters shorter than `rotate:180deg` or `rotate:.5turn`. With either of them, the same picture takes 133 characters.
- The `scale` has to be on body only. In the first rule (128 characters too), body turns with html, then once more, and ends up back at the top left. It hides the yellow-green, the right half is white, and 90,016 pixels change. Without the `scale` (119 characters), the picture is just as wrong, pixel for pixel.
- The `.1` of `50.1%` is worth its two characters. With `50%` (126 characters), two tiles fit. body covers everything with two coral pentagons, and 55,558 pixels change. `51%` (126 characters) leaves room for one tile only, but it is 204px wide, and 1,492 pixels change.
- `space` is 4 characters shorter than `no-repeat`, which gives the same picture in 132 characters. With no keyword (123 characters), the tile repeats, and 55,721 pixels change. `round` is as short as `space`, but it resizes the tiles so that two fit, and 58,901 pixels change.
- `130%` puts the tip at y = 195. Without it (124 characters), the tile is as high as the box, its center is at y = 150, and 18,000 pixels change.
- The second `0` of the position is needed too. With `0/50.1%130%` (126 characters), the tile is centered in height, its center is also at y = 150, and the same 18,000 pixels change.
- `73.3%` is one character shorter than `264deg`, which is exactly symmetrical around the vertical. With it, the code takes 129 characters, and 40 pixels change. With `73%` (126 characters), 336 pixels change.
- The `0` after the variable replaces a second `73.3%`. With `73.3%`, the same picture takes 132 characters. With nothing (127 characters), the navy fades into the color, and 59,946 pixels change.
- `margin:0` is needed. Without it (119 characters), body is 384 × 284px, a white border shows on the right half, and 6,149 pixels change.
- The order of the background saves spaces. The `%` of the size touches the gradient, and `space` touches its closing bracket. With `space` before the gradient, or at the very start, a space is needed, and the same picture takes 129 characters. The gradient can also come first, with `0 0/50.1%130%space` after it: 128 characters too.
- The rules are nested. With `* *{` written after the first rule, the same picture takes 130 characters. With `body{`, it takes 131.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 138 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 306 pixels differ from the target. They are all on the slanted sides, less than 0.6px away from the line. The straight sides are identical. My render has only three colors, so its slanted sides are made of small steps. The target has 25 colors, with in-between shades on these sides.

The page must have no doctype. With one, html and body have no height, 130% of nothing is nothing, and the whole canvas is white. With `height:100%` added to the first rule, the picture is the same as without a doctype. The CSS Battle judge gives the official code a 100% match.

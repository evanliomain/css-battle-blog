---
title: "One tile, three shadows: three framed squares in 121 characters"
lang: en
ref: 2026-12-12
permalink: /2026/12/12/one-tile-three-shadows/
description: "How a 50 × 50 html, one background tile laid with space and three box shadows draw the December 12, 2026 CSS Battle target: three framed squares on purple, the middle one inverted."
target: /assets/targets/2026-12-12.png
target_url: https://cssbattle.dev/play/v1xh6eDh2X5hTo1t4rGM
colors: ["#de817e", "#7e6293", "#ebe77e"]
player: evanliomain
chars: 121
score: 726.24
match: 100
code: |
  <style>&{margin:125 175;background:image(#de817e)50%/15lh 5lh space#7e6293;color:ebe77e;box-shadow:0 0 0 5vw,5lh 0,-5lh 0
---

The December 12 target is purple, with a row of three 90 × 90 squares in the middle: pink, yellow, pink. Each one has a 50 × 50 square of the other color in its center. I draw it all with `html` alone, shrunk to the 50 × 50 box in the middle. Its background paints the purple canvas and a single 270 × 90 pink tile. Three yellow shadows add the rest: one spread shadow for the middle frame, two offset copies for the side centers. The middle square comes out inverted for free, because a shadow is never painted under its own box.

Turn on **Teaching colors** to tell the tile from the shadows.

{% include animations/2026-12-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                          /* the root: html */
  margin: 125 175;           /* html shrinks to 50 × 50, at (175, 125) */
  background:
    image(#de817e)           /* a plain pink image */
    50% / 15lh 5lh           /* centered on the box, 270 × 90 */
    space                    /* the tile does not fit: only one is laid */
    #7e6293;                 /* purple: the whole canvas */
  color: ebe77e;             /* yellow, for the shadows */
  box-shadow:
    0 0 0 5vw,               /* spread 20px: the 90 × 90 middle frame */
    5lh 0,                   /* a copy 90px to the right */
    -5lh 0;                  /* a copy 90px to the left */
```

## How it works

### 1. One box in the middle

The page has no doctype, so it runs in quirks mode, where a plain number is a length in px. At the top level of a style sheet, `&` means the root: `html`.

In quirks mode, `html` takes the size of the window minus its margins. Across: 400 − 2 × 175 = 50. Down: 300 − 2 × 125 = 50. I measured it in my Chrome: `html` is a 50 × 50 box at (175, 125). The `body` sits inside it, 34 × 34, but it has no background and no shadow: it draws nothing.

### 2. The background goes to the canvas

The background of the root element is not painted in its box: it covers the whole canvas. So the last color of the `background`, `#7e6293`, paints all 400 × 300 in purple, while `html` is only 50 × 50.

But the image layers keep `html`'s box as their positioning area. That is the trick of the next two steps.

### 3. One pink tile

`image(#de817e)` is a one-color image with no size of its own. Alone, it would take the size of the positioning area, 50 × 50.

`/15lh 5lh` gives it a size. The size can only come after a position and a slash, so `50%` comes first. `1lh` is the line height of the element: 18px here (16px Times, normal line height, measured). The tile is 15 × 18 = 270 wide and 5 × 18 = 90 tall.

`50%` puts the center of the tile on the center of `html`'s box, (200, 150). The tile runs from (65, 105) to (335, 195): the whole pink block.

I checked the positioning area with a variant: with `0` instead of `50%`, the tile starts at x = 175, the left edge of `html`, and still paints past its right edge, over the canvas.

### 4. space lays a single tile

By default, a background repeats. Here, with `repeat` (or `round`), the whole canvas turns pink.

`space` only lays whole tiles inside the positioning area. That area is 50 wide, and the tile is 270: not even one fits. In that case, a single tile is drawn, at the given position. So the tile stays alone in the middle, and the purple shows all around.

`no-repeat` gives the same pixels (I compared them: 0 differences), but it is 4 characters longer.

### 5. The frame and its free hole

`color:ebe77e` sets the text color. In quirks mode, a hex color works without its `#`. A shadow with no color of its own takes the text color, so all three shadows are yellow. Without the `color`, they are black.

`0 0 0 5vw` has no offset and no blur, but a spread of 5vw. 1vw is 1% of the 400px width, 4px, so the spread is 20px. The shadow reaches 20 past the box on every side: a 90 × 90 square, from (155, 105) to (245, 195).

An outer box shadow is never painted under its own box. And `html`'s box has no background of its own: it went to the canvas. So its 50 × 50 middle shows what is behind it, the pink tile. That is the inverted middle square, with no extra code.

### 6. Two copies

`5lh 0` and `-5lh 0` are two shadows with no spread: copies of the 50 × 50 box, moved 5 × 18 = 90px right and left. They land at (265, 125) and (85, 125), on the pink tile: the yellow centers of the side squares. The pink around them is the tile.

The four parts never overlap, so the order of the shadows does not matter here. `test.sh` finds 0 wrong pixels, and my render matches the target pixel for pixel.

## Golf notes

- One element: the background, the pink block, the frame and the three centers all come from `html`. `&` reaches it in one character.
- The canvas color comes with the background: no extra element and no extra rule.
- `space` (5 characters) keeps a tile that does not fit to a single copy, like `no-repeat` (9).
- `15lh 5lh` is 270 × 90 in 2 fewer characters than `270px 90px`, and `5lh` again for the two offsets. `5vw` is 20px.
- The color is written once, without `#`: the three shadows take it from `color`.
- The hole in the frame is free: an outer shadow never paints under its box.
- No spaces around `/` or before `#`: `50%/15lh`, `space#7e6293`. The rule is not closed.

---
title: "A tile smaller than its disc: a bar with three holes on a foot in 150 characters"
ref: 2026-02-02
permalink: /2026/02/02/a-tile-smaller-than-its-disc/
description: "How html and body, with one shared gradient and one very thick border, draw the February 2, 2026 CSS Battle target."
target: /assets/targets/2026-02-02.png
target_url: https://cssbattle.dev/play/Hy5YY324M8yRCQ20oCYb
colors: ["#2b2a4a", "#ba463e"]
player: emohdaziz
chars: 150
score: 695.76
match: 100
code: |
  <style>*{border-radius:2in;background:7%/30%radial-gradient(1Q,#2b2a4a,5vw,#ba463e);margin:-180-60 130}&{margin:90 160-20;border-top:50vw solid#ba463e
---

The February 2 target shows a brick red shape on a night blue background: a horizontal bar with round ends and three round holes, a dome above it, and a foot below it. Mohamed Ali draws it without any tag, with html and body only. Both get the same gradient, a blue disc on red. On html, the tile is smaller than the disc, so the whole page is blue. On body, the tile is bigger, and the discs become the three holes.

With **Teaching colors**, the border of html, the background of body and the disc have different colors.

{% include animations/2026-02-02.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                               /* html and body */
  border-radius: 2in;             /* reduced to 40px on both */
  background: 7% / 30%            /* position / width of a tile */
    radial-gradient(1Q, #2b2a4a, 5vw, #ba463e); /* disc of 20px */
  margin: -180 -60 130            /* for body: the bar */
}
& {                               /* html */
  margin: 90 160 -20;             /* a box of 80 × 230px */
  border-top: 50vw solid #ba463e  /* 200px: the dome and the foot */
```

## How it works

### 1. Two boxes, two rules

There is no tag in the page, apart from `<style>`. It goes into the head, which is not displayed. Two boxes are left: html, and body inside it.

The `*` rule applies to both. Then `&`, at the top level, is the root element: html. It weighs nothing, like `*`, but it comes later, so its margin wins. html keeps the radius and the background of the `*` rule. body gets only the `*` rule.

### 2. html is a dome and a foot

The margins of html leave it 400 - 160 - 160 = 80px of width. The page has no doctype, so html stretches to fill the height of the window, margins included. The bottom margin is -20px, so html is 300 - 90 + 20 = 230px tall. It goes from y = 90 to 320, and the last 20px are below the canvas.

Its top border is `50vw`, which is 200px. It goes down to y = 290. The 30px left below it are the inside of html.

`2in` is 192px. Two such radii do not fit in a width of 80px, so the browser reduces them all in the same proportion, down to 40px. The top of html becomes a half circle: this is the dome. The rest of the border is the foot.

The bottom corners are round too, but they only start at y = 280, and the border stops at 290. The foot loses 1.3px on each side at its very bottom.

### 3. A gradient bigger than its circle

`1Q` is a quarter of a millimeter, 0.945px. A single length makes the gradient a circle with this radius. The blue is at 0%, and the red at 100%, so at 0.945px.

Between the two colors, `5vw` stands alone. It is not the position of a color, it is a hint: the place where the mix is half blue, half red. It is at 20px from the center, much further than the end of the circle. A position cannot come before the previous one, so the red moves to 20px too. The hint and the red are in the same place, and nothing is left for a mix.

The result is a blue disc with a radius of 20px and a sharp edge, with red all around it.

### 4. The same 30%, two tiles

`7%/30%` gives the position and the width of the tile. Its height is not given, so it is the height of the box. Both depend on the element. The border does not count.

- For html, the inside is 80 × 30px. The tile is 24 × 30px. Its corners are 19.2px from its center, less than the 20px of the disc. The red has no room: the whole tile is blue.
- For body, which is 200 × 80px, the tile is 60 × 80px. The disc fits in it, with red around.

### 5. A blue page

The background of the root element is painted on the whole canvas. The first tile is placed inside html, just below the border, and it repeats in every direction. All the tiles are blue, so the page is blue, without a visible pattern.

To see the tiles, I replaced `5vw` with `4vw`, which is 16px. The corners of each tile become red, and small red diamonds show up all over the page, every 24px across and every 30px down.

### 6. body is the bar

body starts from the inside of html: 80 × 30px, at (160, 290).

- Its top margin, -180px, moves its top up to y = 110.
- Its side margins, -60px, make it wider than html: 80 + 60 + 60 = 200px, from x = 100 to 300.
- Without a doctype, body fills the height of html, margins included: 30 + 180 - 130 = 80px. It stops at y = 190.

The radius is reduced to 40px here too, which is half of the height: both ends are half circles. body is a child of html, so it is painted in front of the border. It hides it from y = 110 to 190.

### 7. The three holes

The position in percent uses the room left by the tile: 7% of 200 - 60 is 9.8px. A tile starts at x = 109.8, and the next ones at 169.8 and 229.8. The centers of the discs are at x = 139.8, 199.8 and 259.8, 150px from the top.

The tiles repeat on both sides, but the next discs would stop at x = 99.8 on the left, and start at 299.8 on the right. The bar goes from 100 to 300, so only three discs show.

They are not real holes. They are painted in the blue of the page, in front of the border of html.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes at all.

- One gradient does two jobs because its tile is in percent. With `60px radial-gradient` instead of `30%radial-gradient` (152 characters), body keeps its tiles, but html gets tiles of 60 × 30px. The red shows up between the discs, in columns, and 37,940 pixels change.
- `1Q,` makes the disc round and sharp. Without it (147 characters), the gradient is as big as the tile, the colors mix, and 14,519 pixels change. With `circle,#2b2a4a 5vw,#ba463e 0` in the gradient, the same picture takes 156 characters.
- `5vw` is one character shorter than `20px`.
- The `7%` centers the holes. With `0` (149 characters), they move 9.8px to the left, a fourth one cuts into the right end of the bar, and 2,602 pixels change. `10px` takes 152 characters.
- The bottom margin of html is worth its 3 characters. Without `-20`, and with `110` instead of `130` (147 characters), html is only as tall as its border. Its inside has no height, and neither does the tile. No background is painted on the page, which stays white, and 99,794 pixels change.
- With `-1` instead of `-20`, and `111` instead of `130` (149 characters), the page is blue again. But html stops at y = 301, so its round corners start higher, and they show at the bottom of the foot: 261 pixels change.
- One radius fits both boxes because it is too big for them. `2in` is one character shorter than `40px`. `50%` has the same length as `2in`, but it gives ellipses, and 3,437 pixels change.
- The order of the rules matters. With the `&` rule first, the code has the same length, but the margin of `*` wins on html too, and 97,211 pixels change.
- `*` reaches html and body. With `&>*` (152 characters), only body gets the radius and the background. The browser then takes the background of body for the page: there is no bar any more, the corners of html are square, and 7,853 pixels change.
- `&` is 3 characters shorter than `html`, which takes 153.
- `50vw` is one character shorter than `200px`.
- A minus sign, a `#` and the letter after a `%` need no space before them. With `-180 -60`, `solid #ba463e` or `30% radial-gradient`, the same picture takes 151 characters.
- Without a doctype, margins need no unit. With `-180px -60px 130px` and `90px 160px -20px`, the same picture takes 164 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 159 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 618 pixels differ from the target, with the same rule as in the golf notes. They are all less than 1px from a curved edge: 294 around the holes, 219 at the ends of the bar, 83 on the dome and 22 at the two bottom corners of the foot. These two corners are square in the target.

On the target, the holes start at x = 120, 180 and 240. Those of the code start at 119.8, 179.8 and 239.8. With `10px` instead of `7%`, they are in the exact place, and 526 pixels still differ. The two flat colors are identical.

The page is 320px tall, more than the canvas. If your browser shows a scroll bar that takes some width, the picture is distorted: with a 15px bar, the foot is 65px wide instead of 80, and the red bar 185px instead of 200. The CSS Battle judge gives the official code a 100% match.

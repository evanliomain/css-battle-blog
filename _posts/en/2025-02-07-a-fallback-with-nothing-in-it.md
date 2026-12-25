---
title: "A fallback with nothing in it: two arches, a bar and a half ring in 136 characters"
ref: 2025-02-07
permalink: /2025/02/07/a-fallback-with-nothing-in-it/
description: "How one background line, with a variable whose fallback is empty, paints one ring on html and two arches on body for the February 7, 2025 CSS Battle target."
target: /assets/targets/2025-02-07.png
target_url: https://cssbattle.dev/play/PzNPPf9qtjTYbjGrfUgh
colors: ["#ea9a52", "#96551a"]
player: selenit
chars: 136
score: 709.43
match: 100
code: |
  <style>*{*{--p:0/50%35vw;margin:-5%0 140}background:radial-gradient(1q at 50%50vh,#EA9A52 5em,#0000 0 30vw,#EA9A52)var(--p,)space#96551A
---

The February 7 target shows a brown drawing on a light orange background. Two arches stand side by side on a bar that crosses the canvas. The lower half of a third ring hangs below. Ilya Streltsyn draws it with html and body only, and a single `background` for both. The value has one optional piece, a variable with an empty fallback. html gets nothing from it, and paints one ring. body gets a tile size, and paints two arches.

Use **Teaching colors** to tell html from body, and **Wide view** to see the 20px of body above the canvas.

{% include animations/2025-02-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  * {                        /* body only */
    --p: 0/50%35vw;          /* position / size: tiles of 200 × 140px */
    margin: -5%0 140         /* from y = -20 to y = 160 */
  }
  background:
    radial-gradient(
      1q at 50%50vh,         /* the center, 150px below the top */
      #EA9A52 5em,           /* orange up to 80px */
      #0000 0 30vw,          /* see-through up to 120px */
      #EA9A52                /* orange beyond */
    )
    var(--p,)                /* nothing on html, the tiles on body */
    space#96551A             /* whole tiles only, on brown */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The second one is nested in it, so it needs a parent that is matched too: of the two boxes, only body has one.

The page has no doctype, so it is in quirks mode. A margin can do without its unit, and html and body fill the height they are given. html fills the canvas. body has three margins to follow:

- `-5%` at the top. The percentage is taken from the width, 400px, so it is −20px. body starts 20px above the canvas, and html does not move;
- `0` on the sides;
- `140` at the bottom.

Its height is 300 + 20 − 140 = 180px. Here is what I read in each box:

| | html | body |
| --- | --- | --- |
| x | 0 to 400 | 0 to 400 |
| y | 0 to 300 | -20 to 160 |
| `--p` | not set | `0/50%35vw` |
| background position | `0% 0%` | `0px 50%` |
| background size | `auto` | `50% 140px` |
| repeat | `space` | `space` |

### 2. A fallback with nothing in it

`var(--p,)` reads `--p`. After the comma comes the fallback, used when the variable does not exist. Here there is nothing after the comma. That is allowed: the fallback is empty.

On html, `--p` is not set, so `var(--p,)` is replaced by nothing. The position and the size keep their default values. On body, it is replaced by `0/50%35vw`: a position, then a size. The rest of the line is the same for both.

The comma matters. With `var(--p)`, there is no fallback, and the whole `background` of html is dropped. I read no image and no color on html then. The canvas takes the background of body instead, and two more arches replace the ring at the bottom.

### 3. A see-through ring on brown

The gradient has three parts: orange up to `5em`, or 80px, see-through up to `30vw`, or 120px, then orange. The brown is not in the gradient. It is the background color, `#96551A`, and it shows through the ring.

`1q` is a quarter of a millimeter, or 0.945px. A single length asks for a circle. The last orange has no position of its own, so it would be at 0.945px. A stop cannot come before the previous one, so the browser moves it to 120px. The edge is sharp. The `0` after `#0000` works the same way for the edge at 80px.

### 4. One ring in html

On html, the image is as large as the box, 400 × 300px. `at 50%50vh` puts the center at (200, 150), in the middle. It draws a full ring, from y = 30 to y = 270. With a single tile of that size, `space` changes nothing: with `repeat` on html, I get the same picture.

### 5. A center below the tile

On body, a tile is 50% of 400 = 200px wide, and `35vw` = 140px high. Two of them fit side by side, with nothing left.

`50%` follows the tile: the center is in the middle, 100px from its sides. `50vh` does not follow the tile: it is always half the height of the window, 150px. A tile is only 140px high, so the center is 10px below its bottom edge. Each tile only shows the top of its circles, which makes an arch.

The sides are cut too. The radius is 120px, and a tile only has 100px on each side of its center. That is why the two arches meet at x = 200, and why the edges of the canvas cut them.

### 6. The bar is what is left over

`space` never cuts a tile: it only paints whole ones. body is 180px high, so there is room for one row of 140px. 40px are left.

With a single row, the position decides. `0` alone means `0 50%`: on the left, and centered vertically. So there are 20px above the row, and 20px below:

- the 20px above go from y = -20 to y = 0, outside the canvas. This is what the −5% is for;
- the row goes from y = 0 to y = 140;
- the 20px below go from y = 140 to y = 160. There is no gradient there, only the brown. This is the bar.

The three circles have their center at the same height, y = 150, in the middle of the bar.

### 7. body hides half of html

body is painted over html, and its background covers everything down to y = 160. The upper half of the ring of html is hidden. If the brown of body is removed, it shows through the arches and the bar. Below y = 160, only html is left: that is the lower half of the third ring.

### 8. Against the target

| | computed | on the target |
| --- | --- | --- |
| arches, outer edge at the top | y = 30 | y = 30 |
| arches, inner edge at the top | y = 70 | y = 70 |
| bar | y = 140 to 160 | y = 140 to 160 |
| lower ring, inner edge at the bottom | y = 230 | y = 230 |
| lower ring, outer edge at the bottom | y = 270 | y = 270 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `background` is enough for two boxes. If body gets the tiles by itself, with `background-size:50%35vw` after the shared line and `margin:0 0 140`, the same picture takes 136 characters too.
- With `0/50%35vw` written directly in the shared line (123 characters), html gets the tiles as well. Its ring is replaced by two arches, and 16,390 pixels change. With `var(--p)` and no comma (135 characters), I get those same 16,390 changed pixels.
- `0` alone centers the row, and `-5%` moves the 20px at the top out of the canvas. With `0 0` and `margin:0 0 140`, the same picture takes 137 characters.
- With a single `0` and `margin:0 0 140` (135 characters), the bar is split in two, 10px at the top and 10px at the bottom. The arches go down by 10px, and 14,280 pixels change.
- `-5%0` needs no space after the `%`. `-20 0` gives the same picture in 137 characters.
- Without `space` (131 characters), the next tiles start right below, at y = 140. Their first 20px are orange, and the bar is gone: 8,000 pixels change. `repeat-x` gives the same picture in 139 characters.
- `50vh` is one character shorter than `150px`, for the same picture. Without `at 50%50vh` (125 characters), the center goes to the middle of each tile, and 25,384 pixels change.
- `#0000` lets the background color do the work. With `#96551A` in the ring as well, the same picture takes 138 characters. With `transparent`, it takes 142.
- `5em`, `30vw` and `35vw` are each one character shorter than `80px`, `120px` and `140px`, for the same picture.
- `1q` is shorter than `circle`, and it keeps the outer edge sharp. With `circle`, a `0` is needed after the last color, and the same picture takes 142 characters.
- Without the `0` of `0 30vw` (134 characters), the orange fades into the brown, and 32,339 pixels change.
- `*{` is shorter than naming body. With `body{` instead, the same picture takes 139 characters.
- `50%50vh`, `50%35vw`, `)var`, `)space` and `space#96551A` all do without a space. Each space would add a character for the same picture.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 145 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 800 pixels differ from the target. All of them are on the circles, less than 1px away from the edge. The bar is identical. In my Chrome, the edges of the gradient are not smoothed: my render has only two colors. The target has smoothed pixels on its curves.

There is no text, but `5em` follows the default font size. With 20px on html instead of 16px, the inner radius is 100px instead of 80px, and 15,774 pixels change.

The page must have no doctype. With one, the margin without a unit is ignored. body keeps its default margin and is 0px high, and 76,306 pixels change. With `140px`, body is still 0px high, and 71,976 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "The green hides in the fallback: eighteen navy squares in 117 characters"
ref: 2025-09-18
permalink: /2025/09/18/the-green-hides-in-the-fallback/
description: "How one conic gradient and one CSS variable draw the two staggered bands of squares of the September 18, 2025 CSS Battle target."
target: /assets/targets/2025-09-18.png
target_url: https://cssbattle.dev/play/2VbWKLNikqxQBKDTX57b
colors: ["#23384b", "#00d47e"]
player: underdude
chars: 117
score: 731.15
match: 100
code: |
  <style>*{*{margin:40;--a:35vw}background:conic-gradient(at 50%5ch,#0000 75%,#23384B 0)5vw 5vw/5pc var(--a,55vw#00D47E
---

The September 18 target shows eighteen dark navy squares on a bright green background. They form two staggered bands, one at the top and one at the bottom, and each band is the mirror image of the other. Janne Ala-Äijälä gives the same repeated gradient to html and to body. One variable changes the height of the tile on body. Its fallback, used by html only, also holds the green of the background.

Use **Teaching colors** to tell the squares of html from those of body, and **Wide view** to see the tiles go past the canvas.

{% include animations/2025-09-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  * {                        /* body */
    margin: 40;              /* 320 × 220px, at (40, 40) */
    --a: 35vw                /* tile height: 140px, and no color */
  }
  background:
    conic-gradient(
      at 50% 5ch,            /* the center: 40px, 40px */
      #0000 75%,             /* transparent for 3/4 of the turn */
      #23384B 0              /* navy for the last quarter */
    )
    5vw 5vw                  /* the first tile starts 20px in */
    / 5pc                    /* tile width: 80px */
    var(--a, 55vw #00D47E    /* html: tile height 220px, then the green */
```

## How it works

### 1. Two boxes

The `<style>` tag goes in head, and head is not displayed. Only html and body are. The outer `*` matches both. The nested `*` needs an element inside another one: it matches body, but not html.

The page has no doctype, so it is in quirks mode. There, `40` needs no unit, and body fills the height that its margins leave. I measure:

| | x | y | size | `--a` |
| --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px | not set |
| body | 40 to 360 | 40 to 260 | 320 × 220px | `35vw` |

### 2. A square from a conic gradient

A conic gradient turns around its center, clockwise from the top. The first 75% are transparent (`#0000`). The navy starts at `0`, which is less than 75%, so the browser raises it to 75%: the edge is sharp.

The last quarter of the turn is at the top left of the center. The tile is 80px wide, so `50%` is 40px. In my Chrome, `5ch` is 40px too. The navy part is a square of 40 × 40px, in the corner of the tile. Everything else in the tile is transparent.

### 3. A fallback with two values

`var(--a,55vw#00D47E` has no closing parenthesis: the end of the file closes it. Everything after the comma is the fallback, `55vw#00D47E`. The text goes in the place of `var()`, so the end of the background reads like this:

- html has no `--a`: `5pc 55vw#00D47E`
- body has its own `--a`: `5pc 35vw`

In a `background`, the tile height is right after the tile width, and the color can come next. That is why one variable can hold both. html gets a height and a color. body gets only a height: no color means transparent, and the squares of html stay visible under it.

### 4. html draws ten squares

`5vw` is 5% of the 400px of the canvas: 20px. The first tile starts at (20, 20), and the others follow every 80px across and every 220px down. The background of html covers the whole canvas, green included.

On the target, these squares are at x = 20, 100, 180, 260 and 340, in two rows, y = 20 and y = 240.

### 5. body draws eight squares

The tile position is counted from the box. For body, that gives 40 + 20 = 60px on both axes. The tiles still follow every 80px across, but every 140px down.

On the target, these squares are at x = 60, 140, 220 and 300, in two rows, y = 60 and y = 200. They fall between the squares of html, one row further in: the corners touch, and the bands are staggered.

The pattern would also put squares at x = -20 and x = 380. But the background of body stops at the edges of its box, x = 40 and x = 360, so they are not painted.

### 6. Why both bands match

The top band has html first (y = 20), then body (y = 60). The bottom band has body first (y = 200), then html (y = 240). The two tile heights do that:

| | first row | tile height | second row |
| --- | --- | --- | --- |
| html | 20 | 220 | 240 |
| body | 60 | 140 | 200 |

body starts 40px lower and has a tile 80px shorter, so its second row is 40px higher.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One variable for two values. With `var(--a,55vw)var(--b,#00D47E` and `--a:35vw;--b:` on body, the same picture takes 131 characters.
- No variable at all costs more. With `5pc 55vw` for both boxes, `background-size:5pc 35vw` on body, and the green in a rule of its own, `&{background-color:#00D47E`, the same picture takes 146 characters.
- The fallback saves a declaration. With `--a:55vw#00D47E;` in the outer rule and `var(--a` at the end, the same picture takes 121 characters.
- body must not get the green. With `--a:35vw#00D47E` (124 characters), body hides the parts of html's squares that are inside its box, and 6,400 pixels change.
- The nested rule comes first. Placed after the background, it needs one more parenthesis to close `var()`, and the same picture takes 118 characters.
- The center needs its second value. With `at 50%` alone (114 characters), it moves to the middle of each tile, the squares become taller rectangles, and 26,000 pixels change.
- `50%5ch` needs no space, because `%` ends the first value. With `5ch 5ch`, the same picture takes 118 characters.
- The position needs its second value too. With a single `5vw` (113 characters), the tiles are centered vertically. All the squares move down by 20px, and 28,800 pixels change.
- The `0` of the navy makes the sharp edge. Without it (115 characters), the transparent part fades into the navy, and 28,800 pixels change. With `75%` in its place, the same picture takes 119 characters.
- `5ch`, `5pc`, `35vw` and `55vw` are each one character shorter than `40px`, `80px`, `140px` and `220px`, for the same picture. Each `5vw` is one shorter than `20px`.
- No unit in the margin. With `px`, the same picture takes 119 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 127 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs.

The page must have no doctype. With one, the squares of body disappear, and 12,800 pixels change. Adding `px` to the margin is not enough: body is empty, so it has no height, and the same 12,800 pixels change. With `height:220px` on body as well, the picture is the same as mine again. The CSS Battle judge gives the official code a 100% match.

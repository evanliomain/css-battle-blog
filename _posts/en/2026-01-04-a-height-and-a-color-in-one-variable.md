---
title: "A height and a color in one variable: a block over two bars in 122 characters"
ref: 2026-01-04
permalink: /2026/01/04/a-height-and-a-color-in-one-variable/
description: "How html and body share one conic gradient, and one variable that holds a length and a color, to draw the January 4, 2026 CSS Battle target."
target: /assets/targets/2026-01-04.png
target_url: https://cssbattle.dev/play/j9uSZ9BT1SQoSv0nT1XH
colors: ["#4c455b", "#f3ead2", "#8ab8b6"]
player: eguiluz
chars: 122
score: 725.05
match: 100
code: |
  <style>*{background:conic-gradient(at 60px var(--y,30ch,#4c455b)75%,#F3EAD2 0)200%32Q/45vw;*{margin:50 60;--y:35vw,#8ab8b6
---

The January 4 target shows a large blue-green rectangle on a dark purple background. Two cream bars stand inside it, and four short cream tabs stick out at the top and at the bottom, in line with the bars. David Eguiluz draws it all with one conic gradient, shared by html and body. A single variable changes both its height and its color from one box to the other.

**Wide view** shows where the first tile of html goes: outside the canvas. **Teaching colors** separate html from body.

{% include animations/2026-01-04.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  background:
    conic-gradient(
      at 60px                /* the center, x */
      var(--y, 30ch, #4c455b)   /* the center, y, and the first color */
      75%,                   /* the first color fills 3/4 of the turn */
      #F3EAD2 0              /* cream for the last quarter */
    )
    200% 32Q                 /* position */
    / 45vw;                  /* tile: 180px wide */
  * {                        /* body */
    margin: 50 60;           /* 280 × 200px, at (60, 50) */
    --y: 35vw, #8ab8b6       /* another height, another color */
```

## How it works

### 1. Two boxes

The `<style>` tag goes in head, and head is not displayed. Only html and body are. The outer `*` matches both, so both get the gradient. The nested `*` needs an element inside another one: it matches body, but not html.

The page has no doctype, so it is in quirks mode. There, `50` and `60` need no unit, and body fills the height that its margins leave. I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300 |
| body | 60 to 340 | 50 to 250 | 280 × 200 |

The background of html covers the whole canvas. The one of body stays in its box, on top.

### 2. A comma in the fallback

`var(--y,30ch,#4c455b)` has two commas. Only the first one separates the name from the fallback. Everything after it is the fallback: `30ch,#4c455b`, comma included.

html has no `--y`, so it takes the fallback. body has its own value, which has a comma too: `35vw,#8ab8b6`. The text goes in the place of `var()`, and the gradient reads this:

- html: `at 60px 30ch,#4c455b 75%,#F3EAD2 0`
- body: `at 60px 35vw,#8ab8b6 75%,#F3EAD2 0`

The end of the center and the first color are next to each other in the code. That is why one variable can hold both.

### 3. Three quarters, then one

A conic gradient turns around its center, clockwise from the top. The first color fills 75% of the turn. The cream starts at `0`, which is less than 75%, so the browser raises it to 75%: the edge is sharp.

The last quarter is at the top left of the center. It is a rectangle, 60px wide and as high as the center:

| | height of the center | cream in the tile |
| --- | --- | --- |
| html | 30ch = 240px | 60 × 240px |
| body | 35vw = 140px | 60 × 140px |

### 4. The tile

`45vw` is 180px, the width of a tile. The height is not given, and a gradient has no size of its own, so the tile is as high as the box: 300px for html, 200px for body.

### 5. 200% to the right

A position in % is a part of the space left beside the tile. At 200%, it is twice that space:

| | space left | tile starts at | copies at |
| --- | --- | --- | --- |
| html | 400 - 180 = 220px | 440 | 260 and 80 |
| body | 280 - 180 = 100px | 60 + 200 = 260 | 80 |

The first tile of html is completely outside the canvas. But a background repeats, every 180px here, and its copies come back into view. In both boxes, a tile starts at x = 80 and another at x = 260. The cream bars go from there to x = 140 and x = 320.

### 6. 32Q down

`32Q` moves the tiles down by 30.24px. The background also repeats upward: above the tile, you see the bottom of another copy, which has no cream. So a strip of plain color stays at the top of each box.

On the target, the cream is here:

| | y |
| --- | --- |
| bars of html | 30 to 270 |
| hidden by body | 50 to 250 |
| what is left of them | 30 to 50, and 250 to 270 |
| bars of body | 80 to 220 |

The four tabs are the ends of html's bars. They are 60 × 20px each. The two bars of body are 60 × 140px.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient for two boxes. With a second gradient for body, `background-image:conic-gradient(at 60px 35vw,#8ab8b6 75%,#F3EAD2 0`, and no variable, the same picture takes 164 characters.
- One variable for two values. With `var(--y,30ch),var(--c,#4c455b)` and `--y:35vw;--c:#8ab8b6`, the same picture takes 135 characters.
- Both values have to change. With the color alone in the variable (117 characters), the bars of body run from the top to the bottom of the rectangle, and 7,320 pixels change. With the height alone (115 characters), body is purple like html, and 39,320 pixels change.
- The fallback saves a declaration. With `--y:30ch,#4c455b;` in the outer rule and `var(--y)`, the same picture takes 126 characters.
- `200%` works for both boxes. With `5em`, which is 80px, the code has the same length. The bars of html stay in place, but those of body move, and 28,200 pixels change.
- `32Q` is needed. Without it (119 characters), the bars start at the top of each box, and 13,680 pixels change.
- Only the width of the tile is given. With `45vw 100%`, the same picture takes 127 characters.
- The `0` of the cream makes the sharp edge. Without it (120 characters), the first color fades into the cream, and 21,630 pixels change. With `75%` in its place, the same picture takes 124 characters.
- `30ch`, `35vw` and `45vw` are each one character shorter than `240px`, `140px` and `180px`, for the same picture. `32Q` is one character shorter than `30px`, and falls 0.24px away from it.
- The rule is nested. With `}*>*{` instead of `;*{`, the same picture takes 124 characters.
- No unit in the margin. With `px`, the same picture takes 126 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 132 characters.

## If you try it at home

In my Chrome (version 159 when this was written), four rows are blended at the ends of the cream bars: y = 30, 80, 220 and 270. `32Q` is not a whole number of pixels, so these rows mix the cream with the color next to it. 480 pixels differ from the target, by 39 levels at most. With `30px` instead of `32Q` (123 characters), no pixel differs.

The page must have no doctype. With one, the picture is only two cream bars, from the top to the bottom of the canvas, and 46,640 pixels change. With `px` in the margin, `height:300px` on html and `height:200px` on body, the picture is the same as mine again. The CSS Battle judge gives the official code a 100% match.

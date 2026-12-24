---
title: "Down, left, up, right: five squares in 111 characters"
ref: 2026-03-15
permalink: /2026/03/15/down-left-up-right/
description: "How four nested boxes with no size, one quarter turn each and two shadows make the March 15, 2026 CSS Battle target: a yellow square between four olive ones."
target: /assets/targets/2026-03-15.png
target_url: https://cssbattle.dev/play/r9NcBBGREPMLI6uilqJN
colors: ["#0b2429", "#f3ac3c", "#998235"]
player: deleted
chars: 111
score: 738.87
match: 100
code: |
  <dl><p><style>*{background:#0B2429;margin:37.5%50%;rotate:90deg;box-shadow:0 0 0 58q#F3AC3C,138q 0 0 5ch#998235
---

The March 15 target shows a large orange-yellow square in the center of a midnight blue canvas. Four smaller olive squares sit around it, and the canvas cuts the top and bottom ones. The solution comes from a player whose account has since been deleted. The code nests four boxes with no size, all in the center. Each one has the same two shadows, and a quarter turn more than the one before. The same olive shadow lands at the bottom, then on the left, at the top and on the right.

Use **Teaching colors** to see which box draws which olive square.

{% include animations/2026-03-15.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>
<style>
* {                        /* html, body, dl and p */
  background: #0B2429;
  margin: 37.5% 50%;       /* html: a 0 × 0 box in the center */
  rotate: 90deg;           /* added to the turn of the parent */
  box-shadow:
    0 0 0 58q #F3AC3C,     /* large yellow square, centered */
    138q 0 0 5ch #998235   /* olive square, moved to the side */
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8, compared with my render of the official code.

### 1. html is only a point

Margins in % are computed from the width of the parent, even the vertical ones. For html, that is the 400px of the canvas:

- `50%` is 200px on the left and 200px on the right. The width left is 400 − 200 − 200 = 0.
- `37.5%` is 150px at the top and 150px at the bottom. CSS Battle pages have no doctype, so they are in quirks mode, where html fills the height of the page. The height left is 300 − 150 − 150 = 0.

html is a 0 × 0 box at (200, 150), the center of the canvas. Its background color still fills the whole canvas.

### 2. Three more boxes on the same point

body, dl and p are nested in html. They have the same margins in %, but their parent is 0px wide: 50% of 0 is 0. I measured their margins: 0px on all sides. All four boxes are 0 × 0 at (200, 150).

### 3. A square from a point

The fourth length of a shadow is its spread: it adds the same size on all sides. Around a point, it makes a square.

- `0 0 0 58q` doesn't move. 1q is a quarter of a millimeter, about 0.945px, so 58q is 54.8px. The yellow square is twice as wide: 109.6px.
- `138q 0 0 5ch` is moved by 130.4px. 1ch is the width of a "0": 8px in my Chrome, with the default 16px font. 5ch is 40px, and the olive square is 80px wide.

There is a gap of 130.4 − 40 − 54.8 = 35.6px between the two squares.

### 4. The turns add up

`rotate` turns a box with its shadows and everything inside it. Each box adds its own quarter turn to the turn of its parent. The offset of the olive shadow is always 138q to the right, but "right" turns with the box.

| Box | Total turn | Olive square | Center |
| --- | --- | --- | --- |
| html | 90° | bottom | (200, 280.4) |
| body | 180° | left | (69.6, 150) |
| dl | 270° | top | (200, 19.6) |
| p | 360° | right | (330.4, 150) |

To check it, I gave a different color to the olive shadow of each box. The four colors are on these four sides.

A box with no size turns around itself, so the four centers stay together.

### 5. Four yellow squares, one visible

Each box also paints its yellow square. A square looks the same after a quarter turn, so the four are exactly on top of each other. With one color per box, only the one from p shows: it is the deepest box, painted last.

### 6. Two squares cut by the canvas

The four olive squares are at the same distance from the center. The canvas is 400px wide, so the left and right ones fit. It is only 300px high: the top and bottom ones go 20.4px past the edge.

## Golf notes

- One olive shadow is enough for four squares. Without the turns and the two tags, all four must be written: `138q 0 0 5ch,-138q 0 0 5ch,0 138q 0 5ch,0-138q 0 5ch`. Even with their color written once, in `color:#998235`, the code takes 138 characters.
- `<dl><p>` adds two boxes in 7 characters. With html and body only, a second olive shadow is needed, `,-138q 0 0 5ch#998235`, and the code takes 125 characters.
- The two tags have to be nested. A `<p>` closes the `<p>` before it: with `<p><p>` (110 characters), both are in body, with the same turn. The right square is missing, and 6,560 pixels change.
- `rotate:90deg` takes 12 characters, plus a semicolon. Without them (98 characters), the four olive squares are all on the right, and 16,240 pixels change.
- The margins have to be in %. With `150px 200px` (114 characters), body, dl and p get these margins too, and 54,738 pixels change.
- One margin is not enough. With `margin:50%` (106 characters), the center goes down to y = 200, and 35,360 pixels change.
- `58q`, `138q` and `5ch` are each one character shorter than `55px`, `130px` and `40px`: 114 characters with pixels.
- A `%` or a unit can touch what follows: `37.5%50%`, `58q#F3AC3C`, `5ch#998235`. With a space in these three places, the code takes 114 characters.
- The end of the code closes everything. With `}</style>`, the same picture takes 120 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 480 pixels differ from the target by more than 8 on a channel. They are all on edges of the olive squares. 138q is 130.4px, so these edges fall between two pixels: 29.6, 109.6, 290.4 and 370.4 across, 59.6 and 240.4 down. Target edges: 30, 110, 290, 370, 60 and 240. With `130px` instead of `138q` (112 characters), none of these 480 pixels is left. With `55px`, `130px` and `40px`, no pixel differs at all. The CSS Battle judge gives the code a 100% match.

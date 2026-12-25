---
title: "A triangle at the foot of every box: a cream column with four arrowheads in 118 characters"
ref: 2025-02-03
permalink: /2025/02/03/a-triangle-at-the-foot-of-every-box/
description: "How html, body and two empty p, with the same border and nothing inside, draw the cream column and the four purple triangles of the February 3, 2025 CSS Battle target."
target: /assets/targets/2025-02-03.png
target_url: https://cssbattle.dev/play/bHKdK1RHDMgFRN3qqNqD
colors: ["#9076d8", "#f5e3b5"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 118
score: 729.91
match: 100
code: |
  <p><p><style>*{background:#9076D8;border:solid 5ch;border-color:#0000#F5E3B5;margin:60 40%0;border-top:0;*{margin:0-40
---

The February 3 target shows a cream column on a purple background. It starts near the top and runs down to the bottom edge. Four purple triangles point up in it: two at the top and two at the bottom. James Whitehead draws it with four boxes that have the same border and no width inside. Each box ends with one triangle, and the four boxes do not end at the same height.

Use **Teaching colors** to tell the four boxes apart.

{% include animations/2025-02-03.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                            /* two empty p, one after the other */
<style>
* {                               /* html, body and the two p */
  background: #9076D8;            /* the canvas, and the triangles */
  border: solid 5ch;              /* 40px in my Chrome */
  border-color: #0000#F5E3B5;     /* bottom see-through, sides cream */
  margin: 60 40%0;                /* html: 80 × 240px */
  border-top: 0;                  /* no top border */
  * {                             /* body and the two p */
    margin: 0-40                  /* back over the borders of the parent */
```

## How it works

### 1. Four boxes

The second `<p>` closes the first one, so the two p follow each other in body. The `<style>` tag ends up in the second one. head and style are not displayed. Four boxes are left: html, body and the two p. The first `*` matches all of them. The nested `*` matches what is inside another element, so all of them except html.

| | x | y | size | its triangle |
| --- | --- | --- | --- | --- |
| html | 160 to 240 | 60 to 300 | 80 × 240px | 260 to 300 |
| body | 160 to 240 | 60 to 260 | 80 × 200px | 220 to 260 |
| first p | 160 to 240 | 60 to 100 | 80 × 40px | 60 to 100 |
| second p | 160 to 240 | 100 to 140 | 80 × 40px | 100 to 140 |

### 2. A box with no width inside

`margin:60 40%0` gives html 60px at the top, 40% on each side and 0 at the bottom. 40% of 400px is 160px, so 400 − 2 × 160 = 80px are left.

`5ch` is five times the width of a 0: 40px in my Chrome. The left and right borders take 2 × 40 = 80px. They touch at x = 200, and the content of html is 0px wide.

For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 60 = 240px.

### 3. The slanted joints

`border-color` has two values: `#0000`, transparent, for the top and the bottom, and cream for the sides. `border-top:0` then removes the top border.

Where two borders meet, the browser cuts the corner along a line that goes from the outer corner to the inner corner. At the bottom left of html, that line goes from (160, 300) to (200, 260). At the bottom right, it goes from (240, 300) to the same point. The bottom border is a triangle, 80px wide and 40px high, and it is see-through.

There is no top border, so the sides are cut straight at the top.

### 4. Back over the parent

body starts in the content of html, which is 0px wide, at x = 200. `margin:0-40` gives it -40px on each side: 0 + 2 × 40 = 80px. It covers the left and right borders of html exactly. The two p do the same in body.

In quirks mode, body fills the content of html too. That content stops above the bottom border of html, so body ends at y = 260, 40px higher than html. Its triangle is 40px higher too.

### 5. A background under the border

Children are painted over their parents. If body had no background, its triangle would show the cream borders of html, and disappear. But the background of a box also goes under its borders. body has its own purple one, and that is what its triangle shows. It is the same for the two p.

The background of html goes to the whole canvas.

### 6. Two p on top, plain cream in the middle

The two p have no content: 0px plus a bottom border of 40px. Each one is only a triangle and its two cream corners. The nested margin is 0 at the top and at the bottom, so there is no gap: the first p starts at y = 60, the second one at y = 100.

Below them, from y = 140 to y = 220, only the left and right borders of body show: 80px of plain cream. The borders of html are behind. They show only at the bottom, from y = 260 to y = 300.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The nested rule only changes the margin. Without it (104 characters), body and the two p keep the margins of html: they go to the right and down, and 13,080 pixels change. With `margin:0` (115 characters), each box starts 40px further to the right than its parent, and 12,240 pixels change.
- The background has to be on the four boxes. With `&{background:#9076D8}` for html only (120 characters), three triangles disappear, and 4,920 pixels change.
- `#0000` is two characters shorter than `#9076D8`. With the purple in its place, the same picture takes 120 characters, or 119 without its `#`.
- `border-top:0` has to come after `border`. Placed before it (118 characters too), or removed (105 characters), each box gets a see-through border at the top, html is 320px high, and 8,320 pixels change.
- `border:solid 5ch` and `border-top:0` are shorter than the three widths in a list. With `border:solid;border-width:0 5ch 5ch`, the same picture takes 124 characters.
- `5ch` is one character shorter than `40px` or `10vw`. Each of these gives the same picture in 119 characters.
- `40%0` needs no space after the `%`. `160 0` gives the same picture in 119 characters.
- The 0 at the end of `margin:60 40%0` sends html down to the bottom edge. Without it (117 characters), html is 180px high, and 4,960 pixels change.
- No space in `#0000#F5E3B5` or in `0-40`. Each of these spaces would cost one character, for the same picture in 119.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 122 characters.
- The second rule is nested. Written after the first one, as `}* *{`, the same picture takes 120 characters.
- One `<p>` is one triangle. With only one (115 characters), the second triangle disappears, and 1,640 pixels change.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 128 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 320 pixels differ from the target. All of them are on the slanted edges of the triangles, 80 for each triangle. On the 160 pixels of the left edges, the target is plain purple where my render is halfway between purple and cream: the gap goes up to 55 levels out of 255. On the 160 pixels of the right edges, it is 1 level. Everything else is identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 42,560 pixels change. Adding `px` is not enough: html is only 160px high and body 120px, and 6,560 pixels change. The CSS Battle judge gives the official code a 100% match.

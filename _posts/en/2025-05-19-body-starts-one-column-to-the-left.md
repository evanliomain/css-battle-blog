---
title: "body starts one column to the left: three two-tone columns in 157 characters"
ref: 2025-05-19
permalink: /2025/05/19/body-starts-one-column-to-the-left/
description: "How one list of four shadows, shared by html and body, draws the three red and purple columns of the May 19, 2025 CSS Battle target and swaps their colors."
target: /assets/targets/2025-05-19.png
target_url: https://cssbattle.dev/play/LJB84A1PFsKAXJbOoO4q
colors: ["#bde4c1", "#4c455b", "#d95f5c"]
player: jrojko
chars: 157
score: 689.58
match: 100
code: |
  <style>*{margin:-60 120-60-120;color:D95F5C;box-shadow:0 25vw,30vw 0#4C455B,60vw 25vw,90vw 0#4C455B}&{margin:15%70%40%40;background:#BDE4C1;border-radius:1in
---

The May 19 target shows three vertical columns on a mint green background. The ones on the left and on the right come from the top: they are dark purple, with a round red end. The one in the center comes from the bottom, with the two colors swapped: it is red, with a round dark purple end. Juraj Rojko gives the same four shadows to html and to body. body starts one column further to the left, and this is what swaps the colors.

Use **Teaching colors** to tell the copies of html from the ones of body, and **Wide view** to see body and the two copies that land outside the canvas.

{% include animations/2025-05-19.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: -60 120-60-120;       /* for body: 80 × 200px, off the canvas */
  color: D95F5C;                /* red, without its # */
  box-shadow:
    0 25vw,                     /* red, 100px down */
    30vw 0#4C455B,              /* purple, 120px to the right */
    60vw 25vw,                  /* red, 240px to the right, 100px down */
    90vw 0#4C455B               /* purple, 360px to the right */
}
& {                             /* html only */
  margin: 15% 70% 40% 40;       /* 60px, 280px, 160px and 40px */
  background: #BDE4C1;          /* goes to the whole canvas */
  border-radius: 1in            /* too much: becomes 40px */
```

## How it works

### 1. Two boxes, one column apart

The browser adds html, head and body, and puts the style tag in head. Neither head nor `<style>` is displayed. Two boxes are left: html and body.

`*` matches both of them. Outside any other rule, `&` matches html. Its rule comes second and wins over the one of `*`, so html gets its own margin.

A margin in % is a share of the width, even at the top and at the bottom. Here, that is 400px: 15% is 60px, 70% is 280px and 40% is 160px. html is 400 − 280 − 40 = 80px wide. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 60 − 160 = 80px.

body keeps `-60 120-60-120`. The 120px on the right and the -120px on the left cancel out: body is 80px wide too, but 120px further to the left. In quirks mode, it fills the height of html, and its negative margins add 60px at the top and at the bottom: 80 + 2 × 60 = 200px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 40 to 120 | 60 to 140 | 80 × 80px |
| body | -80 to 0 | 0 to 200 | 80 × 200px |

body has no background. The one of html goes to the whole canvas. So neither box can be seen, only their shadows.

### 2. Four shadows, every other one lower

The shadows have no blur and no spread. Each one is an exact copy of its box. A `vw` is 1% of the width of the canvas, 4px.

| | right | down | color |
| --- | --- | --- | --- |
| `0 25vw` | 0 | 100px | red |
| `30vw 0#4C455B` | 120px | 0 | dark purple |
| `60vw 25vw` | 240px | 100px | red |
| `90vw 0#4C455B` | 360px | 0 | dark purple |

Two of them have no color. They take the one of the text, `color:D95F5C`.

The copies are 80px wide and 120px apart, which leaves 40px between two columns.

### 3. One column over, the colors swap

html and body throw the same list. But body starts 120px further to the left, which is exactly one step. Its second shadow lands in the column where html puts its first one, and so on:

| Column | from html | from body |
| --- | --- | --- |
| left | 1st, red | 2nd, purple |
| center | 2nd, purple | 3rd, red |
| right | 3rd, red | 4th, purple |

Each column gets one color from html and the other from body, and they swap from one column to the next. Two copies are left over. The fourth one of html starts at x = 400, just past the right edge. The first one of body stays at x = -80 to 0, just past the left edge.

### 4. Only html is round

`border-radius:1in` is in the rule of html, so body keeps its square corners. `1in` is 96px, which is too much for a box of 80px. The browser scales the radius down to 40px, half of the box. html is a disc, and its shadows are discs too.

The shadows of body are painted over the ones of html. In each column, body covers half of the disc and leaves the other half out:

- on the left and on the right, the red disc goes from y = 160 to 240, and the purple copy of body stops at 200;
- in the center, the purple disc goes from y = 60 to 140, and the red copy of body starts at 100.

What sticks out is a half disc 40px high, as wide as the column.

On the target, I measure:

| Column | x | dark purple | red |
| --- | --- | --- | --- |
| left | 40 to 120 | y 0 to 200 | y 200 to 240, round |
| center | 160 to 240 | y 60 to 100, round | y 100 to 300 |
| right | 280 to 360 | y 0 to 200 | y 200 to 240, round |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list feeds two boxes. With `&{` in place of `*{` (157 characters too), body has no more shadows. Three discs are left, and 48,000 pixels change.
- The half discs of html are 7,702 pixels. With `box-shadow:none` in place of `border-radius:1in` (155 characters), they go away, and only the three rectangles of body are left.
- The -120px and the 120px make the shift. With `margin:-60 0` (148 characters), body starts in the same column as html, the colors no longer swap, and 64,722 pixels change.
- The two -60px make body higher. With `margin:0 120 0-120` (154 characters), its copies are 80px squares that no longer touch the discs, and 28,800 pixels change.
- `color` gives the red to two shadows. With `#D95F5C` written in each of them instead, the same picture takes 158 characters.
- In `color`, quirks mode accepts the value without its `#`. With the `#`, the same picture takes 158 characters. In `box-shadow`, the `#` can't go. With a space in its place (157 characters too), the whole declaration is ignored, and only the green is left.
- `25vw` is one character shorter than `100px`, and it is written twice. With `100px`, the same picture takes 159 characters. `120px`, `240px` or `360px` in place of the other values cost one character each.
- `15%70%40%40` needs no spaces: a value can start right after a `%`. With `60 280 160 40`, the same picture takes 159 characters.
- `1in` is one character shorter than `40px`, and the browser brings it down to the right size. With `40px`, the same picture takes 158 characters. With `40` alone (156 characters), the radius is ignored, the ends are square, and 2,322 pixels change.
- The radius has to stay in the rule of html. Written in the one of `*` (157 characters too), it rounds the copies of body as well, and 4,641 pixels change.
- No space before the minus signs, and none before the `#` of the shadows. With the two spaces of the margin, or with the two of the shadows, the same picture takes 159 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the two spaces of the margin of body have to come back too, and the same picture takes 169 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 166 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the straight edges land on the same pixels as in the target. But the target is a JPEG, and no pixel has exactly the same color. The green is (189, 228, 193) in my render, which is `#bde4c1`, and (188, 228, 193) in the target. 96,942 pixels are only one level apart. 1,527 pixels differ by more than 8 levels, and all of them are within 9px of an edge. The largest difference is 114 levels, at (164, 81), on the edge of the round end in the center.

The page must have no doctype. With one, the margins without a unit are ignored, and so is the color without a `#`. html is only 8px high and body has no height. A black bar crosses the green page, and 56,994 pixels change. Adding `px` and the `#` is not enough: neither box has any height, so the shadows have none either, and only the green is left. With heights of 80px and 200px added as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

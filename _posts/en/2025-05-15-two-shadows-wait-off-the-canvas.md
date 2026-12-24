---
title: "Two shadows wait off the canvas: a navy cross in 137 characters"
ref: 2025-05-15
permalink: /2025/05/15/two-shadows-wait-off-the-canvas/
description: "How one list of five shadows, on html then on body with a font 20 times smaller, draws the navy and red cross of the May 15, 2025 CSS Battle target."
target: /assets/targets/2025-05-15.png
target_url: https://cssbattle.dev/play/8TjzzhXBIKN8k7qsUtdn
colors: ["#243d83", "#f4da64", "#d95f5b"]
player: gabriele19
chars: 137
score: 708.39
match: 100
code: |
  <style>*{color:D95F5B;margin:130 90;box-shadow:inset 0 5pc#243D83,0 12em,0 15lh#243D83,0-11q,0 0 0 12em#F4DA64;*{margin:-90 90 0;font:5%a
---

The May 15 target shows a navy cross on a yellow background, with coral red strips. A gap of 10px separates the vertical bar from the two arms. Gabriele writes one list of five shadows and gives it to html and to body. On html, two of these shadows land below the canvas. On body, the font is 20 times smaller, the offsets shrink, and the same two shadows finish the vertical bar.

Use **Wide view** to see the two shadows below the canvas, and **Teaching colors** to see which box paints what.

{% include animations/2025-05-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html, then body */
  color: D95F5B;               /* the color of the shadows without one */
  margin: 130 90;              /* html: 220 × 40px */
  box-shadow:
    inset 0 5pc#243D83,        /* 80px of navy, from the top */
    0 12em,                    /* red: +192px on html, +9.6px on body */
    0 15lh#243D83,             /* navy: below the canvas, then below body */
    0-11q,                     /* red: 10.39px up */
    0 0 0 12em#F4DA64;         /* yellow: +192px, then +9.6px, all around */
  * {                          /* body */
    margin: -90 90 0;          /* 40 × 130px, 90px higher than html */
    font: 5%a                  /* 0.8px: em and lh shrink */
```

## How it works

### 1. Two boxes

The first `*` matches every element, html first. The nested `*` only matches elements inside another one. head and style are not displayed, so it is there for body.

The page has no doctype, so it is in quirks mode. A margin without a unit is in pixels, and a color without its `#` is accepted. html fills the height of the window minus its margins, and body does the same inside html:

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 310 | 130 to 170 | 220 × 40px |
| body | 180 to 220 | 40 to 170 | 40 × 130px |

For body, 220 − 2 × 90 = 40px wide, and 40 + 90 = 130px high. Its bottom edge stays on the one of html.

Neither box has a background. Everything you see is a shadow.

### 2. The same list, two font sizes

`font:5%a` gives body 5% of 16px, so 0.8px. The `a` is the name of a font, which the shorthand requires. The units `em` and `lh` follow the font. The units `pc` and `q` do not. I measured the offsets in my Chrome, for the five shadows in the order of the code:

| | on html | on body |
| --- | --- | --- |
| `inset 0 5pc` | 80px | 80px |
| `0 12em` | 192px | 9.6px |
| `0 15lh` | 270px | 120px (target edge: 90px) |
| `0-11q` | -10.39px | -10.39px |
| `0 0 0 12em` | 192px all around | 9.6px all around |

The third row is the one that my Chrome does not draw like the target. More on that at the end.

### 3. The shadows of html

- `inset 0 5pc#243D83` comes in from the top, over 80px. html is only 40px high, so it is all navy. This is the horizontal bar.
- `0-11q` has no color, so it takes the text color, `D95F5B`. It sticks out by 10.39px above the bar: the red strips of the arms.
- `0 0 0 12em#F4DA64` grows by 192px on each side, from x = -102 to x = 502 and from y = -62 to y = 362. It covers the whole canvas: this is the yellow background.
- `0 12em` starts at 130 + 192 = 322 and `0 15lh` at 130 + 270 = 400. The canvas stops at 300, so these two never show.

### 4. The shadows of body

- The `inset` one stops after 80px, from y = 40 to y = 120. body is 130px high, so 50px are left with nothing in them.
- `0-11q` makes the red strip at the top of the bar.
- `0 12em` goes down by 9.6px: it is the red strip just below body.
- `0 15lh#243D83` is the bottom of the bar. On the target, it stops at y = 260, 90px below body.

An outer shadow is never painted inside its own box. So in the 50px left at the bottom of body, html shows through: 10px of its red strip, then its 40px of navy. This is the center of the cross.

### 5. The gaps are a yellow shadow

The yellow shadow of body only grows by 9.6px. body is painted after html, so this yellow ring goes over the bar of html. It cuts it on both sides of body, and the bar becomes two arms. Everywhere else, it is yellow on yellow.

### 6. The first shadow is on top

In a `box-shadow` list, the first shadow is painted above the others. The red strip below body comes before the navy shadow, so it stays visible. The yellow comes last, so it hides none of the four others.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| arms, red | 90 to 170, 230 to 310 | 120 to 130 |
| arms, navy | 90 to 170, 230 to 310 | 130 to 170 |
| bar, red | 180 to 220 | 30 to 40, 120 to 130, 170 to 180 |
| bar, navy | 180 to 220 | 40 to 120, 130 to 170, 180 to 260 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list serves two boxes, thanks to `em` and `lh`. With `0 10px` in place of `0 12em` (137 characters too), html also gets a red strip under its arms, and 1,678 pixels change.
- With `0 90px` in place of `0 15lh` (137 characters too), html gets a second navy bar, from y = 220 to y = 260. 8,400 pixels change.
- Without `;font:5%a` (128 characters), the yellow shadow of body keeps its 192px and covers the arms. 13,692 pixels change.
- `font:5%a` needs its `a`. With `font:5%` (136 characters), the declaration is dropped, with the same result as no font at all. `font-size:5%` gives the same picture in 141 characters.
- The order costs nothing, but it counts. With the navy `0 15lh` before the red `0 12em`, 400 pixels change: the red strip below body turns navy. With the yellow first, 2,982 pixels change.
- The red is written once, in `color`. Written in the two shadows that use it, with no `color`, the same picture takes 138 characters.
- `color:D95F5B` has no `#`: quirks mode accepts it there. With the `#`, the same picture takes 138 characters. In `box-shadow`, all the colors keep theirs.
- `5pc` is one character shorter than `80px`, for the same picture. `11q` is one shorter than `10px`: 10.39px in place of 10px.
- No space before a `#`, nor between `0` and `-11q`. With a space before the three `#`, the same picture takes 140 characters.
- The margins have no unit. With `px`, the same picture takes 145 characters.
- The second rule is nested. Written after the first one, as `* *{`, the same picture takes 139 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 147 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,772 pixels differ from the target.

- 1,200 of them are at the bottom of the vertical bar. It goes down to y = 290, and the target stops at y = 260. On body, `1lh` is 8px in my Chrome, so `15lh` is 120px. With a line height of 6px (`font:5%/6px a`), these 1,200 pixels match the target.
- The other 572 are on the edges set by `12em` and `11q`: 9.6px and 10.39px, where the target has 10px. With `12.5em` and `10px` as well, no pixel differs.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 58,292 pixels change. The CSS Battle judge gives the official code a 100% match.

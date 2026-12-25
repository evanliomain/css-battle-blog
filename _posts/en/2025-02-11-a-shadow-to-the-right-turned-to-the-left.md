---
title: "A shadow to the right, turned to the left: a two-color H in 107 characters"
ref: 2025-02-11
permalink: /2025/02/11/a-shadow-to-the-right-turned-to-the-left/
description: "How html and body share one list of two shadows, and how scale:-1 turns those of body around, to draw the green and red H of the February 11, 2025 CSS Battle target."
target: /assets/targets/2025-02-11.png
target_url: https://cssbattle.dev/play/xgAQYkNCbN5bBZHz54KA
colors: ["#fbfdb7", "#46ba67", "#d95362"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 107
score: 744.26
match: 100
code: |
  <style>*{margin:0 120;box-shadow:63q 0#D95362,0 0 0 63q#46BA67;*{margin:180 0 0;scale:-1;background:#FBFDB7
---

The February 11 target shows a big H on a pale yellow background. The left post is green at the top and pinkish red at the bottom. The right post is the opposite, and the crossbar is green. James Whitehead gives the same two shadows to html and to body, a red one on the right and a green one all around. Then `scale:-1` turns body around, and its red goes to the left.

Use **Teaching colors** to tell the shadows of html from those of body, and **Wide view** to see what goes past the canvas.

{% include animations/2025-02-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  margin: 0 120;             /* html: 160px wide */
  box-shadow:
    63q 0#D95362,            /* red, 59.53px to the right, on top */
    0 0 0 63q#46BA67;        /* green, 59.53px all around */
  * {                        /* body */
    margin: 180 0 0;         /* 160 × 120px, at the bottom */
    scale: -1;               /* the red goes to the left */
    background: #FBFDB7      /* goes to the whole canvas */
```

## How it works

### 1. Two stars, two boxes

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches both. The second one is nested in it, so it only matches what is inside another element: body here, but not html. It comes later, so its margins replace `0 120` on body. The shadows are not replaced: body keeps them.

| | x | y | size |
| --- | --- | --- | --- |
| html | 120 to 280 | 0 to 480 | 160 × 480px |
| body | 120 to 280 | 180 to 300 | 160 × 120px |

The page has no doctype, so it is in quirks mode, and body fills the height of the window, minus its margin: 300 − 180 = 120px. In my Chrome, html is 480px high: the 300px of the window plus the 180px margin of body. Only the first 300 are in the canvas.

### 2. A red copy over a green spread

A `q` is a quarter of a millimeter, or 0.945px. So `63q` is 59.53px.

`63q 0#D95362` is a copy of the box, moved to the right. `0 0 0 63q#46BA67` does not move, but it grows by 63q on every side. In a list, the first shadow is on top: on the right, the red hides the green.

A shadow is never painted under its own box. So html stays empty in the middle, and this is what its shadows give on the canvas:

| html | x | y |
| --- | --- | --- |
| green | 60.47 to 120 | 0 to 300 |
| red | 280 to 339.53 | 0 to 300 |

### 3. body turns around

`scale:-1` reverses both axes, around the center of body, the point (200, 240). This is the same as a half turn. The box stays in place, but the red copy goes from the right to the left.

The green spread is the same on every side, so the turn does not change it. On the canvas, body gives:

| body | x | y |
| --- | --- | --- |
| green, above | 60.47 to 339.53 | 120.47 to 180 |
| green, on the right | 280 to 339.53 | 180 to 300 |
| red, on the left | 60.47 to 120 | 180 to 300 |

body is painted after html. Its green makes the crossbar and covers the bottom of the red post. Its red covers the bottom of the green post.

### 4. One background, on body

html has no background, so the browser takes the one of body for the whole canvas. It also shows inside html, above the crossbar, and inside body, below it. Neither box has a shadow under it, and the shadows of html do not go there either.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows is enough for the two boxes. With a second list on body, `box-shadow:-63q 0#D95362,0 0 0 63q#46BA67`, in place of `scale:-1`, the code takes 140 characters. The shapes are the same: 360 pixels on the edges change, by 1 out of 255 at most.
- `scale:-1` is a short half turn. With `rotate:180deg`, the same picture takes 112 characters. Reversing only the horizontal axis is enough too, but `scale:-1 1` is longer: 109 characters.
- Without `scale:-1` (98 characters), the right post is red at the bottom too, the left one is all green, and 14,520 pixels change.
- `63q` is one character shorter than `60px`, for 0.47px less. With `60px` twice, the code takes 109 characters. A shadow needs its unit: with `60` (105 characters), both shadows disappear, and 45,600 pixels change.
- The red comes first in the list. With the two shadows swapped (107 characters too), the green hides all the red, and 14,639 pixels change.
- body needs its own margins. Without `margin:180 0 0` (92 characters), it takes the 120px of the first rule on each side, its width falls to 0, and 44,875 pixels change.
- The last `0` of `180 0 0` counts. With `180 0` (105 characters), body also has 180px of margin at the bottom, its height falls to 0, and 20,460 pixels change.
- The nested `*` is shorter than `body`. With `body` in its place, the same picture takes 110 characters.
- The nesting keeps the second rule away from html. With `}` in place of the `;` before the second `*` (107 characters too), html gets its margins as well, and 49,717 pixels change.
- The margins have no unit, thanks to quirks mode. With `px`, the same picture takes 111 characters.
- No space before the `#` of the two shadows. With them, the same picture takes 109 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 117 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 878 pixels differ from the target. They are all in the columns x = 60 and x = 339 and in the row y = 120: the edges made by `63q` stop 0.47px short, and Chrome smooths them. With `60px`, no pixel differs. The page has no text, and nothing depends on the font: with a 60px monospace font on every element, I get the same picture.

The page is 480px high, so it scrolls. If the scroll bar takes some room, 15px in my test, html is only 145px wide, and 12,915 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 60,687 pixels change. Adding `px` is not enough: body no longer fills the height, it is 0px high, and 20,519 pixels change. The CSS Battle judge gives the official code a 100% match.

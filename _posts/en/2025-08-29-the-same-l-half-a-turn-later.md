---
title: "The same L, half a turn later: a frame and two bars in 109 characters"
ref: 2025-08-29
permalink: /2025/08/29/the-same-l-half-a-turn-later/
description: "How html and body, in the same place, draw the August 29, 2025 CSS Battle target with the same two shadows, turned over once by scale:-1."
target: /assets/targets/2025-08-29.png
target_url: https://cssbattle.dev/play/VZPXcTouLP7bfcYAPFGa
colors: ["#7c7565", "#f1e1be"]
player: ludvig
chars: 109
score: 741.54
match: 100
code: |
  <STYLE>*{color:F1E1BE;margin:30 70;box-shadow:138q -15em,inset 90q 79q;*{background:#7C7565;margin:0;scale:-1
---

The August 29 target shows a cream frame around a square, on a gray-brown background. A cream bar leaves the frame at the top right, and another one at the bottom left. Turn the picture by half a turn, and it is the same. Ludvig puts html and body in the same place, with the same two shadows. One makes a bar, the other one makes an L. `scale:-1` turns body over, and its L closes the frame.

Use **Teaching colors** to see which shadows come from html and which from body, and **Wide view** to see the bars outside the canvas: they are large rectangles.

{% include animations/2025-08-29.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {                      /* html, and body too */
  color: F1E1BE;         /* the color of the shadows */
  margin: 30 70;         /* html: 260 × 240px */
  box-shadow:
    138q -15em,          /* outside: a bar at the top right */
    inset 90q 79q;       /* inside: an upside-down L */
  * {                    /* body */
    background: #7C7565; /* goes to the canvas */
    margin: 0;           /* the same box as html */
    scale: -1            /* half a turn, with its shadows */
```

## How it works

### 1. Two boxes in the same place

There is no doctype, so the page is in quirks mode. A margin without a unit is read in px, and html fills the height of the window, minus its margins. html is 400 − 2 × 70 = 260px wide and 300 − 2 × 30 = 240px high.

The second `*` is inside the first one: it matches what is inside html, so body. head and style match too, but they are not displayed. With `margin:0`, body fills html. I measure the same box for both: from x = 70 to x = 330, and from y = 30 to y = 270.

### 2. The background goes to the canvas

html has no background, so the one of body goes to the whole canvas. body does not paint it a second time in its own box. That matters here: body is on top of html, and its background would hide the inner shadow of html. I checked by giving html a green background: the canvas turns green, and body then covers that shadow with its gray-brown.

### 3. The shadow outside

The shadows have no color, so they take the text color, `F1E1BE`. In quirks mode, `color` accepts a hex color without its `#`. There is no blur.

`138q` is 130.39px (a `q` is a quarter of a millimeter) and `-15em` is -240px, with a font of 16px. So the first shadow is a copy of html, 130.39px to the right and 240px higher.

240px is also the height of html. The bottom of the shadow is at 270 − 240 = 30, right where the box starts. Only its last 30px are on the canvas, from x = 200.39 to the right edge: that is the bar.

### 4. The shadow inside

With `inset`, the shadow is painted inside the box. It fills everything, except for a hole as large as the box. The hole moves by `90q 79q`: 85.04px to the right and 74.65px down.

What is left is a strip of 85.04px on the left and one of 74.65px at the top: an upside-down L.

### 5. Half a turn

body has the same box and the same shadows, so without `scale` it would cover html exactly. `scale:-1` flips it from left to right and from top to bottom. That is half a turn around its center, (200, 150), which is also the center of the canvas.

The box stays in the same place, but the shadows change sides:

| shadow | html | body |
| --- | --- | --- |
| outside | bar at the top right | bar at the bottom left |
| inside | L on the left and at the top | L on the right and at the bottom |

The two Ls overlap in two corners, at the top right and at the bottom left. body is painted after html, but the color is the same, so nothing shows. Together, they make a closed frame. In the center, neither box paints anything, and the canvas shows.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| frame | 70 to 330 | 30 to 270 | 260 × 240px |
| square in the center | 155 to 245 | 105 to 195 | 90 × 90px |
| bar, top right | 200 to 400 | 0 to 30 | 200 × 30px |
| bar, bottom left | 0 to 200 | 270 to 300 | 200 × 30px |

In the code, the square is 260 − 2 × 85.04 = 89.92px wide and 240 − 2 × 74.65 = 90.7px high.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `scale:-1` saves a second list of shadows. With `box-shadow:-138q 15em,inset -90q -79q` in its place, the code takes 138 characters, and 195 pixels change by a single level out of 255.
- One box can hold the four shadows. `&{background:#7C7565;color:F1E1BE;margin:30 70;box-shadow:138q -15em,-138q 15em,inset 90q 79q,inset -90q -79q` after the `<STYLE>` takes 116 characters in all, and the same 195 pixels change by a single level. Two boxes are 7 characters shorter.
- Without `scale:-1` (100 characters), body covers html exactly, and half of the drawing is missing: 27,234 pixels change.
- `scale:-1` is shorter than `rotate:180deg`, which gives the same picture in 114 characters.
- The background has to be in the inner rule. In the outer one (109 characters too), html has its own, so body paints its background over the L of html: 21,041 pixels change.
- `margin:0` is needed. Without it (100 characters), body takes the margins `30 70` again. It is only 120 × 180px inside html, and 28,009 pixels change.
- The two shadows share the text color. With `#F1E1BE` written in each of them, and no `color`, the same picture takes 110 characters.
- `F1E1BE` saves the `#`. With it, the same picture takes 110 characters. The background keeps its own: with `7C7565` (108 characters), it is not valid, and the canvas is white.
- `-15em` is one character shorter than `-240px`, which gives the same picture in 110 characters.
- `q` is one character shorter than `px`. With `130px`, `85px` and `75px`, the code takes 112 characters. The edges then fall on whole pixels, and 494 pixels change.
- The margins have no unit. With `30px 70px`, the same picture takes 113 characters.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 111 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 119 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: the cream is `#f1e1bf` instead of `#f1e1be`. So in my Chrome (version 159 when this was written), 71,696 pixels differ, but most of them by a single level out of 255. 499 pixels are more than 10 levels away.

Some of that comes from the edges in `q`, which don't fall on whole pixels. With the px values above, 183 pixels are still more than 10 levels away.

The page must have no doctype. With one, the margins and the color are ignored, html is 0px high, and there are no shapes left: 66,480 pixels change. Adding the `px` and the `#` is not enough, because html is still 0px high. With `height:240px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

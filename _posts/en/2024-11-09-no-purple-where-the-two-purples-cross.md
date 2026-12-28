---
title: "No purple where the two purples cross: three rectangles in 108 characters"
ref: 2024-11-09
permalink: /2024/11/09/no-purple-where-the-two-purples-cross/
description: "How one margin and three shadows, two of them see-through, draw the three rectangles of the November 9, 2024 CSS Battle target."
target: /assets/targets/2024-11-09.png
target_url: https://cssbattle.dev/play/XoIJKqrbMPRkdBbK9NaT
colors: ["#e38f66", "#632f6d", "#aa445f"]
player: beo
chars: 108
score: 742.9
match: 100
code: |
  <style>*{margin:40 60;background:#E38F66;box-shadow:-97q -87q 0 34q#3279,97q 87q 0 34q#3279,0 0 0 9in#AA445F
---

The November 9 target shows an orange rectangle in the center, on a pinkish red background. Behind it, two large purple rectangles fill two opposite corners, at the top left and at the bottom right. Beo draws everything with one margin, one background and three shadows, given to html and to body. The purple is a see-through navy over the red. Two layers of it would be darker, and the two purple rectangles do cross. But they cross under the orange one, exactly where the browser paints no shadow.

Use **Teaching colors** to tell the three shadows apart, and **Wide view** to see how far they go past the canvas.

{% include animations/2024-11-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html, and body too */
  margin: 40 60;               /* html: 280 × 220px, body: 160 × 140px */
  background: #E38F66;         /* orange */
  box-shadow:
    -97q -87q 0 34q#3279,      /* top left, see-through */
    97q 87q 0 34q#3279,        /* bottom right, see-through */
    0 0 0 9in#AA445F           /* all around, opaque */
```

## How it works

### 1. The same margin, twice

The browser adds html, head and body. The `<style>` tag goes in head. head and style are not displayed, so two boxes are left, and `*` matches both.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given, minus their margins:

- html: 400 − 2 × 60 = 280px wide, 300 − 2 × 40 = 220px high;
- body, inside html: 280 − 2 × 60 = 160px wide, 220 − 2 × 40 = 140px high.

| | x | y |
| --- | --- | --- |
| html | 60 to 340 | 40 to 260 |
| body | 120 to 280 | 80 to 220 |

body is the orange rectangle of the target.

### 2. What html paints is covered

html has the same background and the same shadows as body. Its background goes to the whole canvas. Its shadows go around its box.

Then comes body, painted later. Its third shadow, `0 0 0 9in`, has no offset and no blur, only a spread of 9 × 96 = 864px. It is opaque, and it goes much further than the edges of the canvas. It covers everything around body, and body itself is orange.

To check, I gave html a lime background, two cyan shadows and a blue one. No pixel changes. Everything you see comes from body.

### 3. A purple made of navy and red

`#3279` has four digits. It is short for `#33227799`: the navy `#332277`, with an opacity of 153/255, so 60%. The rest lets the red `#AA445F` through:

- red: 0.6 × 51 + 0.4 × 170 = 98.6;
- green: 0.6 × 34 + 0.4 × 68 = 47.6;
- blue: 0.6 × 119 + 0.4 × 95 = 109.4.

In my render, the purple is `#632f6d`. On the target, it is `#62306d`.

The first shadow of a list is painted on top. So the red has to come last, under the two others.

### 4. Two edges to reach

Each purple shadow is a copy of body, moved, then made larger on each side by its spread. `1q` is a quarter of a millimeter, about 0.945px. The spread takes back a part of the offset, so an edge moves by the difference:

- across: 97q − 34q = 63q, so 59.53px;
- down: 87q − 34q = 53q, so 50.08px.

| | computed | on the target |
| --- | --- | --- |
| top left purple, right edge | x = 280 − 59.53 = 220.47 | x = 220 |
| top left purple, bottom edge | y = 220 − 50.08 = 169.92 | y = 170 |
| bottom right purple, left edge | x = 120 + 59.53 = 179.53 | x = 180 |
| bottom right purple, top edge | y = 80 + 50.08 = 130.08 | y = 130 |

On the other sides, the offset and the spread add up: 97q + 34q = 131q, or 123.78px. body is 120px away from the left and right edges of the canvas, so the purple goes 3.78px past them. At the top and at the bottom, it goes 34.33px past.

### 5. Where the two purples cross

The two copies share a rectangle in the center: from x = 179.53 to x = 220.47, and from y = 130.08 to y = 169.92. That is about 40 × 40px, with two layers of see-through navy.

This rectangle is inside body, and a box never paints its outer shadows under itself. To check, I made body see-through and html cyan. The rectangle in the middle turns plain cyan, all 22,400 pixels of it, with no trace of purple.

To see what the crossing would look like, I tried a smaller box, 40 × 20px, with a larger spread that keeps the edges of the shadows in place. The crossing then sticks out around the box, and it is `#462672`, darker than the rest.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `*` applies the margin twice, so its numbers are smaller. With only html, `&{margin:80 120`, the same picture takes 109 characters.
- `#3279` is two characters shorter than a six-digit color, and it is there twice. With the opaque `#632F6D`, the same picture takes 112 characters.
- I computed the result of all the four-digit colors over the red. `#3279` is the closest to the purple of the target: it is at most 0.6 levels away in each channel, and the next one, `#2278`, is 1.9 levels away.
- The order of the two purples doesn't matter, as their crossing isn't painted. With the second one first (108 characters too), I get the same picture. The red has to be last: written first (108 characters too), it hides both purples, and 56,960 pixels change.
- Several sets of numbers work. The two differences have to stay at 63q and 53q. From `95q 85q 0 32q` to `99q 89q 0 36q`, the same picture takes 108 characters. With `94q 84q 0 31q`, the shadows stop 1.89px before the edges of the canvas, and 680 pixels change. With `100q 90q 0 37q`, the same picture takes 110 characters.
- Without the spread, `-97q -87q#3279,97q 87q#3279` (96 characters), the purple copies stay as small as body, and 21,146 pixels change.
- `97q`, `87q` and `34q` are each one character shorter than `92px`, `82px` and `32px`. With the px, the code takes 114 characters. The edges fall on whole pixels, and 400 pixels change, all along these edges.
- `9in` is more than enough: `2in` gives the same picture, in 108 characters too. With `1in`, the red of body stops 24px before the left and right edges of the canvas. The purple shadows of html show there, and 10,080 pixels change. With `120px`, just enough, the same picture takes 110 characters.
- Without the red shadow (91 characters), the background is orange, the purple changes too, and 97,600 pixels change.
- The background stays in the shared rule. With `}&{background:#E38F66` for html only, the same picture takes 110 characters.
- The space in `-97q -87q` has to stay. Without it (107 characters), the browser ignores the whole list, and the canvas is all orange. The same happens without the `#` of the two `3279` (106 characters).
- No space before the `#` of the shadows. With the three spaces, the same picture takes 111 characters.
- The margins have no unit. With `px`, the same picture takes 112 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 117 characters.

## If you try it at home

The target is a JPEG image, and its colors vary a little near the edges. Its flat colors are `#e28f65`, `#62306d` and `#ab445f`. In my Chrome (version 159 when this was written), I get `#e38f66`, `#632f6d` and `#aa445f`: one level apart per channel at most.

159 pixels differ by more than 21 levels out of 255. They are all in the columns x = 179 and x = 220, where the purple ends halfway through a pixel. With `92px`, `82px` and `32px`, and with the three colors of the target, 4,448 pixels still differ, by 21 levels at most. They are all within 6px of an edge. The animation shows the shapes where the target has them.

The page must have no doctype. With one, the margins without a unit are ignored, and 83,082 pixels change. Adding `px` is not enough: html is only 40px high, body 0px, and 65,271 pixels change. With `height:220px` on html and `height:140px` on body as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

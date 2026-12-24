---
title: "html is a hole, body is a box: a four-lobed shape in 134 characters"
ref: 2025-06-23
permalink: /2025/06/23/html-is-a-hole-body-is-a-box/
description: "How one huge shadow with a hole, and body on top of it, draw the four-lobed shape and the red disc of the June 23, 2025 CSS Battle target."
target: /assets/targets/2025-06-23.png
target_url: https://cssbattle.dev/play/xOUPIcxfaYWRfFkJZbrd
colors: ["#5a9f48", "#fade8b", "#d24444"]
player: jrojko
chars: 134
score: 711.53
match: 100
code: |
  <style>*{margin:20-20;background:radial-gradient(1q,#D24444 32q,#FADE8B);border-radius:32q}&{margin:70 140;box-shadow:0 0 0 9in#5A9F48
---

The June 23 target shows a pale yellow shape on a green background. It has four rounded lobes, one on each side, and a red disc in its center. Juraj Rojko draws it with html and body only. html gives a tall shape, body a wide one, and both share the same background and the same round corners. The green is a huge shadow around html. html itself is a hole in this shadow, and the page shows through it.

Use **Teaching colors** to tell the page, body and the shadow apart. **Wide view** shows the shadow going past the canvas.

{% include animations/2025-06-23.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 20-20;                /* only body keeps it: 160 × 120px */
  background: radial-gradient(
    1q,                         /* a circle, less than 1px */
    #D24444 32q,                /* red up to 30.24px */
    #FADE8B                     /* then yellow at once */
  );
  border-radius: 32q            /* 30.24px */
}
& {                             /* html */
  margin: 70 140;               /* 120 × 160px */
  box-shadow: 0 0 0 9in#5A9F48  /* 864px of green on each side */
```

## How it works

### 1. Two boxes that cross

The browser adds html, head and body. head and style are not displayed, so two boxes are left. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins, and body fills html, minus its own margins.

`*` matches every element, and `&` matches html. For html, the two rules have the same weight, so the last one wins: `70 140`. body only gets `20-20`, that is 20px at the top and bottom and -20px on the sides.

- html: 400 − 2 × 140 = 120px wide, 300 − 2 × 70 = 160px high;
- body: 120 + 2 × 20 = 160px wide, 160 − 2 × 20 = 120px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 140 to 260 | 70 to 230 | 120 × 160px |
| body | 120 to 280 | 90 to 210 | 160 × 120px |

Both have the same center, (200, 150). html sticks out by 20px at the top and bottom, body by 20px on the left and right. `border-radius:32q` rounds their eight corners. `1q` is a quarter of a millimeter, 0.945px, so the radius is 30.24px. That makes the four lobes.

### 2. A gradient with a sharp edge

When the size of a radial gradient is a single length, the gradient is a circle. Here, its radius is only `1q`.

The red has its stop at `32q`, far outside this circle. The yellow has no position. As the last color, it goes to the end of the gradient, at `1q`. But a stop can't come before the previous one, so it is moved to `32q` too. Red and yellow change at the same place: the result is a red disc with a sharp edge, 30.24px in radius, and yellow all around.

### 3. The background of html goes to the page

A background on html is not painted in its box. It goes to the whole canvas. It keeps the size and the position of html, so it repeats: one tile of 120 × 160px after another.

Without the shadow, this shows. The canvas is yellow, with a red disc every 120px across and every 160px down. The centers are at x = 80, 200 and 320, and at y = -10, 150 and 310. The top and bottom rows are cut by the edges of the canvas.

### 4. A shadow with a hole

`box-shadow:0 0 0 9in` has no offset and no blur. It only has a spread: 9 × 96 = 864px on each side of html. That covers the canvas and all the extra discs.

A shadow outside a box is never painted under the box itself. So there is a hole in the green, 120 × 160px, with the round corners of html. The yellow seen there is the page.

### 5. body on top

body is inside html, so it is painted after the shadow of html. It covers the green over 20px on the left and right: these are the two side lobes. Without body, they disappear, and 4,163 pixels change.

The red disc is there twice, at the same place: once on the page, in the hole, and once on body. The one of body covers the other. With a plain yellow background on html, no pixel changes. With a plain yellow background on body, the disc is gone.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| whole shape | 120 to 280 | 70 to 230 | 160 × 160px |
| red disc | 170 to 230 | 120 to 180 | 60 × 60px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The background and the corners are written once, in `*`. With the two boxes in separate rules, `&{` and a nested `*{`, the same picture takes 203 characters.
- `&` has to come after `*`. In the other order (134 characters too), html also gets `20-20`. It is 440px wide, and 81,733 pixels change.
- The shadow is only on html. Moved into `*` (134 characters too), body has one as well. It covers the top and bottom lobes, and 4,243 pixels change.
- `1q` makes the gradient a circle, and pushes the yellow against the red. Without it (131 characters), the gradient is an ellipse and the colors blend: 20,432 pixels change. With `#FADE8B 0` instead of `1q` (133 characters), the edge is sharp, but the disc is still an ellipse, and 724 pixels change. `circle` and `#FADE8B 0` give the same picture in 140 characters.
- The red needs its `32q`. Without it (130 characters), the gradient ends at `1q`, and all 2,876 red pixels turn yellow.
- `32q` is one character shorter than `30px`, and it is there twice. With `30px`, the code takes 136 characters. The disc and the corners are 0.24px smaller, and 425 pixels change, on the edges only.
- `9in` is a big length in three characters. With `300px`, the same picture takes 136 characters. `1in` is as short, but it is only 96px: the green stops before the edges of the canvas, and 29,337 pixels change.
- A shadow needs a unit, even in quirks mode. With `999` (134 characters too), the whole `box-shadow` is ignored, and 97,745 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 143 characters. That includes a space: in `20px-20px`, the minus sign would be part of the unit.
- No space in `20-20`, and none before the `#` of the shadow. Each of these spaces gives the same picture in 135 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 143 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is `#5a9e47`, not `#5a9f48`. To compare, I give each pixel to the closest of the three colors. In my Chrome (version 159 when this was written), 127 pixels then differ from the target. All of them are on the edge of the disc or on the round corners, less than 0.6px away from the curve. The straight edges are at the same place.

The page must have no doctype. With one, the margins without a unit are ignored. html is a strip 8px high at the top of the canvas, and 25,825 pixels change. Adding `px` is not enough: html is only 20px high, body has no height, and 22,163 pixels change. The CSS Battle judge gives the official code a 100% match.

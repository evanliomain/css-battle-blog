---
title: "The background is a disc too: five discs in 130 characters"
ref: 2025-05-29
permalink: /2025/05/29/the-background-is-a-disc-too/
description: "How an empty html and five shadows, the last one a huge orange disc, draw the five discs of the May 29, 2025 CSS Battle target."
target: /assets/targets/2025-05-29.png
target_url: https://cssbattle.dev/play/8XWCV8kX9OqJVQsjbuQh
colors: ["#f58220", "#282828", "#ffffff"]
player: velmurugan
chars: 130
score: 715.87
match: 100
code: |
  <style>&{color:282828;box-shadow:0 169q,212q 85q 0-21q,423q 0,423q 169q#fff,0 0 0 4in#F58220;border-radius:50%;margin:10 85%170-60
---

The May 29, 2025 target shows five discs on an orange background. A small dark one is in the center. The four others are bigger, and the left and right edges of the canvas cut them in half: white and dark at the top, dark and white at the bottom. Velmurugan Sivaprakasam draws everything with html and its shadows. html is the white disc at the top left, and it is empty. Four shadows make the other discs. The fifth one is a huge orange disc that serves as the background.

Use **Teaching colors** to tell html and its five shadows apart, and **Wide view** to see the other half of the discs and the edge of the orange one.

{% include animations/2025-05-29.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                         /* html, the only box that draws */
  color: 282828;            /* the color of shadows 1, 2 and 3 */
  box-shadow:
    0 169q,                 /* 1. bottom left, dark */
    212q 85q 0-21q,         /* 2. center, dark, smaller */
    423q 0,                 /* 3. top right, dark */
    423q 169q#fff,          /* 4. bottom right, white */
    0 0 0 4in#F58220;       /* 5. the orange, under the others */
  border-radius: 50%;       /* a disc, and its shadows too */
  margin: 10 85%170-60      /* 120 × 120px, half off canvas */
```

## How it works

### 1. A box of 120px, half off canvas

Outside any other rule, `&` matches html. The four margins are 10 at the top, 85% on the right, 170 at the bottom and -60 on the left.

- 85% of the 400px of the canvas is 340px. The width is 400 − 340 + 60 = 120px.
- The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 10 − 170 = 120px.

html goes from x = -60 to x = 60, and from y = 10 to y = 130. `border-radius:50%` turns this square into a disc with a radius of 60px. Its center is on the left edge of the canvas, at (0, 70).

### 2. The first disc is white because it is empty

html has no background. An outer shadow is never painted under its own box, even when the box is transparent. So nothing covers the canvas there, and the canvas is white by default.

I checked it with a `background:#0f0` on html. This background goes to the whole canvas, and the disc at the top left turns green.

### 3. Four copies

A shadow has the shape of its box. 1q is a quarter of a millimeter, about 0.945px.

| | code | offset | color |
| --- | --- | --- | --- |
| bottom left | `0 169q` | 0, 159.7px | `#282828` |
| center | `212q 85q 0-21q` | 200.3px, 80.3px | `#282828` |
| top right | `423q 0` | 399.7px, 0 | `#282828` |
| bottom right | `423q 169q#fff` | 399.7px, 159.7px | white |

Three of them have no color of their own. A shadow then takes the text color of its box, and `color:282828` sets it. The page has no text: this color is only there for the shadows.

### 4. A smaller copy for the center

In `212q 85q 0-21q`, the third value is the blur, 0, and the fourth one is the spread. It is negative: the shadow loses 21q, or 19.8px, on every side. The disc goes from 120px to 80.3px. On the target, it is 80px wide.

### 5. The background is a fifth shadow

`0 0 0 4in#F58220` does not move and has no blur. It has a spread of 4in, or 384px. The disc grows from a radius of 60px to a radius of 60 + 384 = 444px, still around (0, 70).

The first shadow of a list is on top, the last one is at the bottom. The orange is the last one, so the four other discs stay visible. It does not cover the first disc either, since that one is html itself.

This orange is really a disc, not a full background. The bottom right corner of the canvas is √(400² + 230²) ≈ 461px away from its center, so 17px too far. In my Chrome, that corner stays white.

On the target, I measure:

| | center | size |
| --- | --- | --- |
| white, top left | (0, 70) | 120px |
| dark, bottom left | (0, 230) | 120px |
| dark, center | (200, 150) | 80px |
| dark, top right | (400, 70) | 120px |
| white, bottom right | (400, 230) | 120px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One color for three shadows. With `#282828` written on each of them and no more `color`, the same picture takes 138 characters.
- `color:282828` has no `#`: quirks mode accepts that for `color`. With the `#`, the same picture takes 131 characters.
- It does not work in `box-shadow`. With `169q fff` in place of `169q#fff` (130 characters too), the whole list is dropped and the page is white.
- The empty disc gives its white for free. With `background:#F58220` for the orange, this disc turns orange too. It then needs a white inner shadow, `inset 9in 0#fff`, in place of the orange one, and the code takes 148 characters.
- The orange has to be the last shadow. Placed first (130 characters too), it hides the four others, and 22,366 pixels change.
- Without the spread `0-21q` (124 characters), the center disc is 120px wide like the others, and 6,621 pixels change.
- Without `border-radius` (112 characters), html and its shadows are squares, and 8,774 pixels change.
- The margins set the size and the position at once. With `margin:10-60;width:120;height:120`, the same picture takes 144 characters.
- `85%` is as long as `340`, but it needs no space after it. With `340 170`, the same picture takes 131 characters.
- `170-60` and `0-21q` have no space before the minus sign. With a space in `170 -60`, and one after `85%`, the same picture takes 132 characters. With a space in `0 -21q`, it takes 131.
- `q` is one letter shorter than `px`. With 160px, 200px, 80px, 20px and 400px in the four small shadows, the code takes 137 characters.
- The margins have no unit: quirks mode reads them as pixels. With `10px 85%170px -60px`, the same picture takes 137 characters. The space before `-60px` is needed there.
- `50%` is one character shorter than `60px`, for the same picture.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 139 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,414 pixels differ from the target:

- The bottom right corner is white in my render and orange on the target. With `5in` in place of `4in` (130 characters too), this corner is orange, and 1,232 pixels still differ.
- Those 1,232 pixels are all along the edges of the five discs, less than 1.2px away from them.

The page must have no doctype. With one, the color without a `#` and the margins without a unit are ignored, and 33,481 pixels change. Adding the `#` and `px` is not enough: html no longer fills the height, it is only 8px high, and 27,582 pixels change. The CSS Battle judge gives the official code a 100% match.

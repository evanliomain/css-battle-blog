---
title: "html stays below the canvas: a gray block with two dark corners in 99 characters"
ref: 2025-02-18
permalink: /2025/02/18/html-stays-below-the-canvas/
description: "How four shadows of a box parked below the canvas draw the whole February 18, 2025 CSS Battle target, background included."
target: /assets/targets/2025-02-18.png
target_url: https://cssbattle.dev/play/oUZysuJBIGYxun0huU3N
colors: ["#46ba67", "#d9d9d9", "#343d42"]
player: eguiluz
chars: 99
score: 755.69
match: 100
code: |
  <style>&{color:D9D9D9;box-shadow:0-52vw,0-92vw 0-5pc,0-3in#343d42,0 0 0 9in#46ba67;margin:97%50-328
---

The February 18 target shows a big light gray block on a bright green background. It goes down to the bottom edge, and each of its two top corners is a dark square. David Eguiluz draws all of it with the shadows of a single box, html. The box itself is below the canvas, where nobody sees it. Its four shadows do all the work, even the green background.

Use **Wide view** to see where html is, and **Teaching colors** to tell the four shadows apart.

{% include animations/2025-02-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  color: D9D9D9;                /* the gray of shadows 1 and 2 */
  box-shadow:
    0-52vw,                     /* 1. the big gray block, 208px up */
    0-92vw 0-5pc,               /* 2. the gray between the squares */
    0-3in#343d42,               /* 3. the dark squares, 288px up */
    0 0 0 9in#46ba67;           /* 4. the green background */
  margin: 97%50-328             /* html: 300 × 240px, from y = 388 */
```

## How it works

### 1. One box, below the canvas

The code only has a `<style>` tag, with a single rule. Outside any other rule, `&` matches html. The browser also adds a body, but it is empty and see-through.

`margin:97%50-328` has three values: the top, the sides, the bottom.

- Top: a percentage in a margin is counted on the width, even at the top. 97% of 400px is 388px. The canvas is 300px high, so html starts 88px below it.
- Sides: 400 − 2 × 50 = 300px wide.
- Bottom: the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 388 + 328 = 240px.

html goes from x = 50 to x = 350, and from y = 388 to y = 628. It has no background.

### 2. Four copies of the box

A shadow without blur is a sharp copy of its box. The first two numbers move it, the third one is the blur, and the fourth one, the spread, makes it grow or shrink.

| shadow | moves up by | spread | x | y |
| --- | --- | --- | --- | --- |
| 1, gray | `52vw` = 208px | none | 50 to 350 | 180 to 420 |
| 2, gray | `92vw` = 368px | `-5pc` = -80px | 130 to 270 | 100 to 180 |
| 3, dark | `3in` = 288px | none | 50 to 350 | 100 to 340 |
| 4, green | 0 | `9in` = 864px | -814 to 1214 | -476 to 1492 |

`vw` is 1% of the width of the canvas, so 4px. A `pc` is 16px, and an `in` is 96px.

The first two shadows have no color. They take the one of the text, `color`. `D9D9D9` has no `#`: quirks mode accepts it.

### 3. The spread moves the top edge too

The second shadow goes up by 368px, so it should start at y = 388 − 368 = 20. But the spread takes 80px off every side, the top included: 20 + 80 = 100. This is the top of the two squares.

The size shrinks twice, once per side: 300 − 2 × 80 = 140px wide, and 240 − 2 × 80 = 80px high.

### 4. The first shadow is on top

In a list of shadows, the first one is painted over the others. So the picture is built from the end of the list:

- the green covers the whole canvas;
- the dark copy goes over it, from y = 100;
- the small gray copy covers the middle of the dark one;
- the big gray copy hides everything below y = 180.

All that is left of the dark copy is its two top corners, 80 × 80px each. These are the squares. The two gray copies have the same color and touch at y = 180, so they look like a single block.

With the dark shadow in second place, it hides the small gray copy, and 11,200 pixels change: 140 × 80.

### 5. Why html is out of the canvas

An outer shadow is never painted under its own box, even when the box is see-through. So there is a hole in all four shadows, right where html is.

I tried with html at y = 180, with the same size, and offsets that put the shadows in the same places. The bottom of the gray block is then right under html. The white page shows there, over 300 × 120px, and 36,000 pixels change.

### 6. Why -328

The bottom margin sets the height of html, and the height of the second shadow follows. That shadow starts at y = 100, and it has to go down to y = 180, where the big block starts. It needs 80px, so html needs 80 + 2 × 80 = 240px.

With `-327`, it is 1px short, and a dark line shows over 140 pixels. With `-329` or even `-999`, the second shadow goes lower, but the first one is in front, in the same gray. No pixel changes.

### 7. Against the target

| | x | y |
| --- | --- | --- |
| dark squares | 50 to 130, 270 to 350 | 100 to 180 |
| gray between them | 130 to 270 | 100 to 180 |
| big gray block | 50 to 350 | 180 to 300 |

All these edges fall on whole pixels, and the three colors are the ones of the code. In my Chrome, no pixel differs from the target.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gray is written once, in `color`. Written in the two shadows instead, the same picture takes 100 characters.
- `D9D9D9` works without its `#`. With it, the same picture takes 100 characters.
- The green is a shadow, not a background. With `background:#46ba67` instead of the last shadow, the same picture takes 101 characters.
- `9in` is more than enough. With `4in` (99 characters too), the green stops 4px below the top edge, and 1,600 pixels change.
- The 88px between the canvas and html let the dark shadow use `3in`. With html right below the canvas, `margin:75%50-240`, the three offsets become `30vw`, `70vw` and `50vw`, and the same picture takes 100 characters.
- `3in` is two characters shorter than `288px`, and so is `9in` next to `864px`. `52vw`, `92vw` and `5pc` each save one character over `208px`, `368px` and `80px`. With pixels everywhere in the shadows, the same picture takes 106 characters.
- The minus signs need no space before them. The `%` ends a number too, and a `#` can touch the unit before it. With a space in each of these places, the same picture takes 107 characters.
- `388` is as long as `97%`, but it needs a space before the 50. With it, the same picture takes 100 characters.
- The blur of the second shadow has to be written, even at 0. With `0-92vw-5pc` (97 characters), `-5pc` is read as the blur, which can't be negative. The whole list is dropped, and the page stays white.
- Without the bottom margin (95 characters), html is only 8px high. Two thin bars are left, one dark and one gray, and 56,320 pixels change.
- `&` is three characters shorter than `html`. `*{` has the same length as `&{`, but body gets the shadows too: its green covers the rest of the picture, and 60,000 pixels change.
- The margins have no unit. With `px`, the same picture takes 104 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 108 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target, pixel for pixel.

html ends at y = 628, so the page can scroll down. My render hides the scrollbars. With a 15px scrollbar on the right, html is only 285px wide and starts higher, at y = 373.4: the shapes move, and 14,925 pixels change.

The page must have no doctype. With one, the margins and the color without a `#` are ignored, and 63,200 pixels change. Adding `px` and the `#` is not enough: html no longer fills the height, it is only 8px high, and 56,320 pixels change. With `height:240px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

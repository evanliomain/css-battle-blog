---
title: "Everything starts 2px too far left: three pins in 126 characters"
ref: 2025-10-01
permalink: /2025/10/01/everything-starts-2px-too-far-left/
description: "How html, body and one shared list of three shadows draw the three pins of the October 1, 2025 CSS Battle target."
target: /assets/targets/2025-10-01.png
target_url: https://cssbattle.dev/play/knbARQUoiEOEPbK7iRKa
colors: ["#3f4869", "#e25c57"]
player: gunnar
chars: 126
score: 720.37
match: 100
code: |
  <style>*{background:#3F4869;color:E25C57;margin:-75%382 0-2;box-shadow:7em 0,288q 0,2in 75vw;*{margin:250-40;border-radius:9in
---

The October 1 target shows three vertical coral stems on a dark slate blue background, like pins. The two outer ones have their head at the top, the middle one has it at the bottom. The edge of the canvas cuts each head in half. Gunnar Bittersmann uses only html and body, and neither of them shows. What shows is their shadows: html makes the stems, body makes the heads, and both have the same list of three shadows.

Use **Wide view** to see the two boxes and the parts of the shadows that go past the canvas, and **Teaching colors** to tell html from body.

{% include animations/2025-10-01.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body for the rest */
  background: #3F4869;          /* the canvas */
  color: E25C57;                /* the color of the shadows */
  margin: -75% 382 0 -2;        /* html: 20 × 600px */
  box-shadow:
    7em 0,                      /* 112px to the right */
    288q 0,                     /* 272.1px to the right */
    2in 75vw;                   /* 192px to the right, 300px down */
  * {                           /* body */
    margin: 250 -40;            /* 100 × 100px */
    border-radius: 9in          /* a disc */
```

## How it works

### 1. html is a thin strip

The four values of `margin` are top, right, bottom and left. On the sides, 400 − 382 + 2 = 20px are left for html. It starts at x = -2.

A margin in % is counted on the width of the page, even at the top. So `-75%` is -300px, and html starts 300px above the canvas. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 + 300 = 600px.

| | x | y | size |
| --- | --- | --- | --- |
| html | -2 to 18 | -300 to 300 | 20 × 600px |
| body | -42 to 58 | -50 to 50 | 100 × 100px |

### 2. Three shadows, three stems

A shadow with no blur and no spread is a copy of the box, moved somewhere else. The list has three:

| | shift | stem (x) | stem (y) |
| --- | --- | --- | --- |
| `7em 0` | 112px | 110 to 130 | -300 to 300 |
| `288q 0` | 272.1px | 270.1 to 290.1 | -300 to 300 |
| `2in 75vw` | 192px, 300px down | 190 to 210 | 0 to 600 |

The three shifts are all about 2px too long for the target. The left margin of -2px takes them back.

### 3. body is a disc

The inner `*` reaches body, which gets margins of its own. On the sides, -40px make it wider than html: 20 + 2 × 40 = 100px. In quirks mode, body fills the height of html, minus its margins: 600 − 2 × 250 = 100px.

`border-radius:9in` is far more than what is needed for a disc. The browser scales it down to half of the box, 50px. The center of body is at x = 8, like the one of html, and at y = 0, right on the top edge of the canvas.

### 4. The same shadows make the heads

The outer `*` matches body too, so body has the same three shadows. Both boxes share the same vertical axis, so each disc lands in the middle of a stem.

- The first two discs stay at the height of body, around y = 0. Only their lower half is in the canvas.
- The third one goes down by 300px, around y = 300. Only its upper half is in the canvas.

`75vw` does two jobs. It makes the middle stem start at the top edge of the canvas and fill its height. And it moves the head of that stem from the top edge to the bottom edge.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| outer stems | 110 to 130, 270 to 290 | 50 to 300 | 20 × 250px each |
| middle stem | 190 to 210 | 0 to 250 | 20 × 250px |
| outer heads | 70 to 170, 230 to 330 | 0 to 50 | 100 × 50px each |
| middle head | 150 to 250 | 250 to 300 | 100 × 50px |

### 5. Where the colors go

A shadow without a color takes the color of the text. There is no text here: `color` is only there for the shadows.

The background of html goes to the whole canvas. body has the same blue, so its own disc does not show in the top left corner.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The -2px on the left allow short lengths. With html at x = 0, `margin:-75%380 0 0` and `110px 0,270px 0,190px 75vw`, the code takes 131 characters. With that margin and the official shadows (126 characters too), everything moves 2px to the right, and 4,806 pixels change.
- The color is written once. With `#E25C57` in each of the three shadows and no `color`, the same picture takes 134 characters. With no color at all (113 characters), the shadows are black, and 27,274 pixels change.
- `E25C57` has no `#`: quirks mode accepts it in `color`. With the `#`, the same picture takes 127 characters.
- It does not work in the `background` shorthand. With `background:3F4869` (125 characters), the canvas is white, and 93,722 pixels change. `background-color:3F4869` works, but the same picture then takes 131 characters.
- After a `%`, no space is needed, and none before a minus sign: `-75%382 0-2`, `250-40`. With `-300 382`, the same picture takes 127 characters. With the three spaces, it takes 129.
- `75vw` is one character shorter than `300px`: the same picture takes 127 characters with it. The unit has to stay. Quirks mode does not accept `300` in a shadow (125 characters): the whole list is dropped, and the page is plain blue.
- `7em` and `2in` are two characters shorter than `112px` and `192px`. Each of these gives the same picture in 128 characters.
- With `2in 0` as the third shadow (123 characters), the middle pin has its head at the top, like the two others. 5,243 pixels change.
- With `&` in place of the first `*` (126 characters too), body has no shadows. Only the stems are left, and 9,216 pixels change.
- Without `margin:250-40` (112 characters), body takes the margins of html. It has no width, so the heads are gone, and the same 9,216 pixels change.
- Without the radius (108 characters), the heads are square, and 3,667 pixels change.
- The two rules are nested. Side by side, with `}* *{`, the same picture takes 128 characters. With `}body{`, it takes 129.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 135 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,145 pixels differ from the target:

- 500 are on the two sides of the right stem, one column of pixels on each side. `288q` is 272.13px, not 272. With `272px`, these 500 pixels are identical to the target.
- 550 are on the edges of the three heads, less than 1px away from the circle.
- 95 are in the top left corner, on the edge of the hidden disc of body. They are off by a single level out of 255. With a see-through body, they are identical to the target.

The page must have no doctype. With one, the margins without a unit are ignored, and so is the color without a `#`. The page is plain blue, and 27,369 pixels change. Adding `px` and the `#` is not enough: html is only 250px high and body has no height. Only the middle stem is left, with no head, and 22,369 pixels change. The CSS Battle judge gives the official code a 100% match.

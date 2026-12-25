---
title: "Up and down become left and right: eight bars in 113 characters"
ref: 2024-12-25
permalink: /2024/12/25/up-and-down-become-left-and-right/
description: "How html and body, two boxes of the same size, share four vertical shadows, and how a quarter turn makes them the eight bars of the December 25, 2024 CSS Battle target."
target: /assets/targets/2024-12-25.png
target_url: https://cssbattle.dev/play/A4yjOtRPOfmCTIEcmnxH
colors: ["#d96c7b", "#ffffff"]
player: evanliomain
chars: 113
score: 736.25
match: 100
code: |
  <style>*{background:#d96c7b;color:fff;margin:135 155;box-shadow:0-74q,0-29mm,0 74q,0 29mm;*{margin:0;rotate:90deg
---

The December 25 target shows eight white bars on a pink background, in pairs, around an empty middle. The ones at the top and at the bottom are lying down, the ones on the left and on the right are standing. I draw them with one list of four shadows, which only go up and down. html and body both have it, on two boxes of the same size. Then body makes a quarter turn: its shadows go to the right and to the left, and its bars stand up.

Use **Teaching colors** to tell the shadows of html from the ones of body.

{% include animations/2024-12-25.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html, and body too */
  background: #d96c7b;       /* the one of html goes to the canvas */
  color: fff;                /* white, for the shadows */
  margin: 135 155;           /* html: 90 × 30px, in the center */
  box-shadow:
    0 -74q,                  /* up, 69.92px */
    0 -29mm,                 /* up, 109.61px */
    0 74q,                   /* down, 69.92px */
    0 29mm;                  /* down, 109.61px */
  * {                        /* body */
    margin: 0;               /* as big as html */
    rotate: 90deg            /* the box and its four shadows */
```

## How it works

### 1. A flat box in the center

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both. The nested `*` only matches what is inside html, so body.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html fills the height of the window, minus its margins:

- width: 400 − 2 × 155 = 90px;
- height: 300 − 2 × 135 = 30px.

That is the size of one bar. The box is right in the center of the canvas. Its pink background goes to the whole canvas.

### 2. body, the same box

In quirks mode, body also fills the height of html. With `margin:0`, nothing is left around it: it is 90 × 30px too, in the same place.

These are the values I measure:

| | html | body |
| --- | --- | --- |
| margin | `135px 155px` | 0 |
| size | 90 × 30px | 90 × 30px |
| background | pink | pink |
| color | white | white |
| shadows | four | the same four |
| rotation | none | 90° |
| x, on screen | 155 to 245 | 185 to 215 |
| y, on screen | 135 to 165 | 105 to 195 |

### 3. Four copies, up and down

A shadow with no blur is a copy of its box. Here, the first length is always 0: the copies only move vertically. `74q` is 74 quarters of a millimeter, 69.92px. `29mm` is 109.61px.

No color is written in the list, so the shadows take the color of the text. `color:fff` makes all of them white, on both boxes.

On html, that makes the four lying bars: two at the top, two at the bottom.

### 4. The turn changes the directions

Without the rotation, the shadows of body land exactly on the ones of html, and there are only four bars to see.

`rotate:90deg` turns body around its center, (200, 150). The shadows are part of the drawing, so they turn with it. Each copy changes place, and it stands up too:

| shadow | on html | on body |
| --- | --- | --- |
| `0-29mm` | up, 109.61px | to the right, 109.61px |
| `0-74q` | up, 69.92px | to the right, 69.92px |
| `0 74q` | down, 69.92px | to the left, 69.92px |
| `0 29mm` | down, 109.61px | to the left, 109.61px |

To check who draws what, I gave body a red text color: the four standing bars turn red, and the four lying ones stay white.

### 5. A middle that looks empty

body has a pink background too. As html already gives its own to the canvas, body paints its box itself: a pink rectangle of 30 × 90px, standing in the middle. It is pink on pink, so it doesn't show. With a blue background on body, I see it: 2,700 pixels, and it touches no bar.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| outer lying bars, y | 25.39 to 55.39, 244.61 to 274.61 | 25 to 55, 245 to 275 |
| inner lying bars, y | 65.08 to 95.08, 204.92 to 234.92 | 65 to 95, 205 to 235 |
| lying bars, x | 155 to 245 | 155 to 245 |
| outer standing bars, x | 75.39 to 105.39, 294.61 to 324.61 | 75 to 105, 295 to 325 |
| inner standing bars, x | 115.08 to 145.08, 254.92 to 284.92 | 115 to 145, 255 to 285 |
| standing bars, y | 105 to 195 | 105 to 195 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list for two directions. With `margin:-30 30` on body and a second list, `box-shadow:-74q 0,-29mm 0,74q 0,29mm 0`, in place of the rotation, the same picture takes 144 characters.
- Four shadows on two boxes are shorter than two shadows on four boxes. With `<dl><dl>` at the start, `height:30` in the first rule, and only the two shadows that go down, there are four nested boxes, each one a quarter turn further than its parent. The same picture takes 118 characters.
- `margin:0` is needed. Without it (104 characters), body takes the margins of html. It is 0 × 0px, and its margins stretch html to a height of 135px. Two white blocks are left, and 23,220 pixels change.
- Without the rotation (100 characters), the standing bars are missing, and 11,880 pixels change.
- `74q` and `29mm` are each one character shorter than `70px` and `110px`, and each is there twice. With the pixels, the code takes 117 characters, and 1,440 pixels change, all on the edges of the bars.
- The numbers have no slack. With `73q` (113 characters too), 1,440 pixels change, by up to 137 levels out of 255. With `28mm` or `30mm`, 3,600 pixels change.
- `90deg` is shorter than `100grad` or `.25turn`: with either, the same picture takes 115 characters. With `transform:rotate(90deg)`, it takes 124.
- `color` serves the eight bars. With `#fff` in each shadow instead, the same picture takes 119 characters. Without any color (103 characters), the bars are black.
- In quirks mode, `color` accepts a value without its `#`. With `#fff`, the same picture takes 114 characters, and with `white`, 115. `background` keeps its `#`: without it (112 characters), the page is white, and so are the bars.
- `0-74q` and `0-29mm` need no space before the minus sign. With both spaces, the same picture takes 115 characters. The space in `0 74q` has to stay: with `074q` (112 characters), the browser ignores the whole list, and the canvas is all pink.
- The margins have no unit. With `px`, the same picture takes 117 characters.
- The rules are nested. With `}*>*{` in place of `;*{`, the same picture takes 115 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 123 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,440 pixels differ from the target. They are all on the long edges of the bars: the shadows do not fall on whole pixels, and Chrome mixes white and pink there. The outer bars are 0.39px off, and their edges differ by up to 58 levels out of 255. The inner ones are 0.08px off, and differ by up to 12 levels. With `70px` and `110px`, no pixel differs. The animation ends with the bars where the target has them.

The default font changes nothing. With a 20px font or a 40px monospace font on html, I get the same picture.

The page must have no doctype. With one, the margins without a unit and the color are ignored, html is 0px high, and the canvas is all pink: 22,320 pixels change. With `px` and the `#` added, html is still 0px high, and the same 22,320 pixels change. With `height:30px` as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

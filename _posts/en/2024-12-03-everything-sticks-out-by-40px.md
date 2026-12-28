---
title: "Everything sticks out by 40px: a two-bar cross and a rectangle in 108 characters"
ref: 2024-12-03
permalink: /2024/12/03/everything-sticks-out-by-40px/
description: "How html and body, two boxes that never show, share two shadows, one larger and one smaller than the box, to draw the December 3, 2024 CSS Battle target."
target: /assets/targets/2024-12-03.png
target_url: https://cssbattle.dev/play/33ihG7mPsk6dWaDq41mz
colors: ["#5dbcf9", "#ffffff"]
player: h_blierzt
chars: 108
score: 742.9
match: 100
code: |
  <stylE>*{margin:-3%360-12-21;bOx-shadow:-25vw 0 0 5ch#fff,53q 0 0-11q#fff;*{background:#5DBCF9;margin:92-140
---

The December 3 target shows white shapes on a sky blue background. On the left, a vertical bar takes the full height, and two horizontal bars cross it. On the right, a small rectangle stands alone. All of them are 40px thick. H_Bliertz draws them with html and body, two boxes that never show. Both have the same two shadows. The first one is larger than its box, the second one is smaller. What we see is what sticks out of the boxes, by 40px each time or almost.

Use **Teaching colors** to tell the two shadows apart, and **Wide view** to see the large part of them that is off the canvas.

{% include animations/2024-12-03.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                              /* html, and body too */
  margin: -3% 360 -12 -21;       /* html: 61 × 324px */
  bOx-shadow:
    -25vw 0 0 5ch #fff,          /* 100px to the left, 40px larger on every side */
    53q 0 0 -11q #fff;           /* 50.08px to the right, 10.39px smaller on every side */
  * {                            /* body */
    background: #5DBCF9;         /* goes to the whole canvas */
    margin: 92 -140              /* body: 341 × 140px */
```

## How it works

### 1. Two boxes that don't show

The browser adds html, head and body. head and `<stylE>` are not displayed, so two boxes are left. The first `*` matches both. The nested one only matches what is inside html, so body.

The page has no doctype, so it is in quirks mode. There, margins need no unit, and html and body fill the height they are given, minus their margins. A margin in % is counted on the width, even at the top: `-3%` of 400 is -12px.

| | html | body |
| --- | --- | --- |
| margins | -12, 360, -12, -21 | 92 at the top and bottom, -140 on the sides |
| size | 61 × 324px | 341 × 140px |
| x | -21 to 40 | -161 to 180 |
| y | -12 to 312 | 80 to 220 |

html has no background, so the one of body goes to the whole canvas. It is not painted a second time in the box of body. Both boxes are see-through, and everything white is a shadow.

### 2. One shadow larger, one smaller

The fourth length of a shadow is its spread. It pushes every side out, or pulls it in when it is negative.

- `-25vw 0 0 5ch`: 40px more on each side in my Chrome, where a 0 is 8px wide. Then 100px to the left.
- `53q 0 0-11q`: 10.39px less on each side, then 50.08px to the right.

With two boxes, that makes four copies:

| | x | y |
| --- | --- | --- |
| first shadow of html | -161 to -20 | -52 to 352 |
| second shadow of html | 39.47 to 79.69 | -1.61 to 301.61 |
| first shadow of body | -301 to 120 | 40 to 260 |
| second shadow of body | -100.53 to 219.69 | 90.39 to 209.61 |

The first shadow of html is entirely off the canvas. The three others draw the picture.

A shadow is never painted under its own box, even when the box is see-through. So each copy only shows where it sticks out.

### 3. html: the vertical bar

The second shadow of html is about 40px wide, and it lands just to the right of the box. Its left edge, at 39.47, is still under html. So the box cuts it at x = 40. On the right, it stops at 79.69.

It is 10.39px shorter than html at the top and at the bottom. html sticks out of the canvas by 12px on both sides, so the bar still takes the full height.

### 4. body: two bars from one shadow

The first shadow is 40px larger than body on each side, and it only moves sideways. So it sticks out by 40px at the top and by 40px at the bottom. The middle, from y = 80 to y = 220, is under the box of body: it is missing. One shadow gives the two horizontal bars.

On the right, it has gained 40px and lost 100px. It stops 60px before the edge of body, at x = 120.

### 5. body: the lone rectangle

The second shadow is smaller than body, so nothing sticks out at the top or at the bottom. It only comes out on the right, by 50.08 − 10.39 = 39.69px. The edge of body, at x = 180, cuts its left side. The spread sets its height: 140 − 2 × 10.39 = 119.21px.

To check who draws what, I gave body a red shadow and a green one. The two horizontal bars turn red, the rectangle turns green, and the rest of the vertical bar stays white.

The vertical bar goes through the box of body, from y = 80 to y = 220. It is a shadow of html, and body paints nothing over it, so it shows.

### 6. Against the target

| | computed | target |
| --- | --- | --- |
| vertical bar, x | 40 to 79.69 | 40 to 80 |
| horizontal bars, x | 0 to 120 | 0 to 120 |
| horizontal bars, y | 40 to 80, 220 to 260 | 40 to 80, 220 to 260 |
| rectangle, x | 180 to 219.69 | 180 to 220 |
| rectangle, y | 90.39 to 209.61 | 90 to 210 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list for two boxes. If html only gets the shadow that shows, and body has its own list of two, the same picture takes 135 characters.
- Without the spread of the first shadow (102 characters), its copy is exactly as high as body. The two horizontal bars disappear, and 6,480 pixels change.
- Without the spread of the second one, `53q 0#fff` (102 characters), the vertical bar and the rectangle are 50.08px wide, the rectangle is as high as body, and 5,178 pixels change.
- The 0 before the spread is the blur, and it has to stay. With `-25vw 0 5ch` (106 characters), 5ch becomes the blur, and 7,316 pixels change. With `53q 0-11q` (106 characters), the blur is negative: the browser ignores the whole list, and the canvas is all blue.
- `-25vw` is one character shorter than `-100px`, and `5ch` one shorter than `40px`. Each of these gives the same picture in 109 characters.
- `53q` and `-11q` are rounded values. With `50px` and `-10px`, the code takes 110 characters, and 418 pixels change, on the edges of the vertical bar and of the rectangle.
- `-3%` ends with its own separator. With `-12 360`, the same picture takes 109 characters.
- The -12px are there for the bar. With `margin:0 360-12-21` (107 characters), its shadow starts at y = 10.39, body starts 12px lower, and 2,904 pixels change. With a 0 at the bottom, `margin:-3%360 0-21` (107 characters), 2,904 pixels change too, at the bottom.
- -21 is the first whole number that works on the left. With -20 (108 characters too), the second shadow of html starts at 40.47, past the edge of the box. The column x = 40 is a mix of white and blue on 220 pixels.
- Without the -140px, `margin:92 0` (106 characters), body is as narrow as html. The horizontal bars and the rectangle are gone, and 11,400 pixels change.
- The background is in the nested rule on purpose. In the first one (108 characters too), html colors the canvas, and body paints its own box in blue. It hides the middle of the vertical bar: 5,600 pixels change.
- `#fff` is written twice. With `color:fff` instead, and no color in the shadows, the same picture takes 110 characters.
- A minus sign or a `#` can touch the value before it. With a space before `-12`, `-21`, `-11q` and `-140`, the same picture takes 112 characters. With one before each `#fff`, 110.
- The rules are nested. With `}*>*{` in place of `;*{`, the same picture takes 110 characters.
- The capitals in `stylE` and `bOx-shadow` change nothing in the picture: tag names and property names ignore case. With `style` and `box-shadow`, I get the same picture, in 108 characters too.
- The margins have no unit. With `px`, the same picture takes 121 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 118 characters.

## If you try it at home

The target is a JPEG image. Its colors vary a little near the edges, and its blue is `#5ebcfa`, one level away from the code in red and in blue. In my Chrome (version 159 when this was written), 418 pixels differ from the target by more than 40 levels out of 255. 220 are in the last column of the vertical bar, and 196 are on the right, top and bottom edges of the rectangle: Chrome mixes white and blue there. The last 2 are just above the rectangle. With `50px` and `-10px`, only those 2 pixels are left. The animation ends with the shapes where the target has them.

The picture depends on the default font, because of `5ch`. With 16px Arial, a 0 is wider, the first shadow gains 44.49px on each side, and 1,260 pixels change. With the default font at 20px instead of 16px, it gains 50px, and 2,620 pixels change. With `40px` in place of `5ch`, I get the same picture in both cases.

The page must have no doctype. With one, the margins without a unit are ignored. A white strip is left at the top of the canvas, and 34,376 pixels change. Adding `px` is not enough: html is only 92px high, body is 0px high, and 18,440 pixels change. With heights of 324px and 140px as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

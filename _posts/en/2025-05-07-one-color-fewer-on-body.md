---
title: "One color fewer on body: five triangles in 105 characters"
ref: 2025-05-07
permalink: /2025/05/07/one-color-fewer-on-body/
description: "How one thick border on html and body, and an empty CSS variable, draw the five triangles of the May 7, 2025 CSS Battle target."
target: /assets/targets/2025-05-07.png
target_url: https://cssbattle.dev/play/f8tqJI4rjQfoAL8kQrLW
colors: ["#c0d6e7", "#2d3464", "#5aa4b7"]
player: ludvig
chars: 105
score: 747.04
match: 100
code: |
  <STYLE>*{border:solid;border-width:149 99;border-color:C0D6E7 var(--c,2D3464)5AA4B7;*{margin:0 0-300;--c:
---

The May 7 target is cut into five triangles. A large pale blue one points down, from the top edge to the middle of the bottom edge. A navy one sits on each side, and two blue-green ones point up at the bottom. Ludvig gives the same thick border to html and to body. An empty variable then removes one color from the border of body, and the triangles join up.

Use **Teaching colors** to see which box paints what, and **Wide view** to see what goes below the canvas.

{% include animations/2025-05-07.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {                             /* html, then body */
  border: solid;
  border-width: 149 99;         /* top and bottom 149px, sides 99px */
  border-color: C0D6E7          /* top */
    var(--c,2D3464)             /* sides: navy, unless --c exists */
    5AA4B7;                     /* bottom */
  * {                           /* body only */
    margin: 0 0-300;            /* top 0, sides 0, bottom -300px */
    --c:                        /* exists, but empty */
```

## How it works

### 1. A border that fills html

The page has no doctype, so it is in quirks mode. There, html fills the height of the window: 400 × 300px. Its border is 149px thick at the top and at the bottom, and 99px on the sides. In the middle, 400 − 2 × 99 = 202px by 300 − 2 × 149 = 2px are left.

`border-color` has three values here: the top, the sides, the bottom. Where two borders meet, the browser cuts the corner along a slanted line, from the outer corner to the inner corner. At the top left, that line goes from (0, 0) to (99, 149). html alone gives a pale trapezoid at the top, a blue-green one at the bottom, and a navy shape on each side.

### 2. The same border on body

`*` matches body too. The nested `*` only matches what is inside html: head and style are not displayed, so body is the only one that counts.

body starts at the inner corner of html, at (99, 149), and is 202px wide. Its side borders take 2 × 99 = 198px, so only 4px are left between them. The slanted lines at its top have the same slope as those of html, because the border is the same. The line that starts at (0, 0) goes on to (198, 298), and the one on the right from (400, 0) to (202, 298). The top border of body is the lower part of the big pale triangle.

### 3. The -300px margin

body is at least 298px high, because of its two borders. With `margin:0`, html stretches around it: 149 + 298 + 149 = 596px, and its blue-green bottom leaves the canvas.

With a bottom margin of -300px, two things happen:

- body fills html, minus its margins. The margin is negative, so it adds up: 2 + 300 = 302px high.
- In html, body only takes 302 − 300 = 2px of room. html stays 300px high.

body goes from y = 149 to y = 451. Its own bottom border starts at y = 302, below the canvas.

### 4. An empty variable removes a color

`var(--c,2D3464)` means: the value of `--c`, or navy if `--c` does not exist. On html, it does not exist, and the sides are navy.

On body, `--c:` is the last thing in the code, with nothing after the colon. The variable exists, and its value is empty. The fallback is not used, and `var()` is replaced by nothing. The list then has two colors: `C0D6E7 5AA4B7`. With two values, the first one is for the top and the bottom, the second one for the sides. The sides of body become blue-green. I checked the computed colors in Chrome:

| | top | sides | bottom |
| --- | --- | --- | --- |
| html | `#c0d6e7` | `#2d3464` | `#5aa4b7` |
| body | `#c0d6e7` | `#5aa4b7` | `#c0d6e7` |

### 5. Two boxes, five triangles

Each blue-green triangle is made of two parts. The bottom border of html paints the outer part, up to x = 99 on the left and from x = 301 on the right. A side of body paints the inner part.

The tip of the pale triangle stops at y = 298, where it is 4px wide. body has nothing in its middle there, and no background: the blue-green of html shows through, over 4 × 2px.

On the target, the pale triangle goes from (0, 0) and (400, 0) to (200, 300). The two blue-green ones have their tips at (100, 150) and (300, 150), and their bases are 200px wide each.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The empty variable changes the colors of body without a second list. With `2D3464` written directly in the first list and `border-color:C0D6E7 5AA4B7` in the rule of body, the same picture takes 119 characters.
- Without the variable at all (92 characters), the sides of body stay navy, and 15,368 pixels change.
- `149 99` is one character shorter than `150 100`. With `150 100` (106 characters), 1,450 pixels change, all less than 1px away from one of the slanted lines.
- `border:solid` also resets the width, so it has to come before `border-width`. Placed after it (105 characters too), the borders are only 3px thick, and 114,684 pixels change.
- `border:solid` is shorter than `border-style:solid`, which gives the same picture in 111 characters.
- Without the -300px, `margin:0` (99 characters), html is 596px high, and 15,109 pixels change.
- The two zeros of the margin remove the default 8px margin of body. With `margin-bottom:-300` (109 characters), body starts at (107, 157), and 4,944 pixels change.
- The colors have no `#`: quirks mode accepts that in `border-color`, even inside `var()`. With the three `#`, the same picture takes 108 characters.
- The border widths and the margin have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 111 characters.
- No space after the closing parenthesis of `var()`, and none before `-300`. Each of these spaces would cost one character, for the same picture in 106.
- Nothing is closed at the end, and an empty value needs nothing after its colon. With `}}</STYLE>` added, the same picture takes 115 characters.

`<STYLE>` in capitals changes nothing: in lowercase, I get the same picture, in 105 characters too.

## If you try it at home

In my Chrome (version 159 when this was written), 1,420 pixels differ from the target. All of them are less than 1px away from one of the slanted lines.

The page must have no doctype. With one, the widths, the colors and the margin are ignored, and all 120,000 pixels change. With `px` and `#` added, html and body are both 298px high instead of 300 and 302, and 1,242 pixels change. The CSS Battle judge gives the official code a 100% match.

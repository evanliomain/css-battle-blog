---
title: "A 3-4-5 triangle aims for the corners: a square and two quarter discs in 120 characters"
ref: 2025-01-19
permalink: /2025/01/19/a-3-4-5-triangle-aims-for-the-corners/
description: "How one border, solid on html and dotted on body, and a 37 degree turn draw the square and the two quarter discs of the January 19, 2025 CSS Battle target."
target: /assets/targets/2025-01-19.png
target_url: https://cssbattle.dev/play/TRefBi9dFm6BDe2shLZM
colors: ["#328fc1", "#fade8b"]
player: gunnar
chars: 120
score: 727.45
match: 100
code: |
  <style>*{zoom:2;border:var(--b,solid)35px#FADE8B;margin:40 65;*{background:#328FC1;margin:-99-80;--b:dotted;rotate:37deg
---

The January 19 target shows a pale yellow square in the center of a blue background, with a quarter disc of the same yellow in the top left corner and another one in the bottom right corner. Gunnar Bittersmann draws everything with one border, shared by html and body. On html it is solid and makes the square. On body it is dotted, and twice as thick. Two of its dots land on the corners of the canvas after a 37 degree turn, thanks to a 3-4-5 triangle.

Use **Wide view** to see the eight dots, and **Teaching colors** to tell the two borders apart.

{% include animations/2025-01-19.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html and body */
  zoom: 2;                         /* html ×2, body ×4 */
  border: var(--b, solid)35px#FADE8B; /* html: 70px, body: 140px */
  margin: 40 65;                   /* html: 80px and 130px */
  * {                              /* body only */
    background: #328FC1;           /* goes to the canvas */
    margin: -99 -80;               /* body: -396px and -320px */
    --b: dotted;                   /* dots in place of the solid line */
    rotate: 37deg                  /* two dots go to the corners */
```

## How it works

### 1. Two boxes, two zooms

The browser adds html, head and body. head and style get the rules too, but they are not displayed. Two boxes are left: html, and body inside it. The first `*` matches both. The nested `*` matches what is inside another element, so body and not html.

`zoom:2` is on both, and nested zooms multiply. Every length is doubled on html, and multiplied by 2 × 2 = 4 on body:

| | in the code | html | body |
| --- | --- | --- | --- |
| border | 35px | 70px | 140px |
| margin of html | 40 65 | 80px 130px | |
| margin of body | -99 -80 | | -396px -320px |

So one written border gives two thicknesses.

### 2. html is all border

The margins leave 400 − 2 × 130 = 140px in width. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 80 = 140px.

The border takes 70px on each side, so 2 × 70 = 140px. There is no room left inside: the content of html is 0 × 0px. What I see is a full square, made of border only.

### 3. body grows around the center

body sits in this empty content, right in the center of the canvas. Its margins are negative, so they add up:

- in width, 0 + 2 × 320 = 640px;
- in height, 0 + 2 × 396 = 792px, because body fills the height of html too in quirks mode.

| | x | y | size |
| --- | --- | --- | --- |
| html | 130 to 270 | 80 to 220 | 140 × 140px |
| body, before the turn | -120 to 520 | -246 to 546 | 640 × 792px |

Both boxes have the same center: (200, 150).

### 4. A border with two styles

`var(--b,solid)` reads the variable `--b`, or takes `solid` when it does not exist. Only the nested rule sets it. So html has a solid border, and body a dotted one.

A dot is as wide as the border: 140px, so a radius of 70px. On a side of 640px or 792px, my Chrome puts three dots: one at each end and one in the middle. The dots at the ends are shared by two sides. That makes eight dots around body.

### 5. The 3-4-5 triangle

The dots in the middle of the left and right sides touch the edge of body. Their center is 70px further in: 320 − 70 = 250px from the center of the canvas. That is what the -80 is for.

A corner of the canvas is 200px to the side and 150px up. In a straight line:

200² + 150² = 40,000 + 22,500 = 62,500 = 250²

So the corner is exactly 250px from the center too. It is the 3-4-5 triangle, 50 times bigger. The dots are at the right distance, and body only has to turn. The angle of this triangle is 36.87°, and `37deg` is the nearest whole number.

The turn takes the center of the left dot from (-50, 150) to (0.34, -0.45), which is 0.57px away from the corner (0, 0). The right dot does the same on the other side, near (400, 300). The canvas shows a quarter of each. html is not turned, so the square stays straight.

### 6. The six other dots

They all end up outside the canvas. The closest ones are the middle dots of the top and bottom sides: they stop 40px above and 40px below the canvas. The four dots of the corners of body are more than 120px away.

That is what the -99 is for. It has to be large enough to push these dots away, and not too large, or Chrome adds a fourth dot on the left and right sides, and none is in the middle any more. I tried other values:

| vertical margin | what happens |
| --- | --- |
| -64 | two dots on the left and right sides, none in the middle |
| -86 | three dots, but the top and bottom ones come 1px into the canvas |
| -87 to -101 | the same picture |
| -102 | four dots on the left and right sides, none in the middle |

### 7. body is see-through

body covers the whole canvas and is painted after html. The square is visible anyway: html has no background, so the one of body goes to the canvas, and body does not paint it in its own box.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| square | 130 to 270 | 80 to 220 |
| top left quarter disc | 0 to 70 | 0 to 70 |
| bottom right quarter disc | 330 to 400 | 230 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `zoom:2` takes 7 characters with its semicolon, and gives the two thicknesses. Without zoom, the thickness has to go into the variable: `var(--b,solid 75q)`, then `--b:dotted 35vw`, with the margins `80 130` and `-396-320`. The same picture takes 121 characters.
- The variable avoids a second declaration. With `border:solid 35px#FADE8B`, and `border-style:dotted` in the nested rule, the same picture takes 121 characters.
- The fallback saves a declaration too. With `--b:solid` in the first rule and `var(--b)`, the same picture takes 124 characters.
- Without `--b:dotted` (109 characters), body has a solid border, and 2,825 pixels change: two triangles fill the corners.
- `37deg` is close enough. With `36deg`, 631 pixels change, and with `38deg`, 605. The exact angle, `36.87deg`, takes 123 characters and only moves the edges of the discs: 293 pixels change.
- The background has to be in the nested rule. In the first rule (120 characters too), body paints it in its box, and the square disappears: 19,600 pixels change.
- The turn has to be there too. In the first rule (120 characters too), html turns by 37 degrees and body by 74, and 14,675 pixels change.
- `margin:40 65` has to come before the nested rule. At the end (120 characters too), it replaces the negative margins of body, and 18,988 pixels change.
- `35px` keeps its unit. With `35` alone (118 characters), the border is not valid, and 27,388 pixels change. `37q` is shorter (119 characters), but it gives a 69px border on html: there is a hole of 2 × 2px in the middle of the square, the discs are smaller, and 635 pixels change.
- The minus sign separates `-99-80`, the parenthesis separates `)35px`, and the `#` starts the color. With a space in any of these places, the same picture takes 121 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 129 characters.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 122 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 130 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are in the right place. The target file is slightly noisy, like a compressed image, and its blue is `#318fc2`, one level away from `#328fc1` on the red and on the blue. So I only count the pixels that differ by more than 30 levels out of 255. There are 221 of them: 217 along the two curves, and 4 right next to the square, in the noise. With one square and two perfect discs of 140px, centered exactly on the corners, I count 219.

The turned body goes far past the canvas, so the page scrolls: it is 694 × 659px. If your browser shows scroll bars that take some room, they hide the right and bottom edges. In my test, the shapes did not move.

The page must have no doctype. With one, the margins without a unit are ignored, and 83,709 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 280px high, and 24,961 pixels change. With `height:128px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

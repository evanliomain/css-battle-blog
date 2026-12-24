---
title: "The dashes only show on body: four dark blocks around a green square in 113 characters"
ref: 2025-07-09
permalink: /2025/07/09/the-dashes-only-show-on-body/
description: "How html and body draw the July 9, 2025 CSS Battle target with the same dashed border and the same outline, one of the two boxes being zoomed by 8."
target: /assets/targets/2025-07-09.png
target_url: https://cssbattle.dev/play/jj7YQvOtHuqRHcnRxYls
colors: ["#2e312b", "#dadada", "#7aa70a"]
player: pindaros
chars: 113
score: 736.25
match: 100
code: |
  <style>*{border:5vw dashed#2E312B;margin:130 180;outline:5vw solid#7AA70A;*{background:#4443;margin:-25-95;zoom:8
---

The July 9 target shows four big dark gray blocks in the corners of a light gray background. A light cross separates them. In the center, there is an olive green square, with a small dark square inside. Pindaros writes one dashed border and one outline, and html and body both get them. On html, they make the center. On body, zoomed by 8, the dashes become the four blocks, and the gaps between them make the cross.

Use **Teaching colors** to tell html from body, and **Wide view** to see how far body goes past the canvas.

{% include animations/2025-07-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  border: 5vw dashed#2E312B;     /* 20px */
  margin: 130 180;               /* html: 40 × 40px */
  outline: 5vw solid#7AA70A;     /* 20px, around the border */
  * {                            /* body */
    background: #4443;           /* goes to the whole canvas */
    margin: -25-95;              /* 190 × 50px before the zoom */
    zoom: 8                      /* 1520 × 400px */
```

## How it works

### 1. Two boxes, one rule for both

The page has no visible tag. The `<style>` ends up in head, and neither of them is displayed. Two boxes are left: html, and body inside it.

The outer `*` matches both, so both get the border, the outline and the margins. The nested `*` needs an element inside another one: it matches body, not html. It gives body its own margins, a background and a zoom.

| | x | y | size |
| --- | --- | --- | --- |
| html | 180 to 220 | 130 to 170 | 40 × 40px |
| body | -560 to 960 | -50 to 350 | 1520 × 400px |

### 2. html makes the small dark square

`margin:130 180` leaves 400 − 2 × 180 = 40px of width. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 130 = 40px.

`5vw` is 5% of the 400px of the canvas: 20px. Two borders of 20px take the whole box, and nothing is left inside.

The border is dashed, but it doesn't show. On the big border of body, I measure dashes twice as long as the border is thick. Here, that would be 40px, the whole side. So each side is filled, and the square is solid. With a solid border on html, no pixel changes.

### 3. The outline makes the green square

An outline is drawn outside the border, and takes no room in the layout. With 20px on each side, it goes from x = 160 to 240, and from y = 110 to 190. That is the green square of 80 × 80px, around the dark one.

### 4. body, eight times bigger

The inside of html is 0 × 0px, at the point (200, 150), the center of the canvas. The negative margins make body stick out of it on every side. Without the zoom, it would be 2 × 95 = 190px wide and 2 × 25 = 50px high.

`zoom:8` multiplies the margins, the border and the outline of body:

| | written | with the zoom |
| --- | --- | --- |
| margins | -25 and -95 | -200px and -760px |
| border | 20px | 160px |
| outline | 20px | 160px |
| box | 190 × 50 | 1520 × 400px |

The center of body stays at (200, 150).

### 5. The dashes make the blocks

The top border of body goes from y = -50 to y = 110, and the bottom one from y = 190 to y = 350. Between them, 400 − 2 × 160 = 80px are left: the horizontal bar of the cross.

Along these two borders, I measure four dashes of 320px. They leave 1520 − 4 × 320 = 240px, shared between three gaps of 80px:

| | x |
| --- | --- |
| first dash | -560 to -240 |
| gap | -240 to -160 |
| second dash | -160 to 160 |
| **middle gap** | **160 to 240** |
| third dash | 240 to 560 |
| gap | 560 to 640 |
| fourth dash | 640 to 960 |

The middle gap is the vertical bar of the cross. The canvas only shows the end of the second dash and the start of the third one, at the top and at the bottom: four blocks of 160 × 110px.

The left and right borders of body have no gap, but they are off the canvas: they stop at x = -400 and start again at x = 800.

### 6. An outline that never shows

body has an outline too, 160px thick. It surrounds body, so its inner edge is 50px above the canvas, 50px below it, and 560px away on the left and on the right. I tried it in red: no pixel changes.

### 7. The background goes to the canvas

html has no background, so the browser paints the one of body on the whole canvas, not in the box of body.

`#4443` is `#444` with a fourth digit for the opacity: 3 out of 15, or 20%. Over the white of the page, it gives 0.2 × 68 + 0.8 × 255 = 217.6, so 218. That is the light gray `#dadada` of the cross.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once, for two boxes. body only changes its size.
- The outline is in the shared rule too, because the one of body is off the canvas. With the outline on html only, `&{outline:5vw solid#7AA70A}*{…`, the same picture takes 115 characters.
- `zoom:8` makes the border and the margins of body bigger in one go. Without a zoom, `margin:-200-760;border-width:40vw` gives the same picture in 126 characters.
- The two margins of body fit its two gaps. With `-25-96` (113 characters too), body is 1536px wide, the vertical bar of the cross is about 85px wide instead of 80, and 1,320 pixels change. With `margin:-95` (110 characters), the top and bottom borders leave the canvas, and the 70,400 pixels of the four blocks are lost. With `margin:-25` (110 characters), body is only 400px wide, its dashes have no gaps, and the 43,200 pixels of the cross turn dark.
- `dashed` is one character longer than `solid`, but it is what opens the vertical bar. With `solid` (112 characters), 17,600 pixels change.
- The background is in the nested rule. In the outer one, the code is just as long, but html has a background too. body then paints its own on top of it: the cross and the small square get another layer of gray, and 44,800 pixels change. With the background on html only, `&{background:#4443}*{…`, the same picture takes 115 characters.
- `#4443` is two characters shorter than `#DADADA`, which gives the same picture in 115 characters.
- `5vw` is one character shorter than `20px`. With `20px` for the border and the outline, the same picture takes 115 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 122 characters. The space has to come back too: Chrome rejects `-25px-95px`.
- No space in `-25-95`: the minus sign is enough. With a space, the same picture takes 114 characters.
- No space before the `#` of the border either. With one, the same picture takes 114 characters.
- The rules are nested. With `}*>*{` for body, the same picture takes 115 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 123 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: the light gray is `#d9d9d9` instead of `#dadada`, for example. So in my Chrome (version 159 when this was written), 119,600 pixels differ, but only 105 of them by more than 10 levels out of 255. When I give each pixel of the target the closest of the three colors, no pixel differs: every edge is at the same place.

The page must have no doctype. With one, the margins without a unit are ignored, and 86,304 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 320px high, and 37,600 pixels change. With `height:10px` for body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

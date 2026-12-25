---
title: "Two dashes leave no gap: a band with a hole and two blocks in 93 characters"
ref: 2025-03-11
permalink: /2025/03/11/two-dashes-leave-no-gap/
description: "How one dashed border, cut on html and solid on body, draws the band and the two blocks of the March 11, 2025 CSS Battle target."
target: /assets/targets/2025-03-11.png
target_url: https://cssbattle.dev/play/RYCxX2CF02kaOp214C13
colors: ["#01b0c8", "#313131"]
player: jrojko
chars: 93
score: 764.86
match: 100
code: |
  <style>*{margin:-20%30%;border:dashed 5pc#01B0C8;*{margin:-10-90;background:#111D;scale:4 .25
---

The March 11 target is on a very dark gray background. A turquoise band crosses the middle, with a small dark rectangle in its center. Two turquoise rectangles, centered, touch the top and bottom edges. Juraj Rojko draws everything with one dashed border, on html and on body. On html, the dashes leave a gap. On body, there is no room for one, and the border is solid. body is then stretched into a band.

Use **Teaching colors** to tell html from body, and **Wide view** to see how far they go past the canvas.

{% include animations/2025-03-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body inside it */
  margin: -20% 30%;             /* -80px and 120px */
  border: dashed 5pc#01B0C8;    /* 80px */
  * {                           /* body */
    margin: -10 -90;
    background: #111D;          /* see-through, for the canvas */
    scale: 4 .25                /* 4 times as wide, a quarter as high */
```

## How it works

### 1. Two boxes, one border

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches both, and gives them the same border. The second `*` is inside the first one: it matches what is inside another element. Of the two boxes, that is only body. It gets its own margins, the background and the scale.

| | x | y | size |
| --- | --- | --- | --- |
| html | 120 to 280 | -80 to 380 | 160 × 460px |
| body, before the scale | 110 to 290 | -10 to 310 | 180 × 320px |
| inside of body, before the scale | 190 to 210 | 70 to 230 | 20 × 160px |
| body, after the scale | -160 to 560 | 110 to 190 | 720 × 80px |
| inside of body, after the scale | 160 to 240 | 130 to 170 | 80 × 40px |

The page has no doctype, so it is in quirks mode. There, html and body fill the height, minus their margins. The margins are negative here, so both boxes are higher than the space they are in.

### 2. html, a dash, a gap, a dash

The percentages of a margin are counted on the width, even at the top and bottom. `-20%` of 400px is -80px, and `30%` is 120px. html is 160px wide, and its two borders of 80px take it all. The inside is 0px wide: the left and right borders touch.

CSS does not say how long a dash is: the browser decides. In my Chrome, the dashes of html are 160px long, twice the thickness of the border. Its sides are 460px long. Each one shows two dashes, and the 140px left between them:

- a dash from y = -80 to y = 80;
- a gap from y = 80 to y = 220;
- a dash from y = 220 to y = 380.

The canvas goes from 0 to 300. Two rectangles are left, 160px wide and 80px high.

### 3. body, two dashes and no gap

body is inside html, where the width is 0px. Its margins of -90px give it 2 × 90 = 180px. The ones of -10px make it 300 + 2 × 10 = 320px high.

Its sides are 320px long, just enough for two dashes of 160px. Nothing is left for a gap, and the border is solid. The top and the bottom are 180px wide, and have no gap either.

This is very precise. With 1px more, at 321px, a gap of about 64px opens in the middle of each side.

### 4. The band and its hole

`scale:4 .25` makes body 4 times as wide and a quarter as high. It works from the center of body, at (200, 150), which is also the center of the canvas.

- The border becomes the band. The sides go past the canvas, and the top and bottom are 80 × 0.25 = 20px thick.
- The inside becomes the small rectangle: 20 × 4 = 80px by 160 × 0.25 = 40px.

### 5. One gray, painted once

html has no background, so the one of body goes to the whole canvas. body itself paints nothing inside its border: the small rectangle shows the canvas.

`#111D` is `#111` with an opacity of 221 out of 255, about 87%. The white of the page shows through: (17 × 221 + 255 × 34) / 255 = 48.7. The browser paints `#313131`, which is 49. The target is `#323130`.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| rectangles, in x | 120 to 280 | 120 to 280 |
| rectangles, in y | 0 to 80, 220 to 300 | 0 to 80, 220 to 300 |
| band, in y | 110 to 190 | 110 to 190 |
| small rectangle, in x | 160 to 240 | 160 to 240 |
| small rectangle, in y | 130 to 170 | 130 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border draws everything. With `solid` (92 characters), html has no gap: it fills the middle with turquoise, small rectangle included, and 12,800 pixels change.
- `*{` for body is three characters shorter than `body{`, which gives the same picture in 96 characters. With `}* *{` after the first rule, the same picture takes 95 characters.
- The -10px are needed. With `margin:0-90` (91 characters), body is 300px high, the band is only 75px, and 2,880 pixels change. With `margin:-11-90` (93 characters), the sides of body are 322px long, a gap cuts the band on its whole width, and 6,080 pixels change.
- The 90 makes the hole. With `margin:-10-80` (93 characters), the inside of body is 0px wide, the small rectangle is gone, and 3,200 pixels change.
- Without the scale (81 characters), body stays a vertical block with a slit, and 33,600 pixels change.
- `#111D` is two characters shorter than an opaque gray with six digits. With `#313131`, the same picture takes 95 characters. With `#323130`, also 95 characters, the gray is exactly the one of the target.
- The background must be on body only. In the first rule (93 characters too), html gives it to the canvas and body paints it a second time. The small rectangle is darker, `#161616`, and its 3,200 pixels change.
- `5pc` is one character shorter than `80px`, which gives the same picture in 94 characters.
- `-20%30%` needs no space: the `%` ends the first number. `-80 120` has the same length and gives the same picture.
- `-10-90` needs no space either: the minus sign starts a new number. With a space, the same picture takes 94 characters.
- These margins have no unit: quirks mode reads them as pixels. With `-10px -90px`, the same picture takes 98 characters.
- There is no space before the `#` of the border, and no 0 before `.25`. Each of the two saves a character.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 103 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge is where the target has it. Only the colors differ, by one level out of 255: `#01B0C8` for `#00B0C8`, and `#313131` for `#323130`.

The page must have no doctype. With one, the margins of body are ignored, html and body are shorter, and 51,200 pixels change. With `px` on these margins, `height:300px` on html and `height:160px` on body, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

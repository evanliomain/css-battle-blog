---
title: "body lands in the gaps of html: a toothed column in 95 characters"
ref: 2024-10-22
permalink: /2024/10/22/body-lands-in-the-gaps-of-html/
description: "How one double border on html and body, 50px lower and 40px wider on body, draws the toothed column of the October 22, 2024 CSS Battle target."
target: /assets/targets/2024-10-22.png
target_url: https://cssbattle.dev/play/26hmpofkkVJ2WnK4Btit
colors: ["#434b92", "#f3ac3c"]
player: levito
chars: 95
score: 761.74
match: 100
code: |
  <style>*{margin:-25 105;border-block:50vh double#F3AC3C;*{margin:-100-20-200;background:#434B92
---

The October 22 target shows a wide orange-yellow column on a dark blue background. It crosses the canvas from top to bottom, with three square teeth on each side, like a film strip. Veit Lehmann gives the same double border to html and to body. Each box is a set of 50px lines with 50px of nothing in between. body sits 50px lower than html, so its lines land exactly where html is empty. It is also 40px wider, and that makes the teeth.

Use **Teaching colors** to tell the lines of html from the lines of body, and **Wide view** to see where the two boxes end.

{% include animations/2024-10-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                    /* html and body */
  margin: -25 105;                     /* html: 190 × 350px */
  border-block: 50vh double#F3AC3C;    /* 150px: a line, a gap, a line */
  * {                                  /* body only */
    margin: -100-20-200;               /* 230 × 350px, 50px lower */
    background: #434B92                /* goes to the whole canvas */
```

## How it works

### 1. Two boxes, one border

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches both. The nested one matches what is inside another element. Of the two boxes, that is only body.

| | x | y | size with the borders | inside |
| --- | --- | --- | --- | --- |
| html | 105 to 295 | -25 to 325 | 190 × 350px | 190 × 50px |
| body | 85 to 315 | 25 to 375 | 230 × 350px | 230 × 50px |

### 2. A border cut in three

`border-block` sets the top and the bottom borders. `50vh` is half of the 300px of the canvas: 150px. A `double` border is a line, a gap and a line, and here each part gets 50px.

So one box draws four lines: two at the top, two at the bottom.

### 3. html: a middle as high as the gaps

105px on each side leave 400 − 2 × 105 = 190px.

For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. The margins are negative, so they add up: 300 + 2 × 25 = 350px. The two borders take 2 × 150 = 300px of it. 50px are left in the middle, as much as in a gap.

This is what the `-25` is for. From top to bottom, html is now perfectly regular: line, gap, line, middle, line, gap, line, all 50px high.

### 4. body: the same box, 50px lower

`-100-20-200` is three values: -100px at the top, -20px on the sides, -200px at the bottom.

The inside of html starts at y = -25 + 150 = 125. The -100px pull body up from there, to y = 25. That is 50px lower than the top of html.

In quirks mode, body fills the inside of html, minus its own margins: 50 + 100 + 200 = 350px. That is the height of html, with the same borders, so the same 50px are left in the middle.

The two boxes have the same rhythm, and one is 50px lower. Each line of body falls where html is empty, and each line of html falls where body is empty:

| y | html | body |
| --- | --- | --- |
| -25 to 25 | line | |
| 25 to 75 | gap | line |
| 75 to 125 | line | gap |
| 125 to 175 | middle | line |
| 175 to 225 | line | middle |
| 225 to 275 | gap | line |
| 275 to 325 | line | gap |
| 325 to 375 | | line |

No line lies on another one. I checked with a half see-through orange, `#F3AC3C80`: the whole column keeps a single shade.

### 5. The teeth

The -20px on each side make body wider: 190 + 2 × 20 = 230px. Its three visible lines stick out of the ones of html by 20px on the left and on the right.

The canvas cuts the rest. Half of the first line of html is above it, and half of its last line is below it. The last line of body, from y = 325 to y = 375, is completely outside.

### 6. A background that body does not paint

body lies over html. If it painted its background, it would hide the lines of html in its gaps and in its middle.

But html has no background. In that case, the one of body goes to the whole canvas, and body paints nothing itself. The lines of html show through.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| narrow bands | 105 to 295 | 0 to 25, 75 to 125, 175 to 225, 275 to 300 |
| wide bands | 85 to 315 | 25 to 75, 125 to 175, 225 to 275 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once for two boxes. Written once for html and once for body, the same picture takes 127 characters.
- `border-block` leaves the sides out. With `border:double#F3AC3C;border-width:50vh 0`, the same picture takes 104 characters. With `border` alone (89 characters), the two side borders need 300px, html becomes 300px wide, and 43,000 pixels change.
- `double` gives two lines per border. With `solid` (94 characters), the gaps are filled, the first two teeth merge, the third one goes down to the edge of the canvas, and 3,000 pixels change.
- `50vh` is one character shorter than `150px`, which gives the same picture in 96 characters.
- The background has to be in the nested rule. In the first one, the length is the same (95), but html gets it too. Then body paints its own, hides the lines of html, and 23,750 pixels change.
- The `-25` keeps the middle of html open. With `margin:0 105` (93 characters), the borders take all of its 300px, its second and third lines touch, body starts at y = 50, and 6,000 pixels change.
- The `-200` can't be left out. With `-100-20` (91 characters), the bottom margin is -100px too. body is only 300px high and its last two lines go up by 50px. The last two of html go down by 50px, and 5,000 pixels change.
- It is exact to the pixel: with `-199` or `-201`, 270 pixels change.
- The `-20` makes the teeth. With `-100 0-200` (94 characters), body is as wide as html, the column has straight sides, and 6,000 pixels change.
- The nested rule only holds what changes. With `}* *{` after the first one, the same picture takes 97 characters. With `}body{`, it takes 98.
- `-100-20-200` needs no space: each minus sign starts a new number. With spaces, the same picture takes 97 characters.
- No space before the `#` of the border. With one, the same picture takes 96 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the three values of body need their spaces back, and the same picture takes 107 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 105 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: no pixel is different. body goes down to y = 375, so the page is higher than the canvas and it can scroll.

The page must have no doctype. With one, the margins without a unit are ignored, and 58,648 pixels change. Adding `px` is not enough: html and body no longer fill the height, they have nothing left in the middle, and 5,000 pixels change. The CSS Battle judge gives the official code a 100% match.

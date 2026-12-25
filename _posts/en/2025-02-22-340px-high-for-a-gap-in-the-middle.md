---
title: "340px high, for a gap in the middle: a cut band and a square in 82 characters"
ref: 2025-02-22
permalink: /2025/02/22/340px-high-for-a-gap-in-the-middle/
description: "How one box with a dashed border, slightly higher than the canvas, draws the band, the square and the two thin bars of the February 22, 2025 CSS Battle target."
target: /assets/targets/2025-02-22.png
target_url: https://cssbattle.dev/play/boukDJKlt2P3avLPRx5H
colors: ["#96551a", "#ea9a52"]
player: eguiluz
chars: 82
score: 783.08
match: 100
code: |
  <style>&{margin:-5%130;border:dashed#EA9A52;background:#96551A;border-width:135 35
---

The February 22 target shows a wide light orange band on a brown background, from the top edge to the bottom edge. A brown square sits in its center. On each side, a thin brown bar links the square to the background. David Eguiluz draws all of it with a single box, html, and its dashed border. The square is the inside of the box. The two bars are gaps between two dashes.

**Teaching colors** tell the side borders from the top and bottom ones, and show the gaps that end up hidden. **Wide view** shows the 20px that go past the canvas.

{% include animations/2025-02-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  margin: -5% 130;              /* -20px and 130px */
  border: dashed#EA9A52;
  background: #96551A;          /* goes to the whole canvas */
  border-width: 135 35          /* top and bottom, then the sides */
```

## How it works

### 1. One box, higher than the canvas

The code only has a `<style>` tag, with a single rule. Outside any other rule, `&` matches html. The browser also adds a body, but it is empty and see-through.

- On the sides, the margins of 130px leave 400 − 2 × 130 = 140px.
- At the top and bottom, `-5%` is counted on the width: 5% of 400px is 20px. The page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins. These are negative, so html gets higher: 300 + 2 × 20 = 340px.

html goes from x = 130 to x = 270, and from y = -20 to y = 320.

### 2. The square is what the borders leave

`border-width:135 35` gives 135px to the top and bottom borders, and 35px to the side ones. Inside, there is 140 − 2 × 35 = 70px in width, and 340 − 2 × 135 = 70px in height. This is the square, from x = 165 to x = 235 and from y = 115 to y = 185.

The background of html goes to the whole canvas. So the square, the gaps in the border and the two sides of the picture are all the same brown.

### 3. Four dashes and three gaps on each side

CSS does not say how long a dash is: the browser decides. In my Chrome, a dash is twice as long as the border is thick. For a side border of 35px, that is 70px.

Each side is 340px long. My Chrome puts four dashes on it, one at each end, and shares what is left between the three gaps: (340 − 4 × 70) / 3 = 20px.

| | from | to |
| --- | --- | --- |
| dash | y = -20 | y = 50 |
| gap | y = 50 | y = 70 |
| dash | y = 70 | y = 140 |
| **gap** | **y = 140** | **y = 160** |
| dash | y = 160 | y = 230 |
| gap | y = 230 | y = 250 |
| dash | y = 250 | y = 320 |

The middle gap is 20px high, and it is centered. It opens the side border from edge to edge: this is the thin bar.

### 4. The top and the bottom hide the two other gaps

The top and bottom borders are dashed too. But for a thickness of 135px, a dash is 270px long, and these borders are only 140px long. There is no room for a gap, so they are solid. I tried wider boxes: at 540px, twice 270px, the border is still solid. At 542px, a gap opens in its middle.

The four borders have the same style and the same color, and nothing shows a cut in the corners. The top border fills its whole strip, corners included, from y = -20 to y = 115. The bottom one does the same from y = 185 to y = 320. The gaps at y = 50 and y = 230 are under them. Only the middle one is left.

When the borders are different, this no longer works. With four different colors, my Chrome cuts each corner along a diagonal, and the side borders keep their part of it. The two other gaps then show up there.

### 5. Why 340px

With no margin at the top and bottom, html is 300px high. My Chrome then puts three dashes on each side, not four. That makes two gaps of 45px, from y = 70 to y = 115 and from y = 185 to y = 230, and a dash in the middle. The top and bottom borders hide both gaps, and there is no bar left.

I tried other heights. The fourth dash comes in at 322px: at 321px, there are still three. The gap in the middle then grows with the box:

| height | gaps on each side |
| --- | --- |
| 300px | 2, of 45px |
| 320px | 2, of 55px |
| 340px | 3, of 20px |
| 360px | 3, of about 27px |
| 420px | 3, of about 47px |

In all these cases, the number of dashes is the one that brings the gaps closest to the thickness of the border, 35px. At 340px, three dashes would leave gaps of 65px, and four leave 20px.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| band, in x | 130 to 270 | 130 to 270 |
| square, in x | 165 to 235 | 165 to 235 |
| square, in y | 115 to 185 | 115 to 185 |
| bars, in y | 140 to 160 | 140 to 160 |

All these edges fall on whole pixels, the ones of the gaps too: there is no pixel of an in-between color in my render.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The word `dashed` draws the two bars. With `solid` (81 characters), they are gone, and 1,400 pixels change: 35 × 20px on each side.
- The negative margin does two things: it opens the gap in the middle, and it makes the square 70px high. With `margin:0 130` (81 characters), the square is only 30px high, the bars are gone, and 4,200 pixels change.
- `-5%130` needs no space: the `%` ends the first number. With `-20 130`, the same picture takes 83 characters.
- One percent less or one percent more, `-4%` or `-6%` (82 characters too), and 980 pixels change.
- `border` comes before `border-width`, because the short form also resets the width. With `border-width` first (82 characters too), the border goes back to 3px, and 34,812 pixels change.
- `border-width` takes the two thicknesses at once. With two borders, `border-block:135px dashed#EA9A52` and `border-inline:35px dashed#EA9A52`, the same picture takes 107 characters.
- The two thicknesses are needed. With `border-width:35` (78 characters), the inside is 270px high, the top and bottom borders no longer hide the other gaps, and 16,800 pixels change.
- The 130, the 135 and the 35 have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 88 characters.
- `&` is three characters shorter than `html`: with `html{`, the same picture takes 85 characters. `*{` has the same length as `&{`, but it gives the borders to body too, and 27,300 pixels change.
- There is no space before the `#` of the border. With one, the same picture takes 83 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 91 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge is where the target has it. The colors of the target image vary a little, mostly near the edges, by at most 22 levels out of 255.

The page must have no doctype. With one, the margins and the widths without a unit are ignored, and 36,492 pixels change. Adding `px` is not enough: html no longer fills the height, and 11,620 pixels change. With `height:70px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

---
title: "The long bar is the narrowest box: three blocks and a bar in 90 characters"
ref: 2025-04-10
permalink: /2025/04/10/the-long-bar-is-the-narrowest-box/
description: "How one dashed border on html and body, and two scales, draw the three rectangles and the bar of the April 10, 2025 CSS Battle target."
target: /assets/targets/2025-04-10.png
target_url: https://cssbattle.dev/play/pnTtq23rhOq5sIQIoVCg
colors: ["#ffffff", "#bfc8d1"]
player: selenit
chars: 90
score: 769.64
match: 100
code: |
  <style>*{border:dashed 11q#1354;margin:28%166 190;scale:5 7;*{margin:3 14-58%;scale:3.4.21
---

The April 10 target shows three blue-gray rectangles side by side on a white background. Under them, a long bar of the same color has the same total width. Ilya Streltsyn gives the same dashed border to html and to body. html is tiny, and each of its long sides gets three dashes: once enlarged, these are the three rectangles. body is even narrower, too small for its dashes to have a gap: once stretched, it is the solid bar.

Use **Teaching colors** to tell html and body apart, and **Wide view** to see body go past the bottom of the canvas before it is flattened.

{% include animations/2025-04-10.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html and body */
  border: dashed 11q#1354;     /* 10px, 27% opaque */
  margin: 28%166 190;          /* html: 68 × 20px, all border */
  scale: 5 7;                  /* html: 340 × 140px */
  * {                          /* body */
    margin: 3 14-58%;          /* 20 × 24.8px, all border */
    scale: 3.4.21              /* times 5 7: 340 × 36.5px */
```

## How it works

### 1. Two boxes, one border

The code only has a `<style>`. The browser puts it in head, and neither is displayed. That leaves html and body.

- The first `*` matches both. They share the border.
- The nested `*` matches what is inside html, so body but not html. It comes later, so its margin and its scale win on body.

`11q` is 11 × 0.945 = 10.39px. Chrome rounds a border down to whole pixels: it is 10px thick.

### 2. html has no inside

`28%166 190` is three values: 28% at the top, 166 on each side, 190 at the bottom. A percentage margin is counted from the width of the page: 28% of 400 is 112px.

- For the width, 400 − 2 × 166 = 68px.
- For the height, the page has no doctype, so it is in quirks mode, and html fills the height of the window minus its margins: 300 − 112 − 190 = -2px. The borders alone take 20px, so html is 20px high.

Its top border and its bottom border touch. html is a strip of 68 × 20px.

### 3. body takes no room in html

`3 14-58%` is also three values: 3 at the top, 14 on each side, -58% at the bottom.

Inside the borders of html, 48px of width are left. 48 − 2 × 14 = 20px: that is just enough for the left and right borders of body, which touch.

58% of those 48px is 27.8px. The negative margin does two things:

- body fills html in height, minus its margins: 0 − 3 + 27.8 = 24.8px. Without it, body would only be 20px high.
- The 3px, the 24.8px and the -27.8px add up to 0. body takes no room, and html stays closed. With `3 14 0`, body pushes it open to 43px.

### 4. Three dashes, or none

A dash of a 10px border is 20px long in my Chrome. The gaps adapt, so that each side starts and ends with a dash. I measured what a side gets, depending on its length:

| length of the side | what Chrome draws |
| --- | --- |
| up to 40px | one solid line |
| 50px | 2 dashes, a 10px gap |
| 60px | 2 dashes, a 20px gap |
| 68px | 3 dashes, two 4px gaps |

The top and the bottom of html are 68px long: 3 × 20 + 2 × 4 = 68. The dashes of the two borders are one above the other, and make three squares of 20 × 20px.

The left and right sides of html are only 20px long, so they are solid. They sit in the first and the last square, and the gaps stay empty.

The sides of body are 20px and 24.8px long. None of them has a gap. The four borders fill the whole box, and body is a solid block.

### 5. Two scales

`scale:5 7` enlarges html around its center, at (200, 122): 5 times in width, 7 times in height. The squares become rectangles of 100 × 140px, and the 4px gaps become 20px.

body is inside html, so its own scale multiplies the one of html. `3.4.21` is two numbers, 3.4 and .21:

- in width, 5 × 3.4 = 17, and 17 × 20 = 340px;
- in height, 7 × 0.21 = 1.47, and 1.47 × 24.8 = 36.5px.

The bar is exactly as wide as the three rectangles.

| | x | y | size |
| --- | --- | --- | --- |
| html, before `scale` | 166 to 234 | 112 to 132 | 68 × 20px |
| html, after `scale` | 30 to 370 | 52 to 192 | 340 × 140px |
| body, before any `scale` | 190 to 210 | 125 to 149.83 | 20 × 24.83px |
| body, after both | 30 to 370 | 211.65 to 248.15 | 340 × 36.5px |

### 6. A see-through color

`#1354` is `#113355` with an opacity of 4/15, or 27%. Over white, it gives `#bfc8d1`.

With a see-through color, an overlap would be darker. Here, the four borders of a box meet without overlapping, and the bar is well below the rectangles. The color is the same everywhere.

### 7. On the target

| | x | y | size |
| --- | --- | --- | --- |
| rectangles | 30 to 130, 150 to 250, 270 to 370 | 52 to 192 | 100 × 140px each |
| bar | 30 to 370 | 212 to 248 | 340 × 36px |

The rectangles land exactly in place. The bar starts 0.35px too high and ends 0.15px too low.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border does for two boxes. No background, no width, no height: the three rectangles and the bar are only made of borders.
- `dashed` cuts html in three. With `solid` (89 characters), the two gaps, 5,600 pixels, are filled.
- The two scales multiply. Without `scale:3.4.21` (77 characters), body gets `5 7` a second time and covers the whole canvas: 107,760 pixels change. Without `scale:5 7` (80 characters), everything stays tiny, and 53,380 pixels change.
- `28%166` needs no space: the `%` ends the first value. With `112 166`, the same picture takes 91 characters.
- `14-58%` and `3.4.21` need no space either. A minus sign starts a new number, and so does a second dot. With a space, each one gives the same picture in 91 characters.
- `-58%` allows a fraction of a pixel. With `-28` (89 characters), the bar goes from 212.1 to 248.9: its bottom edge is 0.9px too low, and 1,020 pixels change.
- The 3 at the top sets the place and the height of the bar. With a 0 (90 characters too), the bar goes from 198.9 to 239.9, and 7,480 pixels change.
- `11q` is one character shorter than `10px`, which gives the same picture. With `10q` (90 characters too), the border is only 9px thick. html and body are no longer filled exactly, a hole appears in the bar, and 12,468 pixels change.
- `#1354` is two characters shorter than `#BDC8D1`, the color of the target. With `#BDC8D1`, the code takes 92 characters.
- `scale` is a property of its own. With `transform:scale(5,7)` and `transform:scale(3.4,.21`, the same picture takes 112 characters.
- The rule of body is nested. Side by side, with `* *{`, the same picture takes 92 characters. With `body` instead of the nested `*`, it takes 93.
- The margins have no unit. With `px`, the same picture takes 99 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 100 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the four shapes come out in `#bfc8d1`, and the target is in `#bdc8d1`: the red is off by 2 out of 255. Apart from that, 680 pixels differ, on two rows: y = 211 and y = 248, along the top and bottom edges of the bar. With `#BDC8D1` in the code, only those 680 pixels differ.

The page must have no doctype. With one, the margins without a unit are ignored, and 62,496 pixels change. Adding `px` is not enough: body no longer fills html in height, the bar is only 29.4px high, and 12,240 pixels change. The CSS Battle judge gives the official code a 100% match.

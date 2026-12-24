---
title: "Six borders, five bars: a burger in 119 characters"
ref: 2026-02-21
permalink: /2026/02/21/six-borders-five-bars/
description: "How html, body and an empty h6, with one border rule for all three, stack five brown bars in the February 21, 2026 CSS Battle target."
target: /assets/targets/2026-02-21.png
target_url: https://cssbattle.dev/play/mnsHaKqrtDHd7cphTh0c
colors: ["#f7cb71", "#7c3219"]
player: gunnar
chars: 119
score: 728.67
match: 100
code: |
  <h6><style>*{background:#F7CB71;margin:40 140;border-block:5ch solid#7C3219;*{margin:13 0}+*{border-radius:42q;zoom:.76
---

The February 21 target shows five brown bars on sandy yellow, one above the other. It looks like a burger. The first, third and fifth bars are plain rectangles. The second one has round corners at the top, and the fourth one has round corners at the bottom. Gunnar Bittersmann nests three boxes, html, body and h6, and gives each of them a top and a bottom border. That makes six borders, but only five bars: the two borders of the h6 touch.

With **Teaching colors**, each box has its own color.

{% include animations/2026-02-21.html lang=page.lang %}

## The code, spaced out

```css
<h6>
<style>
* {                               /* html, body and h6 */
  background: #F7CB71;
  margin: 40 140;                 /* html: 120 × 220px, centered */
  border-block: 5ch solid#7C3219; /* top and bottom only */
  * {                             /* body and h6 */
    margin: 13 0
  }
  + * {                           /* body only */
    border-radius: 42q;
    zoom: .76                     /* body, and the h6 inside it */
```

## How it works

### 1. Three boxes, one inside the other

The `<h6>` tag comes first, so the browser opens body on its own and puts the h6 in it. The style tag lands inside the h6. That gives three boxes on the page: html, body in html, and h6 in body. head and style are not displayed.

### 2. Three selectors

- The first `*` matches everything.
- The nested `*` matches what is inside another element: body and h6, but not html.
- `+*` is nested too. It reads as `*+*`: an element that comes right after another one, with the same parent. head is empty and hidden, but it still counts, and body comes right after it. The h6 is alone in body, and style is alone in the h6. So only body matches.

All these selectors have a specificity of zero, so the last rule wins. On body and h6, `margin:13 0` replaces `margin:40 140`.

### 3. html draws the first and last bars

CSS Battle pages have no doctype, so they are in quirks mode. Lengths like `40` work without a unit, and html fills the height of the page. With its margins, html is 400 - 280 = 120px wide and 300 - 80 = 220px tall. It goes from (140, 40) to (260, 260).

Its background still covers the whole canvas, as the background of the root element always does. That is the yellow of the page.

`ch` is the width of a 0 in the font. At 16px, it is 8px in my Chrome, so `5ch` is 40px. The two borders are the bars from y = 40 to 80 and from y = 220 to 260.

### 4. body is the same thing, smaller

`zoom:.76` reduces all the lengths of body, and those of the h6 too:

- The margins: 13 × .76 = 9.88px.
- The borders: 40 × .76 = 30.4px. Chrome rounds a border down to a whole pixel, so they are 30px thick.

The width does not shrink, because body takes the width that html leaves: 120px. On screen, its two borders go from y = 90 to 120 and from y = 180 to 210.

### 5. Corners as big as the border

`42q` is 39.7px, and 30.2px with the zoom. That is almost exactly the thickness of the border. So each corner takes the full height of the bar: the outside is round, and the inside edge stays flat.

The background of body is cut by the round corners. Behind them, the canvas shows, and it is the same yellow.

### 6. An empty h6 for the middle bar

The h6 only holds the style tag, so its content is 0px tall. Its top border and its bottom border touch, and they look like one bar.

They must be 20px each. The browser gives an h6 a font of .67em, so 10.72px here. There, `5ch` is 26.8px, then 26.8 × .76 = 20.4px with the zoom, drawn as 20px. The bar goes from y = 130 to 170.

### 7. The same gap four times

The outer gaps, above and below body, are its margins. The inner gaps are the margins of the h6. They do not merge with the margins of body, because the borders of body are in between. All four are 9.88px, and 10px on screen.

From top to bottom, that is 40 + 10 + 30 + 10 + 40 + 10 + 30 + 10 + 40 = 220px, the height of html.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One `border-block` draws the five bars. The font and the zoom give it three thicknesses: 40, 30 and 20px.
- `5ch` is one character shorter than `40px`, and it follows the font. With `40px` (120 characters), the borders of the h6 are 30px thick like those of body, the middle bar is 60px tall, and 7,713 pixels change.
- `<p>` is one character shorter than `<h6>`, but its font stays at 16px. That gives the same 60px bar, and the same 7,713 pixels change.
- `border` is 6 characters shorter than `border-block`, but it also draws the left and right sides, and 5,331 pixels change.
- `+*` is 2 characters shorter than `body`. With `body{`, the same picture takes 121 characters.
- `+*` can't go either. With the corners and the zoom in the nested `*` (116 characters), the h6 gets round corners and is zoomed twice. Its bar is 30px tall, and 2,060 pixels change.
- The `0` of `13 0` is needed. With `margin:13` (117 characters), body and h6 get margins on the sides too, and 2,977 pixels change.
- `.8` is one character shorter than `.76`. But body's borders become 32px thick, the pile gets taller, and 4,730 pixels change.
- `42q` is one character shorter than `40px`. The two are not quite equal: with `40px`, 149 pixels change, all at the ends of the two round bars.
- In quirks mode, margins need no unit. With `40px 140px` and `13px 0`, the same picture takes 125 characters.
- A `#` needs no space before it. With `solid #7C3219`, it is 120 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 129 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the bars are in the right place, but the round corners are not smoothed exactly like the target. 170 pixels differ by more than 8 in one channel. All of them are at the four round corners, within one pixel of the edge. The CSS Battle judge gives the official code a 100% match.

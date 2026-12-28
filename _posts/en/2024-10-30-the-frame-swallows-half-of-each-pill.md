---
title: "The frame swallows half of each pill: a block with two notches in 97 characters"
ref: 2024-10-30
permalink: /2024/10/30/the-frame-swallows-half-of-each-pill/
description: "How one border, given to html and to two empty p, draws the yellow frame and the two notches of the October 30, 2024 CSS Battle target."
target: /assets/targets/2024-10-30.png
target_url: https://cssbattle.dev/play/97NyxULfYa4ix7qUMBIA
colors: ["#eeb850", "#aa445f"]
player: levito
chars: 97
score: 758.69
match: 100
code: |
  <p><p><style>&,p{border:5ch solid#EEB850;background:#AA445F}p{margin:180 82-480;border-radius:1in
---

The October 30 target shows a dark pink block in a thick yellow frame. Two yellow notches with round corners cut into it, one in the middle of the top edge, one in the middle of the bottom edge. Veit Lehmann gives the same border to html and to two empty p. On html, it is the frame. On each p, it closes on itself and makes a yellow pill. Half of each pill lies on the frame, where it can't be seen. The other half is the notch.

Use **Teaching colors** to see the whole pills, and **Wide view** to see where the second one would land without its negative margin.

{% include animations/2024-10-30.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                         /* two empty p: the pills */
<style>
&, p {                         /* html and the two p, not body */
  border: 5ch solid#EEB850;    /* 40px in my Chrome */
  background: #AA445F          /* only the one of html shows */
}
p {
  margin: 180 82-480;          /* top, sides, bottom */
  border-radius: 1in           /* 96px asked, 40px given */
```

## How it works

### 1. One rule for three boxes

The browser adds html, head and body. A p can't hold another p, so the second `<p>` closes the first one, and both are children of body. The `<style>` tag ends up inside the second p. head and style are not displayed.

Outside any other rule, `&` matches html. So `&,p` gives the border and the background to html and to the two p. body gets nothing: it stays invisible, with its default margin of 8px.

| | x | y | size | content |
| --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px | 320 × 220px |
| first p | 130 to 270 | 220 to 300 | 140 × 80px | 60 × 0px |
| second p | 130 to 270 | 0 to 80 | 140 × 80px | 60 × 0px |

### 2. html is the frame

`5ch` is five times the width of a 0. In my Chrome, that is 40px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window. Its border goes all around the canvas, and its background fills the 320 × 220px that are left inside.

### 3. A p is two borders stuck together

The p are empty, so their content is 0px high. The top border and the bottom border touch: 40 + 0 + 40 = 80px of solid yellow.

The p have the dark pink background too, but it never shows. With a bright green background on the p, no pixel changes.

### 4. Pills, 140px wide

The frame leaves a width of 320px. The margin of body takes 8px on each side, and 304px are left. With 82px on each side, a p is 304 − 2 × 82 = 140px wide.

`1in` is 96px. Two corners of 96px don't fit in a height of 80px, so the browser shrinks all the radii to 40px, half the height. The ends are half circles.

### 5. The first p makes the bottom notch

The content of html starts at y = 40. body has no border, so its 8px margin and the 180px of the first p merge, and the larger one wins. The p starts at y = 40 + 180 = 220 and ends at y = 300, at the bottom of the canvas.

The frame starts at y = 260. The top half of the pill sticks out of it: this is the notch. The bottom half lies on the frame, yellow on yellow.

### 6. The second p makes the top notch

Between the two p, the bottom margin of the first one and the top margin of the second one merge too. When one is negative, the browser adds them up: 180 − 480 = -300px. The second p starts at 300 − 300 = 0, at the top of the canvas. This time, the bottom half of the pill sticks out of the frame.

The second p also ends with -480px. In total, the margins and the two p take 180 + 80 − 300 + 80 − 480 = -440px. Nothing pushes the bottom of html, and the frame closes at y = 300.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| dark pink block | 40 to 360 | 40 to 260 |
| top notch | 130 to 270 | 40 to 80 |
| bottom notch | 130 to 270 | 220 to 260 |

The flat edge of each notch goes from about x = 170 to x = 230. The two round corners have a radius of 40px.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule for the frame and the pills. With the border written once for html and once for p, the same picture takes 119 characters.
- The background is in that rule too, even if the p don't need it. With a separate rule for html, `&{background:#AA445F}`, the same picture takes 99 characters.
- `*` is two characters shorter than `&,p`, but it also gives the border to body (95 characters). A second frame appears inside the first one, the p are only 80px wide, and 31,931 pixels change.
- The second `<p>` costs 3 characters. Without it (94 characters), the top notch is missing, and 5,087 pixels change.
- The `-480` costs 4 characters. Without it (93 characters), the bottom margin is 180px too. The second p lands at y = 480, html is 780px high, the bottom of the frame leaves the canvas, and 13,055 pixels change.
- It has to be exact. With `-470` (97 characters too), the top notch is 10px deeper, and 1,758 pixels change.
- The last p on top is the right order. With `margin:-48 82 188` (97 characters too), the first p is on top and the pills are in the same places. But 188px are left under the second one: html is 528px high, the bottom of the frame leaves the canvas, and 7,968 pixels change.
- The `82` makes up for the 8px of body. With `*{margin:0}` at the start and `90` instead, the same picture takes 108 characters.
- `1in` only has to be big enough. It is one character shorter than `40px`, which gives the same picture in 98 characters. Without `border-radius` (79 characters), the notches have square corners, and 1,753 pixels change.
- `5ch` is one character shorter than `40px`, which gives the same picture in 98 characters.
- No space before the `#` of the border, nor before `-480`. With either one, the same picture takes 98 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 104 characters. The space before `-480px` is then needed.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 106 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its flat areas are `#edb850` and `#ab445f`, one level away from the code. To compare, I give each pixel to the closest of the two colors. In my Chrome (version 159 when this was written), 54 pixels then differ from the target. All of them are on the round corners of the notches, less than 1px away from the curve. The straight edges are identical.

`5ch` depends on the default font, which is Times in my Chrome. With Arial, the borders are 44px thick, and 7,105 pixels change.

The page scrolls: body is invisible, but it goes down to y = 732. If the scroll bar takes some room, 15px in my test, the right side of the frame and the right side of the notches move to the left.

The page must have no doctype. With one, the margins without a unit are ignored, and 53,793 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 80px high, and 33,536 pixels change. The CSS Battle judge gives the official code a 100% match.

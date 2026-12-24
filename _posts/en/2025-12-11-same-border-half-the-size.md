---
title: "Same border, half the size: a magnifying glass in 122 characters"
ref: 2025-12-11
permalink: /2025/12/11/same-border-half-the-size/
description: "How one border on html and body draws the ring and its tilted handle in the December 11, 2025 CSS Battle target."
target: /assets/targets/2025-12-11.png
target_url: https://cssbattle.dev/play/YZTPIItPmYzW8oP3pNCD
colors: ["#f8e4fc", "#62306d"]
player: ludvig
chars: 122
score: 725.05
match: 100
code: |
  <STYLE>*{background:#D7E3;border:32q solid#62306D;border-radius:1in;margin:70 120;*{scale:.5;margin:46 85-75;rotate:135deg
---

The December 11 target shows a dark purple magnifying glass on a very pale pink background: a thick ring, with a short round-ended handle at the bottom right. It could also be a Q. Ludvig gives html and body the same border and the same rounded corners. html becomes the ring. body has no room left inside, so it is a solid bar of border. Half the size and turned, it becomes the handle.

Use **Teaching colors** to tell the ring and the handle apart.

{% include animations/2025-12-11.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {
  background: #D7E3;            /* pink at 20%, over white */
  border: 32q solid#62306D;     /* 30px */
  border-radius: 1in;           /* 96px, more than needed */
  margin: 70 120;               /* html: 160 × 160px, the ring */
  * {                           /* body */
    scale: .5;                  /* the handle, half the size */
    margin: 46 85-75;           /* 46 top, 85 sides, -75 bottom */
    rotate: 135deg              /* tilted */
```

## How it works

### 1. Two boxes, one rule

The browser adds html, head and body. The style goes into head, which is not displayed. Two boxes are left: html, and body inside it.

`*` matches both. They get the same background, the same border and the same rounded corners. The nested `*` only matches what is inside another element: body here, and not html. It comes later, so its margins win on body.

`32q` is 32 quarters of a millimeter: 32 × 0.945 = 30.24px. My Chrome draws a border of exactly 30px.

### 2. A see-through pink

`#D7E3` has four digits. It is short for `#DD77EE33`: the pink `#DD77EE`, with an opacity of 33 in hexadecimal, 20%. The background of html goes to the whole canvas, over white. I measure `#f8e4fc` everywhere, inside the ring too: html does not paint it a second time.

### 3. html makes the ring

120px on each side leave 400 − 2 × 120 = 160px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 70 = 160px. html is a square.

`1in` is 96px. Two such radii do not fit in 160px, so the browser reduces them to 80px, half of the side. The square becomes a disc. With a 30px border, the inside is a hole of 100px across.

### 4. body has no inside

body starts from this 100px hole. Its side margins ask for 2 × 85 = 170px, so nothing is left for its content: the width is 0. But the two borders are still there, 30px each. body is 60px wide, all border.

For the height, in quirks mode, body fills html, minus its own margins. The negative one adds up: 100 − 46 + 75 = 129px.

Its corners also start from 96px, and they are reduced to 30px, half of the width. body is a solid bar with two round ends, 60 × 129px. It has the background too, but the border covers all of it. With a red background on body, no pixel changes.

### 5. Half the size, and turned

`scale:.5` turns 60 × 129px into 30 × 64.5px. The handle is now as thick as the ring.

`rotate:135deg` tilts it. Both work around the center of body, so this center does not move:

- x: 150 + 85 + 30 = 265
- y: 100 + 46 + 64.5 = 210.5

The bar looks the same after half a turn, so 135deg gives the same tilt as -45deg.

### 6. One end hidden in the ring

The upper end of the bar lies on the ring. It has the same color, so it cannot be seen, and it does not reach the hole. Only the lower end sticks out.

On the target, I measure:

| | position | size |
| --- | --- | --- |
| ring | centered on (200, 150), x from 120 to 280, y from 70 to 230 | 160px across, 30px thick |
| hole | x from 150 to 250, y from 100 to 200 | 100px across |
| handle | goes down to the right at 45°, as far as x = 292 and y = 237.5 | 30px thick, round end |

In my render, the handle stops at x = 292.2 and y = 237.7.

## Golf notes

Below, "the same picture" means that no pixel changes at all, compared with my render of the official code.

- The border and the radius are written once for two shapes. Written once for html and once for body, with the background on html only, the same picture takes 164 characters.
- The second rule is nested. Written after the first one, as `}* *{`, the same picture takes 124 characters. With `body` in place of the nested `*`, it takes 125.
- `#D7E3` is one character for each channel, and one for the opacity. The color you see needs six digits: with `#F8E4FC`, the same picture takes 124 characters.
- `1in` only has to be large enough. `96px` and `80px` both give the same picture in 123 characters. `50%` is as short as `1in`, but it makes body an ellipse: 351 pixels change.
- `32q` is one character shorter than `30px`, for the same picture. `31q` gives a thinner border: 1,040 pixels change.
- `scale:.5` lets the handle use the border of the ring. Without it (113 characters), the handle is 60px thick and 4,355 pixels change.
- `135deg` puts the handle on the diagonal. With `45deg` (121 characters), it is tilted the other way and 1,463 pixels change.
- The -75 gives body its length. Without it (119 characters), body is a disc, html grows to 212px high, and 10,621 pixels change.
- No space before the minus sign of `85-75`, nor before the `#` of the border. Each of these spaces adds one character, for the same picture.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 133 characters.
- Nothing is closed at the end. With `}}</STYLE>` added, the same picture takes 132 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the background is `#f8e4fc`, and it is `#f7e5fb` on the target image: one step apart on each channel, out of 255. Apart from that, 786 pixels differ by more than 8 steps. All of them are on the edges of the ring and of the handle, less than 1px away from the line.

The page must have no doctype. With one, the margins without a unit are ignored, and 36,368 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 91px high, and 13,228 pixels change. The CSS Battle judge gives the official code a 100% match.

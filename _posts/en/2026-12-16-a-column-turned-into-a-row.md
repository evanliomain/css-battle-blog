---
title: "A column turned into a row: three drops in 126 characters"
lang: en
ref: 2026-12-16
permalink: /2026/12/16/a-column-turned-into-a-row/
description: "How rotate:135deg on * counts three times, on html, on the body and on each drop, to turn a column of three teardrops into the row of the December 16, 2026 CSS Battle target."
target: /assets/targets/2026-12-16.png
target_url: https://cssbattle.dev/play/cgq4W0qqi2TV7lAnuSYk
colors: ["#2f2f2f", "#d9d9d9"]
player: emohdaziz
chars: 126
score: 720.37
match: 100
code: |
  <p><hr><p><style>*{rotate:135deg;background:#2f2f2f;* *{border:32Q solid#d9d9d9;border-radius:50%50%0;margin:80 262}p{scale:-1
---

The December 16 target shows three light grey teardrops in a row on a dark grey background. Each one is a disc of radius 30 with a point: the two outer drops point up, the middle one points down. Mohamed Ali stacks three boxes in a column, far to the right of the page, and lets one `rotate:135deg` do the rest. Because it sits on `*`, it turns `html`, the `body` and each drop. `html` and the `body` share the same center, so together they turn the column by 270° into a row, right at y = 150.

**Wide view** shows the 400 × 500 `html` before it turns, and **teaching colors** tell the `<hr>` from the two `<p>`.

{% include animations/2026-12-16.html lang=page.lang %}

## The code, spaced out

```css
<p><hr><p>                       /* three siblings: the <hr> closes the first <p> */
<style>
* {                              /* html, body, and everything below */
  rotate: 135deg;                /* html, body and each drop turn 135° */
  background: #2f2f2f;           /* html's background is the canvas */
  * * {                          /* = * * *: the <p>, the <hr>, the <p> */
    border: 32Q solid #d9d9d9;   /* 30.24, drawn 30 */
    border-radius: 50% 50% 0;    /* three round corners, one point */
    margin: 80 262;              /* no width left: a 60 × 60 box */
  }
  p {                            /* = * p */
    scale: -1;                   /* half turn for the two outer drops */
  }
}
```

## How it works

### 1. Three boxes in a column

The page has no doctype, so it runs in quirks mode, where `80` means 80px. `<p><hr><p>` gives three siblings in the `body`: a `<p>` cannot hold an `<hr>`, so the `<hr>` closes the first `<p>`.

The inner rule `* *` is nested in `*{…}`, so it means `* * *`: an element with at least two ancestors. That is the `<p>`, the `<hr>` and the `<p>`, but not the `body`, which keeps its default 8px margin and has no border.

Each of the three boxes gets `margin:80 262`. The `body` is 384 wide (400 minus its two 8px margins). 262 + 262 is more than that, so the content gets no width at all, and the box is only its border. `32Q` is 30.24px, and Chrome draws a border with whole pixels: 30. So each box is 60 × 60, from x 270 to 330.

The 80 margins between the boxes merge into one, so the boxes are 140 apart: their centers are at y 110, 250 and 390. The first and last margins go through the `body` (it has no border or padding), so the `body` is 340 tall, and `html` is 80 + 340 + 80 = 500 tall. I measured `html` at 400 × 500 and the `body` at (8, 80), 384 × 340, before the rotations.

`background:#2f2f2f` is on every element. `html`'s background paints the whole canvas, and the others are dark on dark.

### 2. Three drops

`border-radius:50%50%0` has three values: top left, then top right and bottom left, then bottom right. So three corners get a radius of 50%, which is 30 on a 60 box, and the bottom-right corner stays square. A 60 × 60 box with three corners of 30 is a disc of radius 30 with one point, 30√2 = 42.4 from its center.

### 3. Each drop turns

`rotate:135deg` is on `*`, so the three drops get it too. Each one turns 135° clockwise around its own center. The point starts at the bottom right, at 45°, and ends at 180°: it points left.

The two `<p>` also get `scale:-1`. A scale of −1 in both directions is a half turn, so their point goes to the right. The `<hr>` keeps its point on the left.

### 4. html and body turn too

`html` also turns 135°, around the center of its box, (200, 250). The `body` turns 135° around its own center, which is (8 + 384 / 2, 80 + 340 / 2) = (200, 250): the same point. The two rotations add up to 270° around (200, 250).

A 270° clockwise turn is a quarter turn counterclockwise. The column becomes a row. The `<hr>`'s point, on the left, goes down. The `<p>`s' points, on the right, go up.

Each drop has now turned 135° three times: 405°, which is 45°, for the `<hr>`, and 225° for the two `<p>` with their half turn.

### 5. Why the row is at y = 150

Before the turn, the column was at x = 8 + 262 + 30 = 300, which is 100 to the right of the center. A quarter turn counterclockwise sends "right" to "up": the row ends up 100 above the center, at 250 − 100 = 150. The 140 between the boxes becomes the spacing of the row: x = 200 − 140 = 60, 200 and 340.

So `margin:80 262` does two jobs. 262 empties the boxes and sets the height of the row; 80 sets the gaps between the drops and the size of `html`. I checked the result: the drops are centered at (60, 150), (200, 150) and (340, 150), and the points reach y 107.6 and 192.4.

## Golf notes

- One `rotate` written once turns each drop three times. No other selector is needed for `html` and the `body`: they share a center, so their turns just add up.
- `* *` inside `*{…}` reaches the grandchildren of `html` and leaves the `body` alone, with no tag names.
- `margin:80 262` sizes and places the boxes with no `width`, `height` or `position`: the box is its border.
- `32Q` is 30.24px and draws a 30px border. The quirks-mode unitless number does not work in the `border` shorthand: `border:30 solid` draws nothing.
- `<hr>` closes the `<p>` before it, so `<p><hr><p>` is three siblings, and only the two `<p>` need `scale:-1`.
- The code ends inside the last rule: no closing braces.

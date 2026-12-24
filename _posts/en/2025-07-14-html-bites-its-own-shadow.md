---
title: "html bites its own shadow: two horns on a navy bar in 127 characters"
ref: 2025-07-14
permalink: /2025/07/14/html-bites-its-own-shadow/
description: "How html and body share two shadows, and how html cuts two horns out of its own one, in the July 14, 2025 CSS Battle target."
target: /assets/targets/2025-07-14.png
target_url: https://cssbattle.dev/play/mQBoj1aRRGKFdqIMHsbz
colors: ["#ceedff", "#05476c", "#2bbbf3"]
player: eguiluz
chars: 127
score: 719.23
match: 100
code: |
   <style>*{background:#ceedff;box-shadow:0-5pc#05476c,0 2in 0 26q#2bbbf3;margin:422-25-420}&{border-radius:9in;margin:-58%50 127
---

The July 14 target shows a wide navy blue bar on a very light blue background. A bright blue horn stands at each end of the bar, with its tip up. David Eguiluz gives the same two shadows to html and to body. html is a tall box with a round bottom, and it cuts the two horns out of its own blue shadow. body makes the bar with its navy shadow, then hides everything below it.

Use **Wide view** to see the two boxes, which both go past the canvas, and **Teaching colors** to tell the shadows apart.

{% include animations/2025-07-14.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                          /* a line of text in body */
<style>
* {                             /* html and body */
  background: #ceedff;          /* the canvas, and the color that hides */
  box-shadow:
    0 -5pc#05476c,              /* 80px higher: the bar */
    0 2in 0 26q#2bbbf3;         /* 192px lower, 24.57px wider: the horns */
  margin: 422 -25 -420          /* body: 350 × 403px, from y = 190 */
}
& {                             /* html */
  border-radius: 9in;           /* cut down to 150px */
  margin: -58% 50 127           /* 300 × 405px, from y = -232 */
```

## How it works

### 1. Two boxes that go past the canvas

There is no tag in the body: only html and body are drawn. `*` styles both, then `&`, which matches html here, gives html its own margins and its round corners.

| | x | y | size |
| --- | --- | --- | --- |
| html | 50 to 350 | -232 to 173 | 300 × 405px |
| body | 25 to 375 | 190 to 593 | 350 × 403px |

The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. `-58%` is 58% of the width of the canvas, 232px. The height is 300 + 232 − 127 = 405px.

body starts 422px below the top of html: -232 + 422 = 190. The -25px on each side make it 50px wider than html.

### 2. A half circle at the bottom of html

`9in` is 9 × 96 = 864px. Two corners of 864px do not fit on a side of 300px, so the browser cuts the radius down to 150px. The bottom of html is a half circle, centered at (200, 23). It stops at y = 173.

### 3. html cuts the horns

The second shadow, `0 2in 0 26q`, is 2 × 96 = 192px lower than its box. The `0` is the blur, and `26q` is the spread: 26 × 0.945 = 24.57px more on every side.

For html, this makes a shape from x = 25.43 to x = 374.57, with corners of 174.57px. Its top corners are centered at y = 110, right where the bar starts.

A shadow is never painted under its own box. The html box goes down into the shadow and cuts a hollow in it. Two pieces are left, one on each side: the horns. Their outer edge is the round corner of the shadow. Their inner edge is the half circle of html.

This hollow does not come from the background. I removed the background of both boxes: the hollow is still there, and it is white, like the page.

### 4. body makes the bar

The first shadow, `0-5pc`, is 5 × 16 = 80px higher than its box, with no blur and no spread. For body, it sticks out from y = 110 to y = 190, over the full 350px. That is the navy bar.

body comes after html, so its shadow goes over the blue one. It cuts the horns straight at y = 110.

### 5. body hides the rest

The blue shadow of html goes down to y = 389.57. The background of body has the color of the canvas, and it covers this shadow from y = 190. body is 350px wide and the shadow 349.14px: nothing sticks out on the sides.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| bar | 25 to 375 | 110 to 190 |
| left horn | 25 to 78 | 20 to 110 |
| right horn | 322 to 375 | 20 to 110 |

### 6. The two spare shadows

Each box has both shadows, but only one of them shows:

- the navy shadow of html only sticks out above y = -82, far above the canvas;
- the blue shadow of body starts at y = 357.43, below the canvas.

### 7. The no-break space keeps html short

The code starts with a no-break space (U+00A0). It counts as text, so it makes a line in body. body does not change with it: 403px high in both cases, from y = 190. html does. Without the no-break space, html goes from 405 to 827px high, 422px more, which is the top margin of body.

The half circle then moves down, out of the canvas. html has straight sides in the canvas, and the horns are cut straight at x = 50 and x = 350.

What matters is that body is not empty. An empty body lets its top and bottom margins touch. I replaced the no-break space with a top padding of 1px on body: html is 405px high again, and no pixel changes.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows for two boxes. With the navy shadow in `*` and the blue one in `&`, the same picture takes 138 characters.
- The no-break space is one character. Without it (126 characters), or with an ordinary space (127 characters), 1,744 pixels change. Written `&nbsp;`, it gives the same picture in 132 characters.
- `&` comes after `*`. In the other order (127 characters too), the margins of `*` win on html as well: html starts at y = 422, below the canvas, and 32,735 pixels change.
- `9in` only has to be 150px or more. `2in` gives the same picture in 127 characters too, and `150px` in 129. But `50%`, also three characters, gives corners taller than they are wide, and 3,633 pixels change.
- `5pc` is one character shorter than `80px`, and `2in` two shorter than `192px`. `26q` is one shorter than `25px`, which is not quite the same length: with `25px`, 293 pixels change.
- `-58%50` needs no space after the `%`. With `-232 50`, the same picture takes 128 characters.
- The -420 makes body tall enough to hide the blue. Without it (123 characters), body is one line high, 18px, and 28,044 pixels change.
- The background is on both boxes. With `background` in `&` only (127 characters too), the blue shows under the bar, and 37,291 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 139 characters.
- No space before the two `#`. With them, the same picture takes 129 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 477 pixels differ from the target. All of them are on the curved edges of the two horns, less than 1px away from the curves. The bar is identical. With `25px` in place of `26q`, 432 pixels differ.

If you copy the code, check that the first character is still a no-break space. The page must also have no doctype. With one, the margins without a unit are ignored, and 58,215 pixels change. Adding `px` is not enough: html no longer fills the height, it is only 20px high, and 27,999 pixels change. The CSS Battle judge gives the official code a 100% match.

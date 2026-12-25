---
title: "100px out of an ellipse: a pointed almond in 121 characters"
ref: 2025-01-24
permalink: /2025/01/24/100px-out-of-an-ellipse/
description: "How a border-image removes the middle of an ellipse and joins its two sides to draw the two-blue almond of the January 24, 2025 CSS Battle target."
target: /assets/targets/2025-01-24.png
target_url: https://cssbattle.dev/play/q2Ig5mxx6sjlLe3bCSm2
colors: ["#e0e7ff", "#328fc1", "#2d3464"]
player: selenit
chars: 121
score: 597.96
match: 99.9
code: |
  <style>&{background:linear-gradient(#328FC1 50%,#2D3464 0);border-image:radial-gradient(5%8%,#0000 85q,#E0E7FF)50%150/50%
---

The January 24 target shows an upright almond on a very pale lavender background, with a point at the top and a point at the bottom. Its upper half is medium blue, its lower half navy. Ilya Streltsyn paints the two blues on the whole canvas, then covers them with a lavender sheet that has an oval hole. The sheet is a `border-image`: it drops the 100px in the middle of the hole, and stretches the two sides until they meet. The oval becomes an almond.

Use **Teaching colors** to tell the left and right pieces of the sheet from the part that disappears.

{% include animations/2025-01-24.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html: 400 × 300px */
  background:
    linear-gradient(
      #328FC1 50%,              /* medium blue, down to y = 150 */
      #2D3464 0                 /* navy after that */
    );
  border-image:
    radial-gradient(
      5% 8%,                    /* a small ellipse, 20 × 24px */
      #0000 85q,                /* the hole: 80.3px on each side */
      #E0E7FF                   /* lavender everywhere else */
    )
    50% 150                     /* the cuts: 150px from each edge */
    /50%                        /* each corner fills a quarter of html */
```

## How it works

### 1. Two layers on one box

There is only a `<style>` tag, and only html is styled: outside any other rule, `&` matches it. The page has no doctype, so it is in quirks mode, and html fills the window: 400 × 300px. body is empty and paints nothing.

html gets two layers:

- its background, with the two blues. `#328FC1` stops at 50%, which is y = 150. `#2D3464 0` can't start before that, so it starts at the same place, and the edge is sharp;
- its border image, painted on top of the background.

The blues are everywhere under the lavender. The almond is the only place where they show.

### 2. An oval hole

The gradient has no size of its own, so it takes the one of html. `5%8%` gives an ellipse of 5% × 400 = 20px by 8% × 300 = 24px, in the center.

A length in the gradient is measured along the horizontal axis. A `q` is a quarter of a millimeter, so `85q` is 80.3px. The transparent part goes 80.3px to the left and to the right. The ellipse is 24 ÷ 20 = 1.2 times higher than wide, so it goes 96.4px up and down.

`#E0E7FF` has no position. It would sit at the edge of the small ellipse, at 20px. That is before 80.3px, so it is pushed to 80.3px, right where the transparent part stops. The hole has a sharp edge.

At this point, it is a plain oval, 160.6 × 192.8px. No points yet.

### 3. The middle has no room

`50%150` says where to cut the image: at 50% of the height, 150px, from the top and from the bottom, and at 150px from the left and from the right. The two horizontal cuts fall on the same line. The two vertical ones, x = 150 and x = 250, leave a strip of 100px between them.

`/50%` gives the sizes on the canvas. Each corner takes half of the width and half of the height of html: 200 × 150px. The four corners fill everything. The strip in the middle has a width of 0: it is not painted at all.

| | in the image | on the canvas |
| --- | --- | --- |
| left corners | x = 0 to 150 | x = 0 to 200 |
| strip | x = 150 to 250 | no room |
| right corners | x = 250 to 400 | x = 200 to 400 |

html has no border: its computed width is 0px. The image is painted anyway, because `/50%` gives it its own widths.

### 4. The two sides meet

Each corner is 150px wide in the image and 200px on the canvas. It is stretched 1.333 times in width. The height does not change.

On each side, the hole goes past the cut by only 80.3 − 50 = 30.3px. Once stretched, that is 40.4px. The almond is 2 × 40.4 = 80.8px wide.

The points come from the cut. 50px from its center, the edge of the ellipse is no longer flat: it is already going down. On the left, it is 75.4px above the center when it reaches the cut, and it is still climbing. On the right, it is the mirror image. When the two cuts touch, on x = 200, the two slopes make a corner. The points are at y = 74.6 and y = 225.4.

### 5. Almost two circles

The edges of the target fit two arcs of circles, with a radius of 90px, centered at (150, 150) and (250, 150). The almond is where these two circles overlap.

The arcs of the code come from a stretched ellipse. It is 80.3 × 1.333 = 107.1px on one axis, and 96.4px on the other. That is not a circle. But only a small part of it is left on each side, and there it follows the circle: it is outside it all along, by 0.5px at most.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| almond | 160 to 240 | 75 to 224 |
| upper half | 160 to 240 | 75 to 150 |
| lower half | 160 to 240 | 150 to 224 |

In my render, the lower point goes down to y = 225. The rest of the box is the same.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The cut turns the oval into an almond. With the same two gradients in one `background`, the radial one first (97 characters), the whole oval shows, and 15,808 pixels change.
- `/50%` removes the middle. With `/auto` (122 characters), each piece keeps its size, the strip comes back, and it is the same oval. Without it (117 characters), the image has no width, nothing covers the two blues, and 111,500 pixels change.
- `150` sets how much is removed. With `140` (121 characters too), the strip is 120px wide, the almond is smaller, and 3,396 pixels change. With `160`, the strip is 80px wide, the almond is bigger, and 3,464 pixels change.
- `150` has no unit: in a slice, a plain number counts pixels of the image. With `37.5%`, the same picture takes 123 characters.
- The ellipse has to be higher than wide. With a circle, `1q` (119 characters), the almond is just as wide, but only 126px high, and 1,420 pixels change.
- `5%8%` needs no space, thanks to the `%`. With `5q 6q`, which has the same proportions, the same picture takes 122 characters. With `20px 24px`, it takes 126.
- Without any size (116 characters), the ellipse reaches the corners of the canvas. The hole has no edge any more, only a long fade, and 114,540 pixels change.
- `85q` is one character shorter than `80px`, and closer: with `80px` (122 characters), 148 pixels change. With `84q`, 432 pixels change, and with `86q`, 440.
- The last color of the hole needs no position. With `#E0E7FF 0`, the same picture takes 123 characters.
- `#2D3464 0` is two characters shorter than `#2D3464 50%`, for the same picture. Without the `0` (119 characters), the lower half fades from one blue to the other, and all of its 4,250 pixels change.
- `#0000` is the short way to write `transparent`, which gives the same picture in 127 characters.
- `&` is three characters shorter than `html`, for the same picture. `*` is just as short, but body matches it too. It paints its own almond, a bigger one, on top, and 2,744 pixels change.
- No space after a `)` or a `%`. With `) 50% 150`, the same picture takes 123 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 130 characters.

## If you try it at home

The target is a JPEG image, so its colors vary a little around those of the code. To compare, I give each pixel the closest of the three colors. In my Chrome (version 159 when this was written), 116 pixels then differ from the target. All of them are on the curved edges of the almond, less than 0.5px away from the two circles. The line between the two blues is at the same place.

Everything fits in the window, so the page does not scroll.

The page must have no doctype. With one, html is only 8px high, the image is squeezed into that strip, and 112,782 pixels change. With `;height:100%` added at the end, the picture is the same again. The CSS Battle judge gives the official code a 99.9% match. The ten first solutions of that day all have 99.9%.

---
title: "An image with no room, a room with no image: a half ring in 83 characters"
ref: 2024-12-07
permalink: /2024/12/07/an-image-with-no-room/
description: "How one border-image on html paints a whole ring, then loses its bottom half, to draw the December 7, 2024 CSS Battle target."
target: /assets/targets/2024-12-07.png
target_url: https://cssbattle.dev/play/BpMaOeghQL7vSLSxKCPp
colors: ["#ffffff", "#0b2429", "#63a3a0"]
player: selenit
chars: 83
score: 781.34
match: 100
code: |
  <style>&{border-image:50%50%0/50%radial-gradient(1q,#fff 5ch,#0B2429 0 25vw,#63A3A0
---

The December 7 target is cut in two halves, gray-green at the top and white at the bottom. A very dark half ring stands on the line between them. Ilya Streltsyn draws everything with one `border-image` on html, and its gradient makes a complete ring. The bottom half is lost on the way: the pieces that hold it have no room, and the places at the bottom of the canvas have no image.

Use **Teaching colors** to tell the white of the gradient from the white of the page.

{% include animations/2024-12-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                       /* html: 400 × 300px, with no border */
  border-image:
    50% 50% 0             /* cuts: top, sides, bottom */
    / 50%                 /* places: half of html, on all four sides */
    radial-gradient(
      1q,                 /* a tiny circle, 0.945px */
      #fff 5ch,           /* white up to 40px in my Chrome */
      #0B2429 0 25vw,     /* dark from there to 100px */
      #63A3A0             /* gray-green after that */
```

## How it works

### 1. One box, no border

Outside any other rule, `&` matches html. The page has no doctype, so it is in quirks mode, and html fills the window: 400 × 300px. body is there, but nothing is painted on it.

In my Chrome, the border style of html is `none` and its border width is 0. The border image is painted all the same, because `/50%` gives it its own widths.

### 2. A complete ring

The gradient is as big as html, and it starts from the center, at (200, 150). Its three colors are in rings:

| | from | to |
| --- | --- | --- |
| white | 0 | `5ch`, 40px |
| dark | 40px | `25vw`, 100px |
| gray-green | 100px | the edges |

`5ch` is five times the width of a 0. In the default font of my Chrome, a 0 is 8px wide. `25vw` is a quarter of the 400px of the canvas.

The `0` after `#0B2429` asks for a start before the end of the white. A color stop can't go back, so the browser moves it to 40px. The edge is sharp.

`1q` is the radius of the gradient, 0.945px. A single length makes a circle, not an ellipse. The gray-green has no position, so it would be at the end of this radius. That is before 100px, so it is moved to 100px, and this edge is sharp too.

### 3. The cuts share out the image

`50%50%0` says where the image is cut: halfway from the top, halfway from each side, and 0 from the bottom. The two side cuts meet, so nothing is left between them.

| piece | part of the image | size |
| --- | --- | --- |
| top corners | the top half | 200 × 150px each |
| left and right sides | the bottom half | 200 × 150px each |
| bottom corners | nothing | 200 × 0px each |

The bottom half of the ring is still in the image, but it belongs to the sides.

### 4. The widths share out html

`/50%` gives the same share on all four sides: 150px at the top and at the bottom, 200px on the left and on the right.

| piece | size of its place |
| --- | --- |
| top corners | 200 × 150px each |
| left and right sides | 200 × 0px each |
| bottom corners | 200 × 150px each |

The two tables only agree on the first line:

- the top corners have an image as big as their place. They are painted with no stretching;
- the sides have an image, but no room: 300 − 2 × 150 = 0px;
- the bottom corners have room, but no image.

### 5. Two tests on the bottom half

To give some room to the sides, I wrote `/50%50%0`, with 0 at the bottom. The sides are now 150px high, and the bottom half of the ring comes back.

To give an image to the bottom corners, I wrote `50%50%1` for the cuts. They now hold the last row of the image, 1px high and all gray-green. It is stretched over 150px, and the bottom half of the canvas turns gray-green.

### 6. Two different whites

The hole of the ring is painted: it is the `#fff` of the gradient. The bottom half is not. With a red background on html, the bottom half turns red, all 60,000 pixels of it, and the hole stays white.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| half ring | 100 to 300 | 50 to 150 | 200 × 100px, 60px thick |
| hole | 160 to 240 | 110 to 150 | 80 × 40px |
| white half | 0 to 400 | 150 to 300 | 400 × 150px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `border-image` cuts and places the image in 11 characters, `50%50%0/50%`. The gradient itself knows nothing about the cut: it is a plain ring, centered in html.
- The `0` of the cuts removes the bottom half. With `50%/50%` (79 characters), the whole ring is painted, and 57,488 pixels change. With `50%50%1` (83 characters too), 60,000 pixels change.
- The `0` can go to the widths instead: `50%/50%50%0`. The roles are swapped: the sides have room but no image, and the bottom corners have an image but no room. The same picture takes 84 characters, because a space is needed between the `0` and `radial-gradient`.
- `/50%` is needed. Without it (80 characters), the page stays white, and 57,488 pixels change.
- `/50%` is shorter than the sizes in pixels. With `/150px 200px`, the same picture takes 92 characters. With `/auto` (85 characters), the bottom has no width anymore, the sides get some room, and the whole ring is back.
- The cuts in % can touch each other. With `150 200 0`, the same picture takes 85 characters.
- `1q` is shorter than `circle`, and the last color needs no position. With `circle` (87 characters), the dark fades to gray-green, and 44,285 pixels change. It needs a `0` after the last color, and then the same picture takes 89 characters.
- With no size for the gradient (80 characters), it is an ellipse and the outside fades: 48,696 pixels change.
- `0` is two characters shorter than a second `5ch`, which gives the same picture in 85 characters. With nothing (81 characters), the white fades to the dark, and 13,158 pixels change.
- `5ch` is one character shorter than `40px`, and `25vw` one shorter than `100px`. Each of these gives the same picture in 84 characters.
- `&` is three characters shorter than `html`. `*` is as short and also gives the same picture: body paints its own image too, but its box has the same center, so its rings land on those of html.
- The gradient comes last, so its parenthesis can stay open. Written first, the same picture takes 84 characters.
- No space after a `%`. With `50% 50% 0/50% radial-gradient`, the same picture takes 86 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 93 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 223 pixels differ from the target. All of them are on the two curves, less than 1px away: 163 on the outside of the ring and 60 around the hole. My render has hard edges there, the target has smooth ones. The straight line at y = 150 is identical.

The hole depends on the default font. With `font-size:20px` on html, a 0 is 10px wide, the radius of the hole goes from 40 to 50px, and 1,418 pixels change. With `40px` in place of `5ch`, the font changes nothing.

The page must have no doctype. With one, html is only 8px high, and 56,688 pixels change. With `height:300px` on html as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

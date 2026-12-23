---
title: "One ellipse, squeezed four times: two pills and four discs in 125 characters"
ref: 2026-03-07
permalink: /2026/03/07/one-ellipse-squeezed-four-times/
description: "How one border-image turns a wide ellipse into four round discs, and how two borders of body link them: the March 7, 2026 CSS Battle target."
target: /assets/targets/2026-03-07.png
target_url: https://cssbattle.dev/play/Z6huvrkg1R64KHFPkdfV
colors: ["#ffffff", "#222222", "#f3ac3c"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>&{*{margin:60 99;border-block:solid 64q#fff}border-image:250 400/50%radial-gradient(9%10%,#fff 64q,#222 0 106q,#F3AC3C
---

The March 7 target shows two white pills on orange, one above the other. A dark disc sits behind each end of each pill. Ilya Streltsyn draws a single ellipse in a gradient. A `border-image` cuts four large pieces of it, and squeezes each one into a quarter of the canvas: the ellipses become circles. The two borders of body then join the white discs into pills.

Use **Teaching colors** to tell the four pieces and the two borders apart.

{% include animations/2026-03-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                              /* html */
  * {                            /* everything inside: only body shows */
    margin: 60 99;               /* a box of 202 × 180px */
    border-block:
      solid 64q #fff             /* a white bar at the top, one at the bottom */
  }
  border-image:
    250 400 /                    /* slices: 250px top and bottom, 400px left and right */
    50%                          /* each corner fills a quarter of html */
    radial-gradient(
      9% 10%,                    /* an ellipse: 36 × 30px radii */
      #fff 64q,                  /* white up to 60.5px */
      #222 0 106q,               /* dark up to 100.2px */
      #F3AC3C                    /* then orange, with a sharp edge */
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8 levels out of 255, compared with my render of the official code.

### 1. Two boxes

At the top level, `&` is the root, html. The `*` inside it matches everything in html: head, style and body. head and style are not displayed, so only body shows.

CSS Battle pages have no doctype, so they are in quirks mode. There, html and body fill the height of the page, and margins work without a unit.

- html is 400 × 300px, the whole canvas.
- body is 400 − 2 × 99 = 202px wide, and 300 − 2 × 60 = 180px tall. It starts at (99, 60).

### 2. An image with one ellipse

html has no border, but its `border-image` is still painted, because the code gives it its own width. The gradient makes an image as big as html: 400 × 300px.

`9%10%` gives the two radii of the shape: 9% of 400 = 36px across, and 10% of 300 = 30px down. It is an ellipse, 6 wide for 5 tall.

The lengths of the colors are measured sideways, from the center to the right. Up and down, they are multiplied by 30/36:

| | Across | Down |
| --- | --- | --- |
| White, `64q` | 60.5px | 50.4px |
| Dark, `106q` | 100.2px | 83.5px |

The orange has no position, so it should come at the end of the shape, at 36px. But a color cannot come before the previous one. It is pushed to `106q`, and the edge is sharp. The `0` of the dark color works the same way: it is pushed to `64q`.

### 3. Slices bigger than half

`250 400` cuts the image 250px from the top, 250px from the bottom, 400px from the left and 400px from the right. That is much more than usual: the slices overlap.

- The two top corners take the full width, and the image from y = 0 to y = 250.
- The two bottom corners take the full width, and the image from y = 50 to y = 300.

The dark ellipse goes from y = 66.5 to y = 233.5. So each of the four corners holds both ellipses, whole.

### 4. Squeezed into circles

`50%` sets the size of the corners: half the width and half the height of html, so 200 × 150px. Each piece goes from 400 × 250px to 200 × 150px. That is × 0.5 across, and × 0.6 down.

| | Across | Down |
| --- | --- | --- |
| White | 60.5 × 0.5 = 30.2px | 50.4 × 0.6 = 30.2px |
| Dark | 100.2 × 0.5 = 50.1px | 83.5 × 0.6 = 50.1px |

The two radii are now the same: these are true circles. The ellipse was 6 wide for 5 tall, and the squeeze is 5 across for 6 down. They cancel out.

### 5. Four centers

The center of the image is at (200, 150).

- Across, it lands at 200 × 0.5 = 100 in each corner. So the discs are at x = 100 on the left, and x = 300 on the right.
- In the top corners, it lands at 150 × 0.6 = 90.
- The bottom corners start 50px lower in the image. The center is at 100 in the piece, and it lands at 150 + 100 × 0.6 = 210.

The four corners fill the canvas. The edges and the middle of the `border-image` have no room, so nothing is painted twice.

### 6. Two bars on top

`border-block` sets the top and bottom borders only. `64q` is 60.5px, and my Chrome rounds this border down to 60px. The bars go from y = 60 to y = 120, and from y = 180 to y = 240. Between them, body has 60px of empty space with no background: the orange of html shows.

The bars are painted after the image of html, so they cover the inner part of the dark discs. They have the height of the white discs, and they go from x = 99 to x = 301, one pixel past the two centers. The white discs become the round ends of the pills. Without the bars, 18,248 pixels change.

## Golf notes

- One gradient draws the background and the four discs. Nothing needs a position: the slices place everything.
- The slice places the discs. With `240 400`, same length, the top and bottom discs get closer, and 3,884 pixels change. With `250` alone (121 characters), the slices are too narrow, and 27,080 pixels change. With `400` alone (121 characters), the discs are no longer round, and 13,636 pixels change.
- `50%` is half of the width and half of the height at once. With `150px 200px`, the same picture takes 134 characters.
- The width makes the border image show. Without `/50%` (122 characters, with a space before `radial`), it follows the border of html, which is 0px. The canvas stays white, and 90,248 pixels change.
- `9%10%` makes the circles round. With a real circle in the image, `1q` (122 characters), the discs are too tall, and 7,784 pixels change.
- It also puts the end of the shape before `106q`, so the orange needs no position. With no size at all (119 characters), the dark color fades slowly into the orange, and 76,776 pixels change. With no size and a `0` after the orange (121 characters), the edge is sharp again, but the discs are too flat, and 3,464 pixels change.
- The `0` before `106q` keeps the edge of the white sharp. Without it (123 characters), the white fades into the dark, and 13,710 pixels change. With `64q` instead of `0`, the same picture takes 127 characters.
- `border-block` leaves the sides open. With `border` (119 characters), two white columns link the two bars, and 7,200 pixels change.
- `64q` replaces `60px` for the bars. With `60px`, the same picture takes 126 characters.
- `99` is one character shorter than `100`, and the picture is the same: the extra pixel is on the white disc. With `90`, same length, the corners of the bars stick out of the white discs, and 24 pixels change.
- The gradient is at the very end, so its `)` can go. With the slices after the gradient, or with `border-image` before `*{`, the same picture takes 126 characters.
- A `%` or a `#` is enough to separate two values. With one space in `9% 10%`, in `50% radial` or in `64q #fff`, the same picture takes 126 characters.
- `&` replaces `html`, and `*` replaces `body`. With either name, the same picture takes 128 characters.
- With `*{` instead of `&{`, same length, body gets the image too, and it replaces its white borders: 23,436 pixels change.
- The orange needs its `#`. Without it (124 characters), the whole `border-image` is dropped. Everything is white, and 90,248 pixels change.
- The end of the code closes everything. With `)}</style>`, the same picture takes 135 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 748 pixels are more than 8 levels away from the target. They are all on the edges of the discs. In my render, the gradient goes from one color to the next with no shade in between. The target has blended shades there. The CSS Battle judge gives the official code a 100% match.

---
title: "One gradient, two scales: a map pin in 137 characters"
lang: en
ref: 2026-11-29
permalink: /2026/11/29/one-gradient-two-scales-a-pin/
description: "How one radial-gradient, shared by html and a body zoomed 25 times, draws the November 29, 2026 CSS Battle target: an olive map pin with a hole, between two small disks."
target: /assets/targets/2026-11-29.png
target_url: https://cssbattle.dev/play/ldMDRGZ78mdN16SGyFSh
colors: ["#222730", "#b1b34c"]
player: koda_pig
chars: 137
score: 708.39
match: 100
code: |
  <style>*{background:radial-gradient(1q,#222730.8px,#B1B34C 0 5vw,#222730)50%/30vw;*{border-radius:50%50%0;zoom:25;rotate:45deg;margin:3 5
---

The November 29 target is dark gray, with an olive map pin in the middle: a round head with a hole, ending in a point at the bottom. Two small olive disks sit on its left and right. koda_pig draws everything with one background. On `html`, the gradient paints small disks in a row. The `body` gets the same gradient, but under `zoom:25`: the tiny dark dot at the center of each disk becomes the hole of the pin, and the olive covers the whole box.

Use **Wide view** to see the tiles that repeat past the canvas edges.

{% include animations/2026-11-29.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html and body */
  background:
    radial-gradient(1Q,            /* a circle */
      #222730 0.8px,               /* dark up to 0.8px (body: 20) */
      #b1b34c 0 5vw,               /* olive up to 20px (body: 500) */
      #222730)                     /* then dark */
    50% / 30vw;                    /* centered tiles, 120px wide */
  * {                              /* inside html: the body */
    border-radius: 50% 50% 0;      /* three round corners, one sharp */
    zoom: 25;                      /* every length × 25 */
    rotate: 45deg;                 /* the sharp corner points down */
    margin: 3 5;                   /* 75 125 */
  }
}
```

## How it works

### 1. One gradient, one disk

`radial-gradient(1q, …)` gives the gradient a size: one length means a circle of that radius. `1q` is a quarter millimeter, 0.24px, so the circle is tiny. But the color stops are lengths, and they are measured from the center no matter how big the circle is.

- `#222730 .8px`: dark from the center up to 0.8px.
- `#B1B34C 0 5vw`: olive from 0.8px (a stop can't go back, so `0` is pulled up to 0.8px) up to `5vw`, 20px.
- `#222730`: the last stop has no position, so it would sit at 100% of the circle, 0.24px. That is before 20px, so it is pulled up to 20px too. The edge of the disk is sharp.

The result is an olive disk of radius 20, with a dark dot of radius 0.8 at its center.

### 2. Three disks on the canvas

The page has no doctype, so it runs in quirks mode. `html` fills the canvas, 400 × 300, and its background is used for the whole canvas.

`30vw` is 30% of 400, so 120px: the tile width. The height is `auto`, and a gradient has no size of its own, so the tile takes the full height of the background area: 300. I measured `background-size: 120px auto` on `html`.

`50%` centers one tile: from x = 140 to 260. The others repeat beside it. Each tile has its disk at its center: x = 80, 200 and 320, all at y = 150. The tiles at the edges have their disks at −40 and 440, off the canvas. And since a tile is 300 tall, there is only one row.

### 3. The body, 25 times bigger

The nested `*{…}` matches the elements inside another one. Here, the one that shows is the `body`. It also gets everything from the outer `*`, so it has the same background.

With `zoom:1`, it would paint the same three disks on top of the canvas, and nothing would change. `zoom:25` multiplies all of its lengths by 25:

- The margins become 75 at the top and bottom, and 125 on the sides. The width is 400 − 2 × 125 = 150. In quirks mode, the `body` is also stretched to the height of `html` minus its margins: 300 − 2 × 75 = 150. I measured the `body` at (125, 75), 150 × 150.
- The gradient stops grow too. The dark dot of 0.8px becomes a hole of radius 20. The olive goes up to `5vw` × 25 = 500px, much further than the corners of the box (106px from the center). To check that `vw` is zoomed, I changed `5vw` to `1vw`: the olive then stopped at 100px, and the tip of the pin was cut.
- The tile becomes 3000px wide, centered on the box: its disk is centered on the box too, at (200, 150).

So the `body` is an olive square with a round hole of radius 20 in the middle. It is opaque, and it covers the middle disk of the canvas. The two other disks are outside of it.

### 4. Three round corners

`border-radius:50%50%0` gives 50% to the top left and the top right, 0 to the bottom right, and the bottom left copies the top right. On a 150 × 150 box, 50% is 75: three corners are quarter circles, and only the bottom right one is sharp. The background is cut to that shape.

### 5. The point at the bottom

`rotate:45deg` turns the box clockwise around its center, (200, 150). The sharp corner was 75 to the right and 75 below the center. After the turn, it is straight below, at 75 × √2 = 106: the tip of the pin is at y = 256. The three round corners now make one round head of radius 75. The hole is a circle at the center, so turning does not move it.

## Golf notes

- One background for two jobs. The stops are in `px` and `vw`, which `zoom` multiplies: a dot nobody sees on the canvas becomes the hole of the pin, and a disk of 20 becomes an olive surface wider than the box.
- `1q` makes the gradient a circle in two characters. It also pulls the last stop up to 20px, so the disk gets a sharp edge without writing a position for the last color.
- `50%/30vw` gives the tile size and centers it in one go. The height stays `auto`, so one row of disks fills the canvas, and the zoomed tile is centered on the `body`.
- The `body` needs no `width` or `height`: `margin:3 5` under `zoom:25` gives 150 × 150, thanks to quirks mode.
- `#222730.8px` needs no space: the color ends at the dot. The rule is not closed, and `50%50%0` and `3 5` have no units.

## If you try it at home

In my local Chrome, the two side disks show a tiny dark point at their center: the 0.8px dot of the canvas gradient, which nothing covers there. It is a few pixels, and the site gives this code a 100% match.

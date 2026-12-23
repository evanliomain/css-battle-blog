---
title: "The X is a gap: four purple pieces in 181 characters"
ref: 2026-03-20
permalink: /2026/03/20/the-x-is-a-gap/
description: "How one gradient, cut into pieces by border-image on three boxes of zero size, makes the March 20, 2026 CSS Battle target: four rounded purple pieces around a yellow X."
target: /assets/targets/2026-03-20.png
target_url: https://cssbattle.dev/play/EUTCCc7nMttLoXXdSs9B
colors: ["#fade8b", "#a76dff", "#352939"]
player: gabriele19
chars: 181
score: 671.26
match: 100
code: |
  <p><style>*{+*{box-shadow:0 0 0 25vw#FADE8B}*{p{--x:.1%/42q/122q}rotate:45deg;font:257%a}margin:37.5%50%;border-image:radial-gradient(#A76DFF 1.231em,#352939 0)var(--x,316/265q/270q
---

The March 20 target shows four purple pieces, each round on one side, around a thin yellow X. Gabriele uses three boxes with no size at all, and one `border-image` that paints around them. On body, the image is cut into four corners that do not quite meet. The gap between them, with a yellow shadow behind, is the X.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see how far the image goes beyond the canvas.

{% include animations/2026-03-20.html lang=page.lang %}

## The code, spaced out

```css
<p>
<style>
* {                                  /* html, body and p */
  + * {                              /* body, which comes after head */
    box-shadow: 0 0 0 25vw #FADE8B;  /* a yellow square, 200px wide */
  }
  * {                                /* body and p, but not html */
    p {
      --x: .1% / 42q / 122q;         /* another way to cut the image */
    }
    rotate: 45deg;                   /* the turns add up */
    font: 257% a;                    /* body: 41.12px, p: 105.7px */
  }
  margin: 37.5% 50%;                 /* nothing left for the box */
  border-image:
    radial-gradient(#A76DFF 1.231em, #352939 0)  /* a disc on a dark ground */
    var(--x, 316 / 265q / 270q       /* html and body: slice / width / outset */
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8, compared with my render of the official code.

### 1. Three boxes on one point

The browser adds html, head and body by itself. The p goes in body, and the `<style>` in the p. head and `<style>` are not displayed, so three boxes remain: html, body and p.

A margin in % is a share of the width of the parent, even at the top and at the bottom. For html, 50% of 400 is 200px on the left and on the right, and 37.5% of 400 is 150px at the top and at the bottom. The canvas is 400 × 300px, so nothing is left: html is a box of 0 × 0px at (200, 150), the center.

For body, the parent is 0px wide. Its margins are 0, and so are those of the p. The three boxes are all 0 × 0px, on the same point.

### 2. An image around a point

`border-image` takes an image, then three values split by `/`: the slice, the width and the outset. It does not need a border here, because the width is given.

The outset pushes the image out of the box. With `270q`, which is 255.1px, on each side of a point, the image is a square of 510.2px. The gradient is drawn in this square: a disc in the middle, with a radius of `1.231em`, and the dark color from there on. A position of `0` cannot come before the previous one, so the dark starts right at the edge of the disc.

### 3. Four corners that do not meet

The slice says where the image is cut, from each side. `316` is 316px, more than half of the image. So there is nothing left for the edges and the middle, and only the four corners are painted. Each corner takes 316 × 316px of the image, and the whole disc is in it. The disc appears four times.

The width says how large the pieces are on the page. `265q` is 250.4px. Each corner is shrunk from 316 to 250.4px, to 79.2% of its size, and the disc with it.

Two pieces of 250.4px make 500.8px, in a square of 510.2px. A gap of 9.4px is left between the pieces, in the shape of a plus sign. Nothing is painted there.

### 4. Two radii for one gradient

The radius is in `em`, so it follows the font size.

- **html** keeps the default font, 16px. The radius is 19.7px in the image, and 15.6px once shrunk.
- **body** has `font:257%a`, so 41.12px. The radius is 50.6px in the image, and 40.1px once shrunk.

The centers of the four discs are 53px away from the center of the canvas, in both directions. On a diagonal, this is 75px.

### 5. The gap becomes a yellow X

body also has a shadow, `0 0 0 25vw`, with no offset and no blur. It grows by 100px on each side of the point: a yellow square of 200px. A shadow is painted before the border-image of its own box. So the four dark pieces with their discs cover the yellow square, except in the gap. There, a yellow plus sign is left, with two bars of 200 × 9.4px.

body turns by 45°. The plus sign becomes an X, and the four discs go to the top, right, bottom and left, 75px from the center.

html does not turn. It is behind body, and its dark color fills the rest of the gap, beyond the yellow. Its own four discs are behind the yellow bars and the pieces of body, so they never show. Without the shadow (149 characters), parts of them appear in the gap as four purple dashes, with a white hole in the center: 4,164 pixels change.

### 6. The p cuts the same image in another way

For the p, the font is 257% of the one of body: 105.7px. The radius of the disc is 130.1px. The outset is `122q`, 115.3px, so the image is a square of 230.6px. The disc is wider than the image, but it does not reach its corners.

The slice is `.1%`, about a quarter of a pixel. Only a very thin rim of the image is used. On each side, this rim is purple in the middle and dark at both ends. The width, `42q`, stretches it to 39.7px.

- The four corners are dark.
- On each edge, there is a purple rectangle, 80px wide and 39.7px deep, with dark on both sides.
- The middle is not painted, because the code does not ask for `fill`. The X and the inner halves of the discs stay visible.

The p turns by 45° too, inside body, which has already turned: 90° in all, so its square is straight. Each purple rectangle covers the outer half of a disc of body. The disc is 80px wide as well, so the two make one piece, 80px wide and 80px long, round toward the center.

## Golf notes

- The variable saves writing the gradient twice. With `316/265q/270q` in `*`, and a whole `border-image` in a separate `p` rule, the same picture takes 224 characters.
- `border-image` comes last, so its `)`, the `}` and the `</style>` can be left out. With them, the same picture takes 191 characters. With `border-image` first in `*`, it takes 182.
- The margins are in %, so they are 0 for body and the p. `margin:150 200` is one character shorter (180), but body and the p get these margins too and move away: 32,490 pixels change.
- `font:257%a` sets a size with a one-letter font name. `font-size:257%` gives the same picture in 185 characters. Without any font size (170 characters), the three discs have the same radius of 19.7px in the image: 21,208 pixels change.
- `+*` is two characters shorter than `body`, which takes 183 for the same picture. With the shadow directly in the nested `*` (178 characters), the p has one too, on top of the X: 19,536 pixels change.
- The two images are squares, because the boxes have no size and the outset is the same on all sides. So the default ellipse is a circle. With `circle,` written in the gradient, the same picture takes 188 characters.
- The `0` after `#352939` gives the disc its sharp edge. Without it (179 characters), purple fades slowly into the dark color: 87,212 pixels change.
- `.1%` is there for straight sides. With `1`, a rim of 1px (179 characters), the curve of the disc shows in the stretched rim: 216 pixels change.
- `25vw` is one character shorter than `100px`, and `265q` than `250px`. Each of these two swaps gives the same picture in 182 characters.
- No space is needed after a `%`, nor before a `#`. With `37.5% 50%`, `257% a` or `25vw #FADE8B`, the same picture takes 182 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the four pieces and the X are where the target has them, but their edges are not smoothed in the same way. 848 pixels differ from the target by more than 8 in one channel, up to 198. They are all within 1px of an edge: 596 along the yellow bars and 252 along the round sides. The CSS Battle judge gives the official code a 100% match.

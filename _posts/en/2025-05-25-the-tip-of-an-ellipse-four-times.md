---
title: "The tip of an ellipse, four times: two lenses and a loop in 158 characters"
ref: 2025-05-25
permalink: /2025/05/25/the-tip-of-an-ellipse-four-times/
description: "How border-image cuts the tips of a giant ellipse to draw two lenses, and how two rings draw the band and the loop of the May 25, 2025 CSS Battle target."
target: /assets/targets/2025-05-25.png
target_url: https://cssbattle.dev/play/CvNROnWqTk2boFBkxy0A
colors: ["#243d83", "#4a9a86", "#e3cc9e"]
player: gabriele19
chars: 158
score: 688.73
match: 100
code: |
  <p><p><style>&{border-image:radial-gradient(#E3CC9E,310q,#243D83 0)21%669/50%/310q}p{height:300;border:53q solid#4A9A86;border-radius:9in;margin:85 192-755-68
---

The May 25 target shows a vertical green band on a navy blue background. On the left, the band opens into a round loop that goes past the edge of the canvas. In the middle of the loop, there is a cream lens. A second lens, the same size, stands alone on the right. Gabriele draws the background and the two lenses with one gradient: `border-image` only keeps the tips of a giant ellipse. The band and the loop are two rings that cross.

Use **Wide view** to see the ellipse and the rings, which are much larger than the canvas, and **Teaching colors** to tell the four pieces of the image apart.

{% include animations/2025-05-25.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                          /* the two rings */
<style>
& {                             /* html, 400 × 300px */
  border-image:
    radial-gradient(
      #E3CC9E, 310q,            /* cream up to 293px */
      #243D83 0                 /* navy after that */
    )
    21% 669 /                   /* where to cut the image */
    50% /                       /* each corner takes a quarter of the frame */
    310q                        /* the frame goes 293px out of html */
}
p {
  height: 300;                  /* 400px with the borders */
  border: 53q solid#4A9A86;     /* 50px in my Chrome */
  border-radius: 9in;           /* half circles at both ends */
  margin: 85 192-755-68         /* 260px wide, and the second p goes up */
```

## How it works

### 1. An image larger than the canvas

html is as large as the canvas, 400 × 300px. A border image is painted in a frame, and this frame is html by default. The last value, `310q`, moves it out on every side. 1q is a quarter of a millimeter, so 310q is 292.9px. The frame is 400 + 2 × 292.9 = 985.8px wide, and 300 + 2 × 292.9 = 885.8px high.

The gradient has no size of its own, so it fills the frame. By default, it is an ellipse with the proportions of the frame.

### 2. A length alone between two colors

In the gradient, `310q` comes after a comma. It belongs to no color. It says where the middle of the blend between the two colors is.

Then `#243D83 0` asks for navy at 0. A position cannot go back before the previous one, so navy also starts at `310q`. There is no room left for a blend: cream stops and navy starts at the same place.

The length is measured along the horizontal axis. The ellipse is 292.9px from its center to its sides, and 292.9 × 885.8 ÷ 985.8 = 263.2px from its center to its top. It covers the whole canvas.

### 3. A cut that just takes the tip

`21% 669` says where to cut the image.

- `21%` is counted on the height: 21% of 885.8 is 186.0px, from the top and from the bottom.
- `669` is 669px, from the left and from the right.

The top of the ellipse is at 442.9 − 263.2 = 179.7px from the top of the image. The strip stops at 186.0px. So only the tip of the ellipse gets into the strip, over 6.3px. The same happens at the bottom.

The left cut and the right cut overlap, because 669 is more than half of 985.8. The top left piece goes from 0 to 669px, and the top right one from 316.8 to 985.8px. The tip is in the middle, at 492.9px: it is whole in both pieces.

### 4. Each piece is stretched over a quarter

`50%` gives each corner half of the width and half of the height of the frame: 492.9 × 442.9px. The four corners fill everything, and nothing is left for the edges and the center.

Each piece of 669 × 186px is stretched to that size:

- the height is multiplied by 442.9 ÷ 186.0 = 2.38, so the tip goes from 6.3px to 15px;
- the width is multiplied by 492.9 ÷ 669 = 0.737, so the middle of the tip goes from 492.9px to 363.2px. On the canvas, that is 363.2 − 292.9 = 70.3px from the left edge.

The top pieces end at y = 150, and the bottom pieces start there. The top tip and the bottom tip meet on this line and make a lens. The right side does the same, mirrored. The rest of the pieces is navy: this is the background.

### 5. Two rings that cross

html has no border of its own, but the two p do. They have no text, only a green border. body has a margin of 8px, so a p starts at 8 − 68 = -60px and ends at 392 − 192 = 200px. With `height:300` and the two borders, it is 400px high.

`border-radius:9in` is 864px, far too much for a box 260px wide. The browser shrinks it to 130px, half of the width. Both ends are half circles.

The bottom margin of the first p and the top margin of the second one collapse: 85 − 755 = -670px between the two boxes.

| | x | y |
| --- | --- | --- |
| first p | -60 to 200 | 85 to 485 |
| second p | -60 to 200 | -185 to 215 |

The first p gives the top of the loop, and the second one the bottom. Their right sides follow each other from the top to the bottom of the canvas: this is the band. The left sides are out of the canvas.

### 6. The hole has the shape of the lens

Inside the first ring, the empty part starts at y = 135. Inside the second one, it stops at y = 165. Where the two empty parts overlap, there is a hole in the shape of a lens.

The left lens is right there. In my Chrome, no pixel of it is hidden by the rings. On the target, I measure:

| | x | y |
| --- | --- | --- |
| left lens | 23 to 116 | 135 to 165 |
| right lens | 283 to 376 | 135 to 165 |
| loop | 0 to the band | 85 to 215 |
| band, at the top and at the bottom | 150 to 200 | |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `#243D83 0` does not repeat the length. With `#243D83 310q`, the same picture takes 161 characters. With `#243D83` alone (156 characters), the two colors blend into each other, and 90,821 pixels change.
- The size of the ellipse is precise. With `309q`, 736 pixels change, and with `311q`, 506. Without this length (153 characters), both lenses disappear, and 3,780 pixels change.
- `21%` is just as precise. With `20%`, the strip stops before the ellipse, and both lenses disappear. With `22%`, the right lens gets much bigger, and 4,886 pixels change. The left one cannot grow: the rings hide what goes past the hole.
- `669` moves the lenses apart. With `50%` in its place, each piece takes half of the tip. There is a single lens in the middle of the canvas, half hidden by the band, and 5,489 pixels change. With `21%` alone (155 characters), the left and right pieces do not reach the tip, and both lenses disappear.
- Without the last `/310q` (153 characters), the frame is as large as html. The whole background turns cream, and 87,043 pixels change.
- Without `50%` but with its two slashes (155 characters), the frame has no thickness, because html has no border. Nothing is painted, and 90,823 pixels change.
- `9in` is two characters shorter than `130px`, for the same picture. `1in` is too small: the loop gets flat, and 4,788 pixels change.
- `53q` is one character shorter than `50px`, for the same picture.
- Both p share the same margins. With a bottom margin of 0 (`margin:85 192 0-68`, 156 characters), the second ring goes below the canvas, and 17,374 pixels change.
- The minus signs replace the spaces in `192-755-68`. With spaces, the same picture takes 160 characters.
- No space after a `%` or before a `#`. With a space in `21% 669`, or in `solid #4A9A86`, the same picture takes 159 characters.
- The height and the margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 170 characters.
- `&` is html here. With `html` written in full, the same picture takes 161 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 167 characters.

## If you try it at home

In my Chrome (version 159 at the time of writing), 1,040 pixels differ from the target. 892 of them are on the edges of the curves, 1px away at most. The 148 others are inside the green, and differ by one level out of 255. The straight edges of the band are identical.

The page must not have a doctype. With one, the height and the margins without a unit are ignored, and 62,852 pixels change. Adding `px` is not enough: the lenses move to the top edge of the canvas, and 7,484 pixels change. With a height of 300px on html as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

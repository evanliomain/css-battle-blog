---
title: "Each slice is the whole image: three squares with a disc in 154 characters"
ref: 2025-01-07
permalink: /2025/01/07/each-slice-is-the-whole-image/
description: "How the background of html draws one square, and its border image the two others, on the January 7, 2025 CSS Battle target."
target: /assets/targets/2025-01-07.png
target_url: https://cssbattle.dev/play/9LuvQNWYiDjNI8AxbTNI
colors: ["#4c4c6b", "#fae29e", "#4a9a86"]
player: selenit
chars: 154
score: 692.17
match: 100
code: |
  <style>&{background:radial-gradient(#4C4C6B 35%,#FAE29E 0)space#4A9A86;margin:110 160;border-image:radial-gradient(#FAE29E 35%,#4C4C6B 0)0 280/36%5em/25vw
---

The January 7 target shows three squares in a row on a green background. The first and the third are dark purple, with a pale yellow disc. The middle one has the same two colors, swapped. Ilya Streltsyn draws them all with html. Its background makes the middle square. Its `border-image` makes the two others: the left slice takes the whole image, the right slice takes it too, and each one is squeezed into a square of 80px.

Use **Teaching colors** to tell the two slices from the background.

{% include animations/2025-01-07.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  background:
    radial-gradient(
      #4C4C6B 35%,              /* the dark disc, up to 19.8px */
      #FAE29E 0                 /* then pale yellow */
    )
    space                       /* painted only once */
    #4A9A86;                    /* the green, everywhere else */
  margin: 110 160;              /* 80 × 80px, in the center */
  border-image:
    radial-gradient(
      #FAE29E 35%,              /* the same gradient, colors swapped */
      #4C4C6B 0
    )
    0 280                       /* slices: nothing at the top and bottom, the whole image on the sides */
    / 36% 5em                   /* widths: 100.8px at the top and bottom, 80px on the sides */
    / 25vw                      /* outset: 100px more on each side */
```

## How it works

### 1. A single box

Outside any other rule, `&` matches html. It is the only box with a style. body is still there, 64 × 64px with its default margin of 8px, but it is empty and transparent. If I hide it, no pixel changes.

The page has no doctype, so it is in quirks mode. The margins are read in pixels without a unit, and html fills the height of the window minus its margins. That leaves 400 − 2 × 160 = 80px in width, and 300 − 2 × 110 = 80px in height.

### 2. The middle square, painted once

The gradient has no size and no shape. It takes the size of html, and its 100% is in the corners: 40 × √2 = 56.57px from the center. In a square, that makes a circle. The dark color stops at 35%, so at 19.8px. The `0` puts the yellow at the same place, and the edge is sharp.

The background of html goes to the whole canvas. That is how the green fills it. With no keyword, the gradient would go there too: its tile repeats, and all the green disappears.

`space` only repeats a tile if several whole ones fit in the box. Here the tile is as big as html, so only one fits. I tried a tile half as wide, `0/50%space`. Two fit in width, and they repeat from one side of the canvas to the other. In height, there is still room for only one, and there is a single row.

### 3. An image 3.5 times larger

`25vw` is the outset: 25% of 400px, so 100px. The border image can go 100px out of html on each side. Its area is 80 + 2 × 100 = 280px wide and high.

A gradient has no size of its own, so the image takes the size of this area, not of html. The corners are now 140 × √2 = 197.99px from the center, and 35% of that is 69.3px. To check it, I wrote the disc in pixels: with `1q,#FAE29E 69.3px`, the picture is the same. With `19.8px`, the discs on the sides are much too small.

### 4. Each slice is the whole image

`0 280` says where to cut: 0px from the top and the bottom, 280px from the left and the right. The image is 280px wide. So the left slice is the whole image, and the right slice is the whole image too.

A border image has nine parts. Here, only these two have something in them. The top and the bottom slices are 0px high, the corners too, and nothing is left between the left and the right.

To see it, I replaced the gradient with four vertical bands, red, green, blue and yellow. All four show up in the left square, and again in the right one, in the same order.

### 5. Squeezed into a square

`36%5em` gives the widths on the page:

- `5em` on the sides, 5 × 16 = 80px. The left slice goes against the left edge of the area, x = 60. The right one goes against the right edge, x = 340.
- `36%` at the top and at the bottom, 0.36 × 280 = 100.8px. These two strips are empty, but they take their room. The sides only get what is left between them.

Without this top width, with `0 5em`, the slices are 280px high and the discs are long ovals.

280 − 2 × 100.8 makes 78.4px, not 80. At five times the normal size, I do see squares that go from y = 110.8 to 189.2. At normal size, Chrome drops the decimals of the width: from `100px` to `100.9px`, I always get the same picture, with squares from y = 110 to 190.

So the image goes from 280px to 80px both ways, and the disc from 69.3px to 19.8px. It is the same size as the one in the middle. That is why both gradients can say `35%`.

### 6. A border image, no border

The code gives no border: the computed border width of html is 0px. The image is painted anyway, because its widths are a percentage and a length. A number without a unit would be a multiple of the border. With `36%80`, that is 80 times zero, and the two squares disappear.

### 7. Against the target

| | render | target |
| --- | --- | --- |
| left square, x | 60 to 140 | 60 to 140 |
| middle square, x | 160 to 240 | 160 to 240 |
| right square, x | 260 to 340 | 260 to 340 |
| the three squares, y | 110 to 190 | 110 to 190 |
| the three discs, y | 130 to 170 | 130 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `280` is one character shorter than `100%`, for the same picture. Larger numbers work too: `999` gives the same picture. A smaller one does not hold the whole image. With `279`, 32 pixels change. With `99` (153 characters), the discs are cut, and 3,396 pixels change.
- The first `0` keeps the top and the bottom empty. Without it (152 characters), the corners take the whole image, there are four rectangles in place of the two squares, and 44,800 pixels change.
- `36%5em` needs no space, because the `%` ends the number. With a space, the same picture takes 155 characters. With `100px 5em`, it takes 157. With `35%`, 784 pixels change, and with `37%`, 1,128.
- Without `36%` (151 characters), `5em` counts for the four sides. The two squares on the sides become rectangles 120px high, and 7,648 pixels change.
- The room at the top can also come from the outset. With `0 5em/0 25vw`, the area is only 80px high, and the same picture takes 155 characters.
- `5em` is one character shorter than `80px`, and `25vw` one character shorter than `100px`, for the same picture.
- Without the outset (149 characters), the image stays inside html and covers the middle square: 15,576 pixels change.
- `space` is 4 characters shorter than `no-repeat`, which gives the same picture in 158 characters. With no keyword (149 characters) or with `round` (154 characters), the tile repeats, and the 100,800 green pixels change.
- The colors have to be swapped, so the gradient is written twice. With the first one in both places (154 characters), the two squares on the sides are inverted: 12,800 pixels change. With each color in a variable, the same picture takes 178 characters.
- `35%` is the right whole number. With `34%` in both gradients, 192 pixels change, and with `36%`, 216. With a radius in pixels, `1q,#4C4C6B 20px,#FAE29E` and `1q,#FAE29E 70px,#4C4C6B`, the code takes 158 characters, and 120 pixels change.
- The `0` in each gradient replaces a second `35%`. In the first one, writing `35%` gives the same picture in 156 characters. Without that `0` (152 characters), the disc fades into the yellow, and 5,176 pixels change. Without the one of the border image (152 characters), 10,352.
- The margins have no unit. With `px` on both, the same picture takes 158 characters.
- `space` comes right after the gradient, and touches its closing bracket and the `#`. At the start of the background, it needs a space, and the same picture takes 155 characters.
- `&` is three characters shorter than `html`, for the same picture. `*` is as short, but body gets the rule too, and 17,284 pixels change.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 163 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 234 pixels differ from the target. All of them are on the edge of the discs, 78 for each, less than 0.6px away from a circle with a radius of 20px. The straight edges are identical. My render has only three colors, and the target has in-between shades on these edges.

The two squares on the sides depend on the default font size. With 20px instead of 16px on html, `5em` is 100px. The squares touch the middle one, and 4,776 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 22,400 pixels change. Adding `px` is not enough: html is still 8px high, and 19,408 pixels change. With `height:80px` as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

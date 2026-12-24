---
title: "Only the corners are painted: four white squares around a disc in 91 characters"
ref: 2025-10-12
permalink: /2025/10/12/only-the-corners-are-painted/
description: "How border-image cuts one round gradient into four corners to draw the squares, the cross and the disc of the October 12, 2025 CSS Battle target."
target: /assets/targets/2025-10-12.png
target_url: https://cssbattle.dev/play/fbimhT07ru2sqJij84L5
colors: ["#4763b0", "#ffffff"]
player: ludvig
chars: 91
score: 768.03
match: 100
code: |
  <BODY bgcolor=4763B style=margin:91+141;border-image:59/42%radial-gradient(#0000,8q,#FFF+0>
---

The October 12 target shows four white squares on a blue background, in a two by two grid. A blue cross separates them. A blue disc in the center of the cross takes a small bite out of each square. Ludvig draws all of it with one gradient, a white image with a hole in the middle. `border-image` cuts this image in four and moves the pieces apart.

Use **Teaching colors** to tell the four pieces apart. An enlarged view of the center shows what happens to the hole.

{% include animations/2025-10-12.html lang=page.lang %}

## The code, spaced out

```css
<BODY bgcolor=4763B             /* #4763b0, on the whole canvas */
style=
  margin: 91+141;               /* 118 × 118px */
  border-image:
    59 /                        /* cut the image at 59px from each side */
    42%                         /* paint the pieces on 42% of body */
    radial-gradient(
      #0000, 8q,                /* transparent up to 7.56px */
      #FFF+0                    /* white after that */
>
```

## How it works

### 1. body is a blue square

`bgcolor` is an old HTML attribute, with its own way of reading colors. `4763B` has only five digits. The browser adds a 0 at the end and reads `#4763b0`. This background goes to the whole canvas.

There are 141px on the left and on the right: 400 − 2 × 141 = 118px. The page has no doctype, so it is in quirks mode. There, body fills the height of the window, minus its margins: 300 − 2 × 91 = 118px. body is a square, from x = 141 to x = 259, and from y = 91 to y = 209.

### 2. An image with a hole

The gradient makes an image of the size of body, 118 × 118px. It has two colors and a length alone between them:

- `#0000` is transparent;
- `8q` is 7.56px (1q is a quarter of a millimeter). Alone between two colors, a length says where the middle of the blend is;
- `#FFF+0` asks for white at 0. A position cannot go back before the previous one, so white starts at `8q` too.

There is no room left for a blend. The image is transparent up to 7.56px from the center, and white after that. `#0000+8q`, with the length attached to the first color, gives the same picture.

### 3. Four corners take the whole image

`border-image` cuts an image into nine parts: four corners, four edges and a center. `59` puts the cuts at 59px from each side. The image is 118px wide, and 59 + 59 = 118. All the cuts go through the middle.

So each corner gets a square of 59 × 59px, with a quarter of the hole. The four edges and the center get 0px, and nothing is painted there.

This is easy to see with `58`. The edges then get 2px of the image, stretched into white strips that fill the arms of the cross. 3,480 pixels change.

### 4. `42%` opens the cross

`42%` is the width of the frame where the pieces go. It is counted on body: 42% of 118 is 49.56px. Each corner of 59px is shrunk to fit, and stays in its own corner of body. In my Chrome, each piece is painted on 49 × 49px. Between them, 118 − 2 × 49 = 20px are left: this is the cross.

No border is declared, and the computed `border-width` is 0px. The image is painted anyway, because `42%` gives the frame a width of its own.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left squares | 141 to 190 | |
| right squares | 210 to 259 | |
| top squares | | 91 to 140 |
| bottom squares | | 160 to 209 |

### 5. Four small quarters look like one disc

The hole was in the middle of the image. After the cut, each piece has a quarter of it, in the corner that points to the center. The pieces move apart, and the quarters move with them. They shrink too: 7.56 × 49 ÷ 59 = 6.28px.

The target has a single disc, 40px wide, in the center of the cross. The cross and the disc have the same blue, so the disc only shows where it bites the four squares. There, the small quarters are very close to it.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The style has no quotes, so it cannot contain a space. The `+` takes its place: `+141` and `+0` are just numbers with a sign. With quotes and spaces, the same picture takes 93 characters. With a space and no quotes, the style stops at `margin:91` and the four squares disappear.
- `4763B` is one character shorter than `4763B0`, for the same picture. With `#4763B`, it also takes 92 characters.
- The blue comes from `bgcolor`. With `background:#4763B0` in the style, the same picture takes 96 characters. With a `<style>` tag and the rule on `&`, it takes 92.
- `42%` can touch `radial-gradient`, because the `%` ends the number. The gradient comes last, so its parenthesis can stay open. With `)59/42%` after it, the same picture takes 92 characters.
- Without `/42%`, and with the gradient first (88 characters), the frame has no width: nothing is painted, and 9,484 pixels change.
- With `50%`, the pieces touch: the cross disappears, and 4,260 pixels change. With `41%`, 388 pixels change, and with `43%`, 392.
- `59` is one character shorter than `50%`, for the same picture.
- Without `8q` (88 characters), the image has no hole, and 120 pixels change: 30 per square. With `7q`, 32 pixels change, and with `9q`, 36.
- `#FFF+0` needs its `+0`. Without it (89 characters), white is only reached at the corners of the image, and 9,604 pixels change.
- `#0000` is two characters shorter than `#4763B0`, for the same picture.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 95 characters.

## If you try it at home

The blue of the target is `#4763b1`, and the code paints `#4763b0`: one level less, out of 255, in the blue channel. Apart from that, in my Chrome (version 159 at the time of writing), 31 pixels differ from the target. They are all on the four small curves, less than 1px from the edge of the disc. The straight edges are identical.

The page must not have a doctype. With one, the margins without a unit are ignored, body has no height, and the four squares disappear: 9,484 pixels change. Adding `px` is not enough. With a height of 118px on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

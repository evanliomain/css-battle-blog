---
title: "Squares from a round gradient: two pixel loops in 128 characters"
ref: 2026-03-19
permalink: /2026/03/19/squares-from-a-round-gradient/
description: "How one radial gradient, cut in two ways by border-image on html and two empty images, makes the March 19, 2026 CSS Battle target: two pixel loops with a bar across."
target: /assets/targets/2026-03-19.png
target_url: https://cssbattle.dev/play/xoj9q9vbk9SRcg1KWrYx
colors: ["#3f4869", "#a6d6ae"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  f<img><img><style>*{border-image:radial-gradient(#3F4869 86q,#A6D6AE 0)var(--s,99 198/50%)5pc repeat;*{--s:2/32q/;margin:75 65 0
---

The March 19 target shows two pixel loops side by side, dark blue on pale green, with a bar across the middle. All its sides are straight, but Ilya Streltsyn draws it with a radial gradient, so with a round shape. `border-image` cuts this gradient into pieces and enlarges them, until no curve can be seen. One variable changes the way it is cut.

Use **Teaching colors** to tell the boxes apart, and **Wide view** to see the frame of body, which goes beyond the canvas.

{% include animations/2026-03-19.html lang=page.lang %}

## The code, spaced out

```css
f                          /* a letter that pushes the images by 5.3px */
<img><img>                 /* two images without a source: 0 × 0px */
<style>
* {                        /* html, body and the images */
  border-image:
    radial-gradient(#3F4869 86q, #A6D6AE 0)  /* a dark disc on a green ground */
    var(--s, 99 198 / 50%) /* html: slice / width of the top and the bottom */
    5pc                    /* html: width of the sides; the others: outset */
    repeat;
  * {                      /* body and the images, but not html */
    --s: 2 / 32q /;        /* slice / width / */
    margin: 75 65 0;
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8, compared with my render of the official code.

### 1. A letter and two points

The code starts with the letter f. The browser adds html, head and body by itself, and puts the f and the two images in body, on one line. head and `<style>` are not displayed.

The nested `*` gives body and the images the same margin: 75px at the top, 65px on each side, 0 at the bottom. body starts at (65, 75) and measures 270 × 225px. The images have no source, so they are 0 × 0px, but their margins still take room.

- Across: 65px for body, 5.3px for the f, then 65px of margin. The first image is at x = 135.3. Two more margins of 65px, and the second one is at x = 265.3.
- Down: 75px for body, then 75px for the image. Both are at y = 150, the middle of the canvas.

So the f is a spacer. Without it (127 characters), the whole drawing except the bar in the windows moves 5px to the left: 3,600 pixels change. The letter itself is never seen, because the frame of the first image is painted over it.

### 2. One line, two readings

After the image, `border-image` takes a slice, a width and an outset, split by `/`. The slice says where the image is cut, the width says how large the pieces are on the page, and the outset pushes them out of the box.

The variable `--s` is only set on body and the images. html uses the fallback value. So the same line is read in two ways:

- **html**: `99 198/50% 5pc`. There is only one `/`, so `5pc` is still a part of the width: 50% for the top and the bottom, 80px for the sides. There is no outset.
- **body and the images**: `2/32q/ 5pc`. The value ends with a `/`, so `5pc` is now the outset.

### 3. html: from an ellipse to a bar

On html, the gradient fills the canvas, 400 × 300px. No shape is given, so it is an ellipse with the proportions of the box. `86q` is 81.3px, measured to the side. To the top, the radius is 81.3 × 300 / 400 = 60.9px.

The slice cuts 99px from the top and the bottom, and 198px from the sides. This gives four corners of 198 × 99px, and a strip only 4px wide between them, at the top and at the bottom.

The width gives these pieces a new size. A corner becomes 80 × 150px. The strip becomes 6.1 × 150px, and `repeat` lays it side by side to fill the 240px between the corners. The top row takes 150px and so does the bottom row: nothing is left for the sides and the middle.

In the strip, the ellipse is almost flat. It starts 89.1px from the top. Stretched from 99 to 150px, that is 134.9px. The bar goes from y = 135 to y = 165, as in the target.

In the corners, the curve is still there: the bar has two pointed ends, at x = 63 and x = 337. The frames of the images will cover them. html also paints the whole green ground.

### 4. The images: from a circle to a square frame

An image is a point. With an outset of 80px on each side, its `border-image` is a square of 160 × 160px, so the ellipse is a circle. Its radius, 81.3px, is a little more than half of the side: the circle just goes over the four sides, and stays far from the corners.

The slice is `2`: only a rim of 2px is kept. `32q` makes it 30.2px wide, 15.1 times larger.

- The four corners are green squares of 30 × 30px.
- On each side, 156px of the rim are left. `repeat` keeps the proportions, so this strip is 15.1 times longer too: 2,358px, centered. Only 99.5px of it fit between the corners, which is the 6.6px in the middle of the rim. There, the rim is all dark. This gives a dark rectangle of 100 × 30px.
- The middle is not painted, because the code does not ask for `fill`. The bar of html shows through this window.

### 5. Two frames that share a side

The second image is 130px further right, and a frame is 160px wide. The two frames overlap by 30px, so the right side of the first one is also the left side of the second one. The bar goes through both windows.

The green corners matter too. They make the notches of the target, above and below the shared side and at the four outer corners.

### 6. A frame that cannot be seen

body gets the same slice, width and outset as the images. Its box is larger, so its image is 430 × 385px. The dark disc is far from the rim: its frame is all green. It is painted near the edges of the canvas, on the green of html.

## Golf notes

- The variable saves writing the gradient twice. With two whole `border-image` declarations, the same picture takes 176 characters. With one gradient, then `border-image-slice`, `border-image-width` and `border-image-outset` in the nested rule, it takes 176 too.
- `5pc` stays outside the variable, because both readings end with it. With `5pc` in both values, the same picture takes 130 characters.
- One radius does two jobs. It must be more than 80px for the frames, and it sets the height of the bar. With `85q` or `87q`, the bar loses or gains one row at the top and one at the bottom: 400 pixels change.
- `repeat` is worth its 7 characters. Without it (121 characters), the pieces are stretched to fit, and the curves come back: 15,932 pixels change.
- The two values of `99 198` are needed. With `99` alone (124 characters), the strip in the middle is 202px wide, and the bar becomes a pointed oval: 4,164 pixels change.
- The default ellipse saves a word, and html needs it. With `circle,` in the gradient (135 characters), the bar is too thick: 12,400 pixels change.
- The `0` after `#A6D6AE` gives the gradient its sharp edge. Without it (126 characters), the two colors blend: 87,984 pixels change.
- The last `0` of the margin is needed. With `margin:75 65` (126 characters), the images have a bottom margin too, the page grows to 304px, and the bar loses 4 rows at the top: 800 pixels change.
- `5pc` is one character shorter than `80px`, `32q` than `30px` and `86q` than `81px`. Each of these swaps gives the same picture in 129 characters.
- The nested rule comes last, so its `}`, the one of `*` and the `</style>` can be left out. With them, the same picture takes 138 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs. The place of the images depends on the width of the letter f, 5.3px here with the default font, so another default font could move them. The CSS Battle judge gives it a 100% match.

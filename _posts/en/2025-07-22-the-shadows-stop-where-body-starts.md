---
title: "The shadows stop where body starts: a sleepy frog in 226 characters"
ref: 2025-07-22
permalink: /2025/07/22/the-shadows-stop-where-body-starts/
description: "How three shadows of body and two empty images draw the frog of the July 22, 2025 CSS Battle target."
target: /assets/targets/2025-07-22.png
target_url: https://cssbattle.dev/play/Fd3vvZivSEbFOZFxa2bk
colors: ["#eeeeee", "#246541", "#439f6c", "#000000"]
player: jrojko
chars: 226
score: 646.41
match: 100
code: |
  <img><img><style>*{margin:120 60-80;*{color:439F6C;box-shadow:0-50vw 0-32q#246541,0-5ch 0-15q#eee,0-5ch;background:radial-gradient(1q at top,#000 10px,#eee);*{margin:-195-259 0 1;padding:8 87;border:solid 18q;clip-path:circle(
---

The July 22 target shows a frog on a light gray background: a dark green block, two round half-closed eyes at the top, and two bent light green legs at the bottom. Juraj Rojko draws the block and the legs with three shadows of body. The box of body can't be seen, but no shadow is painted under it, and that is what cuts the legs. Two empty images make the eyes.

Use **Teaching colors** to tell the three shadows and the two images apart, and **Wide view** to see body, which goes past the bottom of the canvas.

{% include animations/2025-07-22.html lang=page.lang %}

## The code, spaced out

```css
<img><img>                          /* two empty images: the eyes */
<style>
* {
  margin: 120 60-80;                /* html: 280 × 260px */
  * {                               /* body, and the images */
    color: 439F6C;                  /* light green, no # */
    box-shadow:
      0-50vw 0-32q#246541,          /* on top: the dark green block */
      0-5ch 0-15q#eee,              /* below: gray, it hollows out the legs */
      0-5ch;                        /* at the bottom: light green, the legs */
    background:
      radial-gradient(1q at top,#000 10px,#eee);  /* a black half disc on gray */
    * {                             /* the images only */
      margin: -195-259 0 1;         /* 195px up, the second one 50px to the left */
      padding: 8 87;
      border: solid 18q;            /* 17px, light green: the eyelids */
      clip-path: circle(            /* the largest centered circle: 50px wide */
```

## How it works

### 1. The same margin, twice

`*` matches html, body and the images. `*{…}` inside it matches body and the images, and the third level only the images. So html and body share `margin:120 60-80`.

The page has no doctype, so it is in quirks mode. There, html and body fill the height, minus their margins. A negative margin adds height:

- html: 300 − 120 + 80 = 260px;
- body: 260 − 120 + 80 = 220px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 60 to 340 | 120 to 380 | 280 × 260px |
| body | 120 to 280 | 240 to 460 | 160 × 220px |
| first image | 121 to 329 | 45 to 95 | 208 × 50px |
| second image | 71 to 279 | 45 to 95 | 208 × 50px |

### 2. Three shadows of body

The first shadow of a list is painted on top, the last one at the bottom. `5ch` is 40px in my Chrome, and `50vw` is 200px. The negative fourth length shrinks the shadow on every side: 1Q is 0.945px, so `-32q` takes off 30.24px and `-15q` takes off 14.17px.

| shadow | color | x | y |
| --- | --- | --- | --- |
| first | dark green | 150.24 to 249.76 | 70.24 to 229.76 |
| second | gray | 134.17 to 265.83 | 214.17 to 405.83 |
| third | light green | 120 to 280 | 200 to 420 |

A box shadow is never painted under its own box, even when the box is transparent. body starts at y = 240, so the second and the third shadows stop there. Of the third one, a strip of 40px is left. The second one covers its middle with the color of the canvas: a bar at the top and a leg on each side remain. The dark green block then hides the middle of the bar.

### 3. The background leaves body

html has no background, so the one of body goes to the whole canvas. That is why body itself is transparent.

The gradient has a radius of `1q`, but its first color stops at `10px`. The second one can't come before the first, so the change is sharp: a black disc with a radius of 10px, gray around it. With `at top`, its center is on the top edge of the box, and only the lower half is visible.

On the canvas, the gradient lines up with the box of html. Its half disc is at x = 190 to 210 and y = 120 to 130, right behind the dark green block.

### 4. Two images, one on the other

An image without a source has no content here. Its padding and its border give it a size: 2 × 87 + 2 × 17 = 208px wide, 2 × 8 + 2 × 17 = 50px high. `18q` is 17.01px, and Chrome rounds it down to 17px.

The background is the same as the one of body, but it starts inside the border: a gray strip 16px high, with a black half disc hanging from its top edge. The border takes the text color, light green. It makes the two eyelids.

The top margin of -195px moves the images from y = 240 to y = 45. The right margin of -259px sets the gap between them: 1 + 208 − 259 = -50px. The second image starts 50px to the left of the first.

### 5. A circle with nothing inside

`clip-path:circle(` has no radius and no position. By default, the circle is in the center of the box, border included, and it touches the closest sides. Here, that is the top and the bottom: a radius of 50 / 2 = 25px.

What is left is two discs, centered at x = 225 and x = 175. The sides of the images disappear, and so do their own shadows: they have the same three as body.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| dark green block | 150 to 250 | 70 to 230 |
| eyes | 150 to 200, 200 to 250 | 45 to 95 |
| gray strip of the eyes | 150 to 250 | 62 to 78 |
| pupils | 165 to 185, 215 to 235 | 62 to 72 |
| legs, outside | 120 to 280 | 200 to 240 |
| legs, inside | 134 to 266 | 214 to 240 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The light green is written once, in `color`. The third shadow and the border of the images take it by themselves. Written in both places instead, the same picture takes 227 characters.
- `color:439F6C` has no `#`: quirks mode accepts it. With the `#`, the same picture takes 227 characters.
- The light green of the target image is `#439e6b`, but `color:439E6B` does not work without the `#`: `439E6` is read as a number, 439 followed by six zeros. The color is dropped and the light green turns black: 4,152 pixels change.
- One background for the canvas and the eyes. With `background:#eee` on body and the gradient on the images, the same picture takes 242 characters.
- The margin of html also places the hidden half disc. With all the margins on body, `*>*{margin:60%120-160` (227 characters), body has the same box, but the half disc shows at the top of the canvas: 158 pixels change.
- The third value, `-80`, gives body its height. Without it (223 characters), body has a height of 0, the three shadows disappear, and 15,802 pixels change.
- The images are 208px wide, but only 50px show. With `padding:8 25`, they are 84px wide and need `margin:-195-197 0 63`: the same picture takes 227 characters.
- Without the -259px, `margin:-195 0 0 1` (224 characters), the two images land in the same place. The left eye is missing, and 1,940 pixels change.
- With its radius written, `circle(25px`, the same picture takes 230 characters. Without the `clip-path` (208 characters), the images show in full, with their shadows, and 13,670 pixels change.
- The order of the shadows matters. With the gray one first (226 characters too), it hides the bottom of the dark green block, and 1,600 pixels change.
- `1q at top` makes a circle without the word. With `circle at top,#000 10px,#eee 0`, the same picture takes 232 characters.
- `50vw` is one character shorter than `200px`, and `18q` one shorter than `17px`: the same picture takes 227 characters with either one. With `40px` for both `5ch`, it takes 228.
- `-32q` and `-15q` are each one character shorter than `-30px` and `-14px`. With these px values (228 characters), 502 pixels change, on the edges of the block and of the legs.
- The minus signs and the `#` stick to the value before them. With a space in each of those nine places, the same picture takes 235 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 244 characters.
- The rules are nested. Side by side, with `*{`, `* *{` and `* * *{`, the same picture takes 232 characters.
- Nothing is closed at the end. With `)}}}</style>` added, the same picture takes 238 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 4,600 pixels differ from the target:

- 3,744 are light green, off by a single level in green and in blue: `#439f6c` instead of `#439e6b`. With `color:#439E6B`, 856 pixels are left;
- 486 come from the edges in `q`, which don't fall on whole pixels. With `-30px` and `-14px` as well, 370 pixels are left;
- those 370 are on the edges of the eyes and of the pupils, less than 1px away from the curve.

The page must have no doctype. With one, the margins, the padding and the color are ignored, and 22,912 pixels change. Adding the `px` and the `#` is not enough: html is only 58px high, body 18px, and 19,304 pixels change. The CSS Battle judge gives the official code a 100% match.

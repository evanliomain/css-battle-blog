---
title: "The square corner changes sides: two eyes and a beak in 224 characters"
ref: 2025-08-17
permalink: /2025/08/17/the-square-corner-changes-sides/
description: "How two identical empty images, read with two different fonts, become the mirrored eyes of the August 17, 2025 CSS Battle target."
target: /assets/targets/2025-08-17.png
target_url: https://cssbattle.dev/play/RY8iqhWYxlPpAhPYVVG0
colors: ["#41434b", "#d95f5b", "#ffffff"]
player: selenit
chars: 224
score: 647.3
match: 100
code: |
  <img><img><style>&{background:conic-gradient(from 34deg at 50%63q,#41434B 81%,#D95F5B 0)0 180q;img{padding:50;background:radial-gradient(1q,#41434B 5vh,#fff)-5vw;margin:62 28 0 52;border-radius:50%50%.1lh 7ex;+*{font:0/530q'
---

The August 17 target shows two big white eyes on a charcoal background. Each eye is shaped like a drop, with one square corner and a dark dot. Between them, a coral triangle points down, like a beak. Ilya Streltsyn draws the two eyes with the same rule on two empty images. The second image only gets another font, and that is enough to move its square corner to the other side. The triangle is in the background of html.

Use **Teaching colors** to tell the two images from the background, and **Wide view** to see how far the background tile goes down.

{% include animations/2025-08-17.html lang=page.lang %}

## The code, spaced out

```css
<img><img>                                            /* two images without a source */
<style>
& {                                                   /* html */
  background: conic-gradient(from 34deg at 50%63q,    /* center: x = 200, y = 59.53px */
      #41434B 81%,#D95F5B 0)                          /* dark for 291.6°, then coral */
    0 180q;                                           /* moved down by 170.08px */
  img {
    padding: 50;                                      /* 100 × 100px each */
    background: radial-gradient(1q,#41434B 5vh,#fff)  /* a dark disc, 15px radius, on white */
      -5vw;                                           /* moved 20px to the left */
    margin: 62 28 0 52;                               /* 80px between the two */
    border-radius: 50%50%.1lh 7ex;                    /* the last two depend on the font */
    + * {                                             /* what comes after an img */
      font: 0/530q'                                   /* font size 0, line height 500.79px */
```

## How it works

### 1. Two empty images

The two `<img>` have no source, so they have nothing to show. `padding:50` makes each of them a box of 100 × 100px. The background fills the padding, so the box can be painted.

body has its default margin of 8px. With `margin:62 28 0 52`, the first image starts at x = 8 + 52 = 60 and y = 8 + 62 = 70. It ends at x = 160. The second one starts 28 + 52 = 80px further, at x = 240.

### 2. The dots

The radial gradient has a radius of `1q`, less than 1px. Its dark color is placed at `5vh`, 5% of the 300px of the canvas: 15px. White has no position, so it would end at 1q. But a color cannot stop before the previous one, so it moves to 15px too. The two colors meet there, with a sharp edge.

That gives a dark disc in the middle of the box. Then `-5vw` moves the background 20px to the left. The background repeats, so the next copy fills the gap on the right. That part is white, so nothing shows. The dots end up at (90, 120) and (270, 120).

### 3. The first eye

`border-radius:50%50%.1lh 7ex` goes around the box from the top left corner. The two top corners get half the side, 50px. The two others depend on the font:

| | first image | second image |
| --- | --- | --- |
| font size | 16px | 0 |
| line height | normal | 500.79px |
| bottom right, `.1lh` | 1.8px | 50.08px |
| bottom left, `7ex` | 50.26px | 0 |

`lh` is the line height, and `ex` is the height of a small x. These are the values I measure in my Chrome. In the first image, the bottom left corner is round, and the bottom right one is square, or nearly so.

### 4. The second eye

`+*` is inside the rule for `img`. It matches any element that comes right after an image: the second img, and the `<style>` tag, which is not displayed.

`font:0/530q'` sets a font size of 0 and a line height of 530q, which is 500.79px. The size of 0 takes `7ex` to 0. The line height takes `.1lh` to 50.08px. The two bottom corners swap their roles, and the second eye is the mirror of the first one. The dots do not swap: both are on the left of their eye, as on the target.

### 5. The triangle

`&` is html, and its background covers the whole canvas. The conic gradient turns around the point (200, 59.53). It starts at 34° from the vertical, clockwise. It is dark for 81% of the turn: 291.6°. That leads to 325.6°, which is 34.4° before the vertical. The rest, 68.4°, is coral.

This coral part opens upward, and the top of the tile cuts it. It makes a triangle that points down, 59.53px high.

### 6. The tile moves down

html is 400 × 300px, and so is the tile. `0 180q` moves it down by 170.08px. The triangle now starts right under the eyes, and its tip is at y = 170.08 + 59.53 = 229.61. The background repeats: above, the bottom of another copy shows, and it is all dark.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| eyes | 60 to 160, 240 to 340 | 70 to 170 |
| dots | 75 to 105, 255 to 285 | 105 to 135 |
| triangle | 160 to 240 | 170 to 230 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `+*` is two characters shorter than `+img`. With `+img`, the same picture takes 226 characters.
- One `font` sets the size and the line height. With `font-size:0;line-height:530q`, the same picture takes 240 characters.
- The second eye needs both. With `font-size:0` only (223 characters), its two bottom corners are square, and 636 pixels change. With `line-height:530q` only (228 characters), its bottom left corner stays round, and 832 pixels change.
- `font` needs a font name. The last `'` opens an empty one. Without it (223 characters), the browser ignores the declaration, the second eye is a copy of the first one, and 1,337 pixels change. With a letter, `530q a`, the same picture takes 225 characters.
- `.1lh` has to read the line height. With `.1em` (224 characters too), the second eye gets two square bottom corners, and 652 pixels change.
- With one full `border-radius` per eye, `50%50%0` then `50%50%50%0`, the code takes 229 characters. 331 pixels change, all on the edges of the eyes.
- Dark comes first in the conic gradient, so the starting angle is positive. With coral first, `from -34deg` and `#D95F5B 19%,#41434B 0`, the code takes 225 characters. The extra 0.4° goes to the other side, and 76 pixels change.
- `-5vw` moves the whole background. With `1q at 30%` in the gradient instead, the code takes 227 characters, and 77 pixels change, on the edges of the eyes.
- Without `-5vw` (220 characters), the dots are in the middle of the eyes, and 2,301 pixels change. Without `0 180q` (218 characters), the triangle hangs from the top of the canvas, and 4,894 pixels change.
- `5vw` is one character shorter than `20px`, and `5vh` one shorter than `15px`. Each of these gives the same picture in 225 characters.
- `180q` is one character shorter than `170px`, for 0.08px of difference. `63q` is one shorter than `60px`, for 0.47px.
- The rules are nested. With three rules side by side, `&{`, `img{` and `img+*{`, the same picture takes 227 characters.
- The padding and the margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 232 characters.
- No space after a `%` when the next value can follow directly. With `50% 63q` and `50% 50% .1lh`, the same picture takes 227 characters.
- Nothing is closed at the end. With `'}}}</style>` added, the same picture takes 236 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 872 pixels differ from the target. All of them are on the edges of the shapes, less than 1px away from the outline: 553 around the eyes, 94 around the dots and 225 around the triangle. Of these, 80 are the top row of the triangle, at y = 170, a little darker than on the target. With `170px` in place of `180q`, 732 pixels differ.

The page must have no doctype. With one, the padding and the margins without a unit are ignored, the images have no size, and 31,021 pixels change. Adding `px` is not enough: html no longer fills the height, the tile is shorter, and a second piece of triangle shows at the top. Then 1,600 pixels change. The CSS Battle judge gives the official code a 100% match.

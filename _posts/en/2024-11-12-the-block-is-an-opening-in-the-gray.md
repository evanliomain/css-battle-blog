---
title: "The block is an opening in the gray: two red bands and two columns in 107 characters"
ref: 2024-11-12
permalink: /2024/11/12/the-block-is-an-opening-in-the-gray/
description: "How three shadows shared by html and body draw the coral red block, bands and columns of the November 12, 2024 CSS Battle target, with no background."
target: /assets/targets/2024-11-12.png
target_url: https://cssbattle.dev/play/XjYXtgKEqGq0aZdq4838
colors: ["#f0f0f0", "#e05947"]
player: ajaymalhi
chars: 107
score: 744.26
match: 100
code: |
  <style>*{color:E05947;box-shadow:inset 0 0 0 122q#F0F0F0,inset 9in 0,0 0 0 58q;margin:-50 20;*{margin:190 0
---

The November 12 target shows two wide coral red bands on a very light gray background. A block in the center sticks out above and below them, and a thin red column runs along each side. Ajay Malhi draws all of it with three shadows, given to html and to body. On html, a gray shadow comes in from the edges and leaves an opening in the middle, with red behind it: this is the block. On body, a line of 20px, another shadow of the list makes the two bands.

Use **Teaching colors** to see which box paints what, and **Wide view** to see how far html goes past the canvas.

{% include animations/2024-11-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                               /* html, then body */
  color: E05947;                  /* the red of the last two shadows */
  box-shadow:
    inset 0 0 0 122q#F0F0F0,      /* gray, 115.3px inward */
    inset 9in 0,                  /* red, under the gray */
    0 0 0 58q;                    /* red, 54.8px outward */
  margin: -50 20;                 /* html: 360 × 400px */
  * {                             /* body */
    margin: 190 0                 /* 360 × 20px */
```

## How it works

### 1. A tall box and a thin one

The first `*` matches every element, html first. The nested `*` only matches elements inside another one. head and style are not displayed, so it is there for body.

The page has no doctype, so it is in quirks mode. A margin without a unit is in pixels. html fills the height of the window minus its margins, and body does the same inside html. The margins of html are negative at the top and at the bottom, so it gets higher than the canvas:

- html: 400 − 2 × 20 = 360px wide, 300 + 2 × 50 = 400px high;
- body: 360px wide too, and 400 − 2 × 190 = 20px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 20 to 380 | -50 to 350 | 360 × 400px |
| body | 20 to 380 | 140 to 160 | 360 × 20px |

Neither box has a background. Everything you see is a shadow.

### 2. Gray around, red in the opening

The first shadow is `inset`, with only a spread. It starts from the four edges of html and goes inward, over `122q`. A `q` is a quarter of a millimeter, 0.945px, so that makes 115.3px. An opening is left in the middle:

- 360 − 2 × 115.3 = 129.4px wide;
- 400 − 2 × 115.3 = 169.4px high.

The second shadow is `inset` too, but it has an offset and no spread. `9in 0` moves it 9 × 96 = 864px to the right. It paints a strip of that width from the left edge, so it covers the whole box.

In a list of shadows, the first one is on top. The gray covers the red, and the red only shows in the opening. This is the center block.

### 3. The columns come from outside html

The third shadow has no `inset`: it goes outward, over `58q`, so 54.8px. It makes a red frame around html.

At the top and at the bottom, html already ends 50px outside the canvas, so this part of the frame is never seen. On the left and on the right, 20px of canvas are left. These are the two columns.

### 4. body has no opening

body gets the same three shadows. The gray one goes 115.3px inward again, but the box is only 20px high. The shadow fills it. The second shadow is there too, hidden under the gray. body is a gray line, from y = 140 to y = 160.

The third shadow goes 54.8px above and below this line. These are the two bands. On the sides, it goes past the canvas, so the bands touch both edges.

body is painted over html. Its line and its bands cover the middle of the block.

### 5. Why html is 400px high

The two bands and the gray line are 54.8 + 20 + 54.8 = 129.6px high together. The opening of html is 169.4px high. It sticks out by 20px above and below: this is what gives the picture its shape.

Without the -50, html would be 300px high, and its opening 300 − 2 × 115.3 = 69.4px. I tried it, with `0 20` for html and `140 0` for body, which keeps body in the same place. The block is entirely behind body, and there are only the bands and the columns left.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| columns | 0 to 20, 380 to 400 | 0 to 300 |
| top band | 0 to 400 | 85 to 140 |
| bottom band | 0 to 400 | 160 to 215 |
| block | 135 to 265 | 65 to 235 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The three shadows are written once, for two boxes. Each one has a job on html, and the first and the last have another one on body.
- The red is written once, in `color`. A shadow without a color takes the one of the text. With `#E05947` in each of the two red shadows and no `color`, the same picture takes 108 characters.
- `color:E05947` has no `#`, because quirks mode accepts it there. With it, the same picture takes 108 characters. The `#` of the gray has to stay: with a space in its place (107 characters too), the whole `box-shadow` is ignored, and the page is white.
- The red of the block is a shadow, not a background. With `background:#E05947` in place of `color` and of the second shadow, and `#E05947` in the last one, the same picture takes 108 characters.
- Without the second shadow (95 characters), the parts of the block above and below the bands are white, and 5,460 pixels change.
- The offset has to cross the gray and then the opening: 115.3 + 129.4 = 244.7px. `9in` is a big length in three characters. With `245px`, the same picture takes 109 characters. With `1in`, which is as short as `9in`, the red stays under the gray, and 5,460 pixels change again.
- An offset is shorter than a spread here. With `inset 0 0 0 9in`, the same picture takes 111 characters.
- The gray comes first in the list. With the first two shadows swapped (107 characters too), the red covers the gray on both boxes. The whole canvas is red, and 64,000 pixels change.
- `122q` is one character shorter than `115px`, and `58q` one shorter than `55px`.
- The margins have no unit. With `px`, the same picture takes 113 characters.
- No space before the `#` of the gray. With one, the same picture takes 108 characters.
- The rules are nested. With `}*>*{` for body, the same picture takes 109 characters. With `}body{`, it takes 110.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 117 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,136 pixels differ from the target, 336 of them by a single color level. They are all on the outer edges of the two bands and of the block, less than 0.3px away. This comes from the two lengths in `q`: with `115px` and `55px` instead (109 characters), no pixel differs.

html goes 50px below the canvas, so the page can scroll. My renders hide the scrollbars. With a visible one, 15px wide, html is only 345px wide, and 8,052 pixels change.

The page must have no doctype. With one, the margins without a unit and the color without its `#` are ignored. There is only a black band left at the top of a white page. Adding the `px` and the `#` is not enough: body has no height anymore, and 52,330 pixels change. The CSS Battle judge gives the official code a 100% match.

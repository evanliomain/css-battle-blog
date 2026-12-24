---
title: "No room for a fourth: five pills in 123 characters"
ref: 2026-02-24
permalink: /2026/02/24/no-room-for-a-fourth/
description: "How five empty links, a thick border and one clip-path draw a row of three pills and a row of two in the February 24, 2026 CSS Battle target."
target: /assets/targets/2026-02-24.png
target_url: https://cssbattle.dev/play/FpqYKVfnMOUDjVocqaVf
colors: ["#4c4c6b", "#fae29e"]
player: h_blierzt
chars: 123
score: 723.86
match: 100
code: |
  <a><a><a><a><a><style>&{background:#4C4C6B;margin:8%27}a{border:solid 55px#FAE29E;float:left;clip-path:inset(9%23%round 50%
---

The February 24 target shows five upright pills in pale yellow on a dark slate purple canvas: three in the top row, two in the bottom row. The last place, at the bottom right, is empty. H_Bliertz draws each pill with an empty link. A thick border turns it into a full square, and a `clip-path` cuts the pill out of it. The page has the width of exactly three squares, so the fourth one drops to the next row.

With **Teaching colors**, the part of each square that is cut off has its own color.

{% include animations/2026-02-24.html lang=page.lang %}

## The code, spaced out

```css
<a><a><a><a><a>                    /* five links, side by side */
<style>
& {                                /* html */
  background: #4C4C6B;             /* covers the whole canvas */
  margin: 8% 27;                   /* 32px and 27px */
}
a {
  border: solid 55px #FAE29E;      /* a full square of 110px */
  float: left;                     /* in rows of three */
  clip-path: inset(9% 23%          /* cuts 9.9px and 25.3px off */
    round 50%                      /* radii of 29.7px in the end */
```

## How it works

### 1. Five links, none inside another

A link can't contain another link. When the browser reads a new `<a>`, it closes the one before. The five links are siblings, all directly in body. The `<style>` tag lands inside the fifth one, and it is not displayed.

### 2. A page 330px wide

Outside of any other rule, `&` is html. Its background covers the whole canvas, margins included.

There is no doctype, so the page is in quirks mode, and a bare `27` is read in px. `8%` is taken from the width, even for the top and the bottom: 8% of 400 is 32px. html is 400 - 2 × 27 = 346px wide.

Body keeps its default margin of 8px. It is left with 346 - 2 × 8 = 330px, from x = 35 to x = 365. It starts at y = 32 + 8 = 40.

### 3. A square made of borders

A floated link takes the size of its content. Here there is nothing to show, so the content is 0 × 0px. Only the borders are left: 55px on each side, or a full square of 110 × 110px. There is no text, so no line height gets in the way.

### 4. Three, then two

With `float:left`, the squares line up from the left. Three of them take 3 × 110 = 330px, exactly the width of body. There is nothing left for the fourth, so it starts a new row at y = 150. The fifth one goes next to it.

The squares touch each other. The gaps come from the next step.

### 5. Cutting the sides

`inset(9%23%…` cuts 9% off the top and the bottom, and 23% off the left and the right. The percentages use the box with its borders, 110px both ways: 9.9px and 25.3px.

- Each shape is 110 - 2 × 25.3 = 59.4px wide and 110 - 2 × 9.9 = 90.2px tall.
- Between two shapes, there are 2 × 25.3 = 50.6px across and 2 × 9.9 = 19.8px down.

### 6. A real pill, not an ellipse

`round 50%` rounds the corners of the shape. Its percentage also uses the 110px box, not the shape: it asks for radii of 55px in both directions. Two of them need 110px side by side, and the shape is only 59.4px wide. The browser shrinks all the radii by the same ratio, until they fit: 29.7px, half of the width.

So the top and the bottom are half circles, with 90.2 - 59.4 = 30.8px of straight sides in between. `round 29.7px` gives the same picture.

### 7. A parenthesis that nobody closes

The code stops in the middle of `inset(`. CSS closes the parenthesis and the rule by itself at the end.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- A border needs no size and no content. With `padding:55;background:#FAE29E` instead of the border, the same picture takes 128 characters.
- The links are not closed. With `</a>` after each one, the same picture takes 143 characters.
- `float:left` is what makes the squares. Without it (112 characters), the links are pieces of a line of text. They all stay on one line, too high, and 26,904 pixels change.
- `27` has to leave at least 330px for three squares. With `28` (123 characters too), body is 328px wide, the rows hold only two squares, and 7,808 pixels change. With `26`, there are still three squares per row, but they all start 1px too far left, and 2,090 pixels change.
- `8%27` needs no space, because the `%` ends the number. `32 27` gives the same picture in 124 characters.
- The unit of `27` is not needed, thanks to quirks mode. With `8%27px`, it is 125 characters. In `clip-path`, a unit is required: with `10 25 round`, the browser drops the whole line, and the squares stay whole.
- `9%23%round` needs no space either. With `9% 23% round`, it is 125 characters.
- The percentages are the closest whole ones. With `22%`, or with `24%`, 1,710 pixels change. With `8%` instead of `9%`, 1,550 pixels change.
- `10px 25px` makes shapes of exactly 60 × 90px, but the code takes 128 characters.
- `50%` is more than enough: anything from 29.7px up gives the same radii. `27%` and `1in` give the same picture in 123 characters, and `30px` in 124. `26%` is too small, and 1,170 pixels change.
- The rounding costs 9 characters. Without `round 50%` (114 characters), the shapes are rectangles, and 4,420 pixels change.
- `58q` is one character shorter than `55px`, and it is 54.8px. But my Chrome rounds a border down to a whole number of pixels: the border is 54px, the squares 108px, and 4,000 pixels change.
- `&` is shorter than `html`, which makes it 126 characters.
- A `#` starts a new value: no space is needed after `55px`. With one, it is 124 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the five pills in the right places, but not to the pixel. The pills of the target are 60 × 90px, and these are 59.4 × 90.2px. 1,175 pixels differ from the target by more than 8 in one channel, 235 on each pill, all of them along its edge. 310 of them differ by more than 60.

Three squares fit in body with nothing to spare. If your browser shows a scroll bar that takes some width, the third one no longer fits: with a 15px bar, my Chrome puts two pills per row, and the fifth one is cut by the bottom edge. The CSS Battle judge gives the official code a 100% match.

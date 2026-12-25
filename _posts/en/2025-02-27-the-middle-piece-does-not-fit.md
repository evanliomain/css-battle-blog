---
title: "The middle piece does not fit: a column, a bar and an arc in 141 characters"
ref: 2025-02-27
permalink: /2025/02/27/the-middle-piece-does-not-fit/
description: "How two stretched corners of a border-image, and an empty space between them, draw the green column and the arc of the February 27, 2025 CSS Battle target."
target: /assets/targets/2025-02-27.png
target_url: https://cssbattle.dev/play/nm1KexV8kjfNvolOIhmX
colors: ["#46ba67", "#183539"]
player: selenit
chars: 141
score: 704.33
match: 100
code: |
  <style>*{background:#46BA67}&{border-image:radial-gradient(7%12q,#183539 138q,#0000 469%169q,#183539)38%/0 38%101%space;*{margin:24%60 174 75
---

The February 27 target shows a wide green column on a very dark teal background, over the full height. A green bar crosses it, a little longer on the right than on the left. At the top, a green arc passes behind the column and is cut by the edge. Ilya Streltsyn does the opposite of what you see: the canvas is green, and the dark color is painted on top of it, by the `border-image` of html. Two corners of the image are stretched over the whole height. The piece between them does not fit, so it is not painted: that is the column.

**Teaching colors** show what is painted over the green, and **Wide view** shows the center of the ring, above the canvas.

{% include animations/2025-02-27.html lang=page.lang %}

## The code, spaced out

```css
<style>
* { background: #46BA67 }        /* html, so the whole canvas, and body */
& {                              /* html */
  border-image:
    radial-gradient(
      7% 12q,                    /* a flat ellipse, 28 × 11.3px */
      #183539 138q,              /* dark up to 130.4px */
      #0000 469% 169q,           /* transparent from 131.3 to 159.7px */
      #183539                    /* dark after that */
    )
    38% /                        /* slice: 152 × 114px corners */
    0 38% 101%                   /* widths: top 0, sides 152px, bottom 303px */
    space;                       /* whole images only */
  * {                            /* body */
    margin: 24% 60 174 75        /* leaves 265 × 30px: the bar */
```

## How it works

### 1. Green is the background

There is only a `<style>` tag. The browser puts it in head, and adds html and body. head and style are not displayed, so two boxes are left on screen.

`*` makes both of them green. The background of html goes to the whole canvas. Then comes the border image of html, in the dark color. Then body, green again, on top of it.

Outside any other rule, `&` matches html. html has no border at all, but its border image is painted anyway: the code gives it its own widths.

### 2. A very flat ring

The page has no doctype, so it is in quirks mode, where html fills the height of the canvas. The image has the size of html: 400 × 300px.

`7%12q` is the size of the ellipse: 7% of 400 is 28px, and 12q is 11.34px, because a `q` is a quarter of a millimeter. The position of the colors is measured on the horizontal axis:

- dark up to `138q`, 130.4px;
- transparent from `469%`, 4.69 × 28 = 131.3px, to `169q`, 159.7px;
- dark after that. The last color has no position, so it starts at 159.7px too, with a sharp edge.

Between 138q and 469%, there is a fade of less than 1px. It softens the inner edge of the ring.

The ellipse is 2.47 times wider than high. So the ring is 319.4px wide on the outside, but only 129.3px high.

### 3. What a top width of 0 removes

`38%` cuts the image at 152px from the sides, and at 114px from the top and the bottom. That makes nine pieces.

`0 38%101%` gives the widths of the border: 0 at the top, 38% of 400 = 152px on the sides, 101% of 300 = 303px at the bottom. With 0 at the top, the three top pieces disappear. The bottom takes the full height, so nothing is left for the two sides. The center is only painted with the word `fill`.

Three pieces remain: the two bottom corners, and the edge between them.

### 4. The corners stretch, the ring gets round

Each corner is a piece of 152 × 114px. It is stretched over the 300px of the canvas, 300 ÷ 114 = 2.63 times higher. The width almost does not change.

The flat ring becomes almost round. On the outside, its radius is 157.6px across and 170.2px down. Its center was in the middle of the image. It is now at y = -94.7, above the canvas. Only the bottom of the ring is visible.

### 5. Why 101%

The bottom needs 303px, and there are only 300px. In that case, the browser reduces all the widths by the same factor: 300 ÷ 303 = 0.99. The bottom goes down to 300px, and the sides from 152px to 150.5px. In my Chrome, the two corners are painted 150px wide. The column goes from x = 150 to x = 250.

With `100%`, nothing is reduced: the column is 96px wide, from x = 152 to x = 248. With `37.5%100%`, 150px and 300px, the picture is the same as with the official code.

### 6. The piece that does not fit

The edge between the two corners is a piece of 96 × 114px. It is stretched too: 300px high, and 96 × 2.63 = 252.6px wide. It has to go in the 99px left between the two sides.

`space` repeats a piece as many times as it fits whole, and never cuts it. Here it fits zero times. Nothing is painted, and the green background stays visible over the full height.

I checked it with another slice. With `46%` for the sides, the piece is only 32px wide, and 84.2px once stretched. It fits once, and it shows up in the middle of the column.

### 7. body is the bar

Inside `&{…}`, `*` matches everything in html. body is the only one on screen. Its margins are 96px at the top (24% of the width, 400px), 60px on the right, 174px at the bottom and 75px on the left. In quirks mode, body fills what is left of html: 265 × 30px.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| column | 150 to 250 | 0 to 300 |
| bar | 75 to 340 | 96 to 126 |
| arc, along the top edge | 67 to 103, 296 to 333 | 0 |
| arc, along the column | 150 and 250 | 35 to 67 |

The arc is rounded to the pixel.

## Golf notes

The pixel counts below compare each variant with my render of the official code. "Same picture" means 0 pixels.

- `space` costs 5 characters and makes the column. Without it (136 characters), the middle piece is squeezed to fit, the column disappears, and 23,922 pixels change.
- `101%` trims the sides without a decimal. `37.5%100%` gives the same picture in 143 characters. With `100%` (141 characters too), 1,359 pixels change.
- The `0` at the top costs 2 characters. Without it, `38%101%` (139 characters), the top corners are painted too, everything shrinks, and 55,094 pixels change.
- The ellipse has to be flat, as the stretching makes it higher. With a circle, `12q` (139 characters), 24,981 pixels change.
- `7%12q` needs no space, thanks to the `%`. With `28px 12q`, the same picture takes 144 characters.
- `469%` saves a space for the same reason. `139q` is only 0.02px away, but it takes 142 characters. 96 pixels change, by 3 levels at most.
- `#0000 469%169q` gives two positions to one color. With the color written twice, the same picture takes 148 characters.
- The last color needs no position. With `#183539 0`, the same picture takes 143 characters.
- `#0000` is the short way to write `transparent`, which takes 147 characters for the same picture.
- One background serves the column, the arc and the bar. With the background on html only, `&{background:#46BA67;border-image:…` (139 characters), body is transparent, the bar disappears outside the column, and 4,950 pixels change.
- The border image must stay on html. In the `*` rule (139 characters), body gets one too. It covers most of the bar, and 5,760 pixels change.
- The rule of body is nested, so `*` is enough. With `}body{` instead, the same picture takes 144 characters. With `html{` in place of `&{`, it takes 144 too.
- The margins have no unit, which quirks mode accepts. With `px`, the same picture takes 147 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 151 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 237 pixels differ from the target. All of them are on the edges of the arc, less than 1px away from the curve. The column and the bar are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 79,286 pixels change. Adding `px` is not enough: html is only 174px high, body is 0px high, and 53,834 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "One hole, one patch: a blue-gray block in 109 characters"
ref: 2026-03-16
permalink: /2026/03/16/one-hole-one-patch/
description: "How three borders of html, a shifted body and one scale make the March 16, 2026 CSS Battle target: a blue-gray block with two green openings."
target: /assets/targets/2026-03-16.png
target_url: https://cssbattle.dev/play/KjSTQn2eUQeROOxuTl7V
colors: ["#8bfa94", "#556d7f"]
player: kieron
chars: 109
score: 741.54
match: 100
code: |
  <style>*{background:#8bfa94}&{scale:.5.9;border:solid#556d7f;border-width:78 40 0 260;*{margin:-22 220 78-220
---

The March 16 target shows a tall blue-gray block on light green, with two green openings. The left one is closed on all sides, the right one is open at the bottom. Kieron draws the whole block with the borders of html. The right opening is a hole: the inside of html. The left one is a patch: body, moved over the border. One `scale` then gives everything its size.

Use **Teaching colors** to tell the three borders from each other, and body from the canvas.

{% include animations/2026-03-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html and body */
  background: #8bfa94;         /* html: the canvas; body: the left opening */
}
& {                            /* html only */
  scale: .5 .9;                /* half the width, 90% of the height */
  border: solid #556d7f;
  border-width: 78 40 0 260;   /* top, right, bottom, left */
  * {                          /* body, but not html */
    margin: -22 220 78 -220    /* top, right, bottom, left */
```

## How it works

The sizes are easier to follow without the `scale`, so I add it at the end. When I say that a pixel changes, one of its channels moves by more than 8, compared with my render of the official code.

### 1. html fills the page

html has no margin, so it is as wide as the canvas: 400px. CSS Battle pages have no doctype, so they are in quirks mode. There, html also fills the height of the page: 300px. Both sizes include the borders.

### 2. Three thick borders

`border-width:78 40 0 260` goes clockwise from the top: 78 at the top, 40 on the right, 0 at the bottom, 260 on the left. The numbers have no unit. Quirks mode reads them as pixels.

- Across, 400 − 260 − 40 = 100px are left inside.
- Down, 300 − 78 = 222px are left, since there is no bottom border.

The inside of html is then a gap of 100 × 222px, from (260, 78) to (360, 300). It touches the bottom of html. That is why the right opening goes down to the end of the block.

### 3. Four margins to move body

Without a margin, body fills exactly this gap: in quirks mode, it takes the height of html too. `margin:-22 220 78-220` has four values, in the same order as the borders. A minus sign can follow a number without a space, so `78-220` is 78 and then −220.

- Left, −220: body starts at x = 260 − 220 = 40.
- Right, 220: it makes up for the left one. The width stays 100px.
- Top, −22: body starts at y = 78 − 22 = 56.
- Bottom, 78: body stops 78px before the bottom of html, at y = 222. It is 166px high.

body is now over the left border of html. An element is painted after the border of its parent, so body hides a piece of it.

### 4. scale:.5.9

A number can't have two dots. The second dot starts a new number, so `.5.9` is read as `.5` and `.9`: half the width, 90% of the height.

`scale` works around the center of the box. For html it is (200, 150), the center of the canvas.

| | Before | After |
| --- | --- | --- |
| html | 400 × 300 at (0, 0) | 200 × 270 at (100, 15) |
| Top border | 78px | 70.2px |
| Right border | 40px | 20px |
| Left border | 260px | 130px |
| Inside of html | 100 × 222 at (260, 78) | 50 × 199.8 at (230, 85.2) |
| body | 100 × 166 at (40, 56) | 50 × 149.4 at (120, 65.4) |

body is inside html, so it shrinks with it.

### 5. A green that doesn't shrink

The canvas stays green up to its edges, even though html is only 200 × 270px. The background of html is not painted in its box: it goes to the whole canvas. To check it, I replaced it with stripes of 20px. In my Chrome they fill the canvas, and they are still 20px high with the `scale`.

### 6. One hole, one patch

The two openings have the same green, but it doesn't come from the same place:

- On the right, nothing is painted inside html. The canvas shows through.
- On the left, body paints its own background over the border.

With a red background on body and a yellow one on html, the left opening is red, and the right one is yellow like the canvas.

## Golf notes

- `background` is in the `*` rule, so html and body both get it. Written only in the `&` rule (107 characters), body is transparent: the left opening is gone, and 7,500 pixels change. Written only in the nested rule (107 characters too), it goes from body to the canvas, and the same 7,500 pixels change.
- `scale` sets the width, the height and the position of the block in 10 characters. With `margin:15 100` on html instead, and the borders and margins of body adjusted (`70 20 0 130` and `-20 110 70-110`), the code takes 112 characters.
- `.5.9` needs no space. One value is not enough: with `scale:.5` (107 characters), the block is only 150px high, and 24,850 pixels change.
- `border:solid#556d7f` gives the style and the color, and `border-width` gives the four sizes. `border` takes only one width: with `border:78 40 0 260 solid#556d7f` (96 characters), the declaration is dropped, there is no block, and 36,650 pixels change.
- The order matters. With `border-width` before `border` (109 characters too), `border` resets the widths to the default, 3px, and 35,942 pixels change.
- The borders have no unit, thanks to quirks mode. With `78px 40px 0 260px`, the same picture takes 115 characters.
- The right margin of 220 is needed. With `-22 0 78-220` (107 characters), body is 320px wide before the scale: it joins the two openings, and 10,050 pixels change.
- `&` is three characters shorter than `html`, and `*` is three characters shorter than `body`: 112 characters with either name.
- `scale` and the borders can't go in the `*` rule. That takes 107 characters, but body gets them too, and 8,074 pixels change.
- The end of the code closes everything. With `}}</style>`, the same picture takes 119 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 150 pixels are not identical to the target. They are three rows of 50 pixels: the top of each opening (y = 65 and y = 85) and the last row of the left one (y = 214). With the `scale`, these edges fall between two pixels, at 65.4, 85.2 and 214.8, and Chrome mixes the two colors there. The 112-character variant with `margin:15 100` puts them on whole pixels, at 65, 85 and 215, and it has no different pixel at all. The CSS Battle judge gives the code a 100% match.

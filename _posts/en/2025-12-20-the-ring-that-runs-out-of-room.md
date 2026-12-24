---
title: "The ring that runs out of room: a disc with two eyes in 108 characters"
ref: 2025-12-20
permalink: /2025/12/20/the-ring-that-runs-out-of-room/
description: "How one radial gradient draws a ringed disc on html, then two upright bars on body with another font, for the December 20, 2025 CSS Battle target."
target: /assets/targets/2025-12-20.png
target_url: https://cssbattle.dev/play/1qDvtL9IDM2z2zW5Jtx2
colors: ["#fef7f5", "#e7772f", "#1c204e"]
player: kieron
chars: 108
score: 742.9
match: 100
code: |
  <style>*{background:radial-gradient(1lh 6%,#fef7f5 9.5ex,#e7772f 0 25vw,#1c204e);*{scale:.26.21;font:7mm/1Q"
---

The December 20 target shows a white disc inside a thick orange ring, on a navy background. Two upright navy bars sit in the white disc, like eyes. Kieron draws everything with one radial gradient, shared by html and body. On html, it gives the disc and the ring. On body, another font turns the same gradient into two bars.

Use **Teaching colors** to tell what body paints from what html paints.

{% include animations/2025-12-20.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                       /* html and body */
  background: radial-gradient(
    1lh 6%,               /* the two radii of the ellipse */
    #fef7f5 9.5ex,        /* white, up to 9.5ex */
    #e7772f 0 25vw,       /* orange, from there to 100px */
    #1c204e               /* navy, everywhere else */
  );
  * {                     /* body */
    scale: .26.21;        /* two numbers: .26 and .21 */
    font: 7mm/1Q"         /* changes ex and lh */
```

## How it works

### 1. Two boxes, one gradient

The browser adds html, head and body. The `<style>` tag goes into head, which is not displayed. Two boxes are left: html, 400 × 300px, and body, 384 × 284px because of its default margin of 8px.

The first `*` gives both the same gradient. The nested `*` needs a parent, so it leaves html alone and changes only body.

html covers the canvas. body is painted over it, with its own copy of the gradient.

### 2. A tiny ellipse on html

`1lh 6%` gives the two radii of the ellipse: one line height across, and 6% of the height of the box down. In my Chrome, a line of html is 18px high, and 6% of 300 is 18px too. The two radii are equal: it is a circle.

This circle is much smaller than the shapes, and that is fine. The colors have positions in real lengths, and they can go past the end of the ellipse. The size only sets the proportions.

- White goes up to `9.5ex`. An `ex` is the height of a small x: 7.18px here, so 68.2px.
- Orange has two positions. `0` is behind the end of the white, so the browser moves it there: the edge is sharp. Then orange goes up to `25vw`, a quarter of the width: 100px.
- Navy has no position. The last color goes to 100%, the edge of the ellipse, which is only 18px. The browser moves it to 100px: another sharp edge.

### 3. On body, orange has no room

body gets a font of `7mm`, which is 26.46px. Its `ex` is bigger, 11.87px, so `9.5ex` is now 112.8px. But `25vw` does not depend on the font: it is still 100px.

Orange starts at 112.8px and should end at 100px. A position cannot go backwards, so its end moves to 112.8px too. Orange has no width left, and white touches navy.

I checked with other colors on body only: the one in place of orange does not appear on any pixel.

### 4. On body, the ellipse is 18 times taller than wide

`1Q` is the line height: 0.945px. So `1lh` drops from 18px to 0.945px. The other radius is still 6% of the height: 17.04px for body.

17.04 / 0.945 = 18. The positions of the colors are measured across, and everything is 18 times bigger from top to bottom. The white ellipse is 112.8px from its center to its side, and 2,033px from its center to its top.

body only shows 142px of it above the center and 142px below. On such a short part, the sides are almost straight: they bend by 0.28px, and by 0.07px once body is scaled down.

### 5. The box shrinks to the middle

`scale:.26.21` means 0.26 across and 0.21 down. body shrinks around its center, which is also the center of the canvas:

- 384 × 0.26 = 99.84px wide;
- 284 × 0.21 = 59.64px high.

From left to right, body is navy, white, navy. Its white part lies on the white disc and cannot be seen. Only the two navy strips are left: the eyes.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| orange ring | 100 to 300 | 50 to 250 | 200 × 200px, 30px thick |
| white disc | 130 to 270 | 80 to 220 | 140 × 140px |
| left bar | 150 to 170 | 120 to 180 | 20 × 60px |
| right bar | 230 to 250 | 120 to 180 | 20 × 60px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `9.5ex` follows the font, so one value works for both boxes. With `70px` (107 characters), white stops at 70px on body too: orange strips appear next to the bars, and 2,092 pixels change.
- `7mm` is big enough to push orange out. With `6mm`, just as long, `9.5ex` is less than 100px on body: thin orange strips appear, and 480 pixels change.
- `6%` keeps the second radius away from the font. With `1lh` alone (105 characters), the gradient is a circle on body too: once scaled, white is only an oval in a navy box, and 1,296 pixels change.
- `6%` is also shorter than `18px`, which gives the same picture in 110 characters.
- `7mm`, `1Q` and `25vw` each save one character: with `26px`, `1px` or `100px` instead, the same picture takes 109 characters.
- The lone `"` is the font name. `font` needs one, and the end of the file closes the quote. Without it (107 characters), the whole `font` line is ignored and 2,720 pixels change. With a name of one letter, `1Q a`, the same picture takes 109 characters.
- The `0` of the orange makes the edge of the white sharp. Without it (106 characters), white fades into orange, and 16,766 pixels change. Writing the orange twice, `#e7772f 0,#e7772f 25vw`, gives the same picture in 116 characters.
- The navy needs no position. With `#1c204e 0`, the same picture takes 110 characters.
- `.26.21` needs no space: the second dot starts a new number. With the space, the same picture takes 109 characters. With `.26` alone (105 characters), the bars are 73.84px high, and 672 pixels change.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 110 characters.
- Nothing is closed at the end. With `"}}</style>` added, the same picture takes 119 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,548 pixels differ from the target, all on the edges of the shapes: 897 around the white disc, 335 around the orange ring and 316 on the bars. The radius of the white disc is 68.2px instead of 70px, and the bars are one pixel closer to the center on their inner side.

Both come from `9.5ex`, which depends on the font. With `9.75ex`, the radius is 70px, the inner edges of the bars are in the right place, and 764 pixels differ.

The page must have no doctype. With one, html is only 8px high and body has no height: the gradient is repeated in thin strips from top to bottom, the bars are gone, and 34,048 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "Nothing paints the bird: a white head with an open beak in 148 characters"
ref: 2025-12-05
permalink: /2025/12/05/nothing-paints-the-bird/
description: "How three borders and the bare white page draw the bird's head, its open beak and its eye in the December 5, 2025 CSS Battle target."
target: /assets/targets/2025-12-05.png
target_url: https://cssbattle.dev/play/GfFXoS7OQB41KkGTYtZE
colors: ["#32955e", "#ffffff", "#000000"]
player: underdude
chars: 148
score: 697.6
match: 100
code: |
  <img><style>*{margin:-80-140;border:solid 15em#32955e;border-radius:325q 396q;*{margin:90-90 80%150;font:8.34%a;*{margin:-50-40;border:11q solid#000
---

The December 5 target shows a white bird's head in profile, on a green background. It goes past the bottom of the canvas. It has a round black eye, and its beak is open to the right. Janne Ala-Äijälä never paints the white: it is the bare page, seen through the hole of a huge green border on html. The same border, much smaller on body, opens the beak. An empty image makes the eye.

Use **Teaching colors** to tell the three borders apart, and **Wide view** to see how far they go past the canvas.

{% include animations/2025-12-05.html lang=page.lang %}

## The code, spaced out

```css
<img>                           /* empty: the eye */
<style>
* {                             /* html, body and img */
  margin: -80-140;              /* html: 680px wide */
  border: solid 15em#32955e;    /* 240px on html, 20px on body */
  border-radius: 325q 396q;     /* 307.1px and 374.2px */
  * {                           /* body and img */
    margin: 90-90 80%150;       /* body: 140px wide */
    font: 8.34%a;               /* 15em is now 20px */
    * {                         /* img */
      margin: -50-40;           /* 50px up, 40px to the left */
      border: 11q solid#000     /* 10px on each side */
```

## How it works

### 1. Three levels, three boxes

`<img>` can't be in head, so the browser opens body for it. The `<style>` tag comes next, so it goes in body too. head and style are not displayed. Three boxes are left: html, body inside it, and img inside body.

Each nested `*` goes one level deeper:

- the first `*` matches all three;
- the second one matches body and img;
- the third one matches img only.

When two rules set the same thing, the deeper one wins here. So each box has its own margins, and only html and body have the green border. Nothing replaces the radii: all three boxes get them.

| | x | y | size | border |
| --- | --- | --- | --- | --- |
| html | -140 to 540 | -80 to 690 | 680 × 770px | 240px |
| body | 250 to 390 | 250 to 290 | 140 × 40px | 20px |
| img | 230 to 250 | 220 to 240 | 20 × 20px | 10px |

### 2. The hole of html

`margin:-80-140` reads as `-80 -140`: a minus sign is enough to start a new number. With 140px more on each side, html is 400 + 2 × 140 = 680px wide.

The font of html is 16px, so `15em` is 240px. The border leaves 680 − 2 × 240 = 200px in the middle, from x = 100 to x = 300. At the top, the hole starts at -80 + 240 = 160px.

No box has a background. Through the hole, the page itself shows, and it is white.

### 3. A head with two different corners

A `q` is a quarter of a millimeter. `325q` is 307.1px, for the top left and bottom right corners. `396q` is 374.2px, for the two others.

At the top, the two radii need 681.3px, and html is 680px wide. The browser shrinks all of them a little, to 306.5 and 373.5px. The inside of the border loses 240px more: 66.5px on the left, 133.5px on the right. Together, that is 200px, the whole width of the hole. So the top of the head has no flat part.

The bottom of the hole is at y = 450. Its round corners start below the canvas: they never show.

### 4. The beak is body

`font:8.34%a` reads as `8.34% a`: a size and the name of a font, which the syntax requires. 8.34% of 16px is 1.334px, so `15em` is now 20.01px, drawn as 20px. body has nothing to make it higher: its height is just its two borders, 40px.

`margin:90-90 80%150` reads as `90 -90 80% 150`: top, right, bottom, left.

- 90px at the top: body starts at 160 + 90 = 250px.
- 150px on the left: it starts at 100 + 150 = 250px.
- -90px on the right: it goes 90px past the hole, and its width is 200 − 150 + 90 = 140px.
- 80% at the bottom: vertical margins in % are counted from the width of the parent, here the 200px of the hole. That is 160px.

These margins also give the hole its height: 90 + 40 + 160 = 290px.

body has the same green as html. Only its first 50px show, over the white. The rest, with the other round end, is lost in the border of html. The radii are far too big for 40px, so they shrink too: 18px at the top left, 22px at the bottom left.

Below body, the hole is still there. The last 10px of the canvas are white: that is the bottom of the beak.

### 5. The eye is an empty image

`<img>` has no source and no text. In my Chrome, its content is 0 × 0px. Only the border is left: `11q` is 10.4px, drawn as 10px, so the image is a 20px square. The radii shrink to 9 and 11px, and the square looks like a disc.

The inside of body starts at (270, 270), after its borders. The margins move the image 40px to the left and 50px up, to (230, 220). It comes out of body, and lands in the white.

On the target, I measure:

| | x | y | |
| --- | --- | --- | --- |
| head | 100 to 300 | 160 to 300 | cut by the bottom of the canvas |
| opening of the beak | 250 to 300 | 250 to 290 | 50 × 40px |
| bottom of the beak | up to 300 | 290 to 300 | 10px high |
| eye | 230 to 250 | 220 to 240 | 20 × 20px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `15em` gives two thicknesses with a single border. `font:8.34%a` is shorter than a second width: with `border-width:20` instead, the same picture takes 152 characters.
- Without `font:8.34%a` (136 characters), the border of body is 240px thick too. It hides the white from (250, 250) on, the eye leaves the canvas, and 2,268 pixels change.
- 20px is 8.333…% of 240px. With `8.3%` (147 characters), `15em` is 19.9px, drawn as 19px, and 374 pixels change.
- The two radii make the profile. With `325q` alone (143 characters), the top of the head is symmetrical, and 3,327 pixels change. With `396q 325q` (148 characters too), the big curve is on the left, and 6,150 pixels change.
- `325q 396q` is two characters shorter than `307px 374px`, which changes 177 pixels.
- `80%` is as long as `160`, but the `%` ends the number, so no space is needed before `150`. With `160 150`, the same picture takes 149 characters.
- With `0` in place of `80%` (147 characters), the hole is only 130px high and stops at y = 290. The bottom of the beak is lost, all the corners change, and 6,730 pixels change.
- With `0` in place of `-90` (147 characters), body is 50px wide and stops with the hole. Its right end shows, rounded, in the opening of the beak, and 218 pixels change.
- An image takes no width by itself. With `<p>` (146 characters), the box takes all the room it finds: the eye becomes a bar of 180 × 20px, and 3,071 pixels change.
- Without the margins of the image (134 characters), it gets those of body. The eye leaves the canvas, body becomes 230px high, and 1,857 pixels change.
- `11q` is one character shorter than `10px`: the same picture takes 149 characters with it. With `10q`, the eye is only 18px wide, and 136 pixels change.
- The minus signs replace the spaces in the three margins. With the spaces, the same picture takes 151 characters.
- The rules are nested. Written one after the other, `*{`, `* *{` and `img{`, the same picture takes 152 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 165 characters.
- No space before the `#` of the two borders. With them, the same picture takes 150 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 159 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 543 pixels differ from the target. The straight edges are in the right places. The differences are on the curves:

- 319 are along the outline of the head;
- 81 are on the round end of the opening of the beak. On the target, its two corners are the same. In my render, the bottom one is rounder: at y = 284, the green starts at x = 257.7, and at x = 256.1 on the target;
- 74 are around the eye;
- 64 are at the other end of body, green on green, and differ by one color level only;
- 5 are in the top right corner of the canvas, where a bit of white shows outside the round corner of html.

The page must have no doctype. With one, the margins without a unit are ignored, and 36,780 pixels change. Adding `px` is not enough: the image goes down by 86px, off the canvas, body is 8px higher, and 1,170 pixels change. The CSS Battle judge gives the official code a 100% match.

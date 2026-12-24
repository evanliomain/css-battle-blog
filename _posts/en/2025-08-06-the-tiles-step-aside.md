---
title: "The tiles step aside: a navy cross with two rings in 160 characters"
ref: 2025-08-06
permalink: /2025/08/06/the-tiles-step-aside/
description: "How spaced-out tiles and a cut ring, drawn by html and again by body, make the cross of the August 6, 2025 CSS Battle target."
target: /assets/targets/2025-08-06.png
target_url: https://cssbattle.dev/play/vQDkZK0jRWSfPOlM8eLB
colors: ["#23384b", "#88ebf8"]
player: cbolson
chars: 160
score: 687.05
match: 100
code: |
  <style>*{background:radial-gradient(1Q at 2.8%74Q,#0000 5vh,#23384b 0 37Q,#0000 0)70vh,linear-GRadient(#88ebf8)0/47.5%35vw space#23384b;*{scale:-1;margin:40%0 0
---

The August 6 target shows a navy cross on a light blue background. Its two lines run across the whole canvas. A ring sticks out on the right of the vertical line at the top, and another one on its left at the bottom. cbolson never draws the lines: they are the background color, seen between light blue tiles. html and body share this background, and body is turned upside down to put the second ring on the other side.

**Teaching colors** tell the drawing of html from the one of body. **Wide view** shows the part of html that goes below the canvas.

{% include animations/2025-08-06.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  background:
    radial-gradient(1Q at 2.8%74Q,   /* center: 11.2px, 69.9px */
      #0000 5vh,                 /* see-through up to 15px */
      #23384b 0 37Q,             /* navy up to 35px */
      #0000 0)                   /* see-through again */
      70vh,                      /* 210px to the right */
    linear-GRadient(#88ebf8)     /* one plain color */
      0/47.5%35vw                /* tiles of 190 × 140px */
      space                      /* whole tiles, spread out */
    #23384b;                     /* what shows between them */
  * {                            /* body, not html */
    scale: -1;                   /* half a turn */
    margin: 40%0 0               /* 160px at the top */
```

## How it works

### 1. One background, two boxes

`*` matches html and body. The nested `*` matches what is inside another element: body, but not html. So both boxes get the same background, and only body gets the margin and the flip.

In my Chrome, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 460 | 400 × 460px |
| body | 0 to 400 | 160 to 300 | 400 × 140px |

The page has no doctype, so it is in quirks mode. There, body fills the height of the window, minus its margins: 300 − 160 = 140px. html is higher than the canvas: 300px, plus the 160px margin of body. With a margin of `30%`, or 120px, it is 420px high.

### 2. The cross is a gap

`linear-gradient(#88ebf8)` is a gradient with a single color: a plain light blue image. CSS ignores the case of function names, so `linear-GRadient` works the same.

The image is 47.5% of 400px wide, or 190px, and 35vw high, or 140px. With `space`, the browser only keeps whole tiles, and it shares the room left between them:

- in width, two tiles fit: 400 − 2 × 190 = 20px, in one gap;
- in height, three tiles fit in html: 460 − 3 × 140 = 40px, in two gaps of 20px.

The first tile touches the top left corner. The gaps are at x = 190 to 210, and at y = 140 to 160. The second horizontal gap, at y = 300 to 320, is below the canvas. The navy `#23384b` at the end of the list is under the tiles: it only shows in the gaps, and this is the cross.

### 3. A ring made of three stops

`1Q` is the radius of the gradient, 0.945px. It only says that this is a circle: every color change is further away.

- `#0000 5vh`: see-through up to 15px;
- `#23384b 0 37Q`: navy. The 0 is before the previous stop, so the navy starts at 15px. It ends at 37Q, or 35px;
- `#0000 0`: see-through from there. The 0 plays the same role.

A color that starts where the previous one ends makes a sharp edge. The ring is 20px thick, like the lines. Both the hole and the outside let the light blue tiles show.

### 4. The edge of the image cuts the ring

This image has no size, so it is as large as its box. The center of the ring is 11.2px from its left edge, 2.8% of 400px, and 69.9px from its top. With a radius of 35px, the ring does not fit: the left edge cuts it.

`70vh` then moves the image 210px to the right. Its left edge is now at x = 210, exactly where the vertical line ends. The ring seems to come out of the line, and the line cuts its hole as well.

### 5. body does it again, upside down

body is 140px high: exactly one row of tiles. It paints the vertical gap and one ring, over the bottom of html.

`scale:-1` flips it horizontally and vertically. It is the same as half a turn around its center, at (200, 230). The two tiles swap places and the gap stays in the middle, so the cross does not change. The ring goes from the right of the line to its left: its center moves from x = 221.2 to x = 400 − 221.2 = 178.8.

The cross is already complete on html. With a transparent body, only the lower ring is missing: 2,034 pixels change.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| vertical line | 190 to 210 | 0 to 300 |
| horizontal line | 0 to 400 | 140 to 160 |
| upper ring, visible part | 210 to 256 | 35 to 105 |
| lower ring, visible part | 144 to 190 | 195 to 265 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One background serves both boxes. With the two rings written out on html only, with `&{` and no rule for body, the code takes 204 characters, and 194 pixels change along the edges of the lower ring.
- Without `space` (154 characters), the tiles touch and hide all the navy under them: the cross is gone, and 13,600 pixels change.
- `scale:-1` flips both ways at once. With `rotate:180deg`, the same picture takes 165 characters.
- Without the flip (151 characters), the lower ring stays on the right of the line, and 4,068 pixels change.
- The last 0 of `margin:40%0 0` is the bottom margin. Without it (158 characters), the bottom gets 160px too, body has no height left, and the lower ring disappears: 2,034 pixels change.
- `margin-top:40%` is longer (161 characters), and it leaves the default 8px margins on the three other sides of body: 5,221 pixels change.
- `40%0` needs no space after the `%`. With `160 0 0`, the same picture takes 161 characters. For the same reason, `47.5%35vw` is one character shorter than `190px 35vw`, and `2.8%74Q` three shorter than `11.2px 74Q`.
- `5vh`, `35vw` and `70vh` are each one character shorter than `15px`, `140px` and `210px`. Each of these gives the same picture in 161 characters.
- `1Q` is enough to get a circle. With `circle`, the same picture takes 164 characters.
- The hole is see-through. With `#88ebf8` in it, the same picture takes 162 characters.
- The image of the ring repeats, but the next one is 400px away, outside the canvas. With `no-repeat`, the same picture takes 170 characters.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 162 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 170 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 208 pixels differ from the target. All of them are on the edges of the two rings, less than 1px away from the curve. The straight edges are identical.

The page must have no doctype. With one, body has no height, html is only 160px high, and 58,766 pixels change. With `height:140px` added to the rule of body, the doctype no longer changes any pixel. The CSS Battle judge gives the official code a 100% match.

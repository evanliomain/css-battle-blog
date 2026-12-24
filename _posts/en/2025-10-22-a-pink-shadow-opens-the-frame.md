---
title: "A pink shadow opens the frame: a letter a in 126 characters"
ref: 2025-10-22
permalink: /2025/10/22/a-pink-shadow-opens-the-frame/
description: "How two frames with the same border, and one shadow in the color of the background, draw the letter a of the October 22, 2025 CSS Battle target."
target: /assets/targets/2025-10-22.png
target_url: https://cssbattle.dev/play/PzMePcB4kuRd0ZzD83TC
colors: ["#d62e65", "#eeeeee"]
player: levito
chars: 126
score: 720.37
match: 100
code: |
  <style>*{margin:60 140;border:32q solid#EEE;border-radius:1in;background:#D62E65;*{margin:70-30-30;box-shadow:-53q -53q#D62E65
---

The October 22 target shows a light grey letter a on a fuchsia background. It is drawn with a thick line: a round arch at the top, a straight leg on the right, and a closed loop at the bottom with a small pill-shaped hole. The end of the arch is cut straight. Veit Lehmann draws it with two frames, html and body, that share the same border. The shadow of body, in the color of the background, then erases a part of html and opens the letter.

Use **Teaching colors** to see that shadow, and to tell the two frames apart.

{% include animations/2025-10-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html, and body too */
  margin: 60 140;               /* html: 120 × 180px */
  border: 32q solid#EEE;        /* the thick line, 30px */
  border-radius: 1in;           /* 96px, too big: 60px on html, 40px on body */
  background: #D62E65;          /* the canvas, and the hole of the loop */
  * {                           /* body */
    margin: 70 -30 -30;         /* 120 × 80px, over the borders of html */
    box-shadow: -53q -53q       /* a copy 50px to the left, 50px up… */
      #D62E65                   /* …that erases the left bar of html */
```

## How it works

### 1. A frame around the canvas center

There is no doctype, so the page is in quirks mode: a margin without a unit is read in px, and html fills the height of the window, minus its margins. So html is 400 − 2 × 140 = 120px wide and 300 − 2 × 60 = 180px high.

`q` is a quarter of a millimeter, 0.945px. `32q` is 30.24px, and Chrome draws a border of 30px. The background of html goes to the whole canvas, so only its border shows.

### 2. A radius that is too big on purpose

`1in` is 96px. Two corners of 96px on the same side need 192px. When a side is too short, the browser shrinks all the corners of the box by the same ratio:

| | shortest side | radius outside | radius inside |
| --- | --- | --- | --- |
| html | 120px | 96 × 120 / 192 = 60px | 60 − 30 = 30px |
| body | 80px | 96 × 80 / 192 = 40px | 40 − 30 = 10px |

One value gives two different radii, and both are exactly half of the shortest side. The top of html is a half circle: that is the arch of the a.

### 3. body over the bottom of html

The second `*` is inside the first one, so it matches what is inside html: body. It matches head and style too, but they are not displayed. body keeps the border, the radius and the background, and only gets new margins.

Inside the borders of html, there is a space of 60 × 120px. The three values of `70-30-30` are the top, the sides and the bottom:

- on the sides, -30px each: 60 + 2 × 30 = 120px, the full width of html;
- 70px at the top and -30px at the bottom: 120 − 70 + 30 = 80px.

body goes from y = 160 to y = 240. It covers the bottom border of html. At the top right, its corner is round, but the right bar of html is behind it and fills the gap. Only a tiny dent is left on the right edge, around y = 190. The bottom corners of html start to turn at y = 180, and the ones at the top of body only end at y = 200. Between the two, the edge moves back by less than 1px.

The hole of the loop is what is left between the borders of body: 120 − 60 = 60px by 80 − 60 = 20px, with corners of 10px. It is a pill.

### 4. The background cleans the hole

html is behind the loop, and the inside of its bottom corners has a radius of 30px, bigger than the 10px of the hole. These two corners would show in the pill. The background of body hides them. Without it, 401 pixels change, and 358 of them are in the hole.

### 5. The shadow opens the letter

At this point, the picture is a tall frame with a loop at the bottom. The left bar still has to go.

`-53q` is -50.08px. The shadow has no blur, so it is a sharp copy of body, 50.08px to the left and 50.08px up. It goes from x = 89.92 to x = 209.92, and from y = 109.92 to y = 189.92.

A shadow is painted just before its own box. html comes first, then the shadow of body, then body. So the shadow covers html, and body covers the shadow. As it has the color of the canvas, it works like an eraser:

- the left bar of html is cut at y = 110, and hidden from there down to body;
- the right bar starts at x = 230, 20px after the end of the shadow: it is left untouched.

The shadow also has corners of 40px. Its top edge is flat only between x = 130 and x = 170, and the bar is cut right there, from x = 141 to x = 171. This is why the cut is straight.

Without the shadow, 1,873 pixels change. All of them are between x = 140 and x = 172, and between y = 110 and y = 190.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| the whole letter | 140 to 260 | 60 to 240 | 120 × 180px |
| the loop | 140 to 260 | 160 to 240 | 120 × 80px |
| the hole | 170 to 230 | 190 to 210 | 60 × 20px |
| the end of the arch | 141 to 171 | 110 | 30px wide |

## Golf notes

Below, I count a pixel as changed when it moves by more than 1 level out of 255, compared with my render of the official code. "The same picture" means that no pixel changes.

- One rule gives the border, the radius and the background to both boxes. body only needs its margins and its shadow.
- The rules are nested. With `}body{` in place of `;*{`, the same picture takes 129 characters.
- The background has to be on both boxes. With `&{background:#D62E65}` for html only, the code takes 128 characters, and 401 pixels change.
- `1in` is one character shorter than `60px`, which gives the same picture in 127 characters. Any radius that is too big for both boxes does the same job: with `9in` (126 characters too), no pixel changes.
- `50%` has three characters too, but it makes ellipses: 2,575 pixels change.
- Without the radius (108 characters), both frames have square corners, and 3,411 pixels change.
- `32q` is one character shorter than `30px`. With `30px`, the same picture takes 127 characters.
- `-53q -53q` is two characters shorter than `-50px -50px`, which gives the same picture in 128 characters.
- The shadow has to move to the left too. With `0-53q` (122 characters), it stays right above body and erases the right bar as well: 1,964 pixels change.
- The 70px at the top of body set its height. With `margin:-30` (121 characters), body is as big as html and covers it all. The letter is only an oval frame, and 5,126 pixels change.
- The third value is needed too. With `70-30` (123 characters), body also has 70px at the bottom. It is only 60px high, html grows to 260px, and 7,708 pixels change.
- A minus sign can follow a number directly, as in `70-30-30`. With the spaces, the same picture takes 128 characters.
- No space before a `#`. With a space in both places, the same picture takes 128 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 138 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 593 pixels differ from the target by more than 1 level. Of these, 572 are on the curves, less than 1px away from the edge. The other 21 are the dent on the right edge: they are in the column x = 259, from y = 180 to y = 200, where the target has a straight edge. The other straight edges are identical. 222 other pixels differ by a single level, which I cannot see.

The page must have no doctype. With one, the margins without a unit are ignored, and 40,876 pixels change. Adding `px` is not enough: html and body no longer fill the height, body is only 60px high, its hole closes, and 3,628 pixels change. The CSS Battle judge gives the official code a 100% match.

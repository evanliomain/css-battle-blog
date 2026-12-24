---
title: "The capsule's shadow opens the ring: a microphone in 145 characters"
ref: 2025-10-14
permalink: /2025/10/14/the-capsules-shadow-opens-the-ring/
description: "How html and body share the same three shadows, and draw the microphone of the October 14, 2025 CSS Battle target."
target: /assets/targets/2025-10-14.png
target_url: https://cssbattle.dev/play/pk2LcVhnft5kikcKxebc
colors: ["#e8ad6d", "#3b240c"]
player: selenit
chars: 145
score: 700.43
match: 100
code: |
  <style>*{margin:15 30%85;border-radius:1in;color:3B240C;box-shadow:inset 0 0 0 32q,0 90q 0-69q,0-4in 0 385q#E8AD6D;*{margin:50;background:#E8AD6D
---

The October 14 target shows a dark brown microphone on a sandy orange background: an upright capsule, a thick U-shaped arc that holds it, and a short foot with a round end. Ilya Streltsyn gives the same three shadows to html and to body. On html, the first one draws a full ring, and the second one the foot. On body, the first one fills the capsule, and the third one, huge and in the color of the background, hides the top of the ring. The ring becomes a U.

Use **Teaching colors** to tell the shadows apart, and **Wide view** to see the big ones go past the canvas.

{% include animations/2025-10-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 15 30%85;             /* html: 160 × 200px */
  border-radius: 1in;           /* 96px, reduced to 80px, then to 30px */
  color: 3B240C;                /* the first two shadows */
  box-shadow:
    inset 0 0 0 32q,            /* html: the ring. body: the capsule */
    0 90q 0-69q,                /* html: the foot. body: nothing */
    0-4in 0 385q#E8AD6D;        /* body: hides the top of the ring */
  * {                           /* body */
    margin: 50;                 /* 60 × 100px, inside html */
    background: #E8AD6D         /* goes to the whole canvas */
```

## How it works

### 1. Two boxes, one inside the other

`*` matches html and body, so both get the radius, the color and the shadows. The nested `*` matches what is inside html: body gets its own margin there.

The left and right margins of html are 30% of 400, so 120px each. 400 − 2 × 120 = 160px are left. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 15 − 85 = 200px. body fills html in the same way, minus 50px on each side.

| | x | y | size |
| --- | --- | --- | --- |
| html | 120 to 280 | 15 to 215 | 160 × 200px |
| body | 170 to 230 | 65 to 165 | 60 × 100px |

### 2. One radius, two sizes

`1in` is 96px. Two corners on the same side would need 192px. That is too much for both boxes, so the browser reduces the corners until two of them fit in the width: 80px on html, and 30px on body.

Both boxes are now pills, with 40px of straight sides. Their bottom half circles have the same center, (200, 135). That is why the space between the capsule and the arc is even.

### 3. The first shadow: a ring and a capsule

`inset 0 0 0 32q` draws inside the box, 30.2px thick, with no shift and no blur. It has no color, so it takes the color of the text, `3B240C`.

- html is 160px wide: the shadow leaves a hole, 99.5px wide. It is a ring.
- body is only 60px wide: 30.2px from each side is enough to fill it. It is the capsule.

### 4. The second shadow: the foot

`0 90q 0-69q` moves a copy of the box down by 85px, and takes 65.2px off each of its sides.

- On html, the copy is 160 − 2 × 65.2 = 29.6px wide and 69.6px high. It goes from y = 165.2 to y = 234.8. A shadow is not drawn under its own box, so only the part below html shows: the foot. The radius shrinks too, from 80 to 14.8px, half the width of the foot. The end is a half circle.
- On body, 60 − 2 × 65.2 is less than zero. Nothing is drawn.

### 5. The third shadow opens the ring

`0-4in 0 385q#E8AD6D` does the opposite. It adds 363.8px to each side of the copy, and moves it up by 384px. The bottom edge of the copy ends up 384 − 363.8 = 20.2px above the bottom of the box.

- On body, that is 165 − 20.2 = 144.8. body is painted after html, so its shadow covers the ring of html above that line. This is the flat cut at the top of the U. The capsule is not covered, since the shadow is not drawn under its own box.
- On html, the shadow stops at y = 194.8. It is not drawn under html, so it leaves the ring alone. It is the color of the canvas: it does not show. In a list of shadows, the first one is on top, and the last one is at the back.

### 6. The background

html has no background. In that case, the browser takes the one of body for the whole canvas. It is what you see below the big shadows, and between the arms of the U. Without it, 44,347 pixels change.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| capsule | 170 to 230 | 65 to 165 |
| arc | 120 to 280 | 145 to 215 |
| foot | 185 to 215 | down to 235 |

In the middle, the inside of the arc goes down to y = 185, so the arc is 30px thick.

## Golf notes

Below, "the same picture" means that no pixel changes by more than one level out of 255, compared with my render of the official code. The counts leave out these one-level changes too.

- The two boxes share one rule, even if each one has a shadow it does not need. With the same values in two rules, `&{` and `*{`, and only the useful shadows in each, the same picture takes 190 characters.
- The dark color is written once, as the color of the text. With the sand as the color of the text, `#3B240C` in the first two shadows and `#E8AD6D` in the background, the same picture takes 152 characters.
- `color` does without the `#`: with it, 146 characters for the same picture. `background` needs it: without the `#` (144 characters), the background is ignored, and 44,347 pixels change.
- `1in` is one character shorter than `80px`, for the same picture. `50%` has the same length as `1in`, but the corners become ellipses, and 2,667 pixels change.
- Without the radius (127 characters), all the shapes have square corners, and 5,152 pixels change.
- `30%` does without the space that `120` needs before `85`. With `120 85`, the same picture takes 146 characters.
- `32q` has to fill body. With `31q`, 29.3px, a slit stays open in the capsule, the ring gets thinner, and 354 pixels change.
- `90q` is one character shorter than `85px`, and `4in` two characters shorter than `384px`. Each gives the same picture.
- The size of the third shadow counts. `0-1in 0 80q` (144 characters) stops almost at the same height, y = 144.6. But its round corners are too close, parts of the ring come back above the U, and 1,098 pixels change.
- Without the third shadow (125 characters), the ring stays closed, and 9,466 pixels change. Without the second one (133 characters), the foot is missing, and 546 pixels change.
- The rule of body is nested in `*{`. With `* *{` after a closed rule, the same picture takes 147 characters.
- No space in `30%85`, `0-69q`, `0-4in` and `385q#E8AD6D`. With the four spaces, the same picture takes 149 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 151 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 155 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 727 pixels differ from the target by more than one level. All of them are less than 1px away from the edge of a shape. The top of the U is at y = 144.8, and at y = 145 on the target. I also see a thin lighter line where the foot meets the arc, 22 pixels on one row. The target does not have it.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 14,838 pixels change. Adding `px` and the `#` is not enough: html and body no longer fill the height, and 14,767 pixels change. With a height of 200px on html and of 100px on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

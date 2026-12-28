---
title: "A row of boxes curls up: a pinwheel of quarter discs in 152 characters"
ref: 2024-11-28
permalink: /2024/11/28/a-row-of-boxes-curls-up/
description: "How four nested boxes, each one placed to the left of its parent and turned a quarter turn, curl up into the pinwheel of the November 28, 2024 CSS Battle target."
target: /assets/targets/2024-11-28.png
target_url: https://cssbattle.dev/play/knbuf8e2OYEodUPdYacZ
colors: ["#2f5a75", "#f56760", "#f5bb60"]
player: jrojko
chars: 152
score: 693.95
match: 100
code: |
  <dl><dt><dl><style>&{margin:8%74 50%50%}*{background:var(--c,#2F5A75);*{dl{--c:#F56760}--c:#F5BB60;height:110;border-radius:9in 0 0;offset:-58q ray(0deg
---

The November 28 target shows a pinwheel on a petrol blue background: four quarter discs around the center of the canvas, two yellow and two coral red. Juraj Rojko draws them with four boxes, one inside the other. A single `offset` puts each box to the left of its parent, then turns it a quarter turn. The row of boxes curls up, and its two ends meet.

Use **Wide view** to see the row before it turns, and **Teaching colors** to tell the four boxes apart.

{% include animations/2024-11-28.html lang=page.lang %}

## The code, spaced out

```css
<dl><dt><dl>                    /* html > body > dl > dt > dl */
<style>
& { margin: 8%74 50%50% }       /* html: 126px wide, from (200, 32) */
* {                             /* html and everything inside */
  background: var(--c,#2F5A75); /* the color --c, or blue without it */
  * {                           /* body, dl, dt, dl */
    dl { --c: #F56760 }         /* red for the two dl */
    --c: #F5BB60;               /* yellow for body and dt */
    height: 110;                /* 110 × 110px */
    border-radius: 9in 0 0;     /* one round corner: a quarter disc */
    offset:
      -58q                      /* 54.8px to the left of the parent */
      ray(0deg                  /* and a quarter turn to the left */
```

## How it works

### 1. Four boxes, four quarters

The browser adds html, head and body. A dl can hold a dt, and a dt can hold another dl, so the three tags go one inside the other. The `<style>` tag ends up in the last dl. head and style are not displayed. Five boxes are left: html › body › dl › dt › dl.

html makes the background. The `*` nested inside the first `*` needs a parent, so it skips html. The four other boxes make the four quarters. Here is what I measure in the end:

| box | x | y | color | total turn |
| --- | --- | --- | --- | --- |
| body | 90.2 to 200.2 | 40 to 150 | yellow | -90° |
| first dl | 90.2 to 200.2 | 149.8 to 259.8 | red | -180° |
| dt | 200 to 310 | 149.8 to 259.8 | yellow | -270° |
| second dl | 200 to 310 | 40 to 150 | red | -360° |

### 2. A square of 110px

The four margins of html are 8%, 74, 50% and 50%: top, right, bottom, left. Percentages are counted on the width of the canvas, even at the top. So html starts at x = 200 and y = 32, and its width is 400 − 200 − 74 = 126px.

body keeps its default margin of 8px on each side: 126 − 2 × 8 = 110px. `height:110` makes it a square. The page has no doctype, so it is in quirks mode, and a number without a unit is read as pixels.

The dl, the dt and the last dl fill the width of their parent and have the same height. They are 110 × 110px too.

html has no height of its own. It wraps body and its margins: 110 + 2 × 8 = 126px. It is a square too, and its middle is at y = 32 + 63 = 95.

### 3. One round corner

`border-radius:9in 0 0` has three values: the top left corner, then the top right and the bottom left together, then the bottom right. Only the top left corner is round.

`9in` is 864px, far too much for the box. The browser brings it down to 110px, the whole side. The square becomes a quarter disc, with its square corner at the bottom right.

### 4. A row of boxes

In `offset:-58q ray(0deg)`, the first part is the `offset-position`. It is a point, counted from the top left corner of the parent. There is only one value, so the other one is 50%: the point is halfway down.

`1q` is a quarter of a millimeter, so 58q is 54.8px. The point is 54.8px to the left of the parent, and the center of the box goes there. The box is 110px wide, half of that is 55px. So the box lands just to the left of its parent, and covers it by only 0.2px.

For body, the point is at (200 − 54.8, 95) = (145.2, 95). For the three other boxes, it is counted from a parent of 110 × 110px. Without any turn, I measure a row that goes off the canvas:

| box | x | y |
| --- | --- | --- |
| body | 90.2 to 200.2 | 40 to 150 |
| first dl | -19.6 to 90.4 | 40 to 150 |
| dt | -129.4 to -19.4 | 40 to 150 |
| second dl | -239.2 to -129.2 | 40 to 150 |

### 5. The row curls up

`ray(0deg)` is a direction, and 0° points straight up. By default, a box lines up with its path, and its front is its right side, at 90°. So it turns by 0° − 90° = -90°, a quarter turn to the left. There is no distance, so the box stays at the start of the ray, and turns around its own center.

But it turns with everything inside it. "To the left of the parent" is no longer the same direction for each box:

- body is to the left of html. It turns.
- The left of body is now at the bottom. The first dl goes under body, and turns again.
- The left of the first dl is now on the right. The dt goes to the right of it, and turns.
- The left of the dt is now at the top. The last dl goes above it, to the right of body.

### 6. The four points meet

Moving the box and turning it amounts to a single rotation. With exactly 55px, it would be a quarter turn around the bottom left corner of the parent. That corner is one of the two points of the quarter disc. So the four quarters touch at one place, the center of the canvas.

With 54.8px, each box is 0.2px short. Each time, the gap is in another direction: right, up, left, then down. They cancel each other out. The last dl is back at x = 200 to 310 and y = 40 to 150.

### 7. Two colors and a fallback

The background is written once: `var(--c,#2F5A75)`. It takes the color in `--c`. When there is none, it takes the blue after the comma.

- html has no `--c`: it is blue, and its background covers the whole canvas.
- The nested `*` gives a yellow `--c` to body, dl, dt and dl.
- `dl{--c:#F56760}` is nested in the same rule. It names a tag, so it is more specific than `*`, and it wins even though it comes first. With `:where(dl)`, which has no weight, the yellow wins: the four quarters are yellow.

The boxes go body, dl, dt, dl: one out of two is a dl. That is why the colors take turns.

### 8. Against the target

On the target, the pinwheel goes from x = 90 to 310 and from y = 40 to 260, with sharp straight edges. The quarters meet at x = 200 and y = 150.

In my render, body and the first dl start at x = 90.2, and the bottom quarters stop at y = 259.8. These lines of pixels are a mix of two colors.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `offset` does the moving and the turning. With `rotate:-90deg;transform-origin:0 100%` instead, and `margin:8%82 0 48%` on html, the code takes 168 characters. 1,127 pixels change, all on the edges.
- `-58q` is one character shorter than `-55px`. With `-55px` (153 characters), the boxes touch without covering each other, and 1,047 pixels change, all on the edges.
- Without the position (147 characters), each box is centered on its parent. The four quarters pile up, and 32,705 pixels change.
- The second value of the position is left out: it is 50%, the middle, which is what this target needs.
- The background is written once. With `background:#2F5A75`, then `background:#F56760` and `background:#F5BB60` in place of the two `--c`, the same picture takes 157 characters.
- The blue is in the fallback. With `--c:#2F5A75` in the rule of html and `var(--c)`, the same picture takes 156 characters.
- `dl{…}` comes first in its rule. At the end, it needs a `)` and a `;` before it, and the same picture takes 153 characters.
- The tags matter. With `<dl><p><dl>` (151 characters), the second dl closes the p. The two boxes land on the same quarter, and 19,195 pixels change. With three dl (152 characters), three quarters are red, and 9,601 pixels change.
- `height:110` is enough, the width comes from the margins. With `width:110` added, the same picture takes 162 characters. Without the height (141 characters), only a part of body is left, and 36,538 pixels change.
- `8%` is one character shorter than `32` and its space, and `50%50%` one shorter than `200 200`. Each of these gives the same picture in 153 characters.
- The bottom margin of html counts. With `0 50%` in place of `50%50%` (151 characters), html fills the page down to the bottom and its middle goes down. The pinwheel is 71px lower, and 43,994 pixels change.
- `9in` is two characters shorter than `110px`, for the same picture.
- The two zeros keep three corners square. With `9in` alone (148 characters), the four quarters become four discs, and 15,519 pixels change.
- The second `*` is nested. With `*{` and `* *{` side by side, the same picture takes 154 characters.
- The lengths have no unit. With `px`, the same picture takes 156 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 163 characters.

## If you try it at home

The blue of the target is `#2f5a76` in my copy, one level away from the `#2F5A75` of the code. Leaving this level out, 1,222 pixels differ from the target in my Chrome (version 159 when this was written). All of them are on the edges of the quarters. Part of it comes from the 0.2px: with `-55px`, 802 are left.

The page must have no doctype. With one, the sizes without a unit are ignored, the quarters disappear, and 38,543 pixels change. With `px` added too, the pinwheel is there, but 4px too low. The 16px top margin of the first dl now counts: html is 134px high, not 126px, and its middle is 4px lower. 4,321 pixels change. With `margin:0` on the dl as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

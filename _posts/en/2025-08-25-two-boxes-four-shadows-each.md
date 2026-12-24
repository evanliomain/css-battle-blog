---
title: "Two boxes, four shadows each: white wings in 155 characters"
ref: 2025-08-25
permalink: /2025/08/25/two-boxes-four-shadows-each/
description: "How html and body share four shadows, and how a mirror image laid over html adds the right wing of the August 25, 2025 CSS Battle target."
target: /assets/targets/2025-08-25.png
target_url: https://cssbattle.dev/play/LiUDbxhA7vRZq2x621DE
colors: ["#3a335a", "#ffffff"]
player: selenit
chars: 155
score: 691.3
match: 100
code: |
  <style>*{box-shadow:inset 0 2in,0 74q,0-74q,-2in 0 0 2in#3A335A;margin:0 170 0-170}&{margin:135 130;color:fff;-webkit-box-reflect:left -100%;*{rotate:15deg
---

The August 25 target shows nine white bars on a dark purple background. Three horizontal ones are stacked in the center. Three tilted ones on each side spread like wings and leave the canvas. Ilya Streltsyn gives the same four shadows to html and to body. html makes the center. body, moved to the left and turned by 15°, makes the left wing. A mirror image, laid over html itself, makes the right wing.

Use **Teaching colors** to tell html, body and the mirror image apart, and **Wide view** to see how far the purple shadows go.

{% include animations/2025-08-25.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                 /* html and body */
  box-shadow:
    inset 0 2in,                    /* fills the box in white */
    0 74q,                          /* a white copy below */
    0 -74q,                         /* a white copy above */
    -2in 0 0 2in#3A335A;            /* the purple background */
  margin: 0 170 0 -170              /* body: 170px to the left */
}
& {                                 /* html */
  margin: 135 130;                  /* 140 × 30px, in the center */
  color: fff;                       /* the white of the shadows */
  -webkit-box-reflect: left -100%;  /* a mirror image, over the box itself */
  * {                               /* body */
    rotate: 15deg
```

## How it works

### 1. Two boxes of the same size

The browser adds html, head and body. The `<style>` tag ends up in head, which is not displayed. Two boxes are left: html, and body inside it.

The `*` rule matches both. Outside any other rule, `&` matches html. That rule comes later and gives html its own margins. The side margins leave 400 − 2 × 130 = 140px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 135 = 30px.

body keeps the margins of `*`: 170px on the right, -170px on the left. They cancel out: 140 − 170 + 170 = 140px. body has the size of html, 170px further to the left. In quirks mode, it also fills the 30px of html.

| | x | y | size |
| --- | --- | --- | --- |
| html | 130 to 270 | 135 to 165 | 140 × 30px |
| body, before it turns | -40 to 100 | 135 to 165 | 140 × 30px |

### 2. Three white shadows, three bars

No box has a background. All the paint comes from `box-shadow`. The first three shadows have no color, so they take the color of the text: `color:fff`. It is set on html, and body inherits it.

- `inset 0 2in` is an inner shadow. It is moved down by 2 × 96 = 192px, in a box that is only 30px high. It fills the whole box: that is the middle bar.
- `0 74q` is a copy of the box, moved down. 1q is a quarter of a millimeter, so `74q` is 69.92px.
- `0-74q` is the same copy, moved up.

### 3. The fourth shadow paints the background

`-2in 0 0 2in#3A335A` has no blur and a spread of 192px. It grows by 192px on each side, up to 140 + 2 × 192 = 524px wide and 30 + 2 × 192 = 414px high. The offset then moves it 192px to the left.

On the right, the spread and the offset cancel out. For html, the purple goes from x = -254 to x = 270, and from y = -57 to y = 357. It stops exactly at the right edge of the box. The rest of the page stays white, from x = 270 to x = 400.

In a list of shadows, the first one is on top. The purple is last, so it goes under the white copies.

### 4. body turns, and its shadows follow

`rotate:15deg` is in the nested `*`. It needs a parent, so it leaves html out. body turns around its center, at (30, 150). Its shadows turn with it: the upper bar moves to the right, the lower one to the left. That is the left wing.

body is painted over html, and its purple too. This purple stops at the right edge of body, also turned by 15°. That edge runs just to the left of the central bars: at the height of the top bar, it is at x = 125, and the bar starts at x = 130. Nothing is hidden. Without the offset, the purple of body covers all three central bars.

### 5. A mirror image over the box itself

`-webkit-box-reflect:left` adds a mirror image of html, with body and all the shadows, right on the left of the box. The second value is the gap between the two. `-100%` is the width of the box, with a minus sign: the image comes back 140px to the right and lands on html.

Everything is now mirrored around the center of html, at x = 200, the middle of the canvas. The image of html falls on html. The image of body is on the other side: that is the right wing.

### 6. The original is on top

To see which one is painted last, I put a red stripe on the left of the box of html. It shows on the left, and not on the right. So html and body are painted over the mirror image.

From the bottom to the top, there is the white page, the mirror image, html, then body. The mirror image only shows where html and body paint nothing, from x = 270 on. That is the part that was still white. The mirror brings the purple and the right wing at the same time.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top bar | 130 to 270 | 65 to 95 |
| middle bar | 130 to 270 | 135 to 165 |
| bottom bar | 130 to 270 | 205 to 235 |

The tilted bars are 30px thick too, 70px apart, at 15°. The three on the left end at x = 119, x = 101 and x = 83.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The mirror draws the right wing and its background for 31 characters. Without it (124 characters), everything stays white from x = 270 on, and 30,287 pixels change.
- The `-100%` lays the image over the box. With `left` alone (149 characters), the right wing is 140px too far to the left, partly hidden by html, and 12,128 pixels change. With `-140px`, the same picture takes 156 characters.
- `left` is one character shorter than `right`. The image is over the box in both cases: with `right -100%`, the same picture takes 156 characters.
- The offset of the purple shadow has to be there. With `0 0 0 2in` (152 characters), the purple of body hides the central bars, the purple of html hides the mirror image, and 23,122 pixels change.
- `2in` has to be large enough. With `1in` in the purple shadow (155 characters too), white bands show at the top and at the bottom, and 30,361 pixels change.
- The purple shadow has to be the last one. Placed first (155 characters too), it covers the six copies, and 21,316 pixels change.
- White is written once. With `#fff` in the three shadows and no `color`, the same picture takes 157 characters.
- The inner shadow is a short way to fill the box. With `background:#fff` on `*` in its place (159 characters), the right side of the canvas turns white, and 30,509 pixels change.
- The margins of body move it and keep its width. Without the 170 on the right, `0 0 0-170` (153 characters), body is 310px wide, and 50,846 pixels change. With `margin:0` and `translate:-170px` next to the rotation, the same picture takes 162 characters.
- The rotation is for body only. Placed on html, without the nested rule (153 characters), it turns the whole picture, and 44,433 pixels change.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 157 characters.
- `74q` is one character shorter than `70px`. The two values are not equal: with `70px` (157 characters), 1,025 pixels change, on the edges of the copies. `2in` is two shorter than `192px`: with `192px`, the same picture takes 161 characters.
- Quirks mode reads the margins without a unit as pixels, and accepts `color` without a `#`. With `px`, the same picture takes 163 characters. With `#fff`, it takes 156.
- No space before a minus sign after a number, nor before the `#` of the purple. With the three spaces, the same picture takes 158 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 165 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,449 pixels differ from the target:

- 560 are on four rows of the central bars, at y = 65, 95, 204 and 234. They come from the 0.08px between `74q` and 70px: with `70px`, these four rows are identical;
- 1,462 are along the edges of the tilted bars. On the target, these bars are 0.2 to 0.3px higher than their computed position;
- the 427 others differ by a single color level, out of 255.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 52,081 pixels change. Adding `px` and `#` is not enough: html no longer fills the height, its box is 0px high, and the whole canvas is purple. 32,544 pixels change. The CSS Battle judge gives the official code a 100% match.

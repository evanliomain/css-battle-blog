---
title: "One list of shadows, shrunk for the post: a pink mailbox in 147 characters"
ref: 2025-04-11
permalink: /2025/04/11/one-list-of-shadows-shrunk-for-the-post/
description: "How two inset shadows, shared by html and a shrunken body, draw the pink mailbox and its post of the April 11, 2025 CSS Battle target."
target: /assets/targets/2025-04-11.png
target_url: https://cssbattle.dev/play/TepLBs6NaCqKPin7WJiy
colors: ["#a4c6bb", "#da6c7c", "#8d424d"]
player: selenit
chars: 147
score: 698.53
match: 100
code: |
  <style>*{box-shadow:inset -95q 0#E78C,inset 0 9in#8D424D}&{margin:80 105;border-radius:53q 53q 0 0;background:#7a9a;*{margin:-7-24-230 76;scale:.22
---

The April 11 target shows a pink American mailbox on a sage green background. Its top is round, and so is the top of its darker front, on the left. A post, dark on its left edge, goes down to the bottom of the canvas. Ilya Streltsyn paints the mailbox and the post with the same two inset shadows. html is the mailbox. body is a tall box, shrunk with its shadows until it is as thin as the post.

Use **Teaching colors** to tell the two shadows apart, and **Wide view** to see body before it shrinks.

{% include animations/2025-04-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  box-shadow:
    inset -95q 0#E78C,           /* pink, on top, 80% opaque */
    inset 0 9in#8D424D           /* dark, fills the whole box */
}
& {                              /* html: the mailbox */
  margin: 80 105;                /* 190 × 140px */
  border-radius: 53q 53q 0 0;    /* round top, 50.08px */
  background: #7a9a;             /* goes to the whole canvas */
  * {                            /* body: the post */
    margin: -7-24-230 76;        /* 138 × 377px */
    scale: .22                   /* 30.36 × 82.94px */
```

## How it works

### 1. Two boxes

The code only has a `<style>`. The browser puts it in head, and neither is displayed. That leaves html and body.

- The first `*` matches both: they share the shadows.
- `&`, outside any other rule, matches html. It gets the round corners and the background.
- The nested `*` matches what is inside html. body is the only displayed box that gets it.

### 2. The sizes

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read in pixels, html fills the height of the window minus its margins, and body fills html minus its own.

html is 400 − 2 × 105 = 190px wide and 300 − 2 × 80 = 140px high.

For body, `-7-24-230 76` is four values: -7 at the top, -24 on the right, -230 at the bottom and 76 on the left. A minus sign is enough to start a new number. A negative margin makes the box bigger: body is 190 − 76 + 24 = 138px wide and 140 + 7 + 230 = 377px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 105 to 295 | 80 to 220 | 190 × 140px |
| body, before `scale` | 181 to 319 | 73 to 450 | 138 × 377px |
| body, after `scale` | 234.82 to 265.18 | 220.03 to 302.97 | 30.36 × 82.94px |

### 3. The dark shadow fills the box

An inset shadow works like a hole. The hole has the shape of the box, and the shadow is painted everywhere in the box except in the hole.

`0 9in` moves the hole down by 9 × 96 = 864px. The tallest box is 377px high, so the hole is out of both of them. The two boxes are painted all over in `#8D424D`, as with a background.

### 4. The pink shadow leaves the front

In a list of shadows, the first one is on top. `-95q 0` moves the hole of the pink shadow to the left by 95 × 0.945 = 89.76px. The pink covers the 89.76px on the right. What is still in the hole stays dark.

On html, that leaves 190 − 89.76 = 100.24px. The hole has the round corners of html: its right corner cuts the pink with a curve. The dark part has the corner of the box on its left, and the corner of the hole on its right, both with a radius of 53q = 50.08px. This is the front of the mailbox, with its round top.

### 5. body shrinks with its shadows

`scale:.22` shrinks body around its center, at (250, 261.5). Everything in it shrinks too: the 89.76px of the shadow become 19.75px. The post is 30.36px wide, with 19.75px of pink on the right and 10.61px of dark on the left.

Its top lands at y = 220.03, right under the mailbox. Its bottom, at y = 302.97, is just outside the canvas. body has no `border-radius`, so the post has square corners.

### 6. Two see-through colors

With four digits, the last one is the opacity.

- `#E78C` is `#EE7788` at 80%. It always lies over the dark shadow, and the blend is `#da6c7c`.
- `#7a9a` is `#77AA99` at 67%. The background of html goes to the whole canvas, over the white of the page. The blend is `#a4c6bb`.

### 7. On the target

| | x | y | visible size |
| --- | --- | --- | --- |
| mailbox | 105 to 295 | 80 to 220 | 190 × 140px |
| its front | 105 to 205 | 80 to 220 | 100 × 140px |
| post | 235 to 265 | 220 to 300 | 30 × 80px |
| dark edge of the post | 235 to 245 | 220 to 300 | 10 × 80px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows does for two boxes. With `&` instead of the first `*` (147 characters too), body paints nothing: the post is gone, and 2,400 pixels change.
- `scale` shrinks the box and the offset of the shadow in one go. Without it (137 characters), body covers a large part of the mailbox, and 18,433 pixels change. With `transform:scale(.22`, the same picture takes 157 characters.
- The order of the shadows matters. With the dark one first (147 characters too), it hides all the pink, and 14,263 pixels change.
- `9in` is one digit and far enough. `864px` gives the same picture in 149 characters. With `2in` (147 characters too), the hole does not leave body: the bottom of the post loses its dark layer, and 1,140 pixels change.
- The two zeros of `border-radius` keep the bottom square. With `53q` alone (139 characters), the bottom corners of the mailbox are round too, and 1,800 pixels change.
- `#E78C` is two characters shorter than `#DA6C7C`, the opaque version of the blend. With it, no color channel moves by more than 8 out of 255. `#7a9a` is also two characters shorter than `#A4C6BB`, and there the limit is 2. Each of these makes 149 characters.
- The -7 at the top of body brings the post up to the mailbox. With `0-24-230 76` (146 characters), the post starts at y = 224.3, and 150 pixels change.
- The -230 makes the post long enough. With `-7-24 0 76` (145 characters), body is only 147px high. Once shrunk, it is a small block on the mailbox, and 2,924 pixels change.
- `-7-24-230 76` only needs one space, before the number that has no sign. With a space before each value, the same picture takes 149 characters.
- `95q` is one character shorter than `90px`, and it is not quite the same length: with `90px`, 263 pixels change, along the edges between the pink and the dark.
- The rule of body is nested. Side by side, with `* *{`, the same picture takes 149 characters. With `body` instead of the nested `*`, or `html` instead of `&`, it takes 150.
- No space before the `#` of the shadows. Each one would make 148 characters. So would the 0 of `0.22`.
- The margins have no unit. With `px`, the same picture takes 161 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 157 characters.

## If you try it at home

The target image is a JPEG, and its colors are slightly off: its background is `#a4c5be`, where the code paints `#a4c6bb`. In my Chrome (version 159 when this was written), no pixel is strictly identical. If I give each pixel the closest of the three colors of the code, 63 differ. All of them are less than 1px away from the edge of a round corner.

The page must have no doctype. With one, the margins without a unit are ignored, and 31,188 pixels change. Adding `px` is not enough: html and body are then 0px high, nothing is left on the canvas but its color, and 28,004 pixels change. The CSS Battle judge gives the official code a 100% match.

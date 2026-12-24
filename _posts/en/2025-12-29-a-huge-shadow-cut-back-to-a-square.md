---
title: "A huge shadow cut back to a square: two notched squares in 145 characters"
ref: 2025-12-29
permalink: /2025/12/29/a-huge-shadow-cut-back-to-a-square/
description: "How html and body share three shadows, and how one clip-path turns the last one into the notch of the December 29, 2025 CSS Battle target."
target: /assets/targets/2025-12-29.png
target_url: https://cssbattle.dev/play/C7Go9O2b3RaihcV9XSxa
colors: ["#e38f66", "#fffbda"]
player: underdude
chars: 145
score: 700.43
match: 100
code: |
  <style>*{color:fffbda;margin:30%190 60 90;box-shadow:inset 2in 0,25vw -60px,0 0 0 9in#E38F66;*{margin:0-20 60 80;clip-path:inset(-32q round 0 53q
---

The December 29 target shows two large cream squares on a salmon background, one at the bottom left and one at the top right. The middle of the picture is cut out of both of them, with a round inner corner, and a small cream square sits in the center. Janne Ala-Äijälä uses no tag for the shapes: html and body share one list of three shadows. The last shadow is huge. On html it makes the background, and on body it is cut back to a square that notches the two large ones.

Use **Teaching colors** to tell the shadows of html from those of body: in the real colors, most of their edges are invisible.

{% include animations/2025-12-29.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html, then body */
  color: fffbda;                 /* the shadows with no color use it */
  margin: 30% 190 60 90;         /* html: a 120px square */
  box-shadow:
    inset 2in 0,                 /* fills the box */
    25vw -60px,                  /* a copy, to the top right */
    0 0 0 9in #E38F66;           /* covers all the rest */
  * {
    margin: 0 -20 60 80;         /* body: a 60px square */
    clip-path: inset(-32q round 0 53q
```

## How it works

### 1. Two empty squares

Only html and body are displayed. The `<style>` tag is in the head, which stays hidden.

The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins, and body fills the height of html. The margins alone give the sizes.

- html: `30%` is 30% of the width of the window, even for a top margin, so 120px. The width is 400 − 190 − 90 = 120px, and the height is 300 − 120 − 60 = 120px.
- body starts from this square. The width is 120 − 80 + 20 = 60px, and the height is 120 − 0 − 60 = 60px.

I measure these boxes:

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 210 | 120 to 240 | 120 × 120 |
| body | 170 to 230 | 120 to 180 | 60 × 60 |

body is exactly in the center of the canvas.

### 2. An inner shadow as a background

Neither box has a background. The first shadow, `inset 2in 0`, does this job.

An inset shadow paints the inside of the box, except a hole of the same size as the box. Here the hole moves 2in to the right, which is 192px. The widest box is only 120px, so the hole is completely out of it, and the whole box is painted.

This shadow names no color, so it takes the text color, `fffbda`. The `*` gives the same color to body, so its shadows are cream as well.

### 3. A copy

The second shadow, `25vw -60px`, is a copy of the box, 100px to the right and 60px higher. It names no color either, so it is cream too. For html, the copy goes from x = 190 to 310 and from y = 60 to 180: this is the second large square.

### 4. The huge shadow

The third shadow does not move, but grows by `9in` on each side, which is 864px. On html, it covers the whole canvas in salmon.

The first shadow of a list is painted on top, and the last one at the bottom. So the copy stays visible over the salmon.

### 5. The same list on body

body is painted over html, with the same three shadows. The first one gives the small square in the center. The second one makes a small copy, from x = 270 to 330 and from y = 60 to 120. The third one covers everything else in salmon, and hides the two large squares.

### 6. The cut

`clip-path` cuts body together with its shadows. A negative inset leaves room around the box: `-32q` is 30.24px on each side. Only a square of 120.48px is left, from x = 139.76 to 260.24 and from y = 89.76 to 210.24.

- The small copy is outside of it, and disappears.
- The small square stays, with a salmon band around it.
- This band covers a part of each large square: this is the notch.

The two other parts of the band are on the salmon background, where they cannot be seen.

### 7. Two round corners

`round 0 53q` gives two radii. The first one, 0, is for the top left and bottom right corners. The second one, 53q or 50.08px, is for the top right and bottom left corners. These are the two corners that go into the large squares.

On the target, the edges of the notch are at 140, 260, 90 and 210, and the radius that fits best is 50px.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadows are written once, for two boxes. body only needs its margins and its cut.
- The inner shadow costs less than a background. With `background:#fffbda` and the color written again in the copy, `25vw -60px#fffbda`, the same picture takes 146 characters.
- The cream is written once, in `color`. With `#fffbda` in each of the two shadows instead, the same picture takes 146 characters.
- `fffbda` has no `#`: quirks mode accepts it in `color`. With the `#`, the same picture takes 146 characters.
- With `1in` instead of `2in` (145 characters too), the hole moves by 96px only. It leaves a white strip in html, and 720 pixels change.
- `30%` saves the space after it. With `120 190`, the same picture takes 146 characters.
- `25vw` is one character shorter than `100px`: with `100px`, the same picture takes 146 characters.
- `-32q` is one character shorter than `-30px`. With `-30px` (146 characters), 493 pixels change, by 55 levels out of 255 at most: the edges of the cut move by 0.24px.
- `53q` is one character shorter than `50px`. With `50px` (146 characters), 89 pixels change, by 10 levels at most.
- Two values are enough for the four corners. Without `round 0 53q` (133 characters), the notches have square corners, and 1,348 pixels change.
- The minus sign replaces a space in `0-20`. With the space, the same picture takes 146 characters.
- The rules are nested. With `}*>*{` for body, the same picture takes 147 characters. With `}body{`, it takes 148.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 156 characters.

## If you try it at home

The target is a JPEG image, and its colors are slightly shifted: its salmon is `rgb(226 143 101)` instead of `rgb(227 143 102)`. So in my Chrome (version 159 when this was written), every pixel differs from the target, most of them by a single level. 267 pixels differ by more than 20 levels, 74 at most. With `-30px` and `50px` in the cut, 112 pixels do.

The page must have no doctype. With one, the cream color and the margins are ignored, and the whole canvas is salmon. The CSS Battle judge gives the official code a 100% match.

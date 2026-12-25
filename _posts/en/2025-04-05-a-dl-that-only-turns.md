---
title: "A dl that only turns: a disc with four arms in 139 characters"
ref: 2025-04-05
permalink: /2025/04/05/a-dl-that-only-turns/
description: "How one radial gradient on html, body and p, and a dl that only adds 45 degrees, draw the four-armed disc of the April 5, 2025 CSS Battle target."
target: /assets/targets/2025-04-05.png
target_url: https://cssbattle.dev/play/lz3R1gWCg1tOxUG6rQ82
colors: ["#de6b67", "#e8ad6d"]
player: selenit
chars: 139
score: 706.34
match: 100
code: |
  <dl><p><style>&,&>*,p{background:radial-gradient(1q,#DE6B67 4.17lh,#E8AD6D)0/25em;+*{margin:35%90;font:27.5%/182%a}*{rotate:45deg;height:20
---

The April 5 target shows a large coral disc on a pale orange background. Four short arms stick out of it on the diagonals, and a small diamond in the color of the background sits at its center. Ilya Streltsyn writes one background for html, body and p. On html it is the large disc, on body and p it is a thin strip with two smaller discs. Between body and p, a dl paints nothing: it is there to add 45° to the turn.

Use **Teaching colors** to see which box paints what.

{% include animations/2025-04-05.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                         /* body > dl > p, all empty */
<style>
&, & > *, p {                   /* html, body and p, not dl */
  background:
    radial-gradient(
      1q,                       /* one length: a circle */
      #DE6B67 4.17lh,           /* coral, up to 4.17 lines */
      #E8AD6D                   /* then orange, sharp edge */
    )
    0 / 25em;                   /* from the left, a tile 25em wide */
  + * {                         /* body, the box that follows head */
    margin: 35% 90;             /* 220 × 20px are left */
    font: 27.5% / 182% a        /* small em, small lines */
  }
  * {                           /* body, dl and p */
    rotate: 45deg;              /* 45°, then 90°, then 135° */
    height: 20
```

## How it works

### 1. Who gets what

The browser adds html, head and body. dl is in body, p is in dl, and the `<style>` tag ends up in p. head and style are not displayed. Four boxes are left, one inside the other: html, body, dl and p.

- `&,&>*,p` matches html, its children, and p. dl is not in the list.
- The nested `+*` matches an element that comes right after one of these. Only body does: it follows head.
- The nested `*` matches everything inside these: body, dl and p, but not html.

| | background | turn | size |
| --- | --- | --- | --- |
| html | yes | none | 400 × 300px |
| body | yes | 45° | 220 × 20px |
| dl | no | 90° | 220 × 20px |
| p | yes | 135° | 220 × 20px |

No property is set by two of these rules, so their order and their specificity do not matter here.

### 2. A disc measured in lines

`radial-gradient(1q,…)` has a single length: it is a circle, with a radius of 1q, less than one pixel. The last color has no position, so it would be at the end of that radius. This is before `4.17lh`, so it is moved to `4.17lh`, and the edge is sharp.

`lh` is the line height of the box. On html, it is 18px in my Chrome. The radius is 4.17 × 18 = 75.06px.

`25em` is the width of the tile. Its height is not given, so it is the height of the box. On html, 25 × 16 = 400px: there is one tile, as large as the canvas, with the disc at its center.

### 3. A strip at the center

A margin in % is computed from the width of the parent, even at the top and at the bottom. 35% of 400px is 140px. With 90px on the sides, body is 400 − 2 × 90 = 220px wide. `height:20` makes it 20px high, and 140 + 20 + 140 = 300px: it is at the center of the canvas.

dl and p have margins of 1em by default, 4.4px here. They merge with the larger ones of body, and both boxes land exactly on body.

### 4. Two scales in one font

The font of body is 27.5% of 16px, so 4.4px. That is what `em` uses: the tile is 25 × 4.4 = 110px wide. The strip holds exactly two of them.

The line height is another story. In Chrome, a font size in relative units does not go below 6px, and here `getComputedStyle` gives 6px. The 182% are taken from these 6px: a line is 10.92px. The radius is 4.17 × 10.92 = 45.54px.

I checked it with `4.4px` in place of `27.5%`. The tile does not change, but the line is only 8.008px high, and the discs are smaller.

| | 25em | 1lh | radius |
| --- | --- | --- | --- |
| html | 400px | 18px | 75.06px |
| body, p | 110px | 10.92px | 45.54px |

### 5. Three turns, four arms

The strip shows a 20px slice of two discs. Their centers are 55px away from the center of the canvas. The coral stops at 55 + 45.54 = 100.54px, and the last pixels of the strip are orange, like the canvas. The end of an arm is a bit of circle: on the two long sides of the strip, the coral stops at 99.42px.

The large disc hides nothing, but it has the same coral. What we see of the strip is the part from 75 to 100px: one arm at each end.

`rotate` adds up from a box to the next. body is at 45°, dl at 90° and p at 135°. So p is at 90° from body, and it makes the other two arms. dl has no background: its only job is the 45° in the middle.

### 6. The diamond

The two discs of a strip do not touch. Between them, 110 − 2 × 45.536 = 18.93px are orange on the center line. p is painted last, so its gap stays visible over everything else. It is 20px in the other direction, and the turn makes it a diamond. Without the background of p, body shows a diamond at the same place.

On the target, I measure a disc with a radius of 75px, arms 20px wide that stop 100px away from the center, and a diamond with sides of 20px.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The list `&,&>*,p` leaves dl out. With `*`, the code takes 133 characters, but dl paints a vertical strip, and 1,062 pixels change. With `dl{background:0}` added to remove it, the same picture takes 149 characters.
- dl saves a second angle. Without it (135 characters), p is upright, and 2,347 pixels change. With `p{rotate:90deg` added in that case, the same picture takes 150 characters.
- The name of the tag matters. `<dt>` gives the same picture in 139 characters too, and `<div>` in 140. `<ol>` also has 4 characters, but its 40px padding moves p, and 2,261 pixels change.
- `1q` sets the shape and the sharp edge at once. With `circle` in its place, the last color needs a `0`, and the same picture takes 145 characters. With the `0` and no shape (138 characters), the discs become ellipses with the proportions of their tile, and 6,742 pixels change.
- `4.17lh` works at both scales. With `4.69em` (139 characters too), the disc of html is right, but the ones of the strips are too small, and 4,366 pixels change. With `4.2lh` (138 characters), 340 pixels change.
- `27.5%` cannot be written `4.4px`, which has as many characters: 2,210 pixels change. Without the line height (134 characters), the same 2,210 pixels change.
- `25em` is one character shorter than `400px`, and it follows the font. With `400px` (140 characters), 5,695 pixels change.
- The `0` before the slash starts the tiles at the left edge. With `50%` (141 characters), a disc is at the center of each strip, the diamond is gone, and 3,036 pixels change.
- `35%90` needs no space. With `140 90`, the same picture takes 140 characters.
- `height:20` is there for p. Without it (129 characters), body keeps its 20px, because in quirks mode it fills html. p is empty, so it has no height, and 1,134 pixels change: two arms are missing.
- The font family has to be there, and `a` touches the `%`. Without it (138 characters), the whole `font` is ignored, and 4,479 pixels change.
- The rules are nested. With `*+*{` and `* *{` written after the first rule, the same picture takes 142 characters.
- The `90` and the `20` have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 143 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 149 characters.

## If you try it at home

The target image is a JPEG, and its colors are slightly off: its background is `#e8ac6d`, where the code paints `#e8ad6d`. In my Chrome (version 159 when this was written), no pixel is strictly identical. If I give each pixel the closest of the two colors of the code, 173 differ. All of them are less than 1px away from an edge.

The page must have no doctype. With one, `90` and `20` without a unit are ignored, html is only 8px high, and its background repeats into a coral band from top to bottom: 25,884 pixels change. With `px` on both, the picture is the same with or without a doctype. The CSS Battle judge gives the official code a 100% match.

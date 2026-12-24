---
title: "The top half twice, the bottom half once: a heart in 164 characters"
ref: 2025-08-23
permalink: /2025/08/23/the-top-half-twice-the-bottom-half-once/
description: "How one ellipse, sliced by border-image, draws the heart of the August 23, 2025 CSS Battle target, and how one dotted border makes its two highlights."
target: /assets/targets/2025-08-23.png
target_url: https://cssbattle.dev/play/cOFdYyNGYDjt0EAAiXu6
colors: ["#d2495c", "#fade8b", "#f28997"]
player: selenit
chars: 164
score: 683.8
match: 100
code: |
  .<h6>.<style>&{border-image:radial-gradient(#D2495C 91q,#FADE8B 92q)51%114/37%27%70%/0 0 66q round;*{border-left:dotted 1.68em#F28997;margin:80 250 180;*{margin:7-1
---

The August 23 target shows a pinkish red heart on a pale yellow background. Two small pink discs shine at its top right. Ilya Streltsyn draws a single red ellipse and cuts it with `border-image`. Its lower half makes the bottom of the heart. Its upper half is used twice, once per lobe. The two highlights are two dots of the same dotted border, on two boxes with different text sizes.

Use **Teaching colors** to tell the slices apart, and **Wide view** to see the part of the image that goes past the canvas.

{% include animations/2025-08-23.html lang=page.lang %}

## The code, spaced out

```css
.                                              /* text of body: moves h6 down by one line */
<h6>.                                          /* text of h6: gives it a height */
<style>
& {                                            /* html, 400 × 300px, with no border */
  border-image:
    radial-gradient(#D2495C 91q, #FADE8B 92q)  /* a red ellipse on yellow */
    51% 114                                    /* where the image is cut */
    / 37% 27% 70%                              /* the widths: 107% in height, so all shrink */
    / 0 0 66q                                  /* the image goes 62.4px below html */
    round;                                     /* whole copies only: 2 at the top, 1 at the bottom */
  * {                                          /* body */
    border-left: dotted 1.68em#F28997;         /* body: 26px, h6: 18px */
    margin: 80 250 180;                        /* no width left, 40px high */
    * {                                        /* h6 */
      margin: 7 -1                             /* 7px lower, 1px to the left */
```

## How it works

### 1. An ellipse, not a circle

The gradient is red up to `91q`, 86px, and yellow from `92q`. The code does not say `circle`, so the shape follows the proportions of the image. Those lengths count along the horizontal axis.

The image is 400px wide. Its height is the 300px of html plus the `66q` of the third part, 62.4px, so 362.4px. The ellipse is 2 × 86 = 172px wide, and its vertical radius is 86 × 362.4 / 400 = 77.9px. The bottom of the image is outside the canvas.

html has no border at all: in my Chrome, its border style is `none` and its border width is 0. The border image is painted all the same: its widths come from its second part, not from the border.

### 2. Two rows of slices

`51%114` cuts the image: 51% from the top, 51% from the bottom, and 114px on each side. In the middle, 400 − 2 × 114 = 172px are left, exactly the width of the ellipse.

51% is a bit more than half. The two rows share a band of 2%, and both contain the widest part of the ellipse. Nothing is left between them for the left, right and center slices. So there are six pieces: a top slice, a bottom slice and four corners. The corners hold almost nothing but yellow.

### 3. Widths that add up to 107%

`37%27%70%` gives the widths of the border: 37% at the top, 27% on the sides, 70% at the bottom. In height, 37 + 70 = 107%. When the widths do not fit, the browser shrinks all of them by the same factor. Here, it divides them by 1.07, the sides included.

| | written | in px | divided by 1.07 |
| --- | --- | --- | --- |
| top | 37% of 362.4px | 134.1px | 125.3px |
| sides | 27% of 400px | 108px | 100.9px |
| bottom | 70% of 362.4px | 253.7px | 237.1px |

My Chrome paints them on whole pixels: the sides are 100px wide, and the rows meet at y = 125. Together, they cover the whole canvas. That is where the yellow background comes from.

### 4. Two lobes, one bottom

`round` fills a side with whole copies of its slice, and resizes them to fit. 200px are left between the corners.

- At the top, the slice goes from 184.8 to 125px high. In proportion, it would be 116.3px wide. 200 / 116.3 = 1.72, rounded to 2: two copies, 100px each. Those are the two lobes.
- At the bottom, it goes from 184.8 to 237px high, so it would be 220.6px wide. 200 / 220.6 = 0.91, rounded to 1: a single copy, squeezed to 200px.

### 5. Two dots from one border

`*{…}`, inside `&{…}`, matches body and h6. Both get a dotted left border of `1.68em`. An em is the size of the text of each box:

| | text | 1.68em | border | disc on the target |
| --- | --- | --- | --- | --- |
| body | 16px | 26.88px | 26px | x 250 to 276, y 80 to 106 |
| h6 | 10.72px | 18.01px | 18px | x 275 to 293, y 105 to 123 |

The browser rounds border widths down to a whole pixel. The smallest heading, h6, brings its small text for free.

With margins of 250px on both sides, body has no width left: only its border remains. The page has no doctype, so it is in quirks mode, and body takes the height that its margins leave: 300 − 80 − 180 = 40px. My Chrome draws a single dot there, at the top.

### 6. Two typed periods

The first period is a line of text in body. It is 18px high, and h6 comes below it. With the 7px of its margin, h6 starts at 80 + 18 + 7 = 105px. The -1px moves it from x = 276 to x = 275.

The second period is inside h6. It gives it a height of 13px. The dot is wider than that, but it is still drawn as a full disc, 18px high.

On the target, the heart goes from x = 100 to x = 300, and from y = 70 to y = 230.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The 107% save characters. The widths that Chrome paints, written directly, are `125px 25%237px`: the same picture takes 169 characters. With `35%25%65%`, which adds up to 100% (164 characters too), the heart sits 1px lower, and 1,193 pixels change.
- `51%` is as long as `50%`, but it makes a taller heart. With `50%`, the solid red goes from y = 71 to y = 227 instead of 70 to 230, and 1,622 pixels change.
- Without `round` (158 characters), the top slice is stretched once over 200px. The heart has a single lobe, and 2,565 pixels change.
- Without `/0 0 66q` (155 characters), the image is only 300px high. The heart is flatter and sits higher, and 10,377 pixels change.
- The yellow needs no `background`: it is the end of the gradient.
- One border for two boxes: with `26px` for body and a `border-width:18px` for h6, the same picture takes 180 characters.
- h6 is there for its small text. With `<p>`, one character shorter, and `font:.67em a` to get the size back, the code takes 176 characters. 8 pixels change, all on the second period, which is no longer bold.
- `1.68em` needs its two decimals. With `1.7em` (163 characters), the border of body becomes 27px, and 252 pixels change.
- Without the first period (163 characters), h6 moves up to y = 80, and 567 pixels change. Without the second one (163 characters), h6 has no height, the small disc disappears, and 284 pixels change.
- The third value of `margin:80 250 180` keeps body short. Without it (160 characters), body is 140px high and shows three dots. 1,199 pixels change.
- No space in `margin:7-1`: the minus sign is enough to separate the two values. With a space, the same picture takes 165 characters. So it does with a space before the `#` of the border.
- The rules are nested. Side by side, with `&{`, `& *{` and `& * *{`, the same picture takes 170 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 175 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 175 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 926 pixels differ from the target. 910 of them are on the edges of the heart and of the two discs, 1px away at most. The 16 others are the two typed periods: they show as two tiny black marks, to the right of each highlight. The target does not have them.

The page must have no doctype. With one, the margins without a unit are ignored, and 81,817 pixels change. Adding `px` is not enough: body is then 38px high instead of 40, html 298px instead of 300, and 1,052 pixels change. The CSS Battle judge gives the official code a 100% match.

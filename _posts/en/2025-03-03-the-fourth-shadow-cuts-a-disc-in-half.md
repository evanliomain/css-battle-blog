---
title: "The fourth shadow cuts a disc in half: a piece of yin-yang in 148 characters"
ref: 2025-03-03
permalink: /2025/03/03/the-fourth-shadow-cuts-a-disc-in-half/
description: "How six shadows of one invisible box, parked above the canvas, draw the background and the gray shape of the March 3, 2025 CSS Battle target."
target: /assets/targets/2025-03-03.png
target_url: https://cssbattle.dev/play/W279oUn7WCme8Oe4MP3X
colors: ["#343d42", "#eac049"]
player: gabriele19
chars: 148
score: 697.6
match: 100
code: |
  <style>&{color:EAC049;border-radius:5in;margin:-79 50%75%120;box-shadow:5em 5cm,0 242q 0-5vw,0 5cm#343D42,0 6in 0 9cm,5ch 5cm 0 5ch#343D42,0 0 0 5in
---

The March 3 target shows a dark gray shape on a mustard yellow background, like a piece of yin-yang. It is the top half of a big disc. A yellow disc hollows it out on the right. A smaller gray disc extends it at the bottom left, and a small yellow disc bites that one at the bottom. Gabriele draws all of it with a single box, html, that nobody sees: it sits just above the canvas. Its six shadows do the work. Two are gray, three are yellow and erase, and the last one is the background.

Use **Teaching colors** to tell the yellow shadows apart, and **Wide view** to see the box.

{% include animations/2025-03-03.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  color: EAC049;                /* mustard, for the shadows without a color */
  border-radius: 5in;           /* as round as possible */
  margin: -79 50% 75% 120;      /* 80 × 79px, above the canvas */
  box-shadow:                   /* the first one is on top */
    5em 5cm,                    /* right disc, yellow */
    0 242q 0 -5vw,              /* small disc, yellow */
    0 5cm #343D42,              /* left disc, gray */
    0 6in 0 9cm,                /* giant shape, yellow: it cuts */
    5ch 5cm 0 5ch #343D42,      /* big disc, gray */
    0 0 0 5in                   /* the background, yellow */
```

## How it works

### 1. One box, just above the canvas

The code is a single style tag. Outside any other rule, `&` matches html. The browser also adds body, but it is empty and nothing paints it.

In `margin`, the percentages are taken from the width of the canvas, 400px, even for the bottom margin:

- on the sides, 50% is 200px, so the width is 400 − 200 − 120 = 80px;
- at the bottom, 75% is 300px, which is the height of the canvas. The bottom of the box is at y = 0.

The page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins. With -79px at the top and 300px at the bottom, that is 300 + 79 − 300 = 79px. The box goes from y = -79 to y = 0.

`5in` is 480px, far too much for this box. The browser reduces the radius to 39.5px, half of the height. The box is almost a circle: it is 1px wider than it is high.

### 2. Six shadows

The box has no background, so only its shadows can be seen. A shadow has no blur here. It copies the round shape, and its fourth length makes it grow, or shrink when it is negative. The first shadow of the list is painted on top of the others.

| | x | y | size | color |
| --- | --- | --- | --- | --- |
| 1. right disc | 200 to 280 | 109.98 to 188.98 | 80 × 79px | yellow |
| 2. small disc | 140 to 180 | 169.66 to 208.66 | 40 × 39px | yellow |
| 3. left disc | 120 to 200 | 109.98 to 188.98 | 80 × 79px | gray |
| 4. giant shape | -220.16 to 540.16 | 156.84 to 916.16 | 760.31 × 759.31px | yellow |
| 5. big disc | 120 to 280 | 69.98 to 228.98 | 160 × 159px | gray |
| 6. background | -360 to 680 | -559 to 480 | 1,040 × 1,039px | yellow |

A shadow without a color takes the text color of its box. That is why `color` is written once, for four shadows.

A shadow is not drawn under its own box. Here, that hole is above the canvas, so the background has no hole.

### 3. The fourth shadow cuts the big disc

The big disc is a whole disc. Its bottom half has to go. The fourth shadow goes 6in down, which is 576px, but it grows by 9cm, or 340.16px. Its top edge lands at -79 + 576 − 340.16 = 156.84.

In Chrome 134, released in March 2025, this giant shape is not a disc. Its corners have a radius of 145px, so its top edge is flat over the whole width of the big disc.

The target cuts the big disc at y = 150, almost 7px higher. It hardly shows. Around that height, the sides of the big disc are nearly vertical. They follow the left disc on one side and the yellow disc on the other, and these two discs touch in the middle. In Chrome 134, two thin gray lines are left below y = 150: one between the two discs, at most 0.63px wide, and one on the far right, at most 0.38px wide.

### 4. Three discs on top

The left disc comes next. It is a plain copy of the box, 5cm lower. It is painted over the giant shape, so the gray goes down on the left again.

The small disc is painted over it. `-5vw` removes 20px on each side: 80 − 2 × 20 = 40px.

The right disc is another plain copy, 80px further to the right. It touches the left disc at x = 200. This is where the edge of the shape changes direction, as in a yin-yang.

On the target, I measure:

- the top of the shape at y = 70, the top of the right disc at y = 110, and the top of the small disc at y = 170;
- the left edge at x = 120;
- the two tips at the bottom at y = 185.

The shadows are less than 0.4px away from these three tops.

## Golf notes

Below, "the same picture" means that no pixel changes in my Chrome 159, compared with my render of the official code.

- `color` is written once and four shadows use it. With `#EAC049` in each of them and no `color`, the same picture takes 163 characters. With the gray in `color` and the yellow in the four shadows, it takes 162.
- The background is a shadow too. With `background:#EAC049` in its place, the same picture takes 157 characters. Without anything in its place (138 characters), 58,789 pixels change.
- The fourth shadow has to come before the fifth. If they are swapped (148 characters too), the bottom of the big disc is back, and 4,589 pixels change.
- `50%75%` replaces 200px and 300px, and no space is needed after a `%`. With `200 300`, the same picture takes 150 characters, and with `50% 75% 120` too.
- The -79px go with `5cm`, which is 188.98px. With `-80` (148 characters too), the box is a real circle, but everything goes up by 1px, and 1,499 pixels change.
- `5cm` is written three times. With `189px`, the code takes 154 characters, and 155 pixels change.
- `5em` is one character shorter than `80px`, `5vw` one shorter than `20px`, and `5ch` one shorter than `40px`, twice. The font is 16px and its 0 is 8px wide in my Chrome. Each of these three changes gives the same picture, in 149, 149 and 150 characters.
- `242q` is one character shorter than `229px`, for a value of 228.66px. With `229px`, the code takes 149 characters, and 113 pixels change.
- No space before the minus of `-5vw`, nor before the two `#`. With the first one, the same picture takes 149 characters, and with the two others, 150.
- `&` is html. With `html`, the same picture takes 151 characters. With `*` (148 characters too), body gets six shadows as well, and 16,647 pixels change.
- `color` has no `#`: quirks mode accepts it there. With it, the same picture takes 149 characters. In `box-shadow`, the `#` stays.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 152 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 157 characters.

## If you try it at home

In my Chrome (version 159 when this was written), a thin gray spike shows on the right, below the yellow disc. It ends at y = 172.63 and is up to 3.75px wide. The target does not have it.

It comes from the fourth shadow. In Chrome 159, it has rounder corners: their radius is 371px instead of 145px. The top edge is no longer flat. It is at y = 156.84 above the middle, but at y = 173.49 near x = 279, and part of the big disc stays visible above it. In Chrome 134, the same code gives no spike. The animation shows the flat edge of Chrome 134.

In Chrome 159, 1,081 pixels differ from the target, 448 of them by a single color level. In Chrome 134, 1,061 pixels differ, 478 of them by a single level.

The page must have no doctype. With one, the color without `#` and the margins without a unit are ignored, html is 400 × 8px, and 118,096 pixels change. Adding `#` and `px` is not enough: html is only 8px high, and 8,177 pixels change. The CSS Battle judge gives the official code a 100% match.

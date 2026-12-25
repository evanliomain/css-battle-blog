---
title: "The slope fits in one pixel: two trapezoids and two bars in 118 characters"
ref: 2025-01-15
permalink: /2025/01/15/the-slope-fits-in-one-pixel/
description: "How four rows of 1px, cut from two gradients and stretched, draw the two trapezoids and the two bars of the January 15, 2025 CSS Battle target."
target: /assets/targets/2025-01-15.png
target_url: https://cssbattle.dev/play/WI1Eob8i2saLtA9ChmGi
colors: ["#e0e7ff", "#4f77ff"]
player: selenit
chars: 118
score: 729.91
match: 100
code: |
  <style>*{margin:105;border-image:radial-gradient(7%2q,#4F77FF 341q,#0000 2424%)1/34%0;*{margin:-99%80;background:#68f3
---

The January 15 target shows four bright blue shapes on a very pale blue background. A vertical bar comes down from the top edge, and another one comes up from the bottom edge. Between them, there are two trapezoids, one above the other, with their long sides facing each other. Ilya Streltsyn gives the same `border-image` to html and to body. It only keeps the first and the last row of pixels of each box, and stretches them. On html, the whole slope of a trapezoid is inside one pixel of height.

Use **Teaching colors** to tell html from body, and **Wide view** to see how far body goes past the canvas.

{% include animations/2025-01-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 105;                  /* html: 190 × 90px */
  border-image:
    radial-gradient(
      7% 2q,                    /* a flat ellipse, 13.3 × 1.9px on html */
      #4F77FF 341q,             /* blue up to 322.2px */
      #0000 2424%               /* transparent from 322.4px on html */
    )
    1                           /* keep rows of 1px at the edges */
    /34% 0;                     /* stretch them to 34% of the height */
  * {                           /* body only */
    margin: -99% 80;            /* 30 × 466.2px */
    background: #68f3           /* blue at 20%, for the whole canvas */
```

## How it works

### 1. One wide box, one tall box

There is only a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left. The outer `*` matches both. The nested `*` only matches what is inside html, so body.

The page has no doctype, so it is in quirks mode, where html and body fill the height they are given, minus their margins. With `margin:105`, html is 400 − 2 × 105 = 190px wide and 300 − 2 × 105 = 90px high.

body has its own margins, `-99%80`. A margin in percent counts on the width of the parent, even at the top and at the bottom: 99% of 190 is 188.1px. The margins are negative, so body gets higher: 90 + 2 × 188.1 = 466.2px. On the sides, 190 − 2 × 80 = 30px are left.

| | x | y | size |
| --- | --- | --- | --- |
| html | 105 to 295 | 105 to 195 | 190 × 90px |
| body | 185 to 215 | -83.1 to 383.1 | 30 × 466.2px |

### 2. An almost full image

A gradient has no size of its own, so it takes the one of the box. On html, `7%2q` is an ellipse of 7% × 190 = 13.3px by 1.9px, because a `q` is a quarter of a millimeter. It is seven times wider than high.

A length in the gradient is measured on the horizontal axis. The blue goes to `341q`, 322.2px, on each side. Upward, it goes seven times less far, 45.8px. The top edge of html is 45px above the center. The ellipse is only 0.8px higher than the box.

So the image is blue almost everywhere. Only a sliver is missing in each corner, about 1.3px high and 34px wide. When I draw this gradient alone, it looks like a plain rectangle.

### 3. Only the first and the last row

`1` cuts the image at 1px from each edge. `34%0` gives the sizes on the page: 34% of the height at the top and at the bottom, 0 on the sides. The corners and the sides have no width. The middle is not painted either: that would take the word `fill`. What is left is the first row of pixels and the last one.

html has no border: its computed width is 0px. The image is painted anyway, because `34%0` gives it its own widths.

### 4. One pixel becomes thirty

The slivers are in these two rows. From the outer edge of the top row to its inner edge, the blue grows on each side from 59.3px to 89.0px, counted from the center. That is almost 30px sideways for 1px down.

34% of 90 is 30.6px, and my Chrome paints 30px. The row gets 30 times higher. The almost flat edge becomes a slope of about 45°, and the row becomes a trapezoid. The slope is smooth: Chrome does not stretch a row of flat pixels, it computes the gradient at its final size.

The cuts also remove 1px on the left and on the right. The row is 188px wide, and it is stretched to 190px. The trapezoid goes from 2 × 59.9 = 119.8px at the top to 2 × 89.9 = 179.9px at the bottom.

### 5. An arc that looks straight

The slope is a piece of an ellipse, so it is a little curved. The one of the target is straight. The arc starts inside it, crosses it, and ends inside it again. The gap is less than 1px all along.

The second color plays a part here. `2424%` is 24.24 × 13.3 = 322.4px, only 0.2px after the blue. Once stretched, this short fade is 1px wide at the top of the slope and 0.7px wide at the bottom, measured sideways. It softens the edge.

### 6. On body, no slope

body gets the same border image, at its own size. 7% of 30px is only 2.1px, so the ellipse is almost a circle, 2.1 × 1.9px. This time, the blue goes 289.9px upward. The top of body is only 233.1px above the center. The whole image is blue, corners included.

The first and the last row are two blue lines, 30px wide. 34% of 466.2 is 158.5px, painted as 158px. The bars go from y = -83 to y = 75, and from y = 225 to y = 383. The canvas cuts them at 0 and 300.

So one percentage gives two heights: 30px on html, 158px on body.

### 7. A see-through background

`#68f3` has four digits, and the last one is the opacity: 3 is 20%. It is `#6688ff` at 20%. Over the white canvas, red is 0.2 × 102 + 0.8 × 255 = 224.4, green is 231.2, and blue is 255. I measure (224, 231, 255), `#e0e7ff`, the background of the target.

It is written on body, but html has no background, so it goes to the whole canvas. body itself does not paint it. When I give html a white background, body keeps its blue for itself: the canvas turns white, with a pale column 30px wide.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| bars | 185 to 215 | 0 to 75, 225 to 300 |
| top trapezoid, first row | 138 to 262 | 105 |
| top trapezoid, last row | 109 to 291 | 134 |
| bottom trapezoid, first row | 109 to 290 | 165 |
| bottom trapezoid, last row | 138 to 261 | 194 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border image serves two boxes. With `border-image` on html only, `*{margin:105}&{border-image:…` (120 characters), the bars disappear, and 4,500 pixels change.
- The `%` of `34%` gives the two heights. With `30px 0` (120 characters), the parts of body are 30px high too. They end up above and below the canvas, and 4,500 pixels change.
- `34%` is precise. With `33%`, 792 pixels change, and with `35%`, 817.
- The `0` removes the sides. Without it (117 characters), they also take 34%, the trapezoids shrink, bars appear on the left and on the right, and 11,896 pixels change.
- `1` keeps just enough. With `2`, the row holds more of the full part of the image. The trapezoids get short vertical sides next to their long edge, and 1,216 pixels change.
- With `1 fill` (123 characters), the middle comes back, and 7,500 pixels change.
- `7%2q` has to be this flat. With `6%2q` or `7%3q`, the ellipse covers the corners of html, the trapezoids become two rectangles 190px wide, and 2,272 pixels change. With `7%1q`, the ellipse is too low to reach the edges of either box, and all the blue disappears: 13,728 pixels change.
- The `7%` also changes the shape of the ellipse from one box to the other. With `13.3px 2q` (123 characters), html keeps its trapezoids, but the ellipse stays flat on body and does not reach the ends of the box. The bars disappear, and 4,500 pixels change.
- `341q` is one character shorter than `322px`, which changes 220 pixels. With `340q`, 614 pixels change, and with `342q`, 476.
- With `2500%`, the fade is much longer. The slopes get blurry, and 2,272 pixels change.
- `-99%80` needs no space, thanks to the `%`. With `-188 80`, the same picture takes 119 characters. With `-98%80` (118 characters) or `-100%80` (119 characters), each bar is one row too long or too short, and 60 pixels change.
- `#68f3` is two characters shorter than `#e0e7ff`. With `#e0e7ff` (120 characters), 50 pixels on the slopes change, by one level at most.
- `#0000` is the short way to write `transparent`, which gives the same picture in 124 characters.
- The second rule is nested in the first. With `}* *{` in place of `;*{`, the same picture takes 120 characters.
- No space in `7%2q`, in `)1` or in `34%0`. Each one would add a character, for the same picture.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 122 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 128 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 157 pixels differ from the target. All of them are on the slopes of the trapezoids, less than 1px away from the edge of the target. The horizontal edges and the bars are identical.

body goes down to y = 383, so the page scrolls. If your browser shows a scroll bar that takes some room, the picture shifts.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 15,088 pixels change. Adding `px` is not enough: both boxes are 0px high, and all the blue disappears. With heights of 90px and 466.2px as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

---
title: "Two insides, two gaps: four nested corners in 82 characters"
ref: 2024-12-17
permalink: /2024/12/17/two-insides-two-gaps/
description: "How one double outline, given to html, body and an empty image, leaves the four white corners of the December 17, 2024 CSS Battle target."
target: /assets/targets/2024-12-17.png
target_url: https://cssbattle.dev/play/U4VF4JxYrkQSFIEv8Kod
colors: ["#588a95", "#ffffff"]
player: h_blierzt
chars: 82
score: 783.08
match: 100
code: |
  <img><stylE>*{margin:60 110;outline:double 51ch#588A95;*{margin:96 0-6 96;font:3q'
---

The December 17 target shows four white corners on a teal background. They are nested, and they all open toward the bottom right. The last one is so small that it looks like a square with a bite in it. H_Bliertz never paints anything white. html, body and an empty image get the same teal `double` outline, and the white is what these outlines leave: the inside of html, a gap, the inside of body, another gap.

Use **Teaching colors** to tell the three outlines apart, and **Wide view** to see the parts that html hides.

{% include animations/2024-12-17.html lang=page.lang %}

## The code, spaced out

```css
<img>                             /* no source: 0 × 0px */
<stylE>
* {                               /* html, body and img */
  margin: 60 110;                 /* html: a square of 180px */
  outline: double 51ch #588A95;   /* html: 408px, body and img: 72px */
  * {                             /* body and img only */
    margin: 96 0 -6 96;           /* 96px lower, 96px to the right */
    font: 3q '                    /* tiny text, so a tiny ch */
```

## How it works

### 1. Three boxes on a diagonal

The browser adds html, head and body around the image. head and style are not displayed, so three boxes are left: html, body and img.

The first `*` matches all of them. The second one is inside the first, so it only matches what is inside another element: body and img, but not html.

The page has no doctype, so it is in quirks mode. There, a margin without a unit counts as pixels, and html and body fill the height they are given.

- html: 400 − 2 × 110 = 180px wide, 300 − 2 × 60 = 180px high.
- body: it starts 96px lower and 96px further right than html. It is 180 − 96 = 84px wide, and 180 − 96 + 6 = 90px high.
- img: another 96px down and 96px right. It has no source, so it is only a point.

| | x | y | size |
| --- | --- | --- | --- |
| html | 110 to 290 | 60 to 240 | 180 × 180px |
| body | 206 to 290 | 156 to 246 | 84 × 90px |
| img | 302 | 252 | 0 × 0px |

### 2. One length, two thicknesses

A `ch` is the width of a 0 in the font of the element. So the same `51ch` depends on the size of the text.

| | text | outline | each line |
| --- | --- | --- | --- |
| html | 16px | 408px | 136px |
| body and img | 2.83px | 72px | 24px |

html keeps the default font, where a 0 is 8px wide: 51 × 8 = 408px. body and img have `font:3q'`. A `q` is a quarter of a millimeter, so the text is 2.83px high. There, 51 zeros take a little more than 72px, and my Chrome rounds the outline down to 72px.

`double` splits an outline in three: a line, a gap, a line. 408px and 72px both divide by three.

### 3. html hides everything around the square

The inner line of html is 136px thick, and it starts at the edge of the box. The canvas goes at most 110px past the square, so this line covers it all. The gap and the outer line fall outside the canvas.

What is left is the inside of html, a square of 180px. No background is set, so it is white, like the canvas.

This line hides the other outlines too. When I give a different color to each outline, the one of html is always on top. body and img stick out at the right and at the bottom, but nothing of them shows there.

### 4. body draws two corners

The outline of body goes 72px up and 72px to the left of its box. Along the bottom of html, from its left edge:

- from x = 110 to 134, nothing: this is the inside of html, the first white corner;
- from 134 to 158, the outer line, teal;
- from 158 to 182, the gap. It is see-through, so the white canvas shows: second corner;
- from 182 to 206, the inner line, teal.

Along the right edge of html, the same steps go down from y = 60. The right and bottom sides of this outline are under the one of html. That is why there are only corners, and no full frames.

### 5. The image draws the same thing again

The outline of img is the same, 96px further. 96px is two whites and two teals of 24px, so the pattern goes on without a break.

- From x = 206 to 230, the inside of body: third corner;
- from 230 to 254, the outer line of img;
- from 254 to 278, its gap: fourth corner;
- from 278 on, its inner line.

This inner line goes around a point, so it makes a full square of 48px, from (278, 228) to (326, 276). Only its first 12px are inside the square of html. They are the bite in the last corner.

On the target, I measure:

| | x | y | what it is |
| --- | --- | --- | --- |
| corner 1 | 110 to 290 | 60 to 240 | inside of html |
| corner 2 | 158 to 290 | 108 to 240 | gap of body |
| corner 3 | 206 to 290 | 156 to 240 | inside of body |
| corner 4 | 254 to 290 | 204 to 240 | gap of img |

All of them are 24px thick.

### 6. Why -6?

The image is inline: it sits on a line of text, and its margins count in the height of that line. With `0` instead of `-6`, the line needs 96px, and body can't be smaller than that. html then has to hold 96 + 96 = 192px, so it is 12px too high, and the white goes down to y = 252.

With `-6`, the line only needs 90px, body is 90px high, and html is back to 96 + 90 − 6 = 180px. With `-5`, it is still 2px too high. With `-7` or `-9`, the picture is the same as with `-6`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The outline is written once and gets two thicknesses, thanks to `ch`. With `9in` for html and `outline-width:72px` for the two others, and no more `font`, the same picture takes 91 characters.
- `51` has no margin of error. With `50ch` (82 characters too), body and img get 70px, and 1,428 pixels change. With `52ch`, they get 73px, and 772 pixels change.
- `font:3q'` ends on a quote that is never closed. `font` needs a font name, and an empty string is enough: the end of the code closes it. Without the quote (81 characters), the declaration is not valid, all the outlines are 408px, and the canvas is all teal. With a letter as the name, `font:3q a`, the same picture takes 83 characters. With `font-size:3q`, it takes 86.
- `3q` has to be a `q`. With `3px'` (83 characters), the text is a little bigger, and 3,028 pixels change.
- `double` gives two corners per outline. With `solid` (81 characters), the gaps are filled. Corners 2 and 4 disappear, and 6,912 pixels change.
- `<img>` is longer than `<p>`, but its top margin holds. With `<p>` (80 characters), the margins of body and p merge: p is no longer lower than body, and 11,448 pixels change. With `<a>` (80 characters), the top margin does not move the box at all, and 8,280 pixels change.
- An outline takes no room, so the margins give the position of the boxes directly. With a border, the margins must remove its thickness: `<p><stylE>*{margin:-348-298;border:double 51ch#588A95;*{margin:24-72-78 24;font:3q'` gives the same picture in 83 characters.
- `0-6` needs no space: the minus sign is enough to start a new number.
- The nested `*` is shorter than a second rule. With `}* *{`, the same picture takes 84 characters.
- The margins have no unit. With `px`, the same picture takes 92 characters.
- No space before the `#`. With one, the same picture takes 83 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 93 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target, pixel for pixel. The page does not scroll.

The default font matters, since `ch` depends on it. Mine is Times. With Arial everywhere, the outlines are 453px and 80px, and 6,052 pixels change.

The page must have no doctype. With one, the margins without a unit are ignored, and 56,464 pixels change. With `px` added, html is 181px high, and 96 pixels still change, all of them on the row under the square. With a line height of 0 as well, `font:3q/0'`, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

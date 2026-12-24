---
title: "A box turned in 3D: a percent sign in 173 characters"
ref: 2026-01-27
permalink: /2026/01/27/a-box-turned-in-3d/
description: "How a 3D rotation turns a flat band into a slanted bar in the January 27, 2026 CSS Battle target."
target: /assets/targets/2026-01-27.png
target_url: https://cssbattle.dev/play/128CkPR5NAg3Cx2nUEYj
colors: ["#4a9a86", "#f7cb71"]
player: jrojko
chars: 173
score: 676.91
match: 100
code: |
  <img _><img><p><style>* *{background:#4A9A86;*{border:solid 62q#F7CB71}p{margin:-51%72;rotate:25 56-83-2rad}[_]{margin:4 64 26%24}img{padding:30 10;clip-path:ellipse(53q 34%
---

The January 27 target shows a yellow percent sign on a teal background: a slanted bar between two ellipses, each with a green slit in the center. Juraj Rojko draws it with two images that have no file and one paragraph. The bar is a plain box, turned in 3D: seen from the front, it becomes a parallelogram.

With **Teaching colors**, the two images, their background, the margins and the paragraph each have their own color.

{% include animations/2026-01-27.html lang=page.lang %}

## The code, spaced out

```css
<img _><img><p>
<style>
* * {                            /* body, then all it holds */
  background: #4A9A86;
  * {                            /* the images and p */
    border: solid 62q #F7CB71;   /* 58px in the end */
  }
  p {                            /* the bar */
    margin: -51% 72;
    rotate: 25 56 -83 -2rad;     /* axis x y z, then the angle */
  }
  [_] {                          /* the first image */
    margin: 4 64 26% 24;         /* places both images */
  }
  img {
    padding: 30 10;              /* the slit: 20 × 60px */
    clip-path: ellipse(53q 34%
```

## How it works

### 1. Who gets what

The first image has an attribute named `_`. The `<style>` sits inside the paragraph, and is not displayed.

`* *` means any element inside another one: everything but html. body is the first one to get the green background. html has none, so the green of body fills the whole canvas.

The `*` inside is one level deeper: it matches the elements placed in body, not body itself. So the two images and p have a border, and body has none. No two rules set the same property on the same element, so nothing has to be overridden.

### 2. An image with no file

Without a `src`, the content of each image is 0 × 0px. The rest makes the box:

- the padding `30 10` opens a rectangle of 20 × 60px;
- the border is `62q`, or 58.58px, which my Chrome rounds down to 58px.

The box is 20 + 2 × 58 = 136px wide and 60 + 2 × 58 = 176px high.

The padding area shows the background of the image itself: this is the slit. I checked by giving a red background to the images and p: the 2,400 pixels of the two slits turn red, and the canvas stays green.

### 3. One margin for two images

Only the first image has margins: 4px at the top, 64px on the right, `26%` at the bottom, 24px on the left. body keeps its default margin of 8px, so it is 400 - 16 = 384px wide. A percentage in a margin is taken from this width, even at the bottom: `26%` is 99.83px.

- The first image starts at x = 8 + 24 = 32 and y = 8 + 4 = 12.
- The second one is on the same line, 64px further right: x = 32 + 136 + 64 = 232.

Images rest on the baseline of the line with the bottom of their margin. The first one has 99.83px of margin below it, the second one has none. So the second one goes down by 99.83px, to y = 111.83.

### 4. The ellipses

`clip-path:ellipse(53q 34%` gives the two radii. The first one is 50.08px. The second one is a percentage of the height of the box, border included: 34% of 176 is 59.84px. With no position, the center is the center of the box, which is also the center of the slit.

The ellipses are centered at (100, 100) and (300, 199.83).

### 5. A paragraph made of borders

p has nothing to display. Its content is 0px high, so the top and bottom borders touch: 2 × 58 = 116px of solid yellow, with no room for its own green.

Its side margins of 72px leave 384 - 144 = 240px. The line of images ends at y = 287.83. The top margin, `-51%`, is -195.83px, and brings p up to y = 92.

Before the rotation, p is a band of 240 × 116px, centered at (200, 150), the center of the canvas.

### 6. A turn in 3D

`rotate` takes three numbers and an angle: the numbers are the direction of an axis. Here it goes 25 to the right, 56 down, and 83 into the screen. p turns around this axis by -2rad, or -114.6°.

There is no perspective, so I only see the box projected flat on the screen. The matrix gives where each side ends up:

| Side of p | Horizontally | Vertically | Length on screen |
| --- | --- | --- | --- |
| 240px | -79.93px | 220.20px | 234.25px |
| 116px | -63.24px | 0.10px | 63.24px |

- The long side hardly gets shorter, and leans by 19.95° from the vertical.
- The short side loses almost half of its length, and ends up horizontal, within 0.1px.

So the bar is not a rectangle. It is a parallelogram, with horizontal ends 63.24px wide, going from y = 39.85 to 260.15.

A plain angle can't do that: it keeps the right angles and the 116px. In 3D, one declaration turns the box, squeezes it and slants it.

### 7. On the target

The ellipses are 100px wide and 120px high, centered at (100, 100) and (300, 200). The slits are 20 × 60px, with the same centers. The bar goes from y = 40 to 260. I measure a width of 63.8px along a row, and sides that lean by 20.0°.

p comes last and is transformed, so it is painted above the images. It doesn't show here: the three shapes don't touch.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes by that much.

- A plain angle is shorter, but it draws something else. With `rotate:110deg` (166 characters), the band has the right slope but stays a rectangle, 116px thick, and 14,829 pixels change.
- The same flattening can be written as a matrix. With `transform:matrix(-.333,.917,-.545,0,0,0)`, the code takes 193 characters, and 249 pixels change.
- The minus signs separate the numbers. With spaces, `25 56 -83 -2rad`, the same picture takes 175 characters.
- The axis needs its two-digit numbers. With `3 7-10-2rad` (171 characters), the ends of the bar are no longer horizontal, and 1,093 pixels change.
- `2rad` is short for a big angle. With `-115deg`, the code takes 175 characters, and 708 pixels change. The sign matters: with `2rad` (173 characters too), the bar leans the other way, and 12,886 pixels change.
- `* *` keeps the border off body. With `&` instead (171 characters), body gets it too: a yellow frame shows up, the shapes move, and 68,671 pixels change.
- The border is written once for three elements. With `p,img` instead of the inner `*`, the same picture takes 177 characters.
- `62q` is rounded down to 58px. With `58px`, the same picture takes 174 characters.
- `-51%72` needs no space after the `%`. With `-196 72`, the same picture takes 174 characters.
- The margins of one image place both. Without the `[_]` rule (151 characters), the images sit side by side at the top, the bar goes up with them, and 32,238 pixels change.
- The page has no doctype, so lengths can go without a unit. With `px` everywhere it is missing, the same picture takes 185 characters.
- Nothing is closed at the end. With `)}}</style>`, the same picture takes 184 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,233 pixels differ from the target by more than 8 on one channel.

- 104 are at the two ends of the bar, on the rows y = 39 and y = 260. The bar is 220.29px high, and sticks out by 0.15px at the top and at the bottom.
- The 1,129 others are along the ellipses and the slanted sides. A clean drawing with the sizes of the target still differs from it on 1,075 pixels, all of them along these same lines.

The page is taller than the canvas. If your browser shows a scroll bar that takes some width, the percentages and the width of p change: with a page 15px narrower, the second ellipse moves up by 3.89px, and the bar gets shorter. With a doctype, the lengths without a unit are ignored. With `px` added, the bar still ends up 4px lower. The CSS Battle judge gives the official code a 100% match.

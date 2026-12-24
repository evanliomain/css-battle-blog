---
title: "Two pills bite the corners: a sofa in 146 characters"
ref: 2025-06-09
permalink: /2025/06/09/two-pills-bite-the-corners/
description: "How one 8em shadow, huge around html and body and small around two empty images, draws the beige shapes of the June 9, 2025 CSS Battle target."
target: /assets/targets/2025-06-09.png
target_url: https://cssbattle.dev/play/jMuBUSMPP6d2aWgFhtuc
colors: ["#dcc6a8", "#4f55a2"]
player: selenit
chars: 146
score: 699.48
match: 100
code: |
  <img><img><style>*{padding:40 15;background:#DCC6A8;border-radius:32q;box-shadow:0 0 0 8em#4F55A2;margin:55 45;* *{margin:-105-380 40 160;font:8%a
---

The June 9 target shows a beige shape on a blue-violet background, a bit like a sofa. A wide rectangle has two round corners at the bottom. At the top, a quarter disc is cut out of each corner, and a small vertical pill stands above each cut. Ilya Streltsyn gives the same `8em` shadow to html, to body and to two empty images. Around html and body it is huge and makes the background. Around the images, with a tiny font, it is a thin ring that bites the corners of the rectangle.

Use **Teaching colors** to tell the shadows apart, and **Wide view** to see how far they go past the canvas.

{% include animations/2025-06-09.html lang=page.lang %}

## The code, spaced out

```css
<img><img>                        /* two empty images, in body */
<style>
* {                               /* html, body and the images */
  padding: 40 15;                 /* makes an image 30 × 80px */
  background: #DCC6A8;            /* beige */
  border-radius: 32q;             /* 30.24px */
  box-shadow: 0 0 0 8em#4F55A2;   /* 128px, or 10.24px on the images */
  margin: 55 45;                  /* html and body */
  * * {                           /* the images only */
    margin: -105-380 40 160;      /* up, and the second one to the left */
    font: 8%a                     /* 1.28px: a much smaller em */
```

## How it works

### 1. One rule, four boxes

The browser adds html, head and body. The two images and the `<style>` tag end up in body. head and style are not displayed, so four boxes are left: html, body and the two images.

`*` matches all of them. The nested `* *` needs two levels above the element, so it only matches the images here. All four boxes have the same padding, the same beige background, the same radius and the same `8em` shadow.

| | x | y | size | shadow |
| --- | --- | --- | --- | --- |
| html | 45 to 355 | 55 to 340 | 310 × 285px | 128px |
| body | 105 to 295 | 150 to 245 | 190 × 95px | 128px |
| first image | 280 to 310 | 85 to 165 | 30 × 80px | 10.24px |
| second image | 90 to 120 | 85 to 165 | 30 × 80px | 10.24px |

### 2. html and body add up

`margin:55 45` and `padding:40 15` have no unit. The page has no doctype, so it is in quirks mode, where a number without a unit is read as pixels.

body gets the same margin as html, and it also starts after the padding of html. On the left, 45 + 15 + 45 = 105px. At the top, 55 + 40 + 55 = 150px. That is the top left corner of the rectangle.

### 3. Two shadows make the background

The shadows have no offset and no blur. They only have a spread: they go past the box by the same distance on all sides. The font of html and body is 16px, so `8em` is 128px.

- The background of html goes to the whole canvas: the canvas is beige at first.
- The shadow of html covers what is around its box. An outer shadow is not painted under its own box, so the box of html stays beige.
- body is painted after html. Its shadow goes from x = -23 to x = 423 and from y = 22 to y = 373. It covers the whole box of html.

The shadow of body starts at y = 22 and has round corners. The strip above comes from html: without the shadow of html, 10,770 pixels at the top turn beige.

What stays beige is the box of body: a rectangle with four round corners.

### 4. Two empty images

An image with no source has no content: in my Chrome, its content box is 0 × 0px. There is no border and no broken-image icon. With `padding:40 15`, the box is 2 × 15 = 30px wide and 2 × 40 = 80px high.

`32q` is 32 quarters of a millimeter, 30.24px. That is too much for a width of 30px. The browser shrinks the radius to 15px, and the images become pills.

`margin:-105-380 40 160` reads as -105px at the top, -380px on the right, 40px at the bottom and 160px on the left. The content of body starts at x = 120 and y = 190:

- the left margin puts the first image at x = 120 + 160 = 280;
- the top margin lifts it to y = 190 − 105 = 85;
- on the line, each image takes 160 + 30 − 380 = -190px. The line goes backwards, and the second image lands at x = 280 − 190 = 90.

The 40px at the bottom set the height of body. The line is 80 − 105 + 40 = 15px high. With the padding, body is 15 + 2 × 40 = 95px high.

### 5. The same shadow, smaller

An `em` is the font size of the element. `font:8%a` sets the font of the images to 8% of 16px, so 1.28px, and `a` is only a font name, because `font` needs one. On the images, `8em` is 8 × 1.28 = 10.24px.

Without this `font`, the shadow of the images is 128px too. It is painted over body, and only the two pills are left on the canvas.

### 6. The shadow bites the corners

The images are painted after body. The bottom of each pill is a half circle with a radius of 15px, and its center is exactly on a top corner of body: (105, 150) and (295, 150).

With the shadow, the radius is 15 + 10.24 = 25.24px. The shadow has the color of the background, so it cuts a quarter disc out of each corner. It also leaves a gap between the pill and the rectangle.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| pills | 90 to 120, 280 to 310 | 85 to 165 | 30 × 80px each |
| rectangle | 105 to 295 | 150 to 245 | 190 × 95px |
| cuts in its top corners | 105 to 130, 270 to 295 | 150 to 175 | 25 × 25px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One shadow has two jobs. With `box-shadow:0 0 0 10.24px#4F55A2` for the images instead of `font:8%a`, the same picture takes 169 characters.
- Without the `font` (137 characters), body disappears and 17,522 pixels change.
- The font name is needed. Without the `a` (145 characters), the whole declaration is dropped, and the same 17,522 pixels change. With `font-size:8%`, which needs no name, the same picture takes 150 characters.
- `* *` skips body. With a single `*` (144 characters), body also gets the margins and the font of the images, and 51,791 pixels change. `img` is as long as `* *`, and gives the same picture in 146 characters.
- One `padding` gives the images their size, and it also helps to place body and to set its height. Without it (132 characters), the images are 0 × 0px, body moves, and 20,314 pixels change.
- One radius for all: it rounds the rectangle, and it makes the pills. `32q` is one character shorter than `30px`. With `30px` (147 characters), the radius is 0.24px smaller, and 314 pixels change, all on round edges: those of the rectangle, and the one of the shadow of body.
- The two images share one rule. With a single `<img>` (141 characters), the left pill and its cut are missing, and 2,758 pixels change.
- With `0` in place of the -380px (144 characters), the two images no longer fit on one line. The second one goes under the first, 15px lower, and 7,154 pixels change.
- With `0` in place of the 40px at the bottom (145 characters), body is only 80px high, and 2,960 pixels change.
- The margins and the padding have no unit. With `px`, the same picture takes 163 characters.
- No space in `-105-380`, before the `#` or after the `%`. Each of these spaces gives the same picture in 147 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 156 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,058 pixels differ from the target. For 658 of them, the gap is at most 2 levels out of 255 on each color channel, and most are in the blue-violet background. The other 400 are all on the edges of the shapes. On the target, the cuts are 25px wide. In my render, they are 25.24px wide. The straight sides are at the same place.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 53,697 pixels change. Adding `px` is not enough: body is 99px high instead of 95px, and 870 pixels change. The CSS Battle judge gives the official code a 100% match.

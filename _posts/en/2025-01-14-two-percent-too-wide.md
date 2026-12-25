---
title: "Two percent too wide: a crown and its bar in 117 characters"
ref: 2025-01-14
permalink: /2025/01/14/two-percent-too-wide/
description: "How a border-image on html, with its whole image in each corner and widths that add up to 102%, draws the crown and the bar of the January 14, 2025 CSS Battle target."
target: /assets/targets/2025-01-14.png
target_url: https://cssbattle.dev/play/7MVi0K5rQ4gaxlJQ8zhF
colors: ["#df8080", "#ebe77e"]
player: selenit
chars: 117
score: 731.15
match: 100
code: |
  <style>&{margin:70 140;background:#d77e;border-image:89%120 25/83%51%13%conic-gradient(from.91rad,#EBE77E 71%,#0000 0
---

The January 14 target shows a pale yellow crown on a salmon pink background, with a bar of the same yellow below it. The crown has a full point in the middle, and half a point on each edge. Ilya Streltsyn draws an image with a single notch, and a `border-image` puts two copies of it next to each other. Their widths add up to 102%, a little too much. The browser reduces everything to make it fit, and this gives the crown and the bar their heights.

Use **Teaching colors** to tell the two copies apart.

{% include animations/2025-01-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  margin: 70 140;               /* 120 × 160px */
  background: #d77e;            /* a red at 93%, for the whole canvas */
  border-image:
    89% 120 25                  /* slice: 142.4px, 120px, 25px */
    /83% 51% 13%                /* width: top, sides, bottom */
    conic-gradient(
      from .91rad,              /* starts at 52.1° */
      #EBE77E 71%,              /* yellow over 255.6° */
      #0000 0                   /* the rest: a transparent notch */
```

## How it works

### 1. One box, one see-through color

There is only a `<style>` tag. The browser adds html, head and body. Outside any other rule, `&` matches html. body is there too, but it is empty and nothing styles it.

The page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins. With `margin:70 140`, html is 400 − 2 × 140 = 120px wide and 300 − 2 × 70 = 160px high. It goes from x = 140 to 260, and from y = 70 to 230.

Its background goes to the whole canvas. `#d77e` has four digits, and the last one is the opacity: `e` is 14 out of 15, so 93.3%. Over the white canvas, the red `#dd7777` gets lighter. I measure `#df8080`.

### 2. An image with one notch

A gradient has no size of its own, so it takes the one of html, 120 × 160px. Its center is at (60, 80).

`from.91rad` starts the turn at 52.1°, clockwise from the top. The yellow goes on for 71% of the turn, 255.6°, so up to 307.7°. The `0` makes `#0000` start right there. What is left is a transparent wedge of 104.4°, open at the top, with its tip in the center.

The wedge leaves the image by its left and right edges, about 33.5px below the top. So the image has one notch, with half a point on each side. Above the points, there is nothing.

### 3. Slices as wide as the image

`89%120 25` says where to cut: 142.4px from the top, 120px from the right, 25px from the bottom. The left takes the same value as the right, 120px.

The image is exactly 120px wide. So the slice of the left takes all of it, and the slice of the right too. Each corner piece holds the full width of the image:

| | piece of the image | asked size on html |
| --- | --- | --- |
| two top corners | 120 × 142.4px | 61.2 × 132.8px |
| two bottom corners | 120 × 25px | 61.2 × 20.8px |

Between the corners, nothing is left for the top and bottom edges, so they are not painted. The slices overlap in height too: 142.4 + 25 = 167.4px, more than 160. So the sides have no image either.

### 4. Two copies make three points

At the top, the same image is squeezed twice, from 120px to half the width of html. The two copies touch at x = 200. There, the right half point of the first one meets the left half point of the second one: this is the full point in the middle. The two other half points stay alone, at x = 140 and x = 260.

To check it, I painted the left half of the yellow blue. The picture then shows four stripes, 30px wide each: blue, yellow, blue, yellow.

At the bottom, the last 25 rows of the image are all yellow. Their two copies make a plain bar.

### 5. 102% does not fit

`51%` counts on the width of html: 61.2px. On the left and on the right, that makes 122.4px, 102% of the box. When the widths do not fit, the browser reduces all of them by the same factor, the heights included. Here, it is 100/102.

| | asked | reduced | painted in my Chrome |
| --- | --- | --- | --- |
| sides | 61.2px | 60px | 60px |
| top | 132.8px | 130.2px | 130px |
| bottom | 20.8px | 20.4px | 20px |

So the crown stops at y = 70 + 130 = 200, and the bar starts at y = 230 − 20 = 210. The 10px between them are what is left.

With `50%`, nothing is reduced. The crown then goes down to y = 202, and only 8px are left above the bar.

### 6. Where the points land

In height, the top piece goes from 142.4px to 130px. The tip of the notch was 80px below the top: it lands at y = 70 + 80 × 130 / 142.4 = 143. The points were about 33.5px below the top: they land at y = 100.5 or so. The first 30px of html stay empty.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| crown | 140 to 260 | 100 to 200 |
| tips of the notches | 170 and 230 | 142.6 |
| bar | 140 to 260 | 210 to 230 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `51%` avoids a decimal. With sides of `50%`, `81.5%50%13%` gives the same picture in 119 characters. With `83%50%13%` (117 characters too), 338 pixels change.
- With the sizes in px at the top and on the sides, `130px 60px 13%`, the same picture takes 122 characters.
- The `120` makes the two copies. With `60` (116 characters), each corner only gets half of the image. The crown has a single wide notch, and 1,697 pixels change.
- The `25` keeps the gap empty. With `18`, `19`, `60` or `80`, I get the same picture. With `17`, 0.6px of the image is left between the two slices: the sides are painted, they fill the gap with yellow, and 1,200 pixels change.
- Without the `25` (114 characters), the bottom slice takes 89% as well. It holds the notch, so the bar gets dents at the top, and 660 pixels change.
- html needs no border. Without the widths (108 characters), the border image takes the width of the border, 0, and all the yellow disappears.
- The gradient comes last, so its parenthesis stays open. With the gradient first, the same picture takes 118 characters.
- `from.91rad` needs no space, because the number starts with a dot. `from 52deg` is just as long, and it changes 16 pixels.
- `71%` is precise. With `70%`, 160 pixels change, and with `72%`, 172.
- Without the last `0` (115 characters), the yellow fades out little by little, and 6,186 pixels change.
- `#d77e` is two characters shorter than `#DF8080`, which gives the same picture in 119 characters.
- `#0000` is the short way to write `transparent`, which gives the same picture in 123 characters.
- No space after a `%`: in `89%120`, in `83%51%13%` or before `conic-gradient`. Each one would add a character, for the same picture.
- `&` is three characters shorter than `html`, for the same picture.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 121 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 127 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is mostly `#de807e`, and its yellow `#ebe67e`. To compare, I give each pixel the closer of the two colors. In my Chrome (version 159 when this was written), 70 pixels then differ from the target. All of them are on the slanted edges of the crown, less than 1px away: they are yellow on the target, and pink in my render. The other edges are identical.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 14,588 pixels change. Adding `px` is not enough: html is still 8px high, and 12,612 pixels change. With `height:160px` as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

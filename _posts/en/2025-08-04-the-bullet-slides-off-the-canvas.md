---
title: "The bullet slides off the canvas: a pale yellow H cut in two in 168 characters"
ref: 2025-08-04
permalink: /2025/08/04/the-bullet-slides-off-the-canvas/
description: "How three framed boxes and one stretched list item draw the outlined H of the August 4, 2025 CSS Battle target."
target: /assets/targets/2025-08-04.png
target_url: https://cssbattle.dev/play/XQCTM05gTxnoXXDMQ3rt
colors: ["#d94e4e", "#ebe780"]
player: jrojko
chars: 168
score: 680.66
match: 100
code: |
  <img><img><li><style>*{background:#D94E4E}&,img{margin:110;border:solid 5vw#EF8D}img{margin:-128-532-120%152;padding:120 30;border-radius:62q 52q 52q 62q}li{scale:4 2.2
---

The August 4 target shows the outline of a big H on a red background, in pale yellow. Its ends are round, and a red band cuts it in two across the whole width. Juraj Rojko draws three closed frames with the same border: one on html, two on empty images. Then a list item, red and empty, is stretched over them. It makes the cut, and its own bullet ends up outside the canvas.

Use **Teaching colors** to tell the three frames and the list item apart, and **Wide view** to see where the bullet goes.

{% include animations/2025-08-04.html lang=page.lang %}

## The code, spaced out

```css
<img><img>                         /* two empty images, one frame each */
<li>                               /* an empty line, with its bullet */
<style>
* { background: #D94E4E }          /* the canvas, and the color that hides */
&, img {                           /* html and the two images */
  margin: 110;                     /* html: 180 × 80px */
  border: solid 5vw#EF8D           /* 20px, translucent yellow */
}
img {
  margin: -128-532-120%152;        /* replaces the 110 */
  padding: 120 30;                 /* the images: 100 × 280px */
  border-radius: 62q 52q 52q 62q   /* rounder on the left */
}
li {
  scale: 4 2.2                     /* 124 × 18px becomes 496 × 39.6px */
```

## How it works

### 1. One border, three frames

Outside any other rule, `&` matches html. So `&,img` gives the same border to html and to the two images. `5vw` is 5% of the 400px of the canvas: 20px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 110 to 290 | 110 to 190 | 180 × 80px |
| first image | 290 to 390 | 10 to 290 | 100 × 280px |
| second image | 10 to 110 | 10 to 290 | 100 × 280px |

html gets its size from its margins. 400 − 2 × 110 = 180px in width. The page has no doctype, so it is in quirks mode, and html fills the height of the window too: 300 − 2 × 110 = 80px.

The images have no file, so they have no content. Their size is all padding and border: 2 × 30 + 2 × 20 = 100px, and 2 × 120 + 2 × 20 = 280px.

The three frames touch at x = 110 and x = 290, but they never overlap. That matters, because the yellow is translucent: `#EF8D` lets a little red through. Each border has only red behind it, so the color is the same everywhere. In my Chrome, it is `#ebe780`.

### 2. A margin that sends the next image back

The margin of the images reads, in order: -128px at the top, -532px on the right, -120% at the bottom, 152px on the left.

body keeps its default margin of 8px. It starts at x = 138 and y = 138, inside the border of html, and it is 124px wide.

- On the left, 138 + 152 = 290: the first image starts there.
- At the top, 138 − 128 = 10.
- On one line, an image takes 152 + 100 − 532 = -280px. The next one starts 280px further left, at x = 10.

That is why -532 is so big. It has to cancel the image, its left margin, and the 280px between the two frames.

### 3. A bottom margin for the list item

The bottom margin decides where li goes. A percentage in a margin counts from the width of the parent, here body: 120% of 124px is 148.8px. In height, an image takes -128 + 280 − 148.8 = 3.2px. The line that holds the two images is only 3.2px high.

li comes just below. It is 18px high, and my Chrome paints it from y = 141 to y = 159. Its middle is at y = 150, the middle of the canvas.

### 4. Corners that ask for too much

`62q` is 58.6px and `52q` is 49.1px. Together, that makes 107.7px, on a side of 100px. The browser then shrinks all the corners by the same factor, 100 / 107.7. What is left is 54.4px and 45.6px. The two curves meet, with no flat part between them.

The big corners are on the left in both images. The one on the right is a copy, not a mirror image.

### 5. The bullet gives the line its height

li holds no text. But a list item has a bullet, and here the bullet sits inside the line. That is enough to make a line of 18px. With a `<p>` in place of li, the box has no height, and nothing cuts the frames.

`scale:4 2.2` stretches li from its center, at (200,150). It goes from 124 × 18px to 496 × 39.6px, from x = -48 to x = 448. It covers everything yellow between the two halves: four sides of the images and the two sides of html.

The scale does two more things:

- It puts li in front. Without a scale, the background of a block is painted before the images of the previous line. With `<p>` and `margin:-10-188;height:40`, which make a band 500px wide with no scale, the images stay in front and are not cut.
- It takes the bullet away. Unscaled, the bullet is a black dot 5px wide, at x = 138, well inside the canvas. It is at the left end of the line, so it moves with it. To see where it goes, I shifted the whole page by 70px: once scaled, it is drawn from x = -48 to x = -28.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top half | 10 to 390 | 10 to 130 |
| red band | 0 to 400 | 130 to 170 |
| bottom half | 10 to 390 | 170 to 290 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `&,img` shares the border. Written once for html and once for the images, the same picture takes 186 characters.
- `margin:110` is in the shared rule even though it is only for html: the images replace it with their own margin. With a rule of its own, `&{margin:110}`, the same picture takes 170 characters.
- `5vw` is one character shorter than `20px`. With `20px`, the same picture takes 169 characters.
- `#EF8D` is a short translucent color. The opaque color it gives here, `#EBE780`, takes two more characters.
- `<li>` comes with a height. A `<p>` with the same scale takes 166 characters, but it cuts nothing, and 5,434 pixels change.
- 4 is the width that li needs. With `scale:3 2.2` (168 characters too), li is 372px wide: the outer sides are not fully cut, the bullet shows up in the canvas, and 698 pixels change.
- The second value is needed too. With `scale:4` (164 characters), the band is 72px high, and 9,120 pixels change.
- `scale` is a property of its own. With `transform:scale(4,2.2)`, the same picture takes 179 characters.
- The bottom margin holds li in the middle. With `0` (166 characters), li goes down and html gets taller: 12,986 pixels change.
- The images need the four radii. With `62q` alone (156 characters), both sides are equally round, and 2,356 pixels change. With `62q 52q` (160 characters), the bottom corners swap, and 1,762 pixels change.
- The minus signs and the `%` separate the values of the margin. With the three spaces, `-128 -532 -120% 152`, the same picture takes 171 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 182 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 177 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 29,810 pixels differ from the target, but 28,552 of them by 3 levels out of 255 at most. That is the yellow: `#ebe780` here, `#ebe77e` on the target. Among the 1,258 others, 1,018 are along the round corners, less than 2px from the edge. The last 240 are on the rows y = 130 and y = 169: the band is 39.6px high here and 40px on the target, so a little yellow is left there.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 39,313 pixels change. Adding `px` is not enough: 17,224 pixels still change. The CSS Battle judge gives the official code a 100% match.

---
title: "An empty image opens the slit: a dark block over a blue L in 179 characters"
ref: 2025-11-15
permalink: /2025/11/15/an-empty-image-opens-the-slit/
description: "How the shadows of two invisible boxes, body and an empty image, draw the dark shape with its slit and the blue L of the November 15, 2025 CSS Battle target."
target: /assets/targets/2025-11-15.png
target_url: https://cssbattle.dev/play/H8YQAbhHWZ59hqjyaz0e
colors: ["#89b3ec", "#fad98c", "#3c5a84", "#2a2828"]
player: ludvig
chars: 179
score: 672.63
match: 100
code: |
  <img><STYLE>&{background:#89B3EC;outline:1in solid#FAD98C;margin:55 50;*{margin:0 60 60 170;box-shadow:-5ch 30px#3C5A84;*{margin:30-60 0;padding:40;box-shadow:0-116q 0 25vw#2A2828
---

The November 15 target shows a light blue rectangle on a pale yellow background. A wide dark shape covers its top, with a slit in the middle. A dark blue L comes down from the slit. Ludvig draws the dark shape and the L with two shadows, and the boxes that cast them stay invisible. The slit is the place of an empty image: a shadow is not painted under its own box.

Use **Teaching colors** to see which box each part comes from, and **Wide view** to see how far the dark shadow goes above the canvas.

{% include animations/2025-11-15.html lang=page.lang %}

## The code, spaced out

```css
<img>                                  /* body > img, no file */
<STYLE>
& {                                    /* html */
  background: #89B3EC;                 /* goes to the whole canvas */
  outline: 1in solid#FAD98C;           /* 96px, all around html */
  margin: 55 50;                       /* html: 300 × 190px */
  * {                                  /* body (and img) */
    margin: 0 60 60 170;               /* body: 70 × 130px */
    box-shadow: -5ch 30px#3C5A84;      /* the L */
    * {                                /* img */
      margin: 30-60 0;                 /* 60px further left, 30px lower */
      padding: 40;                     /* 80 × 80px */
      box-shadow: 0-116q 0 25vw#2A2828 /* the dark shape */
```

## How it works

### 1. Three boxes, one inside the other

Outside any other rule, `&` matches html. The first `*` matches everything inside html, so body and img. The second `*` matches what is inside an element of html: here, img. head and style are matched too, but they are not displayed.

img gets both rules. The second one comes later, so its margin and its shadow replace those of body.

| | x | y | size |
| --- | --- | --- | --- |
| html | 50 to 350 | 55 to 245 | 300 × 190px |
| body | 220 to 290 | 55 to 185 | 70 × 130px |
| img | 160 to 240 | 85 to 165 | 80 × 80px |

The page has no doctype, so it is in quirks mode. There, html and body fill the height, minus their margins: 300 − 2 × 55 = 190px, then 190 − 60 = 130px.

### 2. The yellow is an outline

The background of html goes to the whole canvas, so the margins of html are blue too. The outline covers them. It is drawn outside the box, and `1in` is 96px: more than the 55px and 50px of the margins. Only the 300 × 190px of html stay blue.

The outline is also painted on top of the shadows of body and img. That matters for the dark shape.

### 3. The shadow of body makes the L

body has no background. Its shadow has the same size, 70 × 130px. It moves 40px to the left (`-5ch` in my Chrome) and 30px down. So it goes from x = 180 to x = 250, and from y = 85 to y = 215.

But a shadow is not painted under its own box, even when that box is see-through. body takes a corner out of it, 30px wide and 100px high. What is left is a column, 40px wide, and a foot at the bottom right.

### 4. An empty image, 80px wide

The image has no file and no size of its own. In my Chrome, its content is 0 × 0px. The 40px of padding on each side make it an 80px square.

With no margin, it would sit at the top left corner of body, at (220, 55). The margins move it 60px to the left and 30px down, to (160, 85). It is as see-through as body.

### 5. The shadow of img makes the dark shape

`box-shadow:0-116q 0 25vw` has four lengths: 0 sideways, -116q vertically, no blur, and a spread of 25vw.

- `25vw` is a quarter of 400px. The shadow grows by 100px on each side: 80 + 2 × 100 = 280px. It goes from x = 60 to x = 340.
- `1q` is a quarter of a millimeter, about 0.945px. So `-116q` moves the shadow up by 109.6px. It goes from y = -124.6 to y = 155.4.

At the top, the outline of html hides everything above y = 55. At the bottom, the shadow stops before the end of img, which goes down to y = 165. The hole left by img has no lower edge: it is a slit, open at the bottom. Through it, I see the blue of the page and the column of the L.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| blue rectangle | 50 to 350 | 55 to 245 | 300 × 190px |
| dark shape | 60 to 340 | 55 to 155 | 280 × 100px |
| slit | 160 to 240 | 85 to 155 | 80 × 70px |
| column of the L | 180 to 220 | 85 to 215 | 40 × 130px |
| foot of the L | 220 to 250 | 185 to 215 | 30 × 30px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The outline costs less than a border, and it hides more. With `border:solid#FAD98C;border-width:55 50` in place of the outline and the margin, the code takes 180 characters. The dark shadow is then painted over the border, up to the top of the canvas, and 15,400 pixels change.
- `<img>` is two characters longer than `<p>`, but it is an inline element. With `<p>` (177 characters), the top margin goes through the top of body: body starts at y = 85 and is only 100px high. p also stretches to 190px. 8,600 pixels change.
- With `<p>` and `margin:30 50 0-60` to bring p back to 80px (180 characters), body still starts too low, and 1,200 pixels change.
- With `<b>` (177 characters), the box is inline too, but the top margin does not push it down. It starts at y = 15, and 13,000 pixels change.
- `30-60 0` gives -60px to both sides. Only the left one moves the image: `30 0 0-60` gives the same picture in 181 characters.
- The last 0 of that margin matters. With `30-60` (177 characters), img also gets 30px at the bottom. body and html become 10px higher, and 4,000 pixels change.
- The third value of `margin:0 60 60 170` makes the foot of the L. With 0 there (178 characters), body is 190px high, the column goes down to the edge of the rectangle, and 2,100 pixels change.
- `1in` is one character shorter than `55px`, `5ch` than `40px`, and `25vw` than `100px`. Each of these gives the same picture in 180 characters.
- The rules are nested. With `img{` after a closed `*{…}`, the same picture takes 181 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 196 characters.
- A minus sign needs no space before it in `30-60` and `0-116q`. With the two spaces, the same picture takes 181 characters. The three colors need no space before the `#` either: with those spaces, it takes 182.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 190 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 200 pixels differ from the target. They are all on one row, y = 155, just under the two halves of the dark shape. The shadow ends at y = 155.4, so this row gets a mix of dark and blue. The target edge is at y = 155. With `-110px` in place of `-116q` (180 characters), no pixel differs.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 79,100 pixels change. Adding `px` is not enough: html is only 174px high, body 114px, and 6,400 pixels change. The CSS Battle judge gives the official code a 100% match.

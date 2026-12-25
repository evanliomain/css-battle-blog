---
title: "A slice of 40, too big for body: a frame with four corner squares in 102 characters"
ref: 2025-03-16
permalink: /2025/03/16/a-slice-too-big-for-body/
description: "How one border-image on html and body, and a zoom that counts twice, draw the March 16, 2025 CSS Battle target."
target: /assets/targets/2025-03-16.png
target_url: https://cssbattle.dev/play/NkhAQ3q5hgG6BFMP39Ll
colors: ["#eac049", "#51a499"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 102
score: 751.31
match: 100
code: |
  <style>&{margin:28%81;background:#EAC049}*{border-image:conic-gradient(#51A499 0 0)40/10px/26px;zoom:2
---

The March 16 target shows a teal square frame on a golden yellow background, with a wider solid square on each of its four corners, like a selection tool. James Whitehead gives the same `border-image` and the same zoom to html and body. The zoom counts twice for body. There, the slice of the image gets too big: the sides disappear, and only four squares are left.

Use **Teaching colors** to tell html and body apart.

{% include animations/2025-03-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html */
  margin: 28%81;                /* 112px and 162px: a 76px square */
  background: #EAC049           /* goes to the canvas */
}
* {                             /* html, and body inside it */
  border-image:
    conic-gradient(
      #51A499 0 0               /* one plain color */
    )
    40                          /* slice: 80px on html, 160px on body */
    /10px                       /* width: 20px, then 40px */
    /26px;                      /* outset: 52px, then 104px */
  zoom: 2                       /* html at ×2, body at ×4 */
```

## How it works

### 1. Two boxes, two zooms

The code only has a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

Outside any other rule, `&` matches html. `*` matches every element. So html gets `zoom:2`, and body gets it too. But body is inside html, which is already zoomed: the two zooms multiply, and body is at ×4.

The same declaration gives two sets of sizes:

| | written | html, ×2 | body, ×4 |
| --- | --- | --- | --- |
| slice | `40` | 80px | 160px |
| width | `10px` | 20px | 40px |
| outset | `26px` | 52px | 104px |

### 2. Two small squares in the center

The top and bottom margins of html are `28%`. A percentage is counted from the width, even for these two: 28% of 400px is 112px. The zoom does not change it. The side margins, `81`, are doubled: 162px.

The page has no doctype, so it is in quirks mode. The `81` without a unit is read in pixels, and html fills the height of the window, minus its margins. That leaves 400 − 2 × 162 = 76px one way, and 300 − 2 × 112 = 76px the other way.

body has no margin in the code. It keeps the 8px that the browser gives it, and the zoom turns them into 32px. In quirks mode, body fills the height of html too: a square of 76 − 2 × 32 = 12px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 162 to 238 | 112 to 188 | 76 × 76px |
| body | 194 to 206 | 144 to 156 | 12 × 12px |

### 3. A border image with no border

Neither box has a border. The image still shows, because `border-image` gives its own width, `10px`. A width without a unit would be a multiple of the border, so a multiple of zero.

The outset then pushes the image out of the box. Around html, it covers 76 + 2 × 52 = 180px. Around body, 12 + 2 × 104 = 220px. So the smaller box has the bigger image.

### 4. On html, the slice leaves room for the sides

The gradient has a single color, with two positions, `0 0`: the image is plain teal. It has no size of its own, so it is as big as the area it covers.

A border image is cut into nine pieces: four corners, four sides and a middle. The slice says how far from the edges to cut. On html, the image is 180px wide, and the cuts are 80px from the edges. Between two corners, 180 − 2 × 80 = 20px are left.

That is enough for the sides. Each strip is stretched from 20px to 140px, between two corners of 20 × 20px. The middle is not painted: that would take the word `fill`. The result is a full frame, 20px thick.

### 5. On body, the slice takes everything

The image of body is 220px wide, and the cuts are 160px from the edges. Twice 160 is 320px, more than the whole image. The corners overlap, and nothing is left for the sides. When a side has no image, it is not painted.

The corners are still there, each one in a square of 40 × 40px. body gives four squares, with nothing between them.

I checked the limit by changing the slice. From `28` to `44`, both of these included, I see the same picture. With `27`, the sides of body show up: 2 × 108 = 216px, less than 220. With `45`, the sides of html disappear: 2 × 90 = 180px, the whole image.

### 6. The two shapes together

body is painted after html, so its squares go over the corners of the frame. Everything has the same color, so the overlap can't be seen. On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| frame | 110 to 290 | 60 to 240 | 180 × 180px, 20px thick |
| left squares | 90 to 130 | 40 to 80, 220 to 260 | 40 × 40px each |
| right squares | 270 to 310 | 40 to 80, 220 to 260 | 40 × 40px each |

The yellow is the background of html. It goes to the whole canvas.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The four squares cost two characters. With the `border-image` and the zoom inside `&{…}`, and no `*` rule (100 characters), only the frame is left, and 4,800 pixels change.
- `zoom:2` on `*` gives the second set of sizes. With no zoom, one `border-image` for html and one for body, and the real sizes written out, the same picture takes 161 characters.
- With `zoom:2` in the first rule (102 characters too), body is only at ×2. Its image is 148px wide, smaller than the one of html. The squares no longer stick out, and 5,824 pixels change.
- The slice has no unit, so the zoom counts for it. A percentage is the same share of both images. With `40%` (103 characters), body gets its sides too. With `50%` (103 characters), html loses its own. In both cases, 11,200 pixels change.
- The width needs its unit. With `10` (100 characters), nothing is painted: the 17,600 teal pixels are gone. The outset needs its unit too. With `26` (100 characters), it is zero, and 19,344 pixels change.
- No `border-style` is needed, since the width is in `border-image`.
- The margin of body is not written. With `body{margin:0}` added (116 characters), its squares move 32px further out, and 10,688 pixels change.
- `28%81` needs no space after the `%`. With it, the same picture takes 103 characters.
- `&` is three characters shorter than `html`, and gives the same picture.
- `0 0` makes a gradient out of a single color. With the color written twice, `#51A499,#51A499`, the same picture takes 106 characters.
- `conic-gradient` is one character shorter than `linear-gradient`. With a plain color, the picture is the same.
- No space between the `)` and the `40`. With it, the same picture takes 103 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 111 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: not a single pixel differs.

The page must have no doctype. With one, the margin with its `81` without a unit is ignored, and 31,040 pixels change. Adding `px` is not enough: html and body no longer fill the height, html is only 32px high, and 11,360 pixels change. The CSS Battle judge gives the official code a 100% match.

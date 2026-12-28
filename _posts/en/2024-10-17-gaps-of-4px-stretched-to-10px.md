---
title: "Gaps of 4px, stretched to 10px: nine cream bricks in 92 characters"
ref: 2024-10-17
permalink: /2024/10/17/gaps-of-4px-stretched-to-10px/
description: "How the dashed borders of three empty p, drawn too narrow and then stretched, make the nine bricks of the October 17, 2024 CSS Battle target."
target: /assets/targets/2024-10-17.png
target_url: https://cssbattle.dev/play/MdCdiqZeArKYW6EWvXXd
colors: ["#e38f66", "#f7f3d7"]
player: beo
chars: 92
score: 766.44
match: 100
code: |
  <p><p><p><style>*{background:#E38F66}p{border:dashed+5vw#F7F3D7;margin:80 128-70;scale:250%1
---

The October 17 target shows nine cream rectangles on an orange background, in three rows of three, like a small brick wall. Beo draws each row with an empty p and its dashed border: three dashes make three bricks. The trick is in the width. Each p is only 128px wide, so that just three dashes fit in it, with gaps of 4px. Then `scale` stretches it to 320px, and the gaps become 10px.

Use **Teaching colors** to tell the top, bottom and side borders apart.

{% include animations/2024-10-17.html lang=page.lang %}

## The code, spaced out

```css
<p><p><p>                       /* three empty p, one per row */
<style>
* { background: #E38F66 }       /* the canvas */
p {
  border: dashed +5vw #F7F3D7;  /* 20px, dashes of 40px */
  margin: 80 128 -70;           /* top, sides, bottom */
  scale: 250% 1                 /* 2.5 times wider, same height */
```

## How it works

### 1. Three p, one per row

A p can't hold another p, so each `<p>` closes the one before. The three p follow each other in body. The `<style>` tag ends up inside the third one. It is not displayed, so the three p are empty.

### 2. A row is two borders stuck together

`5vw` is 5% of the 400px of the canvas: 20px. There is nothing inside a p, so its content is 0px high. The top border and the bottom border touch: 20 + 0 + 20 = 40px, the height of a brick.

Both borders have the same length, so they get the same dashes. Each dash of the top border sits right on a dash of the bottom one. The gaps line up too, and the orange shows through them.

### 3. The dashes don't fit at full size

A row of the wall is 320px wide, with bricks of 100px and gaps of 10px. But in my Chrome, a dash of this border is 40px long, twice its thickness, whatever the width of the p. For the gaps, Chrome picks the number of dashes that brings them closest to 20px, the thickness of the border, with a whole dash at each end. I measured:

| width of the p | dashes | gaps |
| --- | --- | --- |
| 384px | 7 | 17.3px |
| 320px | 6 | 16px |
| 128px | 3 | 4px |

At 320px, there are twice as many dashes as bricks.

### 4. 128px, for three dashes

In the target, a brick is 100px long. To get there from 40px, the row has to grow 2.5 times. So before that, the gaps must be 10 ÷ 2.5 = 4px, and the whole row 320 ÷ 2.5 = 128px: 40 + 4 + 40 + 4 + 40.

body has its default margin of 8px, so it is 384px wide. With 128px on each side, a p is 384 − 2 × 128 = 128px wide. The margin and the width happen to be the same number.

### 5. The left and right borders blend in

They are 20px wide and 40px high, just enough for one dash. They sit on the two ends of the p. In a corner, two borders share the space along a diagonal. So each side border is a triangle, inside the first or the last dash, in the same cream. With no left and right borders at all, no pixel changes.

### 6. Only the width is stretched

`scale:250%1` is short for `scale:250% 1`: 2.5 times in width, 1 time in height. The browser does it around the center of the p, at x = 200, so the row stays in the middle. It goes from 136–264 to 40–360. The gaps go from 4 to 10px, and the height stays at 40px.

After that, every edge falls on a whole pixel. My render only has two colors.

### 7. The margins space the rows

The page has no doctype, so it is in quirks mode, and a margin without a unit is in px.

- body and the first p have no border or space between their top edges, so their margins merge. The larger one wins: 80px against 8px. The first row starts at y = 80.
- Between two p, the bottom margin of one and the top margin of the next merge too. When one is negative, the browser adds them up: 80 − 70 = 10px.

A p is 40px high, so there is a new row every 50px.

On the target, I measure:

| | first | second | third |
| --- | --- | --- | --- |
| columns (x) | 40 to 140 | 150 to 250 | 260 to 360 |
| rows (y) | 80 to 120 | 130 to 170 | 180 to 220 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border draws nine rectangles. No width and no height is written.
- Without `scale` (80 characters), the bricks are only 40px wide, and 26,400 pixels change. With a p of 320px and no `scale`, `margin:80 32-70` (79 characters), each row has six dashes, and 7,200 pixels change.
- `scale` needs its second value. With `250%` alone (91 characters), the rows are 100px high and overlap, and 24,000 pixels change.
- 128 sets the gaps. With `130` (92 characters too), the p is 124px wide, the gaps are 2px, then 5px once stretched, and 2,400 pixels change.
- With `solid` in place of `dashed` (91 characters), the gaps fill up, and 2,400 pixels change.
- Each `<p>` costs 3 characters and brings a row. With two p (89 characters), the last row is missing, and 12,000 pixels change.
- The `-70` costs 3 characters. Without it (89 characters), the rows are 80px apart, the third one is below the canvas, and 24,000 pixels change.
- The border goes all around, even if the left and right sides don't show. With `border-block`, the same picture takes 98 characters.
- Something has to separate `dashed` and `5vw`. The `+` does it, and a space gives the same picture in 92 characters too. With `dashed5vw` (91 characters), the browser reads a single word that it doesn't know. The border is gone, and so are the 36,000 cream pixels.
- `5vw` is one character shorter than `20px`, which gives the same picture in 93 characters.
- `250%1` needs no space after the `%`. With the space, the same picture takes 93 characters. `2.5 1` gives the same picture in 92 characters.
- `scale` is shorter than `transform`. With `transform:scaleX(2.5)`, the same picture takes 102 characters.
- No space before the `#` of the border, nor before `-70`. With either one, the same picture takes 93 characters.
- The margins have no unit. With `px`, the same picture takes 99 characters. The space before `-70px` is then needed.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 101 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the render is identical to the target: no pixel differs.

The page scrolls: body is invisible, but it goes down to y = 362. If the scroll bar takes some room, 15px in my test, each p is only 113px wide. Two dashes fit in it instead of three, and the middle column of the wall is gone.

The page must have no doctype. With one, the margins without a unit are ignored, and 39,620 pixels change. With a doctype and `px` on the three margins, no pixel changes. The CSS Battle judge gives the official code a 100% match.

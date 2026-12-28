---
title: "The square's corner is the ring's center: two loops on two stems in 161 characters"
ref: 2024-11-26
permalink: /2024/11/26/the-squares-corner-is-the-rings-center/
description: "How one border draws a frame, a square and a ring, and how a mirror image finishes the two loops of the November 26, 2024 CSS Battle target."
target: /assets/targets/2024-11-26.png
target_url: https://cssbattle.dev/play/LbuI6arrdj7YPcld0Kbz
colors: ["#6255aa", "#de88af"]
player: eguiluz
chars: 161
score: 686.23
match: 100
code: |
  <p><style>*{background:#6255aa;border:32Q solid#de88af;margin:45%155;*{margin:-60 30 90;-webkit-box-reflect:left 32Q;*{padding:30;border-radius:1in;margin:-90-30
---

The November 26 target shows a pink shape on a purple background. Two rings are joined by a short bar, and two stems go down to the bottom of the canvas. In each ring, the bottom quarter on the inner side is square instead of round. David Eguiluz gives the same border to html, body and p. It makes a frame, a full square and a ring. The square sits behind one quarter of the ring, and that is the square corner. A mirror image adds the left side.

Use **Teaching colors** to tell the three boxes from the mirror image, and **Wide view** to see the border of html that stays below the canvas.

{% include animations/2024-11-26.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* body > p, empty: the ring */
<style>
* {                                 /* html, body and p */
  background: #6255aa;              /* the canvas, and the hole of the ring */
  border: 32Q solid#de88af;         /* 30px in my Chrome */
  margin: 45%155;                   /* html: 90px wide, from y = 180 */
  * {                               /* body and p */
    margin: -60 30 90;              /* body: 60 × 60px */
    -webkit-box-reflect: left 32Q;  /* a mirror image, 30.24px to the left */
    * {                             /* p */
      padding: 30;                  /* 120 × 120px with the border */
      border-radius: 1in;           /* 96px asked, 60px given */
      margin: -90-30                /* its center goes on a corner of body */
```

## How it works

### 1. Three boxes, three levels

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed. Three boxes are left, one inside the other: html, body and p.

The first `*` matches all three. The second one needs a parent, so it matches body and p. The third one matches p only. The border and the background are written once, and all three boxes keep them. The margin is written three times, and each box gets its own.

| | x | y | size |
| --- | --- | --- | --- |
| html | 155 to 245 | 180 to 330 | 90 × 150px |
| body | 215 to 275 | 150 to 210 | 60 × 60px |
| p | 215 to 335 | 90 to 210 | 120 × 120px |

### 2. html is a frame cut by the canvas

A margin in % counts from the width, even at the top: 45% of 400 is 180px. On the sides, 155px leave 400 − 2 × 155 = 90px.

1Q is a quarter of a millimeter, so `32Q` is about 30.24px. My Chrome draws a border of 30px. Inside html, 30px of width are left.

The height comes from body: 60px, plus its margins of -60px and 90px. That makes 90px. The bottom border of html then starts at 180 + 30 + 90 = 300, just below the canvas. What we see is the top border and the two sides: a bar on two stems.

The page is 510px high, because html also has a margin of 180px at the bottom. The canvas only shows the first 300px.

### 3. body is a full square

body has 30px of width at its disposal, and it asks for 30px of margin on each side. Nothing is left for its content, which is 0 × 0px. Its four borders touch, and they make a pink square of 60px.

The inside of html starts at (185, 210). body goes 30px to the right and 60px up: it starts at (215, 150).

### 4. p turns around a corner of body

p is empty too. Its padding and its border make 2 × (30 + 30) = 120px on each side. Its margins move it from the inside of body, at (245, 180), to (215, 90).

Its center is then at (275, 150). That is exactly the top right corner of body. So body fills one quarter of the place of p, the one at the bottom left.

`1in` is 96px. That does not fit, so the browser shrinks the radius to 60px, half of p. The border becomes a ring of 120px with a hole of 60px. The body stays square behind it: this quarter of the ring keeps its corner.

### 5. The background empties the hole

body also reaches into the hole of the ring, over a quarter disc. But p is painted after body, and it has the purple background. It hides this piece.

The background of html goes to the whole canvas. The one of body never shows: its borders leave no room.

### 6. The mirror image

`-webkit-box-reflect:left 32Q` draws a flipped image of body, with p in it, on the left. The gap between body and its image is 30.24px. Here, Chrome keeps the 0.24px. The image stops at 215 − 30.24 = 184.76, and the axis is at x = 199.88, almost in the middle of the canvas.

The square and the ring of the left side come from there. html has no mirror image, and does not need one: its frame is already centered.

p matches the second `*`, so it has a mirror image too. It starts at x = 215, like body, so its image falls on the left ring as well. With `-webkit-box-reflect:unset` on p, only the edges change, by 33 levels out of 255 at most.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| rings | 65 to 185, 215 to 335 | 90 to 210 |
| holes | 95 to 155, 245 to 305 | 120 to 180 |
| bar between the rings | 185 to 215 | 180 to 210 |
| stems, below the rings | 155 to 185, 215 to 245 | 210 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The mirror image takes 29 characters. Without it (132 characters), the left ring and its square corner are gone, and 9,398 pixels change.
- It has to be on body. Written in the rule of p only (161 characters too), it draws the left ring but not the square, so the corner on the left is round: 1,226 pixels change.
- Without the gap, `left` alone (157 characters), the two rings touch, and 10,992 pixels change.
- `32Q` is one character shorter than `30px`. With `30px` in the border, the same picture takes 162 characters. The capital Q is the same unit as `q`: with `32q`, I get the same picture.
- The background is on `*`, for the canvas and for the hole of the ring. With `&{background:#6255aa}` for html only (163 characters), a pink quarter disc shows in each hole, and 1,972 pixels change.
- The 90 pushes the bottom border of html out of the canvas. With 60 (161 characters), it closes the bottom of the two stems, and 900 pixels change. With only `-60 30` (158 characters), html is 60px high, and 6,390 pixels change.
- Without the padding (150 characters), p is a disc of 60px with no hole, and 13,949 pixels change.
- Without the margin of p (147 characters), p takes the one of body. It no longer starts at the same x as body, so the two mirror images don't match anymore: there are four rings, and 34,000 pixels change.
- Without the radius (143 characters), the two rings are square, and 7,392 pixels change.
- `1in` is one character shorter than `60px`, and `45%` takes no space before the next number. With `60px`, or with `180 155`, the same picture takes 162 characters.
- No space before the `#` of the border, or before the minus sign in `-90-30`. With either space, the same picture takes 162 characters.
- The rules are nested. With `*{`, `* *{` and `* * *{` one after the other, the same picture takes 167 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 176 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 172 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,678 pixels differ from the target. All of them are less than 2px away from an edge of the shape. 41 of them are in the column x = 184, along the straight side of the left loop, where the mirror image stops at 184.76. With `left 30px` in place of `left 32Q`, 1,171 pixels still differ.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 67,396 pixels change. With a doctype and `px`, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

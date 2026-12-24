---
title: "A dot at each end of the arc: a U and two discs in 138 characters"
ref: 2025-08-14
permalink: /2025/08/14/a-dot-at-each-end-of-the-arc/
description: "How half a ring in a radial gradient and one dotted border on body and p draw the U and the two discs of the August 14, 2025 CSS Battle target."
target: /assets/targets/2025-08-14.png
target_url: https://cssbattle.dev/play/hE3hv2VTjJjoyVUsE4WJ
colors: ["#f3ac3c", "#000"]
player: eguiluz
chars: 138
score: 707.36
match: 100
code: |
  <p><style>&{background:radial-gradient(1Q at top,#f3ac3c 5ch,#000 0 5pc,#f3ac3c)0 30vw;*{padding:55 30;margin:25%30%;border-top:5ch dotted
---

The August 14 target shows a big black U on an orange background: a thick half ring with round ends. One black disc sits in its hollow, and another one of the same size is just below. David Eguiluz draws the half ring with a radial gradient on html. A dotted border on body then gives three dots: two of them round the ends of the U, and the third one is the upper disc. The same border on p gives the lower disc.

Use **Teaching colors** to see which dot comes from which box, and **Wide view** to see how far body and p go below the canvas.

{% include animations/2025-08-14.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* body > p, empty: the lower disc */
<style>
& {                                 /* html */
  background: radial-gradient(
    1Q at top,                      /* a circle, centered at the top */
    #f3ac3c 5ch,                    /* orange up to 40px */
    #000 0 5pc,                     /* black from there to 80px */
    #f3ac3c)                        /* then orange, at once */
    0 30vw;                         /* 120px lower */
  * {                               /* body and p */
    padding: 55 30;                 /* 55px top and bottom, 30px on the sides */
    margin: 25%30%;                 /* body: 100px and 120px, p: 25px and 30px */
    border-top: 5ch dotted          /* 40px dots, in the text color */
```

## How it works

### 1. A ring, cut in half

`1Q at top` is a circle with a radius of 1Q, or 0.945px, and its center is in the middle of the top edge. The colors go far past that radius:

- orange up to `5ch`, five times the width of a 0. In my Chrome, that is 40px;
- black from `0` to `5pc`, or 80px. A color cannot come before the previous one, so the `0` moves to 40px, and the edge is sharp;
- orange again. It has no position, so it should come at 1Q, the end of the circle. It moves to 80px, and this edge is sharp too.

This is a ring 40px thick. Its center is on the top edge of the image, so only the lower half is in the image.

### 2. The background moves down and repeats

`0 30vw` moves the image down by 30% of the 400px of the canvas: 120px. The half ring now goes from y = 120 to y = 200.

A background repeats by default. The 120px at the top get the bottom of the tile above. html is 550px high in my Chrome, and so is the tile: its bottom is far from the ring, and all orange. With `no-repeat`, those 120px turn white, except where the dots are.

### 3. Three dots on body

Inside `&{…}`, `*` matches everything that is inside html: here, body and p are the two boxes that show. html itself has no margin and no border.

The margins of body are percentages of the 400px of html: 25% is 100px, 30% is 120px. body is 400 − 2 × 120 = 160px wide, just like the ring, and its top border goes from y = 100 to y = 140.

This border is 160 × 40px. In my Chrome, it holds three 40px dots, with 20px between them: 3 × 40 + 2 × 20 = 160px.

- The first and the last have their centers on the straight ends of the half ring, at y = 120. The ring is 40px thick there, exactly the size of a dot. The upper half of each dot rounds the end, the lower half disappears into the ring.
- The middle one has the same center as the ring. It is the upper disc, with 20px of orange around it.

### 4. One dot on p

p gets the same three declarations, with other results. The paddings of body leave 160 − 2 × 30 = 100px. The margins of p are percentages of those 100px: 25px and 30px.

- Top: 100 + 40 (border of body) + 55 (padding of body) + 25 (margin of p) = 220px.
- Left: 120 + 30 (padding of body) + 30 (margin of p) = 180px.

The margins only leave 40px for p, but its two paddings of 30px need 60px. So p is 60px wide, with no room for text, and sticks out 20px further to the right.

Two 40px dots do not fit in 60px. In my Chrome, a single dot is left, and it starts at the left end. It goes from x = 180 to x = 220: it is centered on the canvas, while p is not. If I make p wider, there is still one dot at 79px, and there are two at 80px.

### 5. No color for the dots

The border has no color of its own, so it takes the one of the text. Nothing changes the text color, so it is black, like the ring.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| U | 120 to 280 | 100 to 200 |
| hollow of the U | 160 to 240 | down to 160 |
| upper disc | 180 to 220 | 100 to 140 |
| lower disc | 180 to 220 | 220 to 260 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule serves body and p, thanks to the percentages. With `margin:100 120` (139 characters), p gets these big margins too: it lands at x = 270 and y = 295, and 1,424 pixels change.
- `1Q` is shorter than `circle`, and gives the last sharp edge for free. With `circle` and a `0` after the last orange, the same picture takes 144 characters.
- With `circle` but without that `0` (142 characters), the black fades slowly into the orange, and 106,987 pixels change.
- The `0` after `#000` makes the inner edge sharp. Without it (136 characters), the orange fades into the black, and 6,332 pixels change.
- The padding does two jobs: it moves p down, and gives it a width. Without it (124 characters), p moves up to y = 180, its dot touches the U, and 2,062 pixels change.
- With `padding:55` (135 characters), p is 110px wide and gets two dots. 2,673 pixels change.
- With `margin:25%` (135 characters), body is 200px wide, its outer dots are too far apart for the ring, and 3,881 pixels change.
- p is only there for the lower disc. Without the `<p>` (135 characters), that disc is gone, and 1,334 pixels change.
- The background is on `&`, not on `*`. With `*{` in place of `&{` (138 characters too), body and p also paint the gradient, and 10,156 pixels change.
- The second rule is nested. Written after the first one, `}* *{`, it gives the same picture in 140 characters.
- The dots take the text color. With `dotted#000`, the same picture takes 142 characters.
- `5ch`, `5pc` and `30vw` are each one character shorter than `40px`, `80px` and `120px`. Each of these gives the same picture in 139 characters (for `5ch`, in either place).
- The padding has no unit: quirks mode reads it as pixels. With `px`, the same picture takes 142 characters.
- No space after the `)` of the gradient, nor after `25%`. With either one, the same picture takes 139 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 148 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 617 pixels differ from the target: 336 on the edges of the U, 138 on the upper disc and 143 on the lower one. All of them are less than 1px away from the edge of a shape.

The page must have no doctype. With one, the padding without a unit is ignored, p moves up to the U, and 2,062 pixels change. With a doctype and `px` on the padding, no pixel changes. The CSS Battle judge gives the official code a 100% match.

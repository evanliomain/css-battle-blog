---
title: "body is the right half: a football pitch in 171 characters"
ref: 2025-01-17
permalink: /2025/01/17/body-is-the-right-half/
description: "How html, body, a paragraph and two empty images share one border to draw the football pitch of the January 17, 2025 CSS Battle target."
target: /assets/targets/2025-01-17.png
target_url: https://cssbattle.dev/play/2ZjO6brHdXmXGlPsAD1t
colors: ["#61a74e", "#ffffff"]
player: selenit
chars: 171
score: 678.39
match: 100
code: |
  <p><img><img><style>*{margin:30;background:#61A74E;border:solid 5vw#fff;*{margin:-20-20-20 140;p{margin:60 110 0-50;border-radius:1in;*{padding:30 10;margin:-30-470-30 130
---

The January 17 target shows a football pitch from above, in white lines on a green background: a frame, a halfway line, a ring in the center and a box on each side. Ilya Streltsyn gives the same white border to html, body, a paragraph and two empty images. html is the whole pitch. body only covers the right half, and its left side is the halfway line. The paragraph makes the ring, and the images make the two boxes.

Use **Teaching colors** to tell the boxes apart, and **Wide view** to follow the line of the images outside the canvas.

{% include animations/2025-01-17.html lang=page.lang %}

## The code, spaced out

```css
<p><img><img>                     /* two images without src, in a paragraph */
<style>
* {                               /* html, body, p and the two img */
  margin: 30;                     /* html: 340 × 240px */
  background: #61A74E;            /* the canvas, and the color that hides */
  border: solid 5vw#fff;          /* 20px */
  * {                             /* body, p and the two img */
    margin: -20-20-20 140;        /* body: 180 × 240px */
    p {
      margin: 60 110 0-50;        /* 80px wide, in the middle */
      border-radius: 1in;         /* more than enough for a circle */
      * {                         /* the two img */
        padding: 30 10;           /* 60 × 100px with the border */
        margin: -30-470-30 130    /* forward, then back */
```

## How it works

### 1. Five boxes, one border

The browser adds html, head and body. The paragraph is never closed, so the two images and the `<style>` tag end up inside it. head and style are not displayed. Five boxes are left: html, body, p and the two img.

The background and the border are written once, in the first `*`, for the five boxes. `5vw` is 5% of the 400px of the canvas: 20px. The margin is written again at each level, and the deepest rule wins:

| | margin | padding | radius |
| --- | --- | --- | --- |
| html | `30` | | |
| body | `-20-20-20 140` | | |
| p | `60 110 0-50` | | `1in` |
| each img | `-30-470-30 130` | `30 10` | |

These are the boxes I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 30 to 370 | 30 to 270 | 340 × 240px |
| body | 190 to 370 | 30 to 270 | 180 × 240px |
| p | 160 to 240 | 110 to 190 | 80 × 80px |
| first img | 310 to 370 | 100 to 200 | 60 × 100px |
| second img | 30 to 90 | 100 to 200 | 60 × 100px |

### 2. html is the whole pitch

30px on each side leave 400 − 2 × 30 = 340px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 30 = 240px.

Its border is already the complete frame. Inside, 300 × 200px are left, from the point (50, 50).

The background of html goes to the whole canvas. That is the green around the pitch.

### 3. body is the right half

body starts inside the border of html, at x = 50. Its left margin adds 140px: it starts at x = 190. Its left border goes from x = 190 to x = 210. It is the halfway line.

A border goes all around, so body also has a top, a right and a bottom side that the target does not need. The three margins of -20px put them away: body gets 20px larger on these three sides, exactly the thickness of the border of html. Its three sides land on the ones of html, white on white.

Nothing sticks out, but html is covered. When I color the right border of html in red, no pixel changes. The frame of the target is made of html on the left, and of body on the right.

### 4. p is the ring

Inside body, 140px are left, from x = 210 to x = 350. The margin of -50px takes p out of body on the left, to x = 160. The 110px on the right stop it at x = 240. p is 140 + 50 − 110 = 80px wide, with its center on the halfway line.

60px below the top of the inside of body, p starts at y = 110. Its height comes from the images, see part 6: 80px as well.

`1in` is 96px. That is too much for a square of 80px, so the browser reduces the radius to 40px. The border becomes a ring.

p is painted after body, and it has the green background too. It hides the halfway line inside the ring. With a see-through p, the line crosses the hole, and 782 pixels change.

### 5. Forward, then back

An image without `src` has a content of 0 × 0px in my Chrome. The padding and the border give it its size: 2 × 10 + 2 × 20 = 60px wide, 2 × 30 + 2 × 20 = 100px high. The padding is the green inside, 20 × 60px.

The images sit on a line, like letters. This line starts at the left of the inside of p, at x = 180.

- The left margin adds 130px. The first image goes from x = 310 to x = 370: it is the box on the right.
- Its right margin is -470px. The line goes on from 370 − 470 = -100.
- The second image adds its own 130px. It goes from x = 30 to x = 90: it is the box on the left.

Each image moves the line by 130 + 60 − 470 = -280px. As the line never gets longer, both images stay on it, even though the inside of p is only 40px wide.

The outer side of each image lies on the frame, white on white again. That is why the boxes look open towards the frame.

### 6. The images close the ring

The images are 100px high. With -30px at the top and at the bottom, each one only takes 100 − 2 × 30 = 40px on the line. In quirks mode, a line that only holds images keeps no room for letters. So the inside of p is 40px high, and p is 40 + 2 × 20 = 80px high, as much as its width.

The images stick out by 30px above and below this line, which goes from y = 130 to y = 170. They go from y = 100 to y = 200.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| frame | 30 to 370 | 30 to 270 |
| halfway line | 190 to 210 | from the frame to the ring |
| ring, outer edge | 160 to 240 | 110 to 190 |
| ring, inner edge | 180 to 220 | 130 to 170 |
| boxes, up to the frame | 50 to 90, 310 to 350 | 100 to 200 |
| inside of the boxes | 50 to 70, 330 to 350 | 120 to 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The rules are nested. Side by side, with `* *{`, `p{` and `img{`, the same picture takes 175 characters.
- The third rule says `p`, not `*`. With `*` (171 characters too), the images match it as well and get the radius: the boxes become round, and 1,209 pixels change.
- The -20px on the right put the right side of body on the one of html. With `-20 0-20 140` (170 characters), it stays inside the frame. p is then only 60px wide, and 4,581 pixels change.
- The -470px put both images on one line. From left to right, `-30 370-30-150` is just as short, but each image then takes 280px: the second one goes to the next line, 40px lower, on the left as well. The box on the right is missing, and 8,373 pixels change.
- With `-469`, the box on the left moves by 1px, and 220 pixels change.
- Without the -30px, `0-470 0 130` (168 characters), p is 140px high, the boxes are 30px lower, and 10,373 pixels change.
- `padding:30 10` gives the width and the height at once. With `height:60;width:20` (176 characters), my Chrome draws a thin outline in each box, and 312 pixels change.
- The two images are glued together. With a space between them (172 characters), the second one moves by 4px to the right, p is 84px high, and 1,466 pixels change.
- `5vw` is one character shorter than `20px`, for the same picture.
- `1in` only has to be 40px or more. With `40px`, the same picture takes 172 characters. `1cm` is as short, but it is less than 38px: the ring is not quite round, and 574 pixels change.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the minus signs of the first and last nested margins need their spaces back, and the same picture takes 203 characters.
- No space before the `#` of the border, nor before the minus sign of `0-50`. Each of them would add one character.
- Nothing is closed at the end. With `}}}}</style>` added, the same picture takes 183 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 382 pixels differ from the target. All of them are on the two edges of the ring, less than 1px away from the curve. The straight lines are identical.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 53,794 pixels change. Adding `px` is not enough: html is 184px high instead of 240px, p is 84px high instead of 80px, and 14,666 pixels change. The CSS Battle judge gives the official code a 100% match.

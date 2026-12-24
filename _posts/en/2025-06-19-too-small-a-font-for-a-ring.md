---
title: "Too small a font for a ring: two cut rings and three bars in 163 characters"
ref: 2025-06-19
permalink: /2025/06/19/too-small-a-font-for-a-ring/
description: "How one gradient makes the rings on html and nothing on body, thanks to the font size, on the June 19, 2025 CSS Battle target."
target: /assets/targets/2025-06-19.png
target_url: https://cssbattle.dev/play/hdoPphAyR3NsSqNXGESO
colors: ["#ffffff", "#5aa4b7"]
player: selenit
chars: 163
score: 684.6
match: 100
code: |
  .<p><style>*{background:radial-gradient(1em,#fff 5vw,#5AA4B7 0 313%,#fff)5vw/40vw}&{border:solid 5vw;color:5AA4B7;padding:102 92;*{*{border-top:dashed 5vw}font:5q'
---

The June 19 target shows a turquoise frame around a white canvas. In the center, two thick rings are open toward each other, and three small bars line up between them. Ilya Streltsyn gives the same gradient to every element. On html, it draws the rings. On body, the font is so small that the ring disappears: body becomes a white box that cuts the rings open.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see the tiles that go past the canvas.

{% include animations/2025-06-19.html lang=page.lang %}

## The code, spaced out

```css
.                               /* a line of text in body, to push p down */
<p>                             /* body > p, for the three bars */
<style>
* {                             /* the same background everywhere */
  background:
    radial-gradient(
      1em,                      /* 16px on html, 4.72px on body and p */
      #fff 5vw,                 /* white up to 20px */
      #5AA4B7 0 313%,           /* then turquoise, up to 313% of 1em */
      #fff                      /* then white */
    )
    5vw/40vw                    /* starts at 20px, 160px wide */
}
& {                             /* html */
  border: solid 5vw;            /* 20px, in the color of the text */
  color: 5AA4B7;                /* no #: quirks mode accepts it */
  padding: 102 92;
  * {                           /* body and p */
    * {                         /* p only */
      border-top: dashed 5vw    /* the three bars */
    }
    font: 5q'                   /* 4.72px; the quote is never closed */
```

## How it works

### 1. html is the frame

The page has no doctype, so it is in quirks mode, and html fills the 400 × 300px of the canvas. `5vw` is 5% of 400px: the border is 20px thick.

The border names no color, so it takes the one of the text. `color:5AA4B7` has no `#`: quirks mode accepts it. The top border of p uses the same color, by inheritance.

### 2. One ring in each tile

The gradient is a circle with a radius of `1em`. On html, that is 16px, so 100% is 16px too. The colors follow each other like this:

- white up to `5vw`, 20px;
- `#5AA4B7 0 313%`: the 0 is smaller than 20px, so the browser moves it up to 20px, and the edge is sharp. 313% of 16px is 50.08px;
- the last white has no position. It should be at 100%, but it also moves up, to 50.08px.

The result is a ring from 20px to 50.08px, on white.

`5vw/40vw` places the image 20px after the border, at x = 40, and makes it 160px wide. Its height is the inside of html, 260px. The image repeats, so the rings are centered at x = 120 and x = 280, at y = 150. The next two are centered at x = -40 and x = 440. Only their tips are on the canvas, under the frame.

A ring takes 100px of the 160px of its tile: no tile cuts it.

### 3. body cuts the rings

body keeps its default margin of 8px. Its size is what html leaves:

- width: 400 − 2 × (20 + 92 + 8) = 160px;
- height: 300 − 2 × (20 + 102 + 8) = 40px.

It goes from x = 120 to x = 280, and from y = 130 to y = 170. It starts and ends right at the centers of the rings, and it is as high as their hole. It hides the inner side of each one.

### 4. A font too small for a ring

body has the same gradient as html. `font:5q` changes what `1em` means there: 5q is 4.72px. Now 313% gives 14.79px. This is less than the 20px where the turquoise starts, so the browser moves it up to 20px as well. The turquoise goes from 20px to 20px: nothing is left of it, and body is plain white.

With `16px` in place of `1em`, body paints a piece of a third ring, centered at x = 220, and 1,623 pixels change.

The rule is on `*` inside `&{…}`, so html keeps its 16px.

| | 1em | 313% | turquoise |
| --- | --- | --- | --- |
| html | 16px | 50.08px | from 20 to 50.08px |
| body | 4.72px | 14.79px | none |

### 5. p makes the three bars

`*{*{…}}` inside `&{…}` only matches elements that are at least two levels below html. The only one on screen is p. It shows nothing but its top border: 160px long and 20px thick.

In a dashed border, Chrome makes each dash twice as long as it is thick: 40px here. Three dashes and two gaps of 20px fill the 160px exactly.

### 6. The period pushes p down

The period at the start of the code is text. It makes a line in body, before p. Without it, p sticks to the top of body, at y = 130.

In my Chrome, this line is 6px high. The margin of p is `1em`, so 4.72px. p starts at 130 + 6 + 4.72 = 140.72px. On the target, the bars start at y = 140.

The font size counts three times: for the ring, for the line and for the margin.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| rings, outer edge | 70 to 170, 230 to 330 | 100 to 200 |
| rings, hole | 100 to 140, 260 to 300 | 130 to 170 |
| cut made by body | 120 to 280 | 130 to 170 |
| bars | 120 to 160, 180 to 220, 240 to 280 | 140 to 160 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The outer edge of the ring is in %, to follow the font. `50px` is just as long, but body then gets a ring too, and 1,641 pixels change.
- `font:5q'` opens a quote and never closes it. The end of the code closes it, and the font has an empty name. With `font:5q a`, the same picture takes 164 characters, and with `font-size:5q`, 167. With no name at all, `font:5q` is not valid: the font stays at 16px, and 16,475 pixels change.
- The small font has to stay off html. With `* *{border-top:dashed 5vw}font:5q'` (163 characters too), both rings disappear, and 10,588 pixels change.
- One `color` serves both borders. With `#5AA4B7` written in each border, the code takes 164 characters. Only 3 pixels change: those of the period, now black.
- No `#` in `color`. With it, the same picture takes 164 characters.
- Without `*{…}` around the dashed border, body has dashes too (161 characters, 10,668 pixels change).
- `5vw` and `40vw` are each one character shorter than `20px` and `160px`. With `20px/160px`, the same picture takes 165 characters.
- `0/40vw` takes 161 characters, but the rings move 20px to the left, and 8,318 pixels change. With no size, `5vw` alone (158 characters), the image is as wide as the inside of html: one ring is left, and 13,068 pixels change.
- The last `#fff` closes the ring. Without it (158 characters), the turquoise goes on to the edges, and 78,467 pixels change.
- No unit in `padding:102 92`: quirks mode reads pixels. With `px`, the same picture takes 167 characters.
- The rules are nested. With the rules of html, p and `* *` written side by side, the same picture takes 165 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 174 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the bars are 1px too low: they go from y = 141 to y = 161. That makes 240 different pixels. With a margin of 4px on p, they are in place.

The period leaves one pale pixel, at (120, 134), that the target does not have. 361 more pixels differ on the edges of the rings, less than 1px away from the circles. The white of the target is `#fefeff`, one level away from `#fff`, and I did not count that.

The page must have no doctype. With one, the color without `#` and the padding without a unit are ignored: the borders are black, html is only 87px high, and 58,878 pixels change. The CSS Battle judge gives the official code a 100% match.

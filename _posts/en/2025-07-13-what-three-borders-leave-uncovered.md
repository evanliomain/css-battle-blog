---
title: "What three borders leave uncovered: nine white bars in 76 characters"
ref: 2025-07-13
permalink: /2025/07/13/what-three-borders-leave-uncovered/
description: "How one green border on html, body and p, with nine times the zoom on p, leaves the nine white bars of the July 13, 2025 CSS Battle target uncovered."
target: /assets/targets/2025-07-13.png
target_url: https://cssbattle.dev/play/4K1nE3mlF0aqtgqqb2cE
colors: ["#48bf7d", "#ffffff"]
player: selenit
chars: 76
score: 793.85
match: 100
code: |
  <p>   <style>*{border:solid.85lh#48BF7D;*{margin:80-21;*{margin:-75%4;zoom:9
---

The July 13 target shows nine white vertical rectangles on green, in three rows and three columns. Each one is 30 × 80px. Ilya Streltsyn never draws them. html, body and p get the same green border, and p is zoomed nine times, so its border becomes very thick. The nine rectangles are what the three borders leave uncovered: the white of the page.

Use **Teaching colors** to tell the three borders apart, and **Wide view** to see how far p goes past the canvas.

{% include animations/2025-07-13.html lang=page.lang %}

## The code, spaced out

```css
<p>&nbsp; &nbsp;               /* no-break space, space, no-break space: two lines */
<style>
* {                            /* html, body and p */
  border: solid.85lh#48BF7D;   /* 15px on html and body, 141px on p, in my Chrome */
  * {                          /* body and p */
    margin: 80-21;             /* body: 412 × 110px */
    * {                        /* p */
      margin: -75%4;           /* 286.5px up, 36px on each side */
      zoom: 9                  /* the border, the text and the 4px, times 9 */
```

## How it works

### 1. Three boxes, one border

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The rules are nested. `*` matches everything, the `*` inside it needs one parent, and the third one needs two. So html gets the border only, body gets the border and `margin:80-21`, and p gets the border, `margin:-75%4` and `zoom:9`.

`lh` is the height of a line of text. On html and body, a line is 18px high in my Chrome. 0.85 × 18 = 15.3, and Chrome draws 15px.

No box has a background. The page keeps its default white, and all the green comes from the borders.

| | x | y | size | border |
| --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px | 15px |
| body | -6 to 406 | 95 to 205 | 412 × 110px | 15px |
| p | 45 to 355 | -176.5 to 437.5 | 310 × 614px | 141px |

### 2. html makes the frame, body splits the rows

html fills the canvas, and its border is a 15px frame. 370 × 270px are left inside.

The page has no doctype, so it is in quirks mode. There, body fills the height of html, minus its margins: 270 − 2 × 80 = 110px. Its top border goes from y = 95 to y = 110, its bottom border from y = 190 to y = 205. They split the canvas into three rows.

On the sides, the margin is negative, so body gets wider: 370 + 2 × 21 = 412px. Its left and right borders land on the frame of html, green on green.

### 3. p splits the columns

382px are left between the side borders of body. A margin in % is computed on the width, even at the top: 75% of 382 is 286.5px. p would start at y = 110, so it starts at y = -176.5.

`zoom:9` multiplies the 4px margin: 36px on each side. p is 382 − 2 × 36 = 310px wide. The margin in % stays the same: without the zoom, p starts at y = -176.5 too.

The zoom also scales the text. A line of p is 166px high, and 0.85 × 166 = 141.1, drawn 141px wide. Two borders of 141px leave 310 − 2 × 141 = 28px in the middle of p: this is the center column. The two other columns are the 30px between the frame of html and p.

### 4. Two blank lines keep p open

The top and bottom borders of p are 141px thick too. They must stay out of the way. So the inside of p has to be tall enough, and this is what the text does.

A no-break space is not removed at the start or at the end of a line, and it has a width: 36px here. With 28px of room, the three spaces cannot stay on one line. The line can only break at the ordinary space, in the middle. That makes two lines, with one no-break space on each: 2 × 166 = 332px.

The inside of p goes from y = -35.5 to y = 296.5. Its top border is above the canvas, and its bottom border starts behind the frame of html, at the bottom of the canvas.

On the target, I measure:

| | position | size |
| --- | --- | --- |
| columns, x | 15 to 45, 185 to 215, 355 to 385 | 30px |
| rows, y | 15 to 95, 110 to 190, 205 to 285 | 80px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The text of p is three characters long. Without it (73 characters), p has no line and stops at y = 105.5. Below that, nothing splits the columns any more, and 47,360 pixels change. Three ordinary spaces (76 characters) do no better: they are removed, and the same number of pixels change.
- Each of the three spaces counts. With one no-break space alone (74 characters), or two with no ordinary space between them (75 characters), p has a single line. Its bottom border then starts at y = 130.5, and 7,194 pixels change.
- A `<br>` can make the second line too. With `<br>` and one no-break space, the same picture takes 78 characters.
- `.85lh` starts with a period, so it can touch `solid`. With `15px`, a space is needed. The code is still 76 characters long, but the border of p is only 135px wide, and 2,880 pixels change.
- `zoom:9` scales the border, the text and the margin at once. With `font:9em'` in its place and `36` for the side margin, the same picture takes 80 characters.
- Without the zoom (69 characters), p stays above the canvas, and 67,680 pixels change.
- The -21px make room for the center column. With `margin:80 0` (75 characters), p is 282px wide, exactly its two borders. Nothing is left between them, and 18,780 pixels change.
- The -75% only moves p up. With `margin:0 4` (74 characters), p starts inside body and stretches it to 644px, and 28,308 pixels change.
- The rules are nested. With `* *{` and `p{` written after the first rule, the same picture takes 78 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 83 characters.
- No space before `.85lh`, before `#`, before `-21` or after `%`. Each of these spaces gives the same picture in 77 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 87 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the center column is 28px wide instead of 30. It goes from x = 186 to x = 214, and the target goes from x = 185 to x = 215. That makes 480 different pixels, all in two columns of pixels, x = 185 and x = 214. The rest is identical. The borders of p are 1px too wide: with `border-width:15.6px` added to the rule of p, they are 140px wide, and no pixel differs from the target.

The page must have no doctype. With one, the margins without a unit are ignored, and 55,500 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 71px high, and 6,366 pixels change. The CSS Battle judge gives the official code a 100% match.

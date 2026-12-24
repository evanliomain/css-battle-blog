---
title: "Half the size, 30 degrees more: three squares in 121 characters"
ref: 2026-02-06
permalink: /2026/02/06/half-the-size-30-degrees-more/
description: "How three nested boxes, one border and one ray draw the three shrinking squares of the February 6, 2026 CSS Battle target."
target: /assets/targets/2026-02-06.png
target_url: https://cssbattle.dev/play/Bq3gJessO8ahJzas8h5Y
colors: ["#37b4bd", "#fae29e"]
player: eguiluz
chars: 121
score: 726.24
match: 100
code: |
  <p><style>*{background:#37b4bd;margin:55%40%0;border:5ch solid#fae29e;*{*{margin:-43 140}scale:.5;offset:0-50vw ray(60deg
---

The February 6 target shows three beige squares in a column, on a teal background. The largest one sits at the bottom, against the edge of the canvas. The two above it are tilted, and the sides of each one are half as long as those of the one below. David Eguiluz draws them with three nested boxes: html, body and a paragraph. One rule halves a box and turns it by 30 degrees. It counts once for body, and twice for the paragraph inside it.

**Wide view** shows where the boxes start, partly outside the canvas. With **Teaching colors**, each box has its own color.

{% include animations/2026-02-06.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* the small square */
<style>
* {                             /* html, body and p */
  background: #37b4bd;          /* html's covers the canvas */
  margin: 55% 40% 0;            /* 220px and 160px for html, 0 for body */
  border: 5ch solid #fae29e;    /* 40px */
  * {                           /* body and p */
    * {                         /* p only */
      margin: -43 140;
    }
    scale: .5;
    offset: 0 -50vw ray(60deg   /* the ray starts 200px up */
```

## How it works

### 1. Three nested boxes, three rules

The `<p>` goes inside body, which is inside html. The `<style>` is inside the p, and it is not displayed. Each level of nesting leaves out one box:

- `*` matches everything: html, body and p get the background, the margin and the border.
- The `*` inside it means `* *`, an element inside another one. body and p get `scale` and `offset`.
- The third one means `* * *`. Of the boxes that show, only p is left: it gets its own margin.

### 2. html: the big square

A margin in % counts from the width of the container, even for the top margin. For html, that is the 400px of the canvas:

- 55% is 220px at the top.
- 40% is 160px on each side. 400 - 160 - 160 = 80px are left for the box.

In my Chrome, `5ch` is 40px. The left and right borders take 40 + 40 = 80px, so nothing is left between them: the box is solid. It goes from y = 220 to y = 380, and the canvas cuts it at y = 300. An 80px square shows.

The background of html covers the whole canvas. The backgrounds of body and p are hidden under their own borders.

### 3. body and p: two more 80px squares

body has the same margin, but its container is the inside of html, which is 0px wide. 55% and 40% of 0 are 0. So body starts right inside the borders of html, at (200, 260).

p gets `-43 140` instead. The page has no doctype, so it is in quirks mode, and a margin without a unit is in px. p starts 140px to the right of the inside of body, and 43px higher.

p is 80px tall: two borders of 40px around nothing. With its margins, it takes 80 - 43 - 43 = -6px in body, so the inside of body is 0px tall. body too is only borders. Without `scale` and `offset`, I measure two boxes of 80 × 80px: body at (200, 260) and p at (380, 257).

### 4. A ray that starts 200px up

`offset` puts a box on a path. Here it has two parts:

- `0-50vw` is the starting point: 0 across, and -50vw, which is -200px, down. By my measurements, it counts from the top left corner of the parent's box, borders included.
- `ray(60deg` is a straight line from that point. 0deg points up, so 60deg points up and to the right.

No distance is given, so it is 0: the center of the box is placed at the start of the ray. So the ray only gives a starting point and an angle. By default, the box turns so that its horizontal axis follows the path. That axis points to 90deg on the scale of the ray, so the box turns by 60 - 90 = -30°, to the left.

### 5. body: halfway there

For body, the corner of html is at (160, 220), so the ray starts at (160, 20). Without `scale`, the center of body lands exactly there.

`scale:.5` applies around the center of body, which is at (240, 300) in the page. It also halves the move made by `offset`. So the center stops halfway between (240, 300) and (160, 20): that is (200, 160). body becomes a square of 40px, turned by -30°, right above the big one.

### 6. p: the same rule, twice

p goes through the same thing inside body: half the size, halfway to a point 200px above the corner of body, and a turn of -30°. Then body takes p along, and all of it happens again:

- Size: 80 × 0.5 × 0.5 = 20px.
- Angle: -30 - 30 = -60°. A square turned by -60° looks the same as one turned by 30° the other way.
- Center: I measure (199.94, 89.89), almost at x = 200, the middle of the canvas. The values -43 and 140 are there for that.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One border draws the three squares. No width and no height is written.
- The margins in % disappear by themselves in body. With `margin:220 160 0` (123 characters), html stays in place, but body gets 220 and 160px too, and 4,223 pixels change.
- `offset` moves and turns in one declaration. With `margin:-21.5 70-59` for p, and `rotate:-30deg;translate:-50%-175%` instead of `offset`, the three boxes land in the same places, in 135 characters. 90 pixels still change, around the small square.
- The margin of p does two jobs. Without `*{margin:-43 140}` (104 characters), body also grows by the 80px of p and becomes a rectangle, and 3,462 pixels change.
- The second `*` keeps html out. With `&{` instead (121 characters), html is halved and turned too, and 10,184 pixels change.
- `scale` and `offset` come after the nested rule, so that `ray(60deg` ends the code and needs no `)`. With the nested rule last, it takes a `)`: the same picture takes 122 characters.
- `5ch` is one character shorter than `40px`, and `-50vw` one shorter than `-200px`. With either one in px, the same picture takes 122 characters.
- The minus sign needs no space before it. With `0 -50vw`, the same picture takes 122 characters.
- A `%` needs no space after it. With `55% 40% 0`, the same picture takes 123 characters.
- In quirks mode, margins need no unit. With `-43px 140px`, the same picture takes 125 characters.
- Nothing is closed at the end. With `)}}</style>`, the same picture takes 132 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,531 pixels differ from the target, with the same rule as in the golf notes. They are all less than 10px from the edge of a square: the colors of the target image vary a little there, and those of my render do not. The squares themselves are in the same places: measured on the target, their centers are less than 0.3px away from mine in each direction.

The flat colors are a little different too: `#37b4bd` and `#fae29e` on my render, `#38b4be` and `#fae19e` in the target.

The page is 380px tall, more than the canvas. If your browser shows scroll bars that take some room, the squares move: with bars of 15px, they are 6px further left and about 8px higher. The CSS Battle judge gives the official code a 100% match.

---
title: "One shadow trims the other: two discs between two bars in 140 characters"
ref: 2026-03-17
permalink: /2026/03/17/one-shadow-trims-the-other/
description: "How two shadows of html and one dotted border on body make the March 17, 2026 CSS Battle target: two lavender discs between two bars with small arms."
target: /assets/targets/2026-03-17.png
target_url: https://cssbattle.dev/play/Eid1Hea08EZHyQ7oVzlU
colors: ["#3a2568", "#9d92c8"]
player: h_blierzt
chars: 140
score: 705.33
match: 100
code: |
  <style>&{box-shadow:0-45vw#3A2568,0-5lh 0 5vw}*{background:#3A2568;color:9D92C8;margin:40%110-20;*{border-block:dotted 25vw;margin:-64%40 65
---

The March 17 target shows two lavender discs, one above the other, on dark purple. On each side, a vertical bar holds out a small arm towards them. H_Bliertz draws the bars with one big shadow of html, and trims it with another shadow in the color of the canvas. The discs are the two dots of a dotted border on body.

Use **Teaching colors** to see the purple shadow, which can't be told from the canvas, and **Wide view** to see where the boxes leave the canvas.

{% include animations/2026-03-17.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                            /* html only */
  box-shadow:
    0 -45vw #3A2568,           /* in front: 180px up, purple */
    0 -5lh 0 5vw               /* behind: 90px up, no blur, 20px larger */
}
* {                            /* html and body */
  background: #3A2568;         /* html: the canvas; body: a cover */
  color: 9D92C8;               /* #9D92C8, without the # */
  margin: 40% 110 -20;         /* top, sides, bottom */
  * {                          /* body, but not html */
    border-block: dotted 25vw; /* 100px at the top and at the bottom */
    margin: -64% 40 65
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8, compared with my render of the official code.

### 1. The box of html

`margin:40%110-20` has three values: `40%`, `110` and `-20`. They go to the top, to both sides and to the bottom.

- The 40% are taken from the width of the canvas: 160px. A percentage in a margin always uses a width, even at the top.
- `110` and `-20` have no unit. CSS Battle pages have no doctype, so they are in quirks mode, where such lengths are read as pixels.

html is then 400 − 2 × 110 = 180px wide. In quirks mode it also fills the height of the page, margins included: 300 − 160 + 20 = 160px. I measured it from (110, 160) to (290, 320). Its last 20px are below the canvas.

Its background is not painted in this box. The background of html goes to the whole canvas, so everything starts purple.

### 2. Two shadows

The `&` is outside any rule. There, it means the root of the page, so html. The two shadows are:

- `0-45vw#3A2568`: 0 across, 45vw = 180px up. No blur, no spread, and its own color. It covers (110, −20) to (290, 140).
- `0-5lh 0 5vw`: 0 across, 5lh up, a blur of 0, a spread of 5vw = 20px. In my Chrome a line is 18px high, so 5lh is 90px. It covers (90, 50) to (310, 250).

The second one has no color, so it takes the color of the text: `9D92C8`.

### 3. What is left of the lavender one

The large lavender shadow loses two pieces:

- The first shadow of a list is painted in front. The purple one covers it from x = 110 to 290, down to y = 140.
- A shadow is never painted under its own box. From (110, 160) downwards, inside html, the canvas shows.

Two bars of 20 × 200px are left, on the sides where the lavender shadow is larger. Between them there is also a band, from y = 140 to y = 160: the purple shadow stops 20px above the box of html.

### 4. The box of body

`margin:-64%40 65` also has three values. This time the percentage uses the width of html, 180px: −64% is −115.2px. body starts at 160 − 115.2 = 44.8, and Chrome paints it from y = 45. It is 180 − 2 × 40 = 100px wide, from x = 150 to x = 250.

In quirks mode, body fills the height of html, margins included: 160 + 115.2 − 65 = 210.2px. It ends at y = 255.

### 5. The arms

body is painted after the shadows of html. Its purple background covers what is behind it: a part of the purple shadow, which changes nothing, and the middle of the band. The band goes from x = 110 to x = 290, and body hides 150 to 250. So an arm of 40 × 20px is left on each side.

Without a background on body, the band goes on between the two discs: 1,748 pixels change.

### 6. One dot per border

`border-block` gives a border to the top and the bottom only. `25vw` is 100px, exactly the width of body. A dot is as wide as the border is thick, so each border has room for one dot: a disc of 100px. In my tests, a border this thick still has only one dot when the box is 199px wide.

The two borders take 200px of the 210.2px, so a gap of 10px is left between the discs. Around the dots, the background of body shows, since it also goes under the border.

The border has no color either. It takes the color of the text, like the lavender shadow.

## Golf notes

- `color` is written once and used by the second shadow and by the border. With `#9D92C8` written in both places and no `color`, the same picture takes 141 characters.
- `color` accepts `9D92C8` without its `#` in quirks mode. With the `#`, the same picture takes 141 characters. `box-shadow` doesn't accept that: with `0-45vw 3A2568` (140 characters too), both shadows are dropped, and 9,600 pixels change. `background` doesn't either: with `background:3A2568` (139 characters), the canvas is white.
- `background` is in the `*` rule, so html and body both get it. Written only in the nested rule (140 characters too), it goes from body to the canvas, and body covers nothing: the band shows between the discs, and 1,748 pixels change.
- `&` is three characters shorter than `html`: 143 characters with the full name. The shadows can't move to the `*` rule: that takes 138 characters, but body gets them too, and 6,600 pixels change.
- The order of the shadows matters. With the lavender one first (140 characters too), nothing trims it, and 7,200 pixels change.
- A minus sign and a `#` can follow a value without a space, and so can a value after a `%`. That is why `40%110-20` has no space at all. With `160 110-20`, the same picture takes 141 characters. With `-115 40 65` on body, it takes 141 characters too.
- `45vw`, `5lh`, `5vw` and `25vw` are each one character shorter than `180px`, `90px`, `20px` and `100px`. A unit is needed in a shadow: with `0-180` (139 characters), both shadows are dropped.
- The `0` between `5lh` and `5vw` is the blur. Without it (138 characters), 5vw becomes the blur: the shadow is fuzzy and no longer larger than html, and 8,600 pixels change.
- `border-block` is longer than `border`, but `border` (134 characters) adds a left and a right side. body becomes 200px wide, each disc becomes a pill, and 16,951 pixels change.
- The `-20` is needed. Without it (137 characters), html is only 149.8px high: the discs touch, the arms are 30px thick, and 3,460 pixels change.
- The end of the code closes everything. With `}}</style>`, the same picture takes 150 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the bars, the arms and the canvas are exactly those of the target. The only differences are on the edges of the discs: 748 pixels are not identical, 514 of them by more than 8, and all are within 2px of the edge of a disc. I get exactly the same picture as the official code with two plain `border-radius:50%` circles of 100px at y = 45 and y = 155, so the discs are at the right place: only the smoothing of their edges differs. The CSS Battle judge gives the code a 100% match.

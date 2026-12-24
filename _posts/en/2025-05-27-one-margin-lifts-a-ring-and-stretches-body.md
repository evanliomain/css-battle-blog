---
title: "One margin lifts a ring and stretches body: a 7 and two rings in 205 characters"
ref: 2025-05-27
permalink: /2025/05/27/one-margin-lifts-a-ring-and-stretches-body/
description: "How a thick border on html, carved by two shadows of body, and two p with the same border draw the 7 and the two rings of the May 27, 2025 CSS Battle target."
target: /assets/targets/2025-05-27.png
target_url: https://cssbattle.dev/play/A3F5ZhYUXzPmVOm4pKkq
colors: ["#5aa4b7", "#ebf6f0"]
player: jrojko
chars: 205
score: 656.69
match: 100
code: |
   <p> <p> <style>&,p{margin:45 40%45 60;background:#5AA4B7;border:solid 7.5ch#EBF6F0;*{margin:-30-310-0-30;border-radius:1.7lh}>*{color:5AA4B7;box-shadow:inset 5lh 0,-63q 32q;*{margin:62 150-272;font:50%/5'
---

The May 27 target shows a large greenish white 7 on a teal background, followed by two rings of the same color, one above the other. The 7 is made of straight edges, except for two round corners under its top bar. Juraj Rojko draws the 7 with a thick border on html, then hides a part of it with two shadows of body. The two rings are two p. One margin, -272px, does two jobs: it lifts the second ring above the first one, and it makes body tall enough to clear the bottom of the frame.

Use **Teaching colors** to see the two shadows, which have the color of the background, and **Wide view** to see how far body goes.

{% include animations/2025-05-27.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                         /* a line of text in body, 18px high */
<p>&nbsp;                      /* the bottom ring, with a line in it */
<p>&nbsp;                      /* the top ring, with a line in it */
<style>
&, p {                         /* html and the two p */
  margin: 45 40%45 60;         /* html: 180 × 210px */
  background: #5AA4B7;
  border: solid 7.5ch#EBF6F0;  /* 60px on html, 30px on p */
  * {                          /* body and the two p */
    margin: -30-310-0-30;      /* for body: 400px wide */
    border-radius: 1.7lh       /* 30.6px on body, 68px on p */
  }
  > * {                        /* body */
    color: 5AA4B7;             /* the color of its shadows */
    box-shadow:
      inset 5lh 0,             /* 90px, inside body */
      -63q 32q;                /* a copy to the left and lower */
    * {                        /* the two p */
      margin: 62 150-272;      /* 100px wide, pulled up */
      font: 50%/5'             /* 8px, lines of 40px */
```

## How it works

### 1. Which rule for which box

The browser adds html, head and body. The `<style>` tag ends up inside the second p. head and style are not displayed, so four boxes are left: html, body, and the two p inside body.

- `&,p` matches html and the two p.
- The first `*`, nested in it, matches everything inside html: body and the two p.
- `>*` matches the children: here, body.
- The last `*` matches what is inside body: the two p.

A p gets three margins, one from each rule that matches it. They have the same weight, so the last one wins: `62 150-272`.

### 2. html is a thick frame

The third value of `margin:45 40%45 60` is the bottom margin. On the right, 40% of 400px is 160px. html is 400 − 60 − 160 = 180px wide. The page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins: 300 − 2 × 45 = 210px.

`ch` is the width of a 0. In my Chrome, it is 8px for html, so `7.5ch` is 60px. What is left in the middle is a hole of 60 × 90px, from (120, 105) to (180, 195). The right side of the frame is already the leg of the 7.

### 3. body leaves the hole

body starts from this hole. Its margins are negative, so they push it out: 30px at the top, 30px on the left, 310px on the right. It is 60 + 30 + 310 = 400px wide, from x = 90 to x = 490. Its top is at y = 75.

It has no border and no background. Only its shadows are painted, over the border of html. Both take the text color of body, `5AA4B7`, which is the color of the canvas.

### 4. Two shadows carve the frame

`inset 5lh 0` is a shadow inside body. `lh` is the height of a line, 18px in my Chrome, so `5lh` is 90px. The shadow covers body from x = 90 to x = 180. The leg starts right there.

The corners of body have a radius of 1.7 × 18 = 30.6px. The shadow is cut by the corner of body at (90, 75), and its other edge has the same round corner at (180, 75). These are the two round corners under the bar of the 7.

`-63q 32q` is a copy of body, 59.5px to the left and 30.2px lower. A shadow like this one is only painted outside its box. It covers the left side of the frame, from x = 60 to x = 90, and it starts at y = 105.2. What stays above it is the short left end of the bar.

### 5. A ring from the same border

`font:50%/5'` gives p a font of 8px, with lines of 5 × 8 = 40px. The font name is an empty string that is never closed. At this size, `ch` is 4px, and the same `7.5ch` is only 30px.

p is 400 − 2 × 150 = 100px wide. Inside its borders, 40px are left. For the height, it needs some text: that is what the no-break space (U+00A0) after `<p>` is for. The browser does not drop it, as it does with a plain space, and it opens a line of 40px. p is 30 + 40 + 30 = 100px high too.

`lh` follows the font as well: `1.7lh` is 68px here. That is more than half of the box, so p is a circle.

### 6. Three no-break spaces

Each of the three opens a line that nobody sees. I took them out one at a time:

| removed | what happens | pixels that change |
| --- | --- | --- |
| before the first `<p>` | body starts at y = 137, the rings go up by 18px | 16,664 |
| after the first `<p>` | the bottom ring is 60px high, the top one goes up by 40px | 14,646 |
| after the second `<p>` | the top ring is 60px high | 5,046 |

The first one is a line of 18px at the top of body. The first p comes 62px lower: 75 + 18 + 62 = 155. Without this line, nothing separates the top of body from the first p. Their margins merge, and body goes down. With a plain space in place of the first or the second one, the picture is the same as without it.

### 7. A margin of -272px, used twice

Between the two p, the bottom margin of the first one and the top margin of the second one merge. With a negative and a positive margin, they add up: 62 − 272 = -210px. The first p ends at y = 255, so the second p starts at 255 − 210 = 45, above the first one.

The second p also has a bottom margin of -272px. Nothing comes after it in body, so this margin goes through the bottom of body and becomes its own. In quirks mode, body fills html minus its margins. It would be 90 + 30 = 120px high. The -272px make it 120 + 272 = 392px high, down to y = 467.

The two shadows grow with body, and they hide the bottom of the frame. To check it, I closed the tags and put a line of text after the two p, to keep the margin inside. body is then 120px high, and a white bar stays at the bottom of the 7: 5,959 pixels change.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| bar of the 7 | 60 to 240 | 45 to 75 | 180 × 30px |
| left end of the bar | 60 to 90 | 45 to 105 | 30 × 60px |
| leg of the 7 | 180 to 240 | 45 to 255 | 60 × 210px |
| rings | 240 to 340 | 45 to 145, 155 to 255 | 100 × 100px |
| holes of the rings | 270 to 310 | 75 to 115, 185 to 225 | 40 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border in `ch` gives two thicknesses. With `60px` and a `border-width:30` for the p, the same picture takes 220 characters. With `60px` alone (204 characters), the p have no hole left, and 17,778 pixels change.
- The font of p sets the border, the radius and the line at once. Without it (193 characters), 17,302 pixels change.
- `1.7lh` also depends on the font. With `30px` (204 characters), the p are squares with round corners, with a square hole, and 4,289 pixels change.
- `color` is written once for the two shadows. With `#5AA4B7` in each shadow and no `color`, the same picture takes 206 characters.
- `color:5AA4B7` has no `#`: quirks mode accepts it. With the `#`, the same picture takes 206 characters. The border and the background keep theirs, because this only works for some properties, not for the shorthands.
- `5lh` is one character shorter than `90px`, for the same picture.
- `-63q 32q` is two characters shorter than `-60px 30px`. The two do not give quite the same picture: 258 pixels change.
- The rules are nested. Written side by side, with `* *{`, `&,p{`, `&>*{` and `p{`, the same picture takes 208 characters.
- The margins have no unit. This also lets each minus sign act as a separator. With `px`, the spaces have to come back, and the same picture takes 226 characters.
- No space where it can be avoided: before a minus sign, after `%`, before `#`. With these six spaces, the same picture takes 211 characters.
- Nothing is closed at the end, not even the quote. With `'}}}</style>` added, the same picture takes 217 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,355 pixels differ from the target. 988 are on the edges of the rings and 125 on the two round corners of the 7, all less than 1px away from the curve. 30 are in the row under the left end of the bar, because the outer shadow starts at 105.2 and not at 105. The last 212 are along the edge of this shadow, on the background: they differ by a single color level out of 255.

If you copy the code, check that the three no-break spaces are still there. The page must also have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 92,135 pixels change. Adding the `px` and the `#` is not enough: html and body no longer fill the height, body is only 70px high, and 7,279 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "The disc does not fit in its tile: a nearly empty battery in 173 characters"
ref: 2025-07-21
permalink: /2025/07/21/the-disc-does-not-fit-in-its-tile/
description: "How a disc cut by the edge of its background tile and three shadows of body draw the battery of the July 21, 2025 CSS Battle target."
target: /assets/targets/2025-07-21.png
target_url: https://cssbattle.dev/play/SYYHh3iEq1fLX3reqRCU
colors: ["#bbbbbb", "#423f36", "#ec2f28"]
player: saschaadams
chars: 173
score: 676.91
match: 100
code: |
  <style>&{background:radial-gradient(1q at 50%323q,#BBB 27q,#423F36)0 53q;*{margin:80 160;border-radius:11q;box-shadow:0 0 0 11q#423F36,0 0 0 21q#BBB,inset 0-7ch 0-2lh#EC2F28
---

The July 21 target shows a nearly empty battery on a dark gray background: a rounded light gray outline, a rounded cap above it, and a low red bar at the bottom. Sascha Adams draws the cap with the background of html: a disc set so low that the edge of its tile cuts it. The three shadows of body make everything else.

Use **Teaching colors** to tell the three shadows apart, and **Wide view** to see the second piece of disc, below the canvas.

{% include animations/2025-07-21.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                                       /* html */
  background:
    radial-gradient(
      1q at 50%323q,                      /* center at y = 305.20px, in a 300px tile */
      #BBB 27q,#423F36)                   /* a disc with a radius of 25.51px */
    0 53q;                                /* everything moves down by 50.08px */
  * {                                     /* body */
    margin: 80 160;                       /* 80 × 140px */
    border-radius: 11q;                   /* 10.39px */
    box-shadow:
      0 0 0 11q#423F36,                   /* on top: dark, 10.39px around body */
      0 0 0 21q#BBB,                      /* below: light, 19.84px around body */
      inset 0-7ch 0-2lh#EC2F28            /* inside body: the red bar */
```

## How it works

### 1. A disc that is too low

Outside any other rule, `&` matches html. The page has no doctype, so it is in quirks mode, and html fills the canvas. Its background is a tile of 400 × 300px.

The gradient has a radius of `1q`, but its first color stops at `27q`. The second one can't come before the first, so the change is sharp: a light gray disc on dark gray. 1Q is 0.945px, so the radius is 25.51px.

The center is at `323q`, or 305.20px. That is 5.20px below the edge of the tile, which is only 300px high. The tile cuts the disc there: the upper piece is left, 20.31px high, a little less than half of the disc.

### 2. The tile above brings the cap

`0 53q` moves the background down by 50.08px. A background repeats by default, so the tile above comes in through the top of the canvas. Its lower edge is at y = 50.08, and its piece of disc sits right on it, from y = 29.76 to y = 50.08. This is the cap of the battery.

The other half is not hidden by a shape: it was never painted. The next tile starts right there, with its dark gray. That one has a piece of disc too, but it starts at y = 329.76, below the canvas.

### 3. Two shadows for the outline

The `*` inside `&` matches body. Its margins leave 400 − 2 × 160 = 80px in width and 300 − 2 × 80 = 140px in height. It goes from x = 160 to 240 and from y = 80 to 220. It has no background.

The first two shadows have no offset and no blur, only a fourth length, which makes them grow on every side:

| shadow | color | sticks out by | x | y |
| --- | --- | --- | --- | --- |
| first | dark gray | 10.39px | 149.61 to 250.39 | 69.61 to 230.39 |
| second | light gray | 19.84px | 140.16 to 259.84 | 60.16 to 239.84 |

The first shadow of a list is painted on top. So the dark one covers the inside of the light one, and an outline of 9.45px is left. An outer shadow is never painted under its own box: inside body, you see the background of html.

### 4. One shadow for the red bar

With `inset`, the shadow is painted inside the box, around a hole. The hole starts with the shape of body. In my Chrome, `7ch` is 56px and `2lh` is 36px.

- `-7ch` moves the hole up by 56px. Red appears at the bottom, from y = 164 to y = 220. The hole has round corners, so red also climbs in a spike along each side of body.
- `-2lh` is the fourth length. In an inner shadow, a negative value makes the hole bigger: 36px more on every side. It becomes 152 × 212px, from x = 124 to 276 and from y = -12 to 200.

The lower edge of the hole is now at y = 200, so the bar is 20px high. The round corners of the hole are now out of the box, so the top of the bar is straight. Its two bottom corners are those of body.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| cap | 175 to 224 | 30 to 50 |
| outline, outside | 140 to 260 | 60 to 240 |
| outline, inside | 150 to 250 | 70 to 230 |
| red bar | 160 to 240 | 200 to 220 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The edge of the tile cuts the disc for free. With a whole disc in place, `50%59q` and no `0 53q` (167 characters), its lower part shows between the cap and the outline, plus a thin strip inside body: 616 pixels change.
- Without the shift (168 characters), the piece of disc stays at the bottom of the canvas, and 1,562 pixels change.
- `1q` makes a circle without the word. It also puts the second color before the first, so that one needs no position. With `circle at` and `#423F36 0`, the same picture takes 179 characters.
- The order of the shadows matters. With the light one first (173 characters too), it hides the dark one: the outline becomes twice as thick, and 5,050 pixels change.
- Without the `-2lh` (167 characters), the red bar is 56px high with its two spikes, and 2,948 pixels change.
- `7ch` is one character shorter than `56px`, and `2lh` one shorter than `36px`. Each of these gives the same picture in 174 characters.
- One `border-radius` rounds everything: the two outer shadows and the red bar follow the corners of body. Without it (155 characters), 2,090 pixels change.
- The lengths in `q` are each one character shorter than in px. With `25px`, `305px`, `50px`, `10px` twice and `20px` (179 characters), 1,360 pixels change, on the edges of the cap and of the outline.
- The minus signs, the `#` and some numbers stick to what comes before them. With a space in each of those seven places, the same picture takes 180 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 177 characters.
- The rules are nested. Side by side, with `&{` and `* *{`, the same picture takes 175 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 183 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: the red is `#ec2f29` instead of `#ec2f28`. In my Chrome (version 159 when this was written), 10,643 pixels differ, but only 1,668 of them by more than 10 levels out of 255.

Some of that comes from the edges in `q`, which don't fall on whole pixels. With the px values above, 924 pixels are still more than 10 levels away.

I also see a very thin line along the four rounded corners of body: 68 pixels, off by 33 levels at most. It goes away without the light gray shadow.

The page must have no doctype. With one, the margins without a unit are ignored, body is 0px high, and 11,746 pixels change. Adding `px` is not enough: body is still 0px high, and 7,940 pixels change. With `height:140px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

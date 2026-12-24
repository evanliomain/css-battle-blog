---
title: "Everything is drawn twice, once out of sight: two blue rectangles in 128 characters"
ref: 2025-07-17
permalink: /2025/07/17/everything-is-drawn-twice/
description: "How one list of six shadows on body draws two light blue rectangles and two white L shapes, and why the same list on html stays out of sight, in the July 17, 2025 CSS Battle target."
target: /assets/targets/2025-07-17.png
target_url: https://cssbattle.dev/play/zm1omIB70COQnFWceuh8
colors: ["#6592cf", "#fff", "#243d83"]
player: h_blierzt
chars: 128
score: 718.1
match: 100
code: |
  <stylE>*{margin:60 85 30 65;color:243D83;box-shadow:inset 2in 0#6592CF,-64q -64q,64q 64q,0 0 0 3vw#fff,5ch -64q#6592CF,0 0 0 9in
---

The July 17 target shows two light blue rectangles on a navy blue background. They have the same size and overlap diagonally. A white L goes around the bottom left corner of the front one, and another white L goes around its top right corner, on top of the back one. H_Bliertz draws all of it with six shadows on body, background included. The rule also applies to html, which paints a bigger version of the same drawing, but the last shadow of body covers it.

Use **Teaching colors** to tell the navy shadows apart from the background.

{% include animations/2025-07-17.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                          /* html, and body inside it */
  margin: 60 85 30 65;       /* html: 250 × 210px, body: 100 × 120px */
  color: 243D83;             /* navy, for the shadows without a color */
  box-shadow:
    inset 2in 0#6592CF,      /* 192px wide: fills body */
    -64q -64q,               /* navy, cuts the top left of the white frame */
    64q 64q,                 /* navy, cuts its bottom right */
    0 0 0 3vw#fff,           /* white frame, 12px thick */
    5ch -64q#6592CF,         /* the back rectangle */
    0 0 0 9in                /* navy, 864px all around: the background */
```

## How it works

### 1. The margins add up

`*` matches every element. Here, two of them have a box on screen: html and body. They get the same margins, and body is inside html, so its position is the sum of the two:

- left: 65 + 65 = 130px;
- top: 60 + 60 = 120px;
- right: 85 + 85 = 170px;
- bottom: 30 + 30 = 60px.

The page has no doctype, so it is in quirks mode. There, margins without a unit are pixels, and html and body fill the height they are given, minus their margins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 65 to 315 | 60 to 270 | 250 × 210px |
| body | 130 to 230 | 120 to 240 | 100 × 120px |

### 2. The front rectangle is an inset shadow

`inset 2in 0` moves the inner shadow 2in to the right, so it paints a strip along the left edge of the box. The strip can be up to 192px wide. body is only 100px wide, so it is filled from side to side.

### 3. Two navy copies cut the white frame

`0 0 0 3vw#fff` has no offset and no blur, only a spread: 3% of 400px, which is 12px. It makes a white frame all around body.

`-64q -64q` and `64q 64q` are two copies of body, one moved up and left, the other down and right. A q is a quarter of a millimeter, so 64q is 16mm, or 60.47px. These two shadows have no color of their own, so they take `color`, the navy blue. `243D83` has no `#`: quirks mode accepts it.

The first shadow of a list is painted on top. The two navy copies come before the white frame, so they hide its top left corner and its bottom right corner. Two L shapes are left, at the other two corners.

An outer shadow is never painted under its own box, so the navy copies do not touch the front rectangle.

### 4. The back rectangle goes under the frame

`5ch -64q#6592CF` is one more copy of body, in light blue. `5ch` is five times the width of a 0: 40px in my Chrome. The copy goes 40px to the right and 60.47px up. It comes after the white frame in the list, so the top right L stays visible on top of it.

### 5. The background hides the drawing of html

`0 0 0 9in` is the last shadow, so the lowest one. It spreads 864px on each side of body and covers the whole canvas, in navy.

html has the same six shadows. Its box is bigger, so its rectangles are bigger too. But body is painted after html: its last shadow covers everything outside body, and its inset shadow covers the inside. When I color the six shadows of html red, no pixel changes. When I remove those of body instead, the version of html shows up, and 52,075 pixels change.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| front rectangle | 130 to 230 | 120 to 240 | 100 × 120px |
| back rectangle | 170 to 270 | 60 to 180 | 100 × 120px |
| bottom left L | 118 to 190 | 180 to 252 | 72 × 72px, 12px thick |
| top right L | 170 to 242 | 108 to 180 | 72 × 72px, 12px thick |

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code. "The same picture" means that no pixel changes at all.

- `*` splits the margins between two boxes, and `60 85 30 65` only has two-digit numbers. For html alone, with `&{margin:30%170 60 130`, the same picture takes 130 characters.
- `color:243D83;` is 13 characters and serves three shadows. With `#243D83` on each of the three instead, the same picture takes 136 characters. With no color at all, the three shadows turn black, and 98,044 pixels change.
- No `#` in `color`. With it, the same picture takes 129 characters.
- `64q` is 3 characters, `60px` is 4, and it is there five times. With `60px`, the code takes 133 characters. The copies move by less than half a pixel, and 176 pixels change.
- `3vw` instead of `12px`, and `5ch` instead of `40px`: one character less each time. With either of the two longer values, the same picture takes 129 characters.
- The order matters. With the white frame before the two navy copies, it stays whole, and 2,688 pixels change. With the back rectangle before the frame, the top right L disappears, and 1,584 pixels change. With `0 0 0 9in` right after the inset shadow, it covers the other four, and 10,132 pixels change.
- The spread has to reach the right edge of the canvas, 170px from body. `9in` goes well past it. With `1in`, 96px, the version of html shows around it, and 5,237 pixels change.
- The inset shadow has to be at least 100px wide. With `1in`, a strip of 4px stays white on the right of the front rectangle: 480 pixels.
- No space before a `#`. With a space before each of the three, the same picture takes 131 characters.
- The margins have no unit. With `px`, the same picture takes 136 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 137 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are where the target has them, but 1,394 pixels differ by more than 8 levels. They are all within 5px of the edge of a shape. The colors of the target image waver there, while mine are flat. The target's navy is also slightly different: `#253d83` in the corner of the image, where the code says `#243D83`.

A few of these pixels come from the 64q. The target puts the top of the back rectangle at y = 60. Mine starts 0.47px higher, so the row y = 59 is a mix of the two blues, over 100 pixels. With `60px` in place of `64q`, that row has only 4 pixels that differ, and the total goes down to 1,259.

The page must not have a doctype. With one, the unitless margins and the color without `#` are ignored, and the whole picture changes. Adding `px` and `#` is not enough: body no longer fills the height, its box is 0px high, and 21,880 pixels change. The CSS Battle judge gives the official code a 100% match.

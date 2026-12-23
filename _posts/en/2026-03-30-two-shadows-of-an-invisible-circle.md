---
title: "Two shadows of an invisible circle: a disc and a ring in 108 characters"
ref: 2026-03-30
permalink: /2026/03/30/two-shadows-of-an-invisible-circle/
description: "How an empty round body and two box-shadows draw the March 30, 2026 CSS Battle target, a yellow disc and a yellow ring, with a single tag."
target: /assets/targets/2026-03-30.png
target_url: https://cssbattle.dev/play/vqqk75ZbiQahqD74v7Cb
colors: ["#71366c", "#eddf5a"]
player: emohdaziz
chars: 108
score: 742.9
match: 100
code: |
  <body bgcolor=71366c text=EDDF5A style=border-radius:2in;margin:105+70+105+240;box-shadow:-45mm+0,0+0+0+5ch>
---

The March 30 target is a yellow disc and a bigger yellow ring, side by side on a purple background. Mohamed Ali draws both with a single `<body>` tag. body is an empty circle, and it stays invisible. Its first shadow is the disc, its second one is the ring. The hole of the ring is body itself.

Use **Teaching colors** to tell the two shadows apart.

{% include animations/2026-03-30.html lang=page.lang %}

## The code, spaced out

```css
<body
  bgcolor=71366c               /* background #71366c: it paints the whole canvas */
  text=EDDF5A                  /* text color #eddf5a: both shadows use it */
  style=
    border-radius: 2in;        /* 192px, drawn as 45px: a circle */
    margin: 105 +70 +105 +240; /* body is 90 × 90, at (240, 105) */
    box-shadow:
      -45mm +0,                /* 170.08px to the left: the disc */
      0 +0 +0 +5ch             /* 40px bigger on every side: the ring */
>
```

## How it works

### 1. One tag, three attributes

`bgcolor` and `text` are old HTML attributes. The first sets the background of body, the second sets its text color. They have their own way to read a color: six hex digits are enough, with no `#`, in upper or lower case.

html has no background here, so the one of body is painted on the whole canvas: that is the purple.

The third attribute, `style`, holds the CSS. Its value has no quotes, so it ends at the first space or at the `>`. The CSS can't contain any space.

### 2. The + signs

A CSS number can start with a sign: `+70` is just 70. The sign also ends the number before it. `105+70+105+240` is read as four numbers, and `-45mm+0` as two values. Each `+` does the job of a space.

### 3. A 90 × 90 box

The four margins go clockwise: 105 at the top, 70 on the right, 105 at the bottom, 240 on the left. CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px in `margin`.

body is 400 − 240 − 70 = 90px wide. It is empty, but in quirks mode it fills the height of the page, minus its margins: 300 − 105 − 105 = 90px. It is a square, at (240, 105).

I checked with `<!doctype html>` in front. The margins are dropped, and body is 384px wide and 0px high.

### 4. From square to circle

`2in` is 192px. Two corners of 192px need 384px, and the side is only 90px. Chrome shrinks them all to the same scale, down to 45px: half of the side. body is now a circle.

It is still invisible: it is empty, and its background went to the canvas.

### 5. First shadow: the disc

A `box-shadow` is a copy of the box, with the same round corners. `-45mm+0` moves it to the left and not down. 45mm is 45 × 96 / 25.4 = 170.08px, so the copy goes from x = 69.92 to 159.92.

The shadow names no color, so it takes the text color: the yellow of `text`.

### 6. Second shadow: the ring

`0+0+0+5ch` is four values: no move to the side, no move down, no blur, and a spread of `5ch`. `ch` is the width of a "0". In the default 16px font, it is 8px in my Chrome: the spread is 40px.

The copy grows by 40px on every side: 90 + 2 × 40 = 170px, from (200, 65) to (370, 235). Its corners grow too, from 45 to 85px, so it stays a circle.

### 7. The hole

A shadow is never painted under its own box. The box of body is a 90px circle, right in the middle of the big copy: what is left is a ring 40px thick.

Through the hole, the canvas shows. I checked with a blue background on html and a transparent body: the hole is blue, like the rest of the canvas.

The disc has no hole. It is moved by 170.08px, and body is only 90px wide: they don't overlap.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One tag is enough. With the same CSS in a `<style>`, on `*+*` and with both colors in it, the same picture takes 111 characters.
- The `+` signs save the quotes. With spaces and a pair of quotes, the same picture takes 110 characters.
- `bgcolor=71366c` saves 4 characters on `background:#71366c` in the style, which gives the same picture in 112.
- `text=EDDF5A` colors both shadows. With `color:EDDF5A` in the style, the same picture takes 109 characters. With `#EDDF5A` in each shadow and no `text`, it takes 110.
- The attributes need no `#`: each one would add a character, for the same picture.
- The last digit of the yellow counts. With `EDDF5` (107 characters), the parser adds a 0 at the end: the yellow becomes #eddf50, and 22,294 pixels change.
- The hole costs nothing: no border, no extra disc.
- `2in` is any radius that is big enough. `45px` gives the same picture in 109 characters. A plain `45` (107 characters) is invalid, even in quirks mode: the two shapes are square, and 10,383 pixels change.
- `-45mm` is one character shorter than `-170px`. With `-170px` (109 characters), the disc moves by 0.08px, and 102 pixels change on its edge.
- `5ch` is one character shorter than `40px`, which gives the same picture in 109.
- The shadows need their units. With `-170` (107 characters), the whole `box-shadow` is invalid: both shapes are gone, and 23,177 pixels change.
- The three zeros of the ring are needed. With `0+0+5ch` (106 characters), `5ch` is the blur: the ring becomes a soft glow, and 16,672 pixels change.
- The margins need no unit. With px on all of them, the same picture takes 116 characters.
- The four margins are needed. Without `+240` (104 characters), the left margin copies the right one, 70px. body is 260px wide, and 31,531 pixels change.
- The last `>` is needed. Without it (107 characters), the tag never ends, and the canvas stays white.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target, in the same places. Only the smoothing of the curves is different: 1,013 pixels differ from the target by more than 8 in one channel, all of them less than 1px away from the circles. The CSS Battle judge gives the official code a 100% match.

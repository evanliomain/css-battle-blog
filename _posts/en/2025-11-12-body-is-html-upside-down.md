---
title: "body is html upside down: a bar, two columns and four squares in 147 characters"
ref: 2025-11-12
permalink: /2025/11/12/body-is-html-upside-down/
description: "How two invisible squares with the same four shadows, one of them turned by scale:-1, draw the November 12, 2025 CSS Battle target."
target: /assets/targets/2025-11-12.png
target_url: https://cssbattle.dev/play/fBpKM6PKNpl0aUjyeWK3
colors: ["#bde4c1", "#9f6766"]
player: ludvig
chars: 147
score: 698.53
match: 100
code: |
   <STYLE>*{margin:4%102 46%198;background:#BDE4C1;color:9F6766;box-shadow:5ch 0,0 72q,32mm -37q 0-37q,32mm 37q 0-37q;*{margin:168 96-168-96;scale:-1
---

The November 12 target shows pinkish brown blocks on a pale green background: a horizontal bar in the center, a column and two small squares at the top right, and the same at the bottom left. Turn the picture by half a turn, and it is the same. Ludvig uses html and body as two invisible squares. Both have the same four shadows, and `scale:-1` turns body upside down.

The code starts with a character you cannot see: a no-break space (U+00A0). It counts as one of the 147 characters, and step 7 shows what it is for. Use **Teaching colors** to see which shadows come from html and which from body.

{% include animations/2025-11-12.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<STYLE>                 /* a real no-break space: 1 character */
* {                           /* html, and body too */
  margin: 4% 102 46% 198;     /* html: 100 × 100px */
  background: #BDE4C1;        /* the canvas */
  color: 9F6766;              /* the color of the shadows */
  box-shadow:
    5ch 0,                    /* the column */
    0 72q,                    /* half of the bar */
    32mm -37q 0 -37q,         /* a small square, at the top */
    32mm 37q 0 -37q;          /* a small square, at the bottom */
  * {                         /* body */
    margin: 168 96 -168 -96;  /* 100 × 100px too, lower left */
    scale: -1                 /* half a turn, with its shadows */
```

## How it works

### 1. Two squares of 100px

There is no doctype, so the page is in quirks mode: a margin without a unit is read in px, and html fills the height of the window, minus its margins.

The percentages of a margin are taken from the width, even at the top and at the bottom. `4%` is 16px and `46%` is 184px, out of 400px. So html is 400 − 198 − 102 = 100px wide and 300 − 16 − 184 = 100px high.

Its background goes to the whole canvas. The square itself does not show.

### 2. A column and half of the bar

The shadows have no color, so they take the text color, `9F6766`. In quirks mode, `color` accepts a hex color without its `#`. There is no blur.

- `5ch 0`: `5ch` is five times the width of a 0, 40px in my Chrome. The shadow is a copy of html, 40px further right.
- `0 72q`: `q` is a quarter of a millimeter, so `72q` is 68.03px. This copy is 68.03px lower.

A shadow is never painted under its own box. Only the part that sticks out shows: a column of 40 × 100px on the right, and a strip of 100 × 68px below.

### 3. Two small squares

The last two shadows have a fourth value, the spread. `-37q` takes 34.96px off every side, and 100 − 2 × 34.96 = 30.08px are left.

`32mm` is 120.94px, to the right. Then `-37q` moves one shadow up by 34.96px, and `37q` moves the other one down by 34.96px. That is the same length as the spread. So the top square lines up with the top of html, and the other one with its bottom.

### 4. The same box for body

The second `*` is inside the first one: it matches what is inside html, so body. head and style match too, but they are not displayed.

body keeps the background, the color and the shadows. It gets new margins and `scale:-1`. The margins go in pairs: 96 and -96 on the sides, 168 and -168 at the top and at the bottom. Each pair adds up to 0, so body keeps the size of html, 100 × 100px. It only moves, 96px to the left and 168px down:

| | x | y |
| --- | --- | --- |
| html | 198 to 298 | 16 to 116 |
| body | 102 to 202 | 184 to 284 |

### 5. Half a turn

`scale:-1` flips body from left to right and from top to bottom. That is half a turn around its center, (152, 234). The square stays in the same place, but its shadows change sides: right becomes left, and down becomes up.

html is not flipped. `scale` is only in the inner rule, so body is flipped once.

On the target, I measure:

| | x | y | size | drawn by |
| --- | --- | --- | --- | --- |
| column, top right | 298 to 338 | 16 to 116 | 40 × 100px | html |
| squares, top right | 354 to 384 | 16 to 46, 86 to 116 | 30 × 30px each | html |
| bar, right part | 198 to 298 | 116 to 184 | 100 × 68px | html |
| bar, left part | 102 to 202 | 116 to 184 | 100 × 68px | body |
| column, bottom left | 62 to 102 | 184 to 284 | 40 × 100px | body |
| squares, bottom left | 16 to 46 | 184 to 214, 254 to 284 | 30 × 30px each | body |

The two parts of the bar overlap by 4px, from x = 198 to x = 202. They have the same color, so I see one bar of 196 × 68px.

The square of body has a background too, in the color of the canvas. It covers no part of the shapes.

### 6. The invisible character

For the HTML parser, a no-break space is not white space. It opens body, and the style tag ends up in body as well. The space makes a line of text, 18px high in my Chrome, and there is nothing to see on it.

Without it, the style tag goes to head and body is empty. body keeps its place and its size, but html becomes 268px high in my Chrome. That is 168px too many, the top margin of body. With a top margin of 100, I measure 100px too many.

All the shadows of html stretch with it. The column goes down to y = 284, and the two small squares become two strips that overlap.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The no-break space costs one character. Without it (146 characters), 21,452 pixels change. A plain space (147 characters) is dropped by the parser, and the same 21,452 pixels change. A letter `a` (147 characters) also makes a line, but it shows: 49 pixels change.
- `scale:-1` avoids a second list of shadows. With `box-shadow:-5ch 0,0-72q,-32mm 37q 0-37q,-32mm -37q 0-37q` in its place, the code takes 195 characters, and 278 pixels change by a single level out of 255.
- `scale:-1` is shorter than `rotate:180deg`, which gives the same picture in 152 characters.
- It has to be in the inner rule. In the outer one (147 characters too), html is flipped as well and body is flipped twice: 34,384 pixels change.
- The shadows share the text color. With `#9F6766` written in each of them, and no `color`, the same picture takes 162 characters.
- `9F6766` saves the `#`. With it, the same picture takes 148 characters. The background keeps its own: with `BDE4C1` (146 characters), the `background` line is invalid, the canvas is white, and 95,192 pixels change.
- `4%102 46%198` needs no space after the `%`. With `16 102 184 198`, the same picture takes 149 characters.
- A minus sign can follow a number directly, as in `96-168-96` and `0-37q`. With the spaces written there and after each `%`, the same picture takes 153 characters.
- The space in `32mm -37q` is needed. Without it (146 characters), `mm-37q` reads as one unit, the whole list is invalid, and all the shapes are gone: 25,368 pixels change.
- `q` and `mm` are shorter than `px` here. With `68px`, `121px` and `35px`, and `40px` in place of `5ch`, the code takes 155 characters. The edges then fall on whole pixels, and 560 pixels change.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 149 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 157 characters.

## If you try it at home

Copy the first character too. If it is lost, or replaced by a plain space, html is 268px high.

In my Chrome (version 159 when this was written), 560 pixels differ from the target, by 12 levels out of 255 at most. They are all on the edges of the shapes, because `72q`, `32mm` and `37q` do not fall on whole pixels. With the px values above, no pixel differs.

The page must have no doctype. With one, the margins and the color are ignored, and 37,554 pixels change. With `px` and the `#` added, 24,028 pixels still change: html and body no longer fill the height, and they are only 18px high. With `height:100px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

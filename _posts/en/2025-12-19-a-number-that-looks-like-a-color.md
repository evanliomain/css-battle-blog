---
title: "A number that looks like a color: two nested corners in 149 characters"
ref: 2025-12-19
permalink: /2025/12/19/a-number-that-looks-like-a-color/
description: "How three shadows shared by html and body, and a color one level away from the background, draw the December 19, 2025 CSS Battle target."
target: /assets/targets/2025-12-19.png
target_url: https://cssbattle.dev/play/PGbERCTxzKMLkBImphKz
colors: ["#7e6293", "#7f6293", "#e8ba79"]
player: h_blierzt
chars: 149
score: 696.67
match: 100
code: |
   <stylE>*{margin:35;color:7F6293;box-shadow:-5vw 5vw 0 5ch inset#E8BA79,37q -217q 0 5vh,323q -37q 0 5vh;*{background:#7E6293;margin:90 90 0 0;font:0'
---

The December 19 target shows thin sand-colored bars on a purple background: a large frame whose left and bottom bars stick out, a smaller corner inside it, and a small square at the top right. H_Bliertz draws everything with one list of three shadows, shared by html and body. The first one makes the bars. The two others have almost the color of the background, and hide what is too much.

Use **Teaching colors** to see these two shadows, and **Wide view** to see how far they go.

{% include animations/2025-12-19.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<stylE>                       /* a real no-break space: 1 character */
* {                                 /* html and body */
  margin: 35;                       /* html: 330 × 230px */
  color: 7F6293;                    /* the color of the last two shadows */
  box-shadow:
    -5vw 5vw 0 5ch inset#E8BA79,    /* the sand-colored bars */
    37q -217q 0 5vh,                /* hides the top */
    323q -37q 0 5vh;                /* hides the right */
  * {                               /* body */
    background: #7E6293;            /* the canvas */
    margin: 90 90 0 0;              /* body: 240 × 140px */
    font: 0'                        /* 5ch is 0 in body */
```

## How it works

### 1. Two boxes

There is no doctype, so the page is in quirks mode: a margin without a unit is read in px.

The first `*` matches html and body. The style tag is not displayed, and neither is head. The nested `*` needs a parent, so of these two boxes it only matches body, and its margin replaces the one of 35.

| | x | y | size |
| --- | --- | --- | --- |
| html | 35 to 365 | 35 to 265 | 330 × 230px |
| body | 35 to 275 | 125 to 265 | 240 × 140px |

No height is written. In quirks mode, html and body fill the height they are given, minus their margins: 300 − 70 = 230px, then 230 − 90 = 140px.

### 2. What the no-break space does

A no-break space is not white space for the HTML parser. It opens body and stays there as text, and `<stylE>` lands in body too (HTML ignores the case of tag names).

Without it, body is empty. In my Chrome, html then becomes 320px tall instead of 230px: 90px more, as much as the top margin of body. Its bottom bar leaves the canvas.

The text has a size of 0, so it takes no room and does not show.

### 3. An off-center frame in html

`inset` paints the shadow inside the box, around a hole. The spread of `5ch` sets the thickness: html has the default font size, 16px, and there `5ch` is 40px.

Then the offset moves the hole by -20px and 20px, since `5vw` is 20px. The frame is no longer even:

- on the left and at the bottom, 40 − 20 = 20px;
- at the top and on the right, 40 + 20 = 60px.

### 4. The same shadow in body

`font:0'` sets the font size of body to 0. `ch` depends on the font, so `5ch` is 0 there. Only the offset is left: a 20px bar at the top, a 20px bar on the right, and nothing on the two other sides. That is the small corner.

html has no background, so the one of body goes to the whole canvas and is not painted in the box of body. This matters: the left and bottom bars of html run through that box. If I give html a background of its own, body paints its background over them, and 6,400 pixels change.

### 5. Two shadows that hide

The frame of html is 60px thick at the top and on the right, but the target only has bars of 20px. The last two shadows of body cover the rest. They have the size of body plus `5vh`, 15px, on each side: 270 × 170px.

| | offset | x | y |
| --- | --- | --- | --- |
| second shadow | 34.96px, −205.04px | 54.96 to 324.96 | −95.04 to 74.96 |
| third shadow | 305.20px, −34.96px | 325.20 to 595.20 | 75.04 to 245.04 |

body is painted after html, so its shadows go over the frame of html. The second one starts 20px from the left edge, which leaves the vertical bar, and stops 20px above the hole. The third one leaves 20px on the right of the hole. The two almost touch at one corner, near (325, 75). Between them, a square of 40 × 40px stays visible: it is a piece of the frame too.

html has the same two shadows, 360 × 260px each. But an outer shadow is not painted under its own box, so they hide nothing of the frame. They only fall on the background.

### 6. A number or a color

The last two shadows have no color, so they take the text color. It should be the one of the background, `#7E6293`. In quirks mode, `color` accepts a hex color without its `#`. But `7E6293` also reads as a number in scientific notation: 7 × 10 to the power of 6293. My Chrome refuses it as a color, and the two shadows turn black.

`7F6293` does not read as such a number. It is a color, one level of red away from the background.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| left bar | 35 to 55 | 35 to 265 | 20 × 230px |
| top bar | 35 to 325 | 75 to 95 | 290 × 20px |
| right bar | 305 to 325 | 75 to 265 | 20 × 190px |
| bottom bar | 35 to 365 | 245 to 265 | 330 × 20px |
| square | 325 to 365 | 35 to 75 | 40 × 40px |
| small corner, top | 35 to 275 | 125 to 145 | 240 × 20px |
| small corner, right | 255 to 275 | 125 to 265 | 20 × 140px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `7F6293` saves the `#`. With `#7F6293`, the same picture takes 150 characters. With `7E6293` (149 characters), the shadows are black, and 37,175 pixels change.
- The two shadows share the text color. With `#7E6293` written in each of them, and no `color`, the code takes 150 characters.
- The background keeps its `#`: the `background` shorthand does not accept a color without it. With `7F6293` there (148 characters), the background is white, and 55,775 pixels change.
- `5ch` is 40px on html and 0 in body. With `40px` (150 characters), body gets a thick frame too, and 10,400 pixels change.
- `font:0'` opens a string that the end of the file closes: an empty font name is enough. `font:0` alone (148 characters) is not valid, and the same 10,400 pixels change. With `font:0 a`, the same picture takes 150 characters, and with `font-size:0`, 153.
- The no-break space costs one character. Without it (148 characters), 9,360 pixels change. A plain space (149 characters) is dropped by the parser, and the same 9,360 pixels change. A letter `a` (149 characters) gives the same picture: at size 0, it does not show.
- `5vw` is one character shorter than `20px`. With `-20px 20px`, the same picture takes 151 characters. With `15px` in place of the two `5vh`, it also takes 151.
- `q` is a quarter of a millimeter, 0.945px. With `35px -205px` and `305px -35px`, the code takes 153 characters. The edges then fall on whole pixels, and 703 pixels change, by 24 levels at most.
- The margin of body needs its four values. With `90 90 0` (147 characters), the left margin is 90px too, body is only 150px wide, and 11,915 pixels change.
- The rules are nested. With `}*>*{` in place of `;*{`, the same picture takes 151 characters.
- No space before the `#` of the first shadow. With it, the same picture takes 150 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 160 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 37,105 pixels differ from the target. 36,507 of them differ by a single level: the two shadows are `#7f6293`, and the target has one purple, `#7e6293`. The 598 others are on the edges of the shadows, which do not fall on whole pixels, and the largest difference is 25 levels out of 255. With `#7E6293` as the text color and the shadows in `px`, no pixel differs.

The page must have no doctype. With one, the margins and the text color are ignored, and 65,105 pixels change. With `px` and the `#` added, 53,660 pixels still change: body is 0px tall. With `height:230px` on html and `height:140px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

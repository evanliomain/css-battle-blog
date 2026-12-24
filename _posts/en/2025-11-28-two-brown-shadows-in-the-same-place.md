---
title: "Two brown shadows in the same place: a wallet in 143 characters"
ref: 2025-11-28
permalink: /2025/11/28/two-brown-shadows-in-the-same-place/
description: "How one list of shadows on html and body, and a font size of 0, draw the cream wallet of the November 28, 2025 CSS Battle target."
target: /assets/targets/2025-11-28.png
target_url: https://cssbattle.dev/play/v96au5HfYn47RJcyOT89
colors: ["#d86f45", "#734939", "#f5d6b4"]
player: h_blierzt
chars: 143
score: 702.36
match: 100
code: |
  <stylE>*{margin:86 116;background:#D86F45;box-shadow:-5vw -5vw 0 1em#734939,inset 64q -5vw 0 60px#F5D6B4;*{margin:-16;border-radius:5vw;font:0'
---

The November 28 target shows a cream wallet with round corners on an orange background. An orange notch opens its right side. A brown rectangle with square corners sticks out behind it, at the top and on the left. H_Bliertz gives the same two shadows to html and to body. A font size of 0 on body makes the two brown shadows land in the same place, and body hides everything else html paints in its box.

Use **Teaching colors** to tell the four shadows apart.

{% include animations/2025-11-28.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                             /* html and body */
  margin: 86 116;               /* html: 168 × 128px */
  background: #D86F45;          /* the canvas, and the notch */
  box-shadow:
    -5vw -5vw 0 1em#734939,     /* brown: 20px left and up, spread by 1em */
    inset 64q -5vw 0 60px#F5D6B4;  /* cream, with a hole */
  * {                           /* body */
    margin: -16;                /* 200 × 160px, sticks out of html */
    border-radius: 5vw;         /* 20px */
    font: 0'                    /* 1em = 0 on body */
```

## How it works

### 1. Two boxes, 16px apart

There is no tag other than `<stylE>`: tag names can mix capitals and small letters. The browser adds html, head and body. head and style are not displayed, so two boxes are left.

116px on each side leave 400 − 2 × 116 = 168px for html. The page has no doctype, so it is in quirks mode, and html fills the height of the window minus its margins: 300 − 2 × 86 = 128px.

The nested `*` matches what is inside html. Its margin of -16px makes body stick out by 16px on every side: 168 + 32 = 200px wide, 128 + 32 = 160px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 116 to 284 | 86 to 214 | 168 × 128px |
| body | 100 to 300 | 70 to 230 | 200 × 160px |

### 2. html's brown shadow

`-5vw -5vw` moves the shadow 20px to the left and 20px up. The third value, 0, is the blur. The fourth one is the spread: `1em`, the font size. On html, that is 16px, so the shadow grows by 16px on every side.

It goes from x = 116 − 20 − 16 = 80 to x = 280, and from y = 50 to y = 210. That is 200 × 160px, the size of body. html has no round corners, so its shadow has square ones.

### 3. body's brown shadow, in the same place

body gets the same list of shadows. But body is already 16px bigger on every side, so the spread must go away.

`font:0'` does it. The `font` shorthand needs a size and a font name. The size is 0, and the name is an empty string: the quote opens it, and the end of the file closes it. On body, `1em` is now 0.

The shadow of body also goes from x = 80 to x = 280, and from y = 50 to y = 210. The only difference is its round corners, which follow the ones of body. When I turn it blue, 6,690 pixels change, and brown only stays in three small corners. Those three square corners come from html. Without html's brown shadow, they turn round, and 318 pixels change.

### 4. body hides the box of html

The cream shadow is `inset`: it is painted inside the box. html has one too, 168 × 128px. body is painted after html, it is bigger, and its background is opaque. So this first cream shadow is fully hidden: without it, not one pixel changes.

html's background goes to the whole canvas, so body keeps its own. It is needed: with a see-through body, the cream of html shows in the notch, and 2,251 pixels change.

### 5. The hole of body becomes the notch

An inset shadow with a spread of 60px covers 60px along each edge. On body, a hole is left in the middle: 200 − 120 = 80px wide, 160 − 120 = 40px high. Its corners are square, because the spread is larger than the 20px radius.

Then the offset moves the hole. `64q` is 60.47px to the right, and `-5vw` is 20px up:

- x: from 160 to 240, then from 220.47 to 300.47;
- y: from 130 to 170, then from 110 to 150.

The hole now goes 0.47px past the right edge of body, which is at x = 300. The notch is open on that side, and it shows the orange background of body.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| brown rectangle | 80 to 280 | 50 to 210 | 200 × 160px, 20px visible at the top and on the left |
| wallet | 100 to 300 | 70 to 230 | 200 × 160px |
| notch | 220 to 300 | 110 to 150 | 80 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows for two boxes. With the brown shadow on html only and the cream one on body only, `font:0'` is no longer needed, but the code takes 146 characters. In that version, 105 pixels change, by one color level at most.
- `font:0'` is what brings the second brown shadow back in line. Without it (135 characters), the shadow of body is 232 × 192px, and 6,605 pixels change.
- The quote alone counts. With `font:0` (142 characters), the declaration has no font name and is ignored: the same 6,605 pixels change. With `font-size:0`, the same picture takes 147 characters.
- The spread has to be in `em`. With `16px` (144 characters), it no longer follows the font, and the same 6,605 pixels change.
- html has to be smaller than body. With `margin:70 100`, no spread, `margin:0` on body and no `font`, the code takes 127 characters. But then the cream rectangle of html shows behind three round corners of body, and 308 pixels change.
- `64q` is one character shorter than `60px`. With `60px`, the code takes 144 characters, and only the 40 pixels of the left edge of the notch change. With `63q` (143 characters), the hole stops before the right edge of body, and 120 pixels change.
- `5vw` is one character shorter than `20px`. With `20px` in the four places, the same picture takes 147 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 149 characters.
- The rules are nested. With `*{` and `* *{` side by side, the same picture takes 145 characters.
- No space before the `#` of the two shadow colors. With both spaces, the same picture takes 145 characters.
- Nothing is closed at the end, not even the string. With `'}}</style>` added, the same picture takes 154 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 287 pixels differ from the target:

- 40 are the left edge of the notch, at x = 220. In my render it is at 220.47, so this column is a mix of cream and orange. With `60px` in place of `64q`, these 40 pixels match the target;
- 142 are on the round corners of the wallet, less than 1px away from the curve;
- 105 are in the brown, and differ by a single color level.

The page must have no doctype. With one, the margins without a unit are ignored, and 38,628 pixels change. Adding `px` is not enough: html and body have no height left, and 31,190 pixels change. The CSS Battle judge gives the official code a 100% match.

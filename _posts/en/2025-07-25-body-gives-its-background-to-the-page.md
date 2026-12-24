---
title: "body gives its background to the page: three rounded squares in 115 characters"
ref: 2025-07-25
permalink: /2025/07/25/body-gives-its-background-to-the-page/
description: "How a single body tag, invisible at the top of the canvas, draws the three rounded squares of the July 25, 2025 CSS Battle target with its three shadows."
target: /assets/targets/2025-07-25.png
target_url: https://cssbattle.dev/play/scEetXQ8lEIi272ZMtnD
colors: ["#fade8b", "#556d80", "#d24444"]
player: levito
chars: 115
score: 733.67
match: 100
code: |
  <body bgcolor=FADE8B style=margin:-4+41%232;border-radius:5vw;box-shadow:-5vw+9ch,0+41vw,9ch+97q#D24444 text=556D8>
---

The July 25 target shows three squares of the same size with rounded corners, on a pale yellow background. Two are blue-gray, one at the top left and one at the bottom. The third one is red, on the right. Veit Lehmann draws them with a single `<body>` tag. body is a fourth square, at the very top of the canvas. Its background goes to the whole page, so body can't be seen, and its three shadows make the picture.

Use **Teaching colors** to tell the three shadows apart.

{% include animations/2025-07-25.html lang=page.lang %}

## The code, spaced out

```css
<body
  bgcolor=FADE8B            /* the canvas */
  style=
    margin: -4 +41% 232;    /* body: 72 × 72px, at the top */
    border-radius: 5vw;     /* 20px */
    box-shadow:
      -5vw +9ch,            /* blue-gray, top left */
      0 +41vw,              /* blue-gray, bottom */
      9ch +97q #D24444      /* red, right */
  text=556D8                /* the color of the first two shadows */
>
```

## How it works

### 1. A plus sign instead of a space

The value of `style` has no quotes, so it ends at the first space. The code must do without spaces.

The `+` is not turned into a space. It stays in the value, and CSS reads it as the sign of a number: `+41%` is 41%. Right after a number, a sign starts a new value. The `%` ends one too. `-4+41%232` is then read as three values: -4, 41% and 232. Chrome gives back `-4px 164px 232px`.

With a space in place of this `+`, the style stops at `margin:-4`. Everything after the space becomes another attribute, which does nothing, and only the yellow is left.

### 2. A square of 72px

With three values, the first one is the top, the second one both sides, and the third one the bottom.

- On the sides, 41% of 400 is 164px. This leaves 400 − 2 × 164 = 72px.
- The page has no doctype, so it is in quirks mode. There, an empty body fills the height of the window, minus its margins: 300 + 4 − 232 = 72px.

body goes from x = 164 to x = 236, and from y = -4 to y = 68. The top 4px are outside the canvas. `border-radius:5vw` rounds its corners: 5% of 400 is 20px.

### 3. A body that can't be seen

`bgcolor=FADE8B` is the background of body. But html has none, and in that case the browser paints the background of body on the whole canvas, and no longer on body itself. That is why there is no yellow square to see: the whole page is yellow.

I checked by giving a white background to html. The canvas turns white, and a yellow square shows up at the top, where body is.

### 4. A color with five digits

`text` is the old HTML attribute for the text color. It follows old rules: a value of five digits gets a 0 at the end. `556D8` becomes `556D80`, and Chrome gives back `rgb(85, 109, 128)`, which is `#556d80`.

There is no text on the page. But a shadow with no color takes the color of the text, and this is the case of the first two.

### 5. Three shadows, three squares

Each shadow is a copy of body, with the same size and the same corners. The first length moves it sideways, the second one moves it down.

| shadow | moved by | x | y | color |
| --- | --- | --- | --- | --- |
| `-5vw+9ch` | -20px, 72px | 144 to 216 | 68 to 140 | `#556d80` |
| `0+41vw` | 0, 164px | 164 to 236 | 160 to 232 | `#556d80` |
| `9ch+97q#D24444` | 72px, 91.65px | 236 to 308 | 87.65 to 159.65 | `#d24444` |

`ch` is the width of a 0: 8px in my Chrome, so `9ch` is 72px. `q` is a quarter of a millimeter, 0.945px.

The first shadow starts at y = 68, right where body ends. The three copies don't overlap, and none of them goes under body, where a shadow is not painted.

On the target, the red square goes from y = 88 to y = 160. The one of the code is 0.35px higher.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- No quotes, thanks to the `+` signs. With quotes and spaces, `style="margin:-4 41%232;…9ch 97q#D24444"text=556D8`, the same picture takes 116 characters.
- `text` gives its color to two shadows at once. With `#556D80` written in both shadows and no `text`, the same picture takes 118 characters.
- The last 0 of the color is left out. With `text=556D80`, the same picture takes 116 characters.
- `bgcolor` is shorter than a declaration. With `background:#FADE8B` in the style, the same picture takes 119 characters.
- `41%` and `164` have the same length, but the `%` separates it from the next value. With `-4+164+232`, the same picture takes 116 characters.
- `5vw`, `9ch` and `41vw` are each one character shorter than `20px`, `72px` and `164px`. Replacing any one of them gives the same picture in 116 characters.
- `97q` is one character shorter than `92px`, but not equal to it. With `92px` (116 characters), the red square moves down by 0.35px, and 225 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 119 characters. The shadows need their units: with `-20+72,0+164,72+92#D24444` (110 characters), the whole `box-shadow` is ignored, and only the yellow is left.
- The -4 sets the place and the height. With a 0 (114 characters), body is only 68px high, and 1,110 pixels change.
- The final `>` is needed. Without it (114 characters), the tag is never finished, and the page stays white.

## If you try it at home

The target is a JPEG image, so its colors are slightly off almost everywhere. To compare, I give each pixel to the closest of the three colors. In my Chrome (version 159 when this was written), 68 pixels then differ from the target. All of them are on the rounded corners, less than 0.4px away from the curve.

The page must have no doctype. With one, the margins without a unit are ignored, body has no height, and only the yellow is left. Adding `px` to the margins is not enough: body still has no height, and nothing else shows up. The CSS Battle judge gives the official code a 100% match.

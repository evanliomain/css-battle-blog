---
title: "One inside is bare, the other is painted: two joined frames in 105 characters"
ref: 2025-08-03
permalink: /2025/08/03/one-inside-bare-the-other-painted/
description: "How an empty body and three shadows draw the two joined frames of the August 3, 2025 CSS Battle target."
target: /assets/targets/2025-08-03.png
target_url: https://cssbattle.dev/play/G0Lcplh7vINRgrkIu56D
colors: ["#243d80", "#243d83", "#ffffff"]
player: ludvig
chars: 105
score: 747.04
match: 100
code: |
  <BODY bgcolor=243D8 style=margin:20%190+35%130;box-shadow:64q+64q#243D83,64q+64q+0+5vw#FFF,0+0+0+5vw#FFF>
---

The August 3 target shows two thick white square frames on a navy blue background. They are set diagonally and overlap at a corner. There, the white is gone, and the two insides form a single space. Ludvig draws everything with an empty body and three shadows. The inside of the first frame is body itself, where no shadow is painted. The inside of the second one is a blue shadow, painted over the white.

Use **Teaching colors** to tell the three shadows apart.

{% include animations/2025-08-03.html lang=page.lang %}

## The code, spaced out

```css
<BODY
  bgcolor=243D8                 /* read as #243d80, the canvas */
  style=
    margin: 20%190+35%130;      /* 80 190 140 130: body is 80 × 80px */
    box-shadow:
      64q+64q#243D83,           /* blue, moved by 60.47px, on top */
      64q+64q+0+5vw#FFF,        /* white, moved by 60.47px, 20px bigger */
      0+0+0+5vw#FFF             /* white, in place, 20px bigger */
>
```

## How it works

### 1. A color with five digits

`bgcolor` is an old HTML attribute, with its own way to read colors. It does not need a `#`. When the number of digits is not a multiple of three, it adds zeros at the end. `243D8` becomes `243D80`, and my Chrome paints `#243d80`.

The target is `#243d83`. The only difference is the blue: 128 instead of 131.

The background of body goes to the whole canvas.

### 2. A plus sign instead of a space

The `style` attribute has no quotes, so a space would end it. The code needs another way to separate two values.

In CSS, a number can start with its sign. `190+35%` is read as `190`, then `+35%`. In the same way, `64q+64q+0+5vw` gives four lengths. No `+` is needed after `20%`: the `%` ends the first value.

### 3. The margins make a square

A percentage in a margin is a part of the width, even for the top and the bottom. `20%` is 80px and `35%` is 140px. The two values without a unit are read as pixels, because the page has no doctype and is in quirks mode.

- Width: 400 − 130 − 190 = 80px.
- Height: in quirks mode, body fills the height of the window, minus its margins. 300 − 80 − 140 = 80px.

body goes from x = 130 to x = 210, and from y = 80 to y = 160.

### 4. The first frame: a shadow around body

`0+0+0+5vw#FFF` is a shadow that does not move and has no blur. Its fourth value makes it bigger by 5% of 400px, so 20px on each side. That is a square of 120px.

A shadow is never painted under its own box. The 80px of body stay empty, and the canvas shows there. A frame is left, 20px thick.

### 5. The second frame: a white square and a blue one

`64q+64q+0+5vw#FFF` is the same white square, moved. One q is a quarter of a millimeter, or 0.945px, so `64q` is 60.47px. body only covers one corner of this square. Without the blue shadow, the rest would be solid white.

`64q+64q#243D83` moves by the same distance, but it does not grow: it stays at 80 × 80px. It is the first of the list, so it is painted over the two others. It empties the white square, and a second frame appears.

| | x | y | size |
| --- | --- | --- | --- |
| body | 130 to 210 | 80 to 160 | 80 × 80px |
| white shadow, in place | 110 to 230 | 60 to 180 | 120 × 120px |
| white shadow, moved | 170.47 to 290.47 | 120.47 to 240.47 | 120 × 120px |
| blue shadow | 190.47 to 270.47 | 140.47 to 220.47 | 80 × 80px |

### 6. Each inside cuts the other frame

The two frames overlap, and each one loses a corner:

- the moved frame has no top left corner, because body is there and no shadow is painted under it;
- the frame around body has no bottom right corner, because the blue shadow covers it.

The two insides share a square of 210 − 190.47 = 19.53px. This is the passage from one frame to the other.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The fifth digit is the last one that counts here. With `bgcolor=243D83`, the code takes 106 characters and the canvas is exactly the color of the target. With `bgcolor=243D` (104 characters), two zeros are added, and the canvas turns green, `#243d00`.
- This does not work in the shadow, which is CSS. With `#243D8` there (104 characters), the color is not valid, and the browser drops the whole `box-shadow`: both frames are gone.
- The `+` signs avoid the quotes. With quotes and spaces, the same picture takes 107 characters. With spaces and no quotes, the attribute stops after `margin:20%190`, and no shadow is left.
- `35%` avoids a `+`: with `140+130` in place of `35%130`, the same picture takes 106 characters.
- `64q` is written four times and is one character shorter than `60px`. With `60px`, the code takes 109 characters.
- `5vw` is one character shorter than `20px`. With `20px` twice, the same picture takes 107 characters.
- The `0` before `5vw` is the blur. Without it in the two white shadows (101 characters), `5vw` becomes the blur, the shadows do not grow, and 14,889 pixels change.
- The blue shadow has to come first. In last place (105 characters too), it goes under the white, and the second frame is a solid square: 6,161 pixels change. That is the same picture as without it (90 characters).
- The two white shadows can be swapped: the same picture, still in 105 characters.

## If you try it at home

In my Chrome (version 159 when this was written), there are two small differences with the target.

- The second frame is moved by 60.47px, where the target has 60px. Its edges fall between two pixels, and 642 pixels on these edges have a mixed color.
- The canvas is `#243d80` instead of `#243d83`. I can't see it with the naked eye.

With `60px` in place of `64q` and `bgcolor=243D83` (110 characters), my render is identical to the target, down to the last pixel. The CSS Battle judge gives the official code a 100% match.

The page must have no doctype. With one, the margins without a unit are not valid, and the whole `margin` is dropped.

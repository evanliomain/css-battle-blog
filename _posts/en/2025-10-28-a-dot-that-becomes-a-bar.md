---
title: "A dot that becomes a bar: a hole split in two in 128 characters"
ref: 2025-10-28
permalink: /2025/10/28/a-dot-that-becomes-a-bar/
description: "How one gradient and two font sizes draw the disc, the band, the round hole and the bar of the October 28, 2025 CSS Battle target."
target: /assets/targets/2025-10-28.png
target_url: https://cssbattle.dev/play/vyMd5ST49aqoom2DkjKr
colors: ["#f4da64", "#c06c88"]
player: h_blierzt
chars: 128
score: 718.1
match: 100
code: |
  <stylE>*{background:radial-gradient(4%1em,#F4DA64,14q,#0000.0.1ch,#C06C88 0 37q,#F4DA64 0 5em,#C06C88);*{margin:110 70;font:9in'
---

The October 28 target shows a yellow disc on a wide yellow band, on a mauve pink background. The disc has a round hole, and a vertical bar splits this hole in two. H_Bliertz writes a single gradient for html and body. On html, it draws the disc and its hole. body has a much bigger font, and that turns the same gradient into the band and the bar.

With **Teaching colors**, each part of html and body gets its own color, so you can see who paints what.

{% include animations/2025-10-28.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                       /* html and body */
  background: radial-gradient(
    4% 1em,               /* html: 16 × 16px, body: 10.4 × 864px */
    #F4DA64, 14q,         /* yellow up to 13.23px */
    #0000 .0 .1ch,        /* see-through: only on body, up to 43.2px */
    #C06C88 0 37q,        /* pink: only on html, up to 34.97px */
    #F4DA64 0 5em,        /* yellow: 80px on html, 4,320px on body */
    #C06C88               /* pink beyond */
  );
  * {                     /* body */
    margin: 110 70;       /* 260 × 80px */
    font: 9in '           /* 864px, and an empty font name */
```

## How it works

### 1. Two boxes, one gradient

The `<stylE>` tag ends up in head, which is not displayed. That leaves html and body. The outer `*` gives the background to both. The inner `*` is any element inside another one: of the two boxes, only body gets the margins and the font.

The page has no doctype, so it is in quirks mode. There, both boxes fill the height of the canvas, minus their margins.

| | html | body |
| --- | --- | --- |
| box | 400 × 300px | 260 × 80px |
| center | (200, 150) | (200, 150) |
| `4%` of the width | 16px | 10.4px |
| `1em` | 16px | 864px |
| `.1ch` | 0.8px | 43.2px |
| `5em` | 80px | 4,320px |

Both gradients have the same center. All the rest changes with the font, except `14q` and `37q`: `1q` is always 0.945px.

### 2. On html, a circle

`4%1em` gives the two radii of an ellipse: 4% of the width across, `1em` down. On html, both are 16px, so the ellipse is a circle.

The stops are lengths, and they go well past these 16px. The gradient just keeps growing, with the same shape:

- yellow up to 13.23px;
- pink up to 34.97px;
- yellow up to 80px;
- pink everywhere else. The last color has no position. It would sit at 16px, but a stop can't come before the one in front of it, so it moves to 80px.

That is a yellow disc 160px across, with a round hole about 70px across, and a small yellow dot in the middle.

### 3. On body, a bar

On body, the ellipse is 10.4px across and 864px down: 83 times taller than wide. The yellow center is still 13.23px on each side, but it is 1,099px up and down. body only shows 40px of it above and below the center. At that scale, its sides look straight: this is the bar, 26px wide.

`5em` is now 4,320px. The second yellow goes far past the two ends of body, so it fills the band.

### 4. A see-through window

`#0000` is a transparent color. After it come two positions, `.0` and `.1ch`, with no space: a dot can't be part of a color, so it starts a number, and a second dot starts another one.

- On html, `.1ch` is 0.8px. That is before the 13.23px of the yellow, so this part has no width.
- On body, `.1ch` is 43.2px. body is see-through between 13.23px and 43.2px, on both sides of the bar.

The pink of body should stop at 34.97px. It is already past, so on body it is the pink that has no width. The yellow starts right at 43.2px.

Through this window, you see html: its round hole, then the yellow of its disc. The disc is yellow well past the window, so the edges of the window don't show.

### 5. The hint

`14q` stands alone between two colors. It is a hint: it says where the middle of the blend is. Here, the next color asks for the position 0, which is before the hint, so it moves to 14q as well. No room is left after the hint, and the yellow stays plain up to there. On this code, it gives the same edge as `#F4DA64 14q`.

### 6. Who paints what

On the target, I measure:

| | x | y | painted by |
| --- | --- | --- | --- |
| band | 70 to 330 | 110 to 190 | body |
| disc | 131 to 269, right above the band | 70 to 230 | html |
| hole | 165 to 235 | 118 to 182, right next to the bar | html |
| bar | 187 to 213 | the height of the hole | body |

The small yellow dot of html is right behind the bar, in the same color. You never see it.

## Golf notes

Below, the changes are counted against my render of the official code. "The same picture" means that no pixel changes.

- `4%1em` has to be a circle on html and a very tall ellipse on body. With just `1em` (126 characters), it is a circle on both: the bar becomes a dot, and 1,232 pixels change. With `4%16px` (129 characters), the dot is only stretched, and 932 pixels change.
- `4%` needs no space after it. With `4% 1em`, the same picture takes 129 characters. With `16px 1em`, it takes 131.
- `#0000.0.1ch` has no space at all. With `#0000 0 .1ch`, the same picture takes 129 characters.
- Both positions are needed. With `#0000.1ch` (126 characters), the yellow of body fades out slowly inside the window, and 3,304 pixels change.
- Without the transparent stop (116 characters), body paints its own pink. The hole gets straight sides, as high as the band, and 1,448 pixels change.
- `.1ch` follows the font. With `43px` in its place (129 characters), html gets a transparent ring too, the white page shows through, and 3,728 pixels change.
- `5em` follows it too. With `80px` (129 characters), the band is cut 80px from the center on each side, and 8,000 pixels change.
- The hint costs nothing: `#F4DA64 14q` gives the same picture in 128 characters too.
- A `0` stop saves writing the position again. With `#C06C88 14q 37q`, the same picture takes 130 characters. With `#F4DA64 37q 5em`, too.
- `9in` is a huge size in three characters. With `864px`, the same picture takes 130 characters. With `7in` (128 characters), `.1ch` is only 33.6px: a thin line of the pink of body comes back on each side, and 136 pixels change.
- The lone `'` is an empty font name. Without it (127 characters), my Chrome drops the whole `font`, and 10,324 pixels change. With a letter, `9in a` needs a space: the same picture takes 129 characters.
- `font` comes last so that the quote can stay open. With `font:9in'';margin:110 70`, the same picture takes 129 characters.
- The inner `*` is short for body. With `body`, the same picture takes 131 characters.
- In quirks mode, the margins need no unit. With `px`, the same picture takes 132 characters.
- Nothing is closed at the end. With `'}}</style>`, the same picture takes 139 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 261 pixels differ from the target. All of them are on the curves of the disc and of the hole, less than 1px away from the edge. On my render, the color changes there in one step, while the target has mixed colors. The straight edges of the band and of the bar are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 33,444 pixels change. Adding `px` is not enough: body is empty and no longer fills the height, so it disappears, and 31,162 pixels change. The CSS Battle judge gives the official code a 100% match.

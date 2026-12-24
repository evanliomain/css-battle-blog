---
title: "One underscore per line: six yellow bands in 95 characters"
ref: 2025-09-01
permalink: /2025/09/01/one-underscore-per-line/
description: "How three giant underscores and one text shadow draw the six yellow bands of the September 1, 2025 CSS Battle target."
target: /assets/targets/2025-09-01.png
target_url: https://cssbattle.dev/play/YXrg5XBlp9HveJEWqYQi
colors: ["#e25c57", "#f4da64"]
player: beo
chars: 95
score: 761.74
match: 100
code: |
  _ _ _<style>&{background:#E25C57;color:F4DA64;text-shadow:78vw -180q;margin:-115;font:640q/53q'
---

The September 1 target shows six yellow horizontal bands on a coral red background. Three are at the top of the right half, three at the bottom of the left half. Beo types three underscores in a font so big that each one becomes a band. The page is too narrow for two of them side by side, so there is one per line. A text shadow draws the other three.

Use **Wide view** to see the lines of text, which start above the canvas, and **Teaching colors** to tell the text from its shadow.

{% include animations/2025-09-01.html lang=page.lang %}

## The code, spaced out

```css
_ _ _                         /* the text of body: three underscores */
<style>
& {                           /* html */
  background: #E25C57;        /* the whole canvas */
  color: F4DA64;              /* the text, and its shadow */
  text-shadow: 78vw -180q;    /* 312px to the right, 170.08px up */
  margin: -115;               /* html: 630 × 530px */
  font: 640q/53q'             /* 604.72px letters on 50.08px lines */
```

## How it works

### 1. A page larger than the canvas

`&` matches html here. With a margin of -115px on every side, html is 400 + 2 × 115 = 630px wide and 300 + 2 × 115 = 530px high. body keeps the 8px margin that the browser gives it. The text starts at -115 + 8 = -107, on both axes, and body is 614px wide.

The background of html covers the whole canvas.

### 2. An underscore as a band

`640q` is 604.72px. At this size, an underscore is a wide flat rectangle. In my Chrome, it takes 302.4px of the line and it is 29.8px thick. These two numbers depend on the font.

On the target, the bands are 30px thick. The three on the left stop at x = 200, and the three on the right start there.

### 3. One underscore per line

The space between two underscores is big too: 151.2px in my Chrome. Two underscores and a space need 302.4 + 151.2 + 302.4 = 756px, and body only has 614px. So the line breaks at each space, and the three underscores end up one below the other. A space at the end of a line takes no room.

### 4. Short lines, tall letters

`53q` is the line height: 50.08px. This is the distance from one band to the next. With bands 30px thick, 20px of background are left between them.

The letters are much taller than the lines. In my Chrome, the font reserves 696px for them, centered on a line of 50.08px, so it sticks out by 323px above and below. An underscore is near the bottom of this area. The first line starts at y = -107, above the canvas, and its band only shows up at y = 160.3 in my Chrome, and at y = 170 on the target.

### 5. A shadow for the other three

`text-shadow:78vw -180q` copies the text 312px to the right and 170.08px up. The canvas is 400px wide, so 78vw is 78% of 400.

On the target, the first band on the left is at y = 170, and the first one on the right at y = 0. That is the 170px of the shadow.

The shadow has no color in the code, so it takes the one of the text. With `red` added after it, the three bands on the right turn red and the others stay yellow.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| text | 0 to 200 | 170 to 200, 220 to 250, 270 to 300 |
| shadow | 200 to 400 | 0 to 30, 50 to 80, 100 to 130 |

### 6. One quote to end the font

`font` needs a size and a family. Without a family, the browser ignores the whole declaration. Here, the family is a single quote that opens a string and never closes it. The code stops there, so the string is empty. It is still a valid family name. No font has this name, so the browser uses its default font.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The quote is the shortest family. With a one-letter name, `a`, a space is needed before it, and the same picture takes 96 characters. Without any family (94 characters), the canvas is all coral, and 34,410 pixels change.
- `font` comes last, so the string does not have to be closed. Placed first, it needs `''`, and the same picture takes 96 characters.
- `font` sets the size and the line height at once. With `font-size:640q;line-height:53q`, the same picture takes 111 characters.
- The two spaces do the line breaks. With `<br>` in their place, the same picture takes 101 characters. With `___` (93 characters), the three underscores stay on one line, and 30,595 pixels change.
- The shadow saves three more underscores. Without it (72 characters), the three bands on the right are gone, and 16,185 pixels change.
- No color in the shadow. With `#F4DA64` written there too, the same picture takes 102 characters.
- No `#` in `color:F4DA64`: quirks mode accepts it. With the `#`, the same picture takes 96 characters.
- `78vw` is one character shorter than `312px`, `-180q` one shorter than `-170px`, and `53q` one shorter than `50px`. Each of these gives the same picture in 96 characters.
- `&` instead of `html` saves three characters: 98 for the same picture.
- The margin has no unit. With `-115px`, the same picture takes 97 characters. Without the margin (83 characters), the text starts at 8px, and 41,398 pixels change.
- Nothing is closed at the end. With `'}</style>` added, the same picture takes 105 characters.

## If you try it at home

In my Chrome (version 159 when this was written, on a Mac), 22,377 pixels differ from the target. The default font is Times there. The six bands are 10px too high, to the nearest pixel, and they do not meet in the middle: the ones on the left stop at x = 195, the ones on the right start at x = 205.

The font decides. With `font:640q/53q Times New Roman`, still in my Chrome, the bands do reach x = 200 from both sides, but they are only 25px thick, and their tops are 67px lower than with Times. That does not match the target either. The animation places the bands where the target has them.

The page must have no doctype. With one, the margin without a unit and the color without a `#` are ignored: the bands turn black, they move, and 45,136 pixels change. With `-115px` and `#F4DA64`, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

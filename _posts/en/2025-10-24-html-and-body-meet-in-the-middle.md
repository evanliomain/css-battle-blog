---
title: "html and body meet in the middle: five pale blocks in 125 characters"
ref: 2025-10-24
permalink: /2025/10/24/html-and-body-meet-in-the-middle/
description: "How two empty boxes with the same three shadows, one of them flipped by scale:-1, draw the October 24, 2025 CSS Battle target."
target: /assets/targets/2025-10-24.png
target_url: https://cssbattle.dev/play/yjOl71XF3Zo8MpJlkpN4
colors: ["#5076ff", "#ffeff2"]
player: gunnar
chars: 125
score: 721.52
match: 100
code: |
   <style>*{color:FFEFF2;margin:50 75%50%50;box-shadow:-5ch 0,0-5ch,132q 79q;*{background:#14fb;scale:-1;margin:150-250-150 250
---

The October 24 target shows five very pale pink blocks along a diagonal, on a bright blue background: two at the top left, one in the center, two at the bottom right. Only the one in the center is a square. Gunnar Bittersmann uses html and body as two empty boxes with the same three shadows, and `scale:-1` flips body. That makes six shadows for five blocks: two of them land on each other in the center.

The code starts with a character you cannot see: a no-break space (U+00A0). It counts as one of the 125 characters, and step 7 shows what it is for. Use **Teaching colors** to see which shadows come from html and which from body, and **Wide view** to see where the third shadow of body goes before the flip.

{% include animations/2025-10-24.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<style>                  /* a real no-break space: 1 character */
* {                            /* html, and body too */
  color: FFEFF2;               /* the color of the shadows */
  margin: 50 75% 50% 50;       /* html: 50 × 50px */
  box-shadow:
    -5ch 0,                    /* 40px to the left */
    0 -5ch,                    /* 40px up */
    132q 79q;                  /* the center */
  * {                          /* body */
    background: #14fb;         /* goes to the whole canvas */
    scale: -1;                 /* flips body and its shadows */
    margin: 150 -250 -150 250  /* 50 × 50px too, lower right */
```

## How it works

### 1. A box of 50px

There is no doctype, so the page is in quirks mode: a margin without a unit is read in px, and html fills the height of the window, minus its margins.

The percentages of a margin are taken from the width, even at the bottom. `75%` is 300px and `50%` is 200px, out of 400px. So html is 400 − 50 − 300 = 50px wide and 300 − 50 − 200 = 50px high. It has no background: the box itself does not show.

### 2. Three shadows

The shadows have no color, so they take the text color, `FFEFF2`. In quirks mode, `color` accepts a hex color without its `#`. There is no blur, so each shadow is a sharp copy of the box:

- `-5ch 0`: `5ch` is five times the width of a 0, 40px in my Chrome. This copy is 40px further left.
- `0-5ch`: the same distance, up.
- `132q 79q`: `q` is a quarter of a millimeter. This copy is 124.72px further right and 74.65px lower.

A shadow is never painted under its own box, even when the box is empty. The first two copies move by 40px only, so 10px of each stay under the box and are not painted. That is why these blocks are not squares: one is 40 × 50px, the other 50 × 40px. They touch at a single point, the top left corner of html.

### 3. The same size for body

The second `*` is inside the first one: it matches what is inside html, so body. head and style match too, but they are not displayed.

body keeps the color and the shadows, and gets new margins. They go in pairs: 250 and -250 on the sides, 150 and -150 at the top and at the bottom. Each pair adds up to 0, so body keeps the size of html. It only moves, 250px to the right and 150px down:

| | x | y |
| --- | --- | --- |
| html | 50 to 100 | 50 to 100 |
| body | 300 to 350 | 200 to 250 |

### 4. The flip

`scale:-1` flips body from left to right and from top to bottom, around its center. The box stays in the same place, but its shadows change sides: left becomes right, up becomes down. The third one goes up and to the left, back to the center.

On the target, I measure:

| | x | y | size | drawn by |
| --- | --- | --- | --- | --- |
| top left | 10 to 50 | 50 to 100 | 40 × 50px | html |
| top left | 50 to 100 | 10 to 50 | 50 × 40px | html |
| center | 175 to 225 | 125 to 175 | 50 × 50px | html and body |
| bottom right | 350 to 390 | 200 to 250 | 40 × 50px | body |
| bottom right | 300 to 350 | 250 to 290 | 50 × 40px | body |

### 5. Two shadows in the center

The third shadow of html starts at x = 50 + 124.72 = 174.72 and y = 50 + 74.65 = 124.65. The third shadow of body starts at x = 300 − 124.72 = 175.28 and y = 200 − 74.65 = 125.35. They have the same size and the same color, and they are less than 1px apart. I see one square.

The target has its edges at 175, 225, 125 and 175. So each shadow is 0.28px off on the sides and 0.35px off in height, in opposite directions.

### 6. A blue that lets white through

`#14fb` has four digits. It is short for `#1144ffbb`: the last pair is the opacity, 187 out of 255, or 73.3%.

html has no background, so the one of body goes to the whole canvas, and the square of body does not get its own. Under it, the canvas is white. The mix is a lighter blue: in my Chrome, the background is `#5076ff`.

### 7. The invisible character

For the HTML parser, a no-break space is not white space. It opens body, and the style tag ends up in body as well. The space makes a line of text, 18px high in my Chrome, and there is nothing to see on it.

Without it, the style tag goes to head and body is empty. body keeps its place and its size, but html becomes 200px high in my Chrome. That is 150px too many, the top margin of body. The shadows of html stretch with it: the one on the left goes down to y = 250, and the one in the center goes past the bottom of the canvas.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The no-break space costs one character. Without it (124 characters), 12,379 pixels change. A plain space (125 characters) is dropped by the parser, and the same 12,379 pixels change. A dot (125 characters) also makes a line, but it shows: 9 pixels change.
- `scale:-1` avoids a second list of shadows. With `box-shadow:5ch 0,0 5ch,-132q -79q` in its place, the code takes 150 characters, and 148 pixels change by a single level out of 255.
- `scale:-1` is shorter than `rotate:180deg`, which gives the same picture in 130 characters.
- It has to be in the inner rule. In the outer one (125 characters too), html is flipped as well and body is flipped twice: 14,702 pixels change.
- `#14fb` is two characters shorter than a six-digit color. With `#5076ff`, the same picture takes 127 characters.
- The background has to be in the inner rule too. In the outer one (125 characters too), the canvas takes the one of html, and body paints its own square over it, in a darker blue: 2,500 pixels change.
- `50 75%50%50` needs no space after a `%`. With `50 300 200 50`, the same picture takes 127 characters.
- A minus sign can follow a number directly, as in `0-5ch` and `150-250-150`. With the spaces written there and after each `%`, the same picture takes 130 characters.
- The shadows share the text color. With `#FFEFF2` written in each of them, and no `color`, the same picture takes 133 characters.
- `FFEFF2` saves the `#`. With it, the same picture takes 126 characters. The background keeps its own: with `14fb` (124 characters), that line is invalid and the canvas is white.
- `5ch` is one character shorter than `40px`. With `40px` both times, the same picture takes 127 characters.
- `132q 79q` is shorter than `125px 75px`. With the px, the code takes 127 characters. The edges then fall on whole pixels, and 300 pixels change.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 127 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 135 characters.

## If you try it at home

Copy the first character too. If it is lost, or replaced by a plain space, html is 200px high.

In my Chrome (version 159 when this was written), the background is `#5076ff`, and `#4f77ff` on the target: one level out of 255 apart. Apart from that, 204 pixels differ, by 63 levels at most. They are all within one pixel of the edges of the square in the center, because `132q` and `79q` do not fall on whole pixels. With `125px 75px` and `#4f77ff`, no pixel differs.

The page must have no doctype. With one, the margins without a unit and the color are ignored, and 26,678 pixels change. With `px` and the `#` added, 7,477 pixels still change: html and body no longer fill the height, and they are only 18px high. With `height:50px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

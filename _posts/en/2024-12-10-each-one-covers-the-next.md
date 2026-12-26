---
title: "Each one covers the next: a pinwheel of four rectangles in 126 characters"
ref: 2024-12-10
permalink: /2024/12/10/each-one-covers-the-next/
description: "How html and body, two invisible boxes with the same three shadows, draw the four interlocked rectangles of the December 10, 2024 CSS Battle target."
target: /assets/targets/2024-12-10.png
target_url: https://cssbattle.dev/play/ACOO0hSevPu2dldGsRpe
colors: ["#fade8b", "#5dbcf9", "#c3463d"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  .<style>*{margin:8%130 168;color:5DBCF9;box-shadow:1in 6lh,0 9em#C3463D,-1in 6lh;*{margin:97%0-136;scale:-1;background:#FADE8B
---

The December 10 target shows four rectangles on a pale yellow background, arranged like a pinwheel around a small empty square: two sky blue ones on the left and on the right, two brick red ones at the top and at the bottom. Each one covers the next, all the way around. Four rectangles in a pile can't do that. Ilya Streltsyn makes each blue one in two pieces: the bottom is a shadow of html, the top is a shadow of body, turned over by `scale:-1`.

Use **Teaching colors** to tell the shadows of html from those of body, and **Wide view** to see where the shadows of body are before the half turn.

{% include animations/2024-12-10.html lang=page.lang %}

## The code, spaced out

```css
.                               /* a line of text in body */
<style>
* {                             /* html, and body too */
  margin: 8% 130 168;           /* html: 140 × 100px */
  color: 5DBCF9;                /* the blue of the shadows */
  box-shadow:
    1in 6lh,                    /* blue, bottom right, in front */
    0 9em #C3463D,              /* red, straight down */
    -1in 6lh;                   /* blue, bottom left, behind */
  * {                           /* body */
    margin: 97% 0 -136;         /* the same size, 135.8px lower */
    scale: -1;                  /* half a turn, with its shadows */
    background: #FADE8B         /* goes to the whole canvas */
```

## How it works

### 1. Four rectangles in a circle

On the target, I measure:

| | x | y | size | in front of |
| --- | --- | --- | --- | --- |
| left blue | 34 to 174 | 60 to 240 | 140 × 180px | top red |
| top red | 130 to 270 | 24 to 124 | 140 × 100px | right blue |
| right blue | 226 to 366 | 60 to 240 | 140 × 180px | bottom red |
| bottom red | 130 to 270 | 176 to 276 | 140 × 100px | left blue |

In the center, a square of 52 × 52px stays empty. After half a turn, the picture is the same.

The last column is a loop. Whichever rectangle I paint last, it has to go under another one. So at least one of them has to be cut in two.

### 2. A box of 140 × 100px

130px on each side leave 400 − 2 × 130 = 140px. A margin in % is computed from the width, even at the top: `8%` is 32px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 32 − 168 = 100px.

That is the size of a red rectangle. html itself paints nothing: it has no background.

### 3. Three shadows, in order

A shadow is a copy of the box. In my Chrome:

- `1in 6lh` moves 96px to the right and 108px down. `lh` is the height of a line of text, 18px here;
- `0 9em` moves 144px down, with a font of 16px;
- `-1in 6lh` moves 96px to the left and 108px down.

The blue ones have no color of their own. They take the one of the text, `5DBCF9`.

In a list of shadows, the first one is on top. The right blue is in front of the red, and the left blue is behind it. That is the bottom of the target: the red from y = 176 to y = 276, and two blue pieces from y = 140 to y = 240.

### 4. The same box, lower

The second `*` is inside the first one, so it matches body, but not html. body keeps the color and the shadows of the first rule, and gets its own margins.

`97%` is computed from the width of html: 97% of 140px is 135.8px. The -136px at the bottom give body the room it has lost at the top. I measure, before the half turn:

| | x | y | size |
| --- | --- | --- | --- |
| html | 130 to 270 | 32 to 132 | 140 × 100px |
| body | 130 to 270 | 167.8 to 268 | 140 × 100.2px |

The shadows of body start at y = 276. Without the next line, they would be almost entirely below the canvas.

### 5. Half a turn for the top

`scale:-1` sends every point to the other side of the center of body, at (200, 217.9). It is a half turn, and the shadows follow. The red goes up, to y = 24. The two blue ones go up too, from y = 60 to y = 160, and they trade places: the one in front is now on the left.

That is the top of the target. The blue pieces of html start at y = 140, so they overlap those of body by 20px, in the same color. The join doesn't show, and each blue is 180px high. The left one is in front of the red at the top, and behind it at the bottom.

The two sets of shadows only meet there. It doesn't matter which box is painted on top: I put body behind html, and no pixel changed.

### 6. body has to stay see-through

After the half turn, body is still in the same place, over the bottom red. Its background could hide it. But html has no background, so the browser takes the one of body for the whole canvas, and no longer paints it in the box of body.

### 7. What the period is for

The period opens body, and the `<style>` tag goes in after it. body then holds a line of text. In my Chrome, this is what keeps html 100px high. Without the period, body stays where it is, but html is 235.8px high. Its shadows are as high as it is, and they go down past the canvas.

The period is painted as well, in blue. With the half turn, it ends up at the bottom right of body, around (267, 254), over the red.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of three shadows makes six. Without `scale:-1;` (117 characters), the top is missing, and 37,557 pixels change.
- `scale:-1` turns, it doesn't just flip. With `scale:1-1` (127 characters), the shadows also go to the top, but the right blue is in front of both reds, and 5,738 pixels change.
- `rotate:180deg` gives the same picture as `scale:-1`, in 131 characters.
- The red has to be in the middle of the list. With the red first (126 characters too), it is in front of both blues, and 5,676 pixels change. With the two blues swapped (126 characters), the pinwheel turns the other way, and 11,352 pixels change.
- The background is on body only. With `background` in the first rule (126 characters too), html has one as well. The one of body is then painted in its box, it hides the bottom red, and 13,775 pixels change. On html only, with `&{background:#FADE8B}`, the same picture takes 128 characters.
- The period costs one character. Without it (125 characters), 29,520 pixels change.
- `color` gives its color to the two blue shadows. With `#5DBCF9` on each of them, the code takes 127 characters, and only the period changes: 9 pixels, because it turns black.
- `color` does without its `#`: quirks mode accepts that. With the `#`, the same picture takes 127 characters. It does not work for `background`: without its `#` (125 characters), the canvas is white, and 53,196 pixels change.
- `97%0` is one character shorter than `136 0`: the `%` needs no space after it. With `136 0-136` (127 characters), body moves by 0.2px, and 472 pixels change.
- `8%130` is also one shorter than `32 130`, which gives the same picture in 127 characters.
- `1in` is one character shorter than `96px`, and it is there twice. `6lh` is two shorter than `108px`, twice as well, and `9em` two shorter than `144px`. With the px, the same picture takes 128, 130 and 128 characters.
- No space before the `#` of the red. With it, the same picture takes 127 characters.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 128 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 132 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 481 pixels differ from the target. 472 of them are on three edges of the shadows of body, at y = 24, 60 and 124: they are 0.2px too low, because `97%` is 135.8px and not 136px. The 9 others are the period. With `136 0-136`, only the period is left.

The default font counts, because of `lh` and `em`. With the default font at 18px, the shadows go further, and 28,135 pixels change.

The page must have no doctype. With one, the margins and the color without a `#` are ignored, and 74,177 pixels change. Adding `px` and the `#` is not enough: html no longer fills the height of the window, it is only 17.8px high, and 54,027 pixels change. The CSS Battle judge gives the official code a 100% match.

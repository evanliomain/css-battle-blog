---
title: "The shadows turn with the box: six windows in 182 characters"
ref: 2025-12-16
permalink: /2025/12/16/the-shadows-turn-with-the-box/
description: "How two empty paragraphs with three shadows each, one of them turned by a quarter, draw the December 16, 2025 CSS Battle target."
target: /assets/targets/2025-12-16.png
target_url: https://cssbattle.dev/play/ujoQ19gIDKfouA2jBWyh
colors: ["#c06c88", "#411c56", "#b7d7cd"]
player: eguiluz
chars: 182
score: 670.59
match: 100
code: |
   <p><p><style>&{background:#C06C88;>*{margin:70 80;background:#411C56;*{height:40;margin:1.5 90 40;color:B7D7CD;box-shadow:var(--b,74q 0),-74q 0,11q 5pc;+*{rotate:90deg;--b:-11q -5pc
---

The December 16 target shows a dark purple rectangle on a mauve background, with six pale green rectangles inside, like the windows of a building. Three are lying and three are standing. David Eguiluz draws them with two empty paragraphs. Each one has three shadows, and the second one is turned by a quarter: its shadows turn with it.

Use **Teaching colors** to see which paragraph each window comes from.

{% include animations/2025-12-16.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<p><p><style>           /* a real no-break space: 1 character */
& {                           /* html */
  background: #C06C88;        /* the canvas */
  > * {                       /* head (not displayed) and body */
    margin: 70 80;            /* body: 240 × 160px */
    background: #411C56;
    * {                       /* the two p */
      height: 40;
      margin: 1.5 90 40;      /* each p: 60 × 40px */
      color: B7D7CD;          /* the color of the shadows */
      box-shadow:
        var(--b, 74q 0),      /* on the right, or --b */
        -74q 0,               /* on the left */
        11q 5pc;              /* below */
      + * {                   /* the second p */
        rotate: 90deg;        /* turns the box and its shadows */
        --b: -11q -5pc        /* replaces its first shadow */
```

## How it works

### 1. Two boxes for the backgrounds

There is no doctype, so the page is in quirks mode: a margin or a height without a unit is read in px.

`&` is html, with the mauve background. `>*` matches its children, head and body, but head is not displayed. The margins of body leave 400 − 160 = 240px of width. In quirks mode, body also fills the height: 300 − 140 = 160px. That is the purple rectangle, from (80, 70) to (320, 230).

### 2. Two empty paragraphs

The nested `*` matches the two p, and the style tag, which sits in the second p and is not displayed. The side margins of 90px leave 240 − 180 = 60px, and the height is 40px. The p have no background, so their own boxes do not show.

The no-break space is not white space for the HTML parser. It opens body and stays there as text, on a line that is 18px high in my Chrome. The first p comes after it: 70 + 18 + 1.5 = 89.5px from the top. Chrome paints it from y = 90.

Without this text, the top margin of the first p merges with the one of body. The p starts at y = 70, at the very top of the purple rectangle.

Between the two p, the margins of 40px and 1.5px merge too, and the larger one wins: 40px. So the second p is 40 + 40 = 80px lower than the first.

### 3. Three shadows for the first p

The shadows have no color, so they take the text color, `B7D7CD`. In quirks mode, `color` accepts a hex color without its `#`.

There is no blur and no spread: each shadow is a 60 × 40px rectangle, a copy of the box. `q` is a quarter of a millimeter, 0.945px, and `5pc` is 80px.

- `--b` is not defined here, so `var(--b,74q 0)` gives its fallback: 69.92px to the right.
- `-74q 0` goes 69.92px to the left.
- `11q 5pc` goes 80px down and 10.39px to the right.

These are the three lying windows.

### 4. A quarter turn for the second p

`+*` matches an element that comes right after another one: the second p. `rotate:90deg` turns it around its center, (200, 190). Its box and its shadows become 40 × 60px. The offsets turn as well: an offset of (x, y) ends up at (−y, x).

| | offset written | offset on screen |
| --- | --- | --- |
| `--b` | (−10.39, −80) | (80, −10.39) |
| second shadow | (−69.92, 0) | (0, −69.92) |
| third shadow | (10.39, 80) | (−80, 10.39) |

These are the standing windows: on the right, at the top and on the left.

### 5. A variable for one shadow only

The second and third shadows are the same for both p. Only the first one has to change. If the second p kept `74q 0`, this shadow would turn too, and end up below body, from y = 230 to 290.

So the second p defines `--b`, and `var()` puts this value in place of the fallback. The rest of the list does not have to be written again.

On the target, I measure:

| | x | y | size | drawn by |
| --- | --- | --- | --- | --- |
| top left | 100 to 160 | 90 to 130 | 60 × 40px | first p |
| top middle | 180 to 220 | 90 to 150 | 40 × 60px | second p |
| top right | 240 to 300 | 90 to 130 | 60 × 40px | first p |
| bottom left | 100 to 140 | 170 to 230 | 40 × 60px | second p |
| bottom middle | 180 to 240 | 170 to 210 | 60 × 40px | first p |
| bottom right | 260 to 300 | 150 to 210 | 40 × 60px | second p |

No window covers another one. Two of them run through the empty box of the other p: it has no background, so it hides nothing.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids a second list. With `74q 0` in the first list, and `box-shadow:-11q -5pc,-74q 0,11q 5pc` in place of `--b:-11q -5pc`, the same picture takes 195 characters.
- The three shadows share the text color. With `#B7D7CD` written in each of them and in `--b`, and no `color`, the same picture takes 197 characters.
- `B7D7CD` saves the `#`. With it, the same picture takes 183 characters. The two backgrounds keep theirs: the `background` shorthand does not accept a color without it. With `C06C88` on html (181 characters), 81,600 pixels change.
- The no-break space costs one character. Without it (181 characters), 12,280 pixels change. A plain space (182 characters) is dropped by the parser, and the same 12,280 pixels change. A letter `a` (182 characters) also makes a line, but it shows, in black: 50 pixels change.
- `q` saves a character each time. With `70px` and `10px` in place of `74q` and `11q`, the code takes 186 characters. The edges then fall on whole pixels, and 480 pixels change.
- `5pc` is one character shorter than `80px`, and it is there twice. With `80px`, the same picture takes 184 characters.
- The space in `-11q -5pc` is needed. Without it (181 characters), `q-5pc` reads as one unit, the second p loses its three shadows, and 7,320 pixels change.
- `rotate:90deg` is short. With `transform:rotate(90deg)`, the same picture takes 193 characters.
- The rules are nested. With `}&>*{` in place of `;>*{`, the same picture takes 183 characters.
- Nothing is closed at the end, not even the p. With `}}}}</style>` added, the same picture takes 194 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 480 pixels differ from the target. They are all on the edges of the windows, because the shadows do not fall on whole pixels. The largest difference is 73 levels out of 255. With `70px` and `10px` in place of `74q` and `11q`, no pixel differs.

The page must have no doctype. With one, the sizes without a unit and the text color are ignored, and 45,352 pixels change. With `px` and the `#` added, 4,000 pixels still change: body is only 139.5px tall. With `height:160px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

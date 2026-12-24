---
title: "Only the shadows show: three framed blue squares in 126 characters"
ref: 2025-11-25
permalink: /2025/11/25/only-the-shadows-show/
description: "How one list of three shadows on html and body, in two text colors, draws the three blocks of the November 25, 2025 CSS Battle target."
target: /assets/targets/2025-11-25.png
target_url: https://cssbattle.dev/play/Jln95CVsNhdvCm6UDZXb
colors: ["#aadbf7", "#243d83", "#328fc1"]
player: emohdaziz
chars: 126
score: 720.37
match: 100
code: |
  <stYle>*{background:#aadbf7;color:243D83;margin:155 87%75-18;box-shadow:73px 0,310q 0,61vh -5ch 0 5ch;*{color:328FC1;margin:20
---

The November 25 target shows three navy blocks on a light blue background: a big one in the middle, and a small one on each side. They touch, and they stand on the same line. Each block has a medium blue square inside, with a 20px navy frame around it. Mohamed Ali gives one list of three shadows to html and to body. The shadows of html make the navy blocks, the ones of body make the squares. The two boxes themselves cannot be seen.

Use **Teaching colors** to tell the boxes from their shadows, and **Wide view** to see the part of html that sticks out of the canvas.

{% include animations/2025-11-25.html lang=page.lang %}

## The code, spaced out

```css
<stYle>
* {                             /* html and body */
  background: #aadbf7;          /* the canvas */
  color: 243D83;                /* navy, for the shadows of html */
  margin: 155 87% 75 -18;       /* html: 70 × 70px, at the left edge */
  box-shadow:                   /* no color: the text color is used */
    73px 0,                     /* left block */
    310q 0,                     /* right block, 292.91px further */
    61vh -5ch 0 5ch;            /* big block: 183px right, 40px up, 40px bigger */
  * {                           /* body */
    color: 328FC1;              /* medium blue, for the shadows of body */
    margin: 20                  /* 30 × 30px, in the middle of html */
```

## How it works

### 1. Two boxes at the left edge

There is no tag other than `<stYle>`: tag names can mix capitals and small letters. The browser adds html, head and body. The style tag ends up in head, and neither is displayed. Two boxes are left, html and body.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read as pixels, and html fills the height of the window minus its margins: 300 − 155 − 75 = 70px. For the width, 87% of 400px is 348px, and the left margin is negative: 400 − 348 + 18 = 70px.

The nested `*` matches what is inside html. body has a margin of 20px on every side, and in quirks mode it also fills the height of html: 70 − 2 × 20 = 30px, both ways.

| | x | y | size |
| --- | --- | --- | --- |
| html | -18 to 52 | 155 to 225 | 70 × 70px |
| body | 2 to 32 | 175 to 205 | 30 × 30px |

### 2. A shadow is a copy of the box

With no blur and no spread, a shadow has the size of its box. The first two only move to the right:

- `73px 0` puts a navy square from x = 55 to x = 125;
- `310q 0` puts another one 292.91px further than html, from x = 274.91 to x = 344.91. One `q` is a quarter of a millimeter, 0.945px.

### 3. The third shadow grows

`61vh` is 61% of the 300px of height: 183px. That centers the shadow on x = 200. `5ch` is five times the width of a 0. In my Chrome, that is 40px, on html and on body.

The shadow goes up by 40px, and its spread adds 40px on every side: 70 + 2 × 40 = 150px. The bottom goes up by 40px, then down by 40px. So it stays at y = 225, on the same line as the two small blocks.

### 4. The same list on body, in another color

The shadows have no color in the code, so they take the text color of their box. body matches the first rule too, so it gets the same list. Only its `color` changes, and its three shadows are medium blue.

body is painted after html, so its shadows go on top. Both boxes have the same center, and their shadows have the same offsets and the same spread. The 20px of margin between html and body are found again in each block:

- 70 − 30 = 40px for the small ones, 20px on each side;
- 150 − 110 = 40px for the big one, 20px on each side too.

### 5. The boxes cannot be seen

The boxes are on the canvas, for the most part: html up to x = 52, body in full. But the background of html goes to the whole canvas, and html paints nothing in its own box. body does paint its background, in the same light blue. When I turn it red, a red square of 900 pixels shows up at the left edge.

The left block starts at x = 55, 3px after the right edge of html.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| left block | 55 to 125 | 155 to 225 | 70 × 70px |
| big block | 125 to 275 | 75 to 225 | 150 × 150px |
| right block | 275 to 345 | 155 to 225 | 70 × 70px |
| left square | 75 to 105 | 175 to 205 | 30 × 30px |
| big square | 145 to 255 | 95 to 205 | 110 × 110px |
| right square | 295 to 325 | 175 to 205 | 30 × 30px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The list of shadows is written once, with no color in it. With the list written twice and a color in each shadow, the same picture takes 183 characters.
- `color` accepts a color without its `#` in quirks mode. With the two `#`, the same picture takes 128 characters.
- The left margin of -18px goes well with short units: the right margin is then exactly `87%`, and the offset of the big block is exactly `61vh`. With html 4px further left, `margin:155 88%75-22` and shadows at `77px`, `297px` and `187px`, the code takes 128 characters.
- No space is needed after a `%` or before a minus sign: `155 87%75-18` is four values. With both spaces, the same picture takes 128 characters. With `348` in place of `87%`, a space comes back, and the same picture takes 127 characters.
- `61vh` is one character shorter than `183px`: with `183px`, the same picture takes 127 characters.
- `5ch` is one character shorter than `40px`. With `40px` in both places, the same picture takes 128 characters.
- `310q` is one character shorter than `293px`. With `293px`, the code takes 127 characters, and 200 pixels change.
- The 0 before the last `5ch` is the blur. Without it (124 characters), `5ch` becomes the blur, the big block does not grow, and 24,858 pixels change.
- Without the spread and the blur (120 characters), the middle block is only 70px wide, and 21,600 pixels change.
- The rules are nested. With `*{` and `* *{` side by side, the same picture takes 128 characters.
- The margins have no unit. With `px`, the same picture takes 135 characters: a space is also needed before `-18px`, because `75px-18px` is read as a single value.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 200 pixels differ from the target. They are four columns, one pixel wide, on the edges of the right block and of its square. `310q` is 292.91px, so these edges fall 0.09px before the whole pixel. With `293px` in place of `310q`, no pixel differs.

The page must have no doctype. With one, the margins without a unit and the colors without a `#` are ignored, and 34,292 pixels change. Adding `px` and `#` is not enough: html is only 20px high and body has no height left, and 14,500 pixels change. The CSS Battle judge gives the official code a 100% match.

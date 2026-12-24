---
title: "Nine dots, five in sight: a row of discs in 140 characters"
ref: 2025-05-06
permalink: /2025/05/06/nine-dots-five-in-sight/
description: "How one dotted border, sized by the text of body, h2 and h1, draws the five green discs of the May 6, 2025 CSS Battle target."
target: /assets/targets/2025-05-06.png
target_url: https://cssbattle.dev/play/KqqVsiGHvJ8j5uxoMofQ
colors: ["#4e4b44", "#ebf6f0", "#4a9a86"]
player: selenit
chars: 140
score: 705.33
match: 100
code: |
  <h2><h1><style>&{background:#4E4B44;border-top:solid 58vw#EBF6F0;*{border-top:5ch dotted#4A9A86;margin:-5%36;*{margin:-50 min(9em - 41vw)-70
---

The May 6 target shows five green discs in a row, on the line between a greenish white sky and a brown gray ground. They grow up to the middle, then shrink. Ilya Streltsyn gives the same dotted top border to body, h2 and h1. Its thickness follows the text size, so each box has bigger dots than the one before. The three borders have nine dots in all, and four of them end up under bigger ones.

Use **Teaching colors** to see which box each disc comes from.

{% include animations/2025-05-06.html lang=page.lang %}

## The code, spaced out

```css
<h2><h1>                               /* two empty headings, side by side in body */
<style>
& {                                    /* html */
  background: #4E4B44;                 /* the ground, on the whole canvas */
  border-top: solid 58vw#EBF6F0;       /* the sky: 232px */
  * {                                  /* body, h2 and h1 */
    border-top: 5ch dotted#4A9A86;     /* 40px, 60px, 80px in my Chrome */
    margin: -5%36;                     /* body: up 20px, 328px wide */
    * {                                /* h2 and h1 only */
      margin: -50 min(9em - 41vw)-70   /* sides: 52px for h2, 124px for h1 */
```

## How it works

### 1. A border makes the sky

The brown gray background of html covers the whole canvas. Its top border is painted over it. `58vw` is 58% of the 400px of the canvas: 232px. The last 300 − 232 = 68px are the ground.

Everything else is inside html, so it starts under this border, at y = 232.

### 2. Three boxes, one dotted border

An h1 cannot stay open inside an h2: when the browser reads `<h1>`, it closes the h2. The two headings are therefore side by side, both in body.

`*` inside `&{…}` matches everything inside html, so body, h2 and h1 all get the border. In a `dotted` border, each dot is as wide as the border is thick. `5ch` is five times the width of a 0, which follows the text size of each box. In my Chrome:

| | text | width of a 0 | border |
| --- | --- | --- | --- |
| body | 16px | 8px | 40px |
| h2 | 24px | 12px | 60px |
| h1 | 32px | 16px | 80px |

These are the sizes of the discs of the target: 40, 60, 80, 60 and 40px. The boxes are empty and have no background, so only the dots show.

### 3. Three rows on the same line

To have its dots centered on y = 232, each border must start half its thickness higher: at 212, 202 and 192.

- **body**: a margin in % is a share of the width, even at the top. `-5%` is -20px: 232 − 20 = 212.
- **h2**: the inside of body starts under its border, at 212 + 40 = 252. With `-50`, h2 starts at 202.
- **h1**: h2 ends at 202 + 60 = 262. Between h2 and h1, two margins meet: the `-70` under h2 and the `-50` over h1. Two negative margins that touch are not added up, only the larger one counts: 262 − 70 = 192.

I checked this last point by putting -60 in place of `-50`: h2 goes to 192, and h1 to 182, still 70px above the bottom of h2.

### 4. One margin, two widths

body has 36px on each side, so it is 400 − 2 × 36 = 328px wide. The headings then need two different side margins, and `9em - 41vw` gives both. `1em` is the text size, and `41vw` is 164px:

- h2: 9 × 24 − 164 = 52px, which leaves 328 − 2 × 52 = 224px;
- h1: 9 × 32 − 164 = 124px, which leaves 328 − 2 × 124 = 80px.

`min()` with a single value has nothing to compare. It is only there because a subtraction needs a function around it.

### 5. Nine dots, five in sight

The browser picks the number of dots, and spreads them from one end of the border to the other. I colored each border alone in my Chrome to count them:

| | width | dots | centers (x) |
| --- | --- | --- | --- |
| body | 328px | 5 | 56, 128, 200, 272, 344 |
| h2 | 224px | 3 | 118, 200, 282 |
| h1 | 80px | 1 | 200 |

h2 and h1 come after body, so they are painted over it. The 60px dots of h2 cover the second and fourth dots of body. The dot of h1 covers the two dots in the middle. Everything is the same green, and five discs are left to see.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One calculation replaces two margins. With `*{margin:-50 52}h1{margin:-70 124`, the same picture takes 142 characters.
- With 52px for both headings, `margin:-50 52-70` (127 characters), h1 is as wide as h2 and shows two dots. 6,591 pixels change.
- `min(` is one character shorter than `calc(`. With `calc(`, the same picture takes 141 characters.
- The spaces around the minus sign have to stay. Without the second one (139 characters), the whole margin is ignored, the headings go back to `-5%36`, and 11,976 pixels change.
- `5ch` grows with the text. With `40px` (141 characters), all the dots are 40px wide, and 7,163 pixels change. `2.5em` gives the same picture in 142 characters.
- The order of the headings matters. With `<h1><h2>` (140 characters too), h2 is painted over h1, both rows are 10px too low, and 4,592 pixels change.
- Without the last `-70` (137 characters), h1 is 20px too low, and 3,022 pixels change.
- `-5%` needs no space after it, `-20` does. With `-20 36`, the same picture takes 141 characters.
- `58vw` is one character shorter than `232px`. With `232px`, the same picture takes 141 characters.
- The rules are nested. With the three rules side by side, `&{`, `& *{` and `& * *{`, the same picture takes 146 characters.
- The margins have no unit: the page has no doctype, so it is in quirks mode, where they are read as pixels. With `px`, the same picture takes 146 characters.
- No space before the two `#` of the borders. With them, the same picture takes 142 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 151 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 997 pixels differ from the target. All of them are on the edges of the five discs, less than 1px away from the circle. The sky, the ground and the line between them are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 15,717 pixels change. With `px` added, the borders are back in place, and only 263 pixels change, on the edges of the discs. The CSS Battle judge gives the official code a 100% match.

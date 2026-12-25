---
title: "The pupil and the hole share one gradient: an eye in 171 characters"
ref: 2025-03-22
permalink: /2025/03/22/the-pupil-and-the-hole-share-one-gradient/
description: "How one radial gradient read with two font sizes, two p with a giant font and a diamond draw the eye of the March 22, 2025 CSS Battle target."
target: /assets/targets/2025-03-22.png
target_url: https://cssbattle.dev/play/bAHs8Emp9eq3GqgvvkzC
colors: ["#fade8b", "#e3516e"]
player: selenit
chars: 171
score: 678.39
match: 100
code: |
  <p>.<p>.<style>*{background:radial-gradient(1q,#0000.07ch,#E3516E 0 2.5ch,#FADE8B)fixed}p{font:89em/53q a;margin:80 0-40}&>*{clip-path:polygon(50%-19%,89%73q,50%76%,11%73q
---

The March 22 target looks like an eye. On a pale yellow background, a flattened pink hexagon is cut in two by a horizontal yellow band. In the middle, a round yellow hole surrounds a small pink disc. Ilya Streltsyn writes a single gradient for every box. With the font of html, it draws the small disc. With a font 89 times larger, on two p, the same values draw pink bands with a round hole. A diamond then cuts the ends of the bands.

Use **Teaching colors** to tell the boxes apart, and **Wide view** to see the text of the page, two giant dots below the canvas.

{% include animations/2025-03-22.html lang=page.lang %}

## The code, spaced out

```css
<p>.                            /* a dot, to give p a line */
<p>.
<style>
* {                             /* html, body and both p */
  background:
    radial-gradient(
      1q,                       /* tiny: every stop is farther away */
      #0000.07ch,               /* transparent: 0.56px, or 49.84px on p */
      #E3516E 0 2.5ch,          /* pink: up to 20px, or 1780px on p */
      #FADE8B                   /* then yellow */
    )
    fixed                       /* one center for all: (200, 150) */
}
p {
  font: 89em/53q a;             /* 1424px, on a line of 50.08px */
  margin: 80 0-40               /* 40px between the two p */
}
& > * {                         /* body (and head, not displayed) */
  clip-path: polygon(           /* a diamond */
    50%-19%,                    /* top: above body */
    89%73q,                     /* right */
    50%76%,                     /* bottom */
    11%73q                      /* left */
```

## How it works

### 1. Four boxes, one background

The browser adds html, head and body. The second `<p>` closes the first one, and the `<style>` tag ends up inside the second p. head and style are not displayed, so four boxes are left: html, body, and two p, one below the other.

`*` gives them all the same background. The background of html goes to the whole canvas. body is painted over it, then both p.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 8 to 392 | 80 to 332 | 384 × 252px |
| first p | 8 to 392 | 80 to 130.08 | 384 × 50.08px |
| second p | 8 to 392 | 170.08 to 220.16 | 384 × 50.08px |

### 2. The same values, two sizes

`ch` is the width of a 0 in the font of the box. `89em` multiplies the 16px of body by 89, and `ch` grows with it. This is what I measure:

| | html and body | p |
| --- | --- | --- |
| `1em` | 16px | 1424px |
| `1ch` | 8px | 712px |
| `.07ch`, the end of the transparent part | 0.56px | 49.84px |
| `2.5ch`, the end of the pink | 20px | 1780px |

On html, this makes a pink disc with a radius of 20px, on yellow: the pupil. The transparent part is there too, but it is smaller than a pixel. At the center of the canvas, the four pixels are plain pink.

On p, the transparent part becomes a hole with a radius of 49.84px. The rest is pink, because yellow only starts at 1780px. Through the hole, the yellow of the page shows.

body has the same font as html, so the same picture too. Its copy falls exactly on the one of html. If I remove it, no pixel changes.

### 3. One center for all

Without `fixed`, each p would put its gradient in the middle of its own box, and each band would have its own hole. With `fixed`, the gradient is placed in the window of the page. All the centers are at (200, 150).

So the two bands hold the top and the bottom of the same hole, and the pupil sits right in the middle.

### 4. A dot to hold the band

An empty p has no line, so no height. The dot gives it one. In `font:89em/53q a`, `53q` is the height of that line: 50.08px, whatever the size of the text.

The dot itself is giant. In my Chrome, it is 158px wide. But with such a large font, it is painted far below its line. The first one goes from y = 427 to y = 585, the second one is 90px lower. Both are below the canvas, and outside the diamond too.

### 5. The margins

Each p has a margin of 80px at the top and of -40px at the bottom. Between the two p, a positive and a negative margin add up: 80 − 40 = 40px. That is the yellow band.

The margins of the p also merge with the 8px margin of body. At the top, the larger one wins: body starts at y = 80, with the first p. At the bottom, 8 − 40 = -32px.

The page has no doctype, so it is in quirks mode. There, body fills the height of the window, minus its margins: 300 − 80 + 32 = 252px. It ends 32px below the canvas. The 8px on the left and on the right are still there, so body is 384px wide.

### 6. A diamond makes a hexagon

`&>*` matches the children of html: head and body. The polygon is measured on the box of body, and it cuts both p with it.

| | x | y |
| --- | --- | --- |
| top | 200 | 32.12 |
| right | 349.76 | 148.98 |
| bottom | 200 | 271.52 |
| left | 50.24 | 148.98 |

This is a diamond, with only four points. But the bands start at y = 80 and end at y = 220.16. They never reach its top and bottom points. The two tips are cut flat, and the diamond looks like a hexagon.

Around the diamond, the yellow of html takes over. The edge of body doesn't show, yellow on yellow.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top band | 137 to 263 at the top, 74 to 325 at the bottom | 80 to 130 |
| bottom band | 75 to 324 at the top, 138 to 262 at the bottom | 170 to 220 |
| hole | 150 to 250 | 100 to 200 |
| pupil | 180 to 220 | 130 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gradient is written once, for the pupil and for the hole. With one gradient for html and another for p, the shortest version I wrote takes 198 characters, and 52 pixels change on the edge of the hole.
- `font:89em/53q a` does two jobs: the size of the hole and the height of the bands. Without the dots, with `font:89em a;height:53q`, the same picture takes 176 characters.
- Without the dots (169 characters), the p have no height: both bands disappear, and 14,974 pixels change.
- Without the font (155 characters), the p have the same gradient as html, at the same place. Both bands blend into the page, and 14,974 pixels change.
- Without `/53q` (167 characters), each p is 1638px high in my Chrome, and 41,343 pixels change.
- `ch` is half an `em` here, so the numbers are shorter. With `.035em` and `1.25em`, the same picture takes 173 characters.
- `#0000.07ch` needs no space: a dot can't be part of a color. With a space, the same picture takes 172 characters.
- The `0` before `2.5ch` starts the pink right after the transparent part. Without it (169 characters), transparent slowly turns into pink, and 16,177 pixels change.
- `1q` is the radius of the gradient, but the last stop is farther away. So yellow, with no position, starts right after the pink. With `circle` (175 characters), it is pushed to the farthest corner, everything is blurred, and 104,168 pixels change. It takes `circle` and a `0` after the last color, 177 characters, to get the same picture.
- Without `fixed` (166 characters), each gradient has its own center, and 6,916 pixels change.
- Without the -40, `margin:80 0` (168 characters), the second band is 40px too low and body is less high. 8,368 pixels change.
- The margins have no unit. With `px`, the same picture takes 175 characters.
- `&>*` is one character shorter than `body`, which gives the same picture.
- `clip-path` has to be on body. In the rule of p (167 characters), each band is cut by its own small diamond, and 8,036 pixels change. On html, with `&{` (169 characters), the yellow page is cut too, and 83,082 pixels change.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 181 characters.

## If you try it at home

In my Chrome (version 159, on macOS, when this was written), 639 pixels differ from the target. All of them are on the edges of the two discs and on the slanted edges, which are less than 2px away from the target, measured along a row. The horizontal edges are identical. A headless Chrome 134, from March 2025, gives me exactly the same picture.

On a high-density screen, the tiny transparent part of html shows. At twice the size, four of the small pixels at the center of the pupil are white.

The page must have no doctype. With one, the margins without a unit are ignored, both bands leave the canvas, and 14,974 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 140px high. The diamond is smaller, and 8,862 pixels change. The CSS Battle judge gives the official code a 100% match.

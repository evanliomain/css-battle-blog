---
title: "The space that holds two triangles: four bars cut by a V in 126 characters"
ref: 2025-04-22
permalink: /2025/04/22/the-space-that-holds-two-triangles/
description: "How one outline and one clip-path, shared by body and an h1, draw the four bars of the April 22, 2025 CSS Battle target."
target: /assets/targets/2025-04-22.png
target_url: https://cssbattle.dev/play/PdtKJ7gdZvEqYRpATU36
colors: ["#5a9f48", "#2a2753"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  <h1> <style>&{background:#5A9F48;*{outline:5ch solid#2A2753;margin:25%185;*{margin:0-70}clip-path:polygon(-384%0,483%0,50%100%
---

The April 22 target shows four vertical midnight blue bars on a green background. They are flat at the top, and a wide V cuts them at the bottom. The two in the center are long, the two on the outside are only small triangles. Ilya Streltsyn gives the same outline and the same clip-path to body and to an h1. body makes the two long bars, the h1 makes the two triangles. The h1 holds a single no-break space: nobody sees it, but without it the triangles disappear.

Use **Teaching colors** to tell the outline of body from the one of the h1.

{% include animations/2025-04-22.html lang=page.lang %}

## The code, spaced out

```css
<h1>&nbsp;                    /* one invisible line of text */
<style>
& {                           /* html */
  background: #5A9F48;        /* the green, on the whole canvas */
  * {                         /* body and h1 */
    outline: 5ch solid#2A2753; /* body: 40px, h1: 80px */
    margin: 25%185;           /* body: 30 × 100px, in the center */
    * {                       /* h1 */
      margin: 0-70            /* 170px wide, sticks out of body */
    }
    clip-path: polygon(       /* body and h1: a triangle on each one */
      -384%0,                 /* body: x = 69.8, h1: x = -537.8 */
      483%0,                  /* body: x = 329.9, h1: x = 936.1 */
      50%100%                 /* the tip, at the bottom of the box */
```

## How it works

### 1. Two see-through boxes

The browser adds html, head and body. The no-break space and the `<style>` tag end up inside the h1. head and style are not displayed.

- `&` matches html. It only gets the background, which goes to the whole canvas. html has no clip-path, so nothing cuts the green.
- The first `*` matches everything inside html, so body and h1.
- The second `*` goes one level deeper. It matches h1, but not body.

`25%` is a part of the width of the canvas, even at the top and at the bottom: 100px. On the sides, 400 − 2 × 185 = 30px are left. The page has no doctype, so it is in quirks mode. There, a margin without a unit is read in pixels, and body fills the height of the window, minus its margins: 300 − 2 × 100 = 100px.

The h1 gets both margins. They have the same weight, so the last one wins: `0-70`, which is 0 and -70px. The h1 starts at the top of body, and sticks out by 70px on each side: 30 + 2 × 70 = 170px.

### 2. A space gives the h1 its height

A no-break space counts as text. The h1 has one line, 37px high in my Chrome. A normal space at the start of a block is dropped: the h1 would be 0px high.

| | x | y | size |
| --- | --- | --- | --- |
| body | 185 to 215 | 100 to 200 | 30 × 100px |
| h1 | 115 to 285 | 100 to 137 | 170 × 37px |

### 3. The same 5ch, two outlines

An outline is drawn around a box, on the outside, and takes no room. `ch` is the width of a 0.

- In body, the text is 16px and a 0 is 8px wide. `5ch` is 40px: the outline goes from x = 145 to x = 255.
- The browser gives an h1 a text of 2em, so 32px. A 0 is 16px wide and `5ch` is 80px: the outline goes from x = 35 to x = 365.

The sides of these two frames are the four bars: 145 to 185 and 215 to 255 for body, 35 to 115 and 285 to 365 for the h1. The 30px between 185 and 215 are the box of body itself, which is empty. The 30px between 115 and 145, and between 255 and 285, are inside the box of the h1, where the outline of body doesn't reach.

At this point there is far too much blue. The two frames also have a top and a bottom.

### 4. One clip-path, two triangles

The clip-path comes after the inner rule, but it still belongs to the first `*`. So it applies to body and to the h1. Its % are parts of each box, and the points can fall outside it:

| | left point | right point | tip |
| --- | --- | --- | --- |
| body | (69.8, 100) | (329.9, 100) | (200, 200) |
| h1 | (-537.8, 100) | (936.1, 100) | (200, 137) |

The clip also cuts what is painted outside the box, so it cuts the outline. Both triangles start at the top of the boxes, at y = 100. That is the flat top of the bars: the top of the two frames is gone.

The triangle of the h1 is very wide and very flat. It ends at y = 137, where the bottom of its frame starts. Only the two sides are left, 37px high at most.

The triangle of body is the V. It cuts the outline of body, and also the h1, which is inside body. The h1 is cut twice. Without its own clip, the bottom of its frame would fill the V below y = 137, and 2,491 pixels would change.

### 5. The V on the target

On the target, the edges of the V go down by 0.77px for each pixel to the side. Drawn further, the two lines meet at the tip of the triangle of body, around (200, 200). The bars stop before it, because the box of body is empty.

| | x | y at the outer side | y at the inner side |
| --- | --- | --- | --- |
| left triangle | 70 to 115 | 100 | 134 |
| left bar | 145 to 185 | 158 | 188 |
| right bar | 215 to 255 | 158 | 188 |
| right triangle | 285 to 329 | 100 | 134 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The no-break space is one character. Without it (125 characters), or with a normal space, the h1 is 0px high, its triangle is empty, and 1,627 pixels change: the two small triangles are gone. With `height:37` on the h1 in its place, the same picture takes 135 characters. Written `&nbsp;`, it takes 131.
- The h1 is there for its big text. With `<p>` (125 characters), the line is only 18px high and the outline 40px thick. The small triangles are cut shorter, and 565 pixels change.
- `5ch` is shorter than `40px`, and it can have two sizes. With `40px` (127 characters), the outline of the h1 stops at x = 75, before the point of the V, and 28 pixels change.
- The % of the clip-path also have two sizes. With `-115px 0,145px 0` (130 characters), the triangle of the h1 only goes from x = 0 to x = 260. The right triangle disappears, the left one is cut shorter, and 1,088 pixels change.
- The clip-path comes last. Its parenthesis and the braces after it can stay open. With the clip-path before the inner rule, the same picture takes 127 characters.
- It has to be outside the inner rule. Inside it (126 characters too), only the h1 is cut, and 14,529 pixels change.
- Without `*{margin:0-70}` (112 characters), the small triangles disappear, and the same 1,627 pixels change.
- `25%` is one character shorter than `100` with its space. With `margin:100 185`, the same picture takes 127 characters.
- No space after a `%`, before a `-` or before a `#`. With `polygon(-384% 0,483% 0,50% 100%`, the same picture takes 129 characters. With `0 -70`, or with a space before the `#` of the outline, it takes 127.
- The rules are nested. Written side by side, with `* *{` and `h1{`, the same picture takes 130 characters.
- The margins have no unit. With `px`, the same picture takes 130 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 137 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 276 pixels differ from the target. All of them are on the two lines of the V, less than 1.5px away. The other edges are identical.

The largest gap is at the bottom of the two small triangles. Along x = 115, the target goes down to y = 134, my render stops at 132.8. The flat triangle of the h1 cuts this corner. With a height of 40px on the h1 in place of the space, 15 pixels change there, and the corner goes down to 134.3.

The page must have no doctype. With one, the margins without a unit are ignored, and 8,125 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 37px high, and 4,905 pixels change. The CSS Battle judge gives the official code a 100% match.

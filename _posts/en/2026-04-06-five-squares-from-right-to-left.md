---
title: "Five squares from right to left: three rows in 244 characters"
ref: 2026-04-06
permalink: /2026/04/06/five-squares-from-right-to-left/
description: "How one shared border and one shared clip-path draw three rows, and how a negative margin lays five images from right to left, in the April 6, 2026 CSS Battle target."
target: /assets/targets/2026-04-06.png
target_url: https://cssbattle.dev/play/QLe0Kvi38Z20upzDCEiK
colors: ["#1f1446", "#ffca00", "#4a9a88"]
player: jrojko
chars: 244
score: 639.09
match: 100
code: |
  <p a><p><a><a><a></a><p><img><img><img><img><img><style>&{background:#1F1446}[a],p *{border:var(--b,5vw#FFCA00)solid;border-radius:9q}p{margin:20 52 70;*{margin:0-340 0 240}a{margin:0 50 0 0;--b:32q#5B9C}+*{height:40}clip-path:inset(0 round 1in
---

The April 6 target shows three rows on a navy canvas: a long yellow pill, three green blocks and five small yellow squares. Each row has round ends. Juraj Rojko draws each row with one paragraph. The shapes are only borders, and one `clip-path` rounds the ends of the three rows. The five squares are laid from right to left, with a big negative margin.

With **Teaching colors**, each kind of element gets its own color.

{% include animations/2026-04-06.html lang=page.lang %}

## The code, spaced out

```css
<p a>                       <!-- row 1: the long pill -->
<p><a><a><a></a>            <!-- row 2: three links -->
<p><img><img><img><img><img> <!-- row 3: five images -->
<style>
& { background: #1F1446 }   /* html: the canvas */
[a], p * {                  /* the first p, the links, the images */
  border: var(--b, 5vw #FFCA00) solid; /* 20px of yellow, unless --b exists */
  border-radius: 9q;        /* 8.5px */
}
p {
  margin: 20 52 70;         /* 280px wide, 70px between the rows */
  * { margin: 0 -340 0 240 } /* images: from right to left */
  a {
    margin: 0 50 0 0;       /* links: 50px between them */
    --b: 32q #5B9C;         /* 30px of green once painted */
  }
  + * { height: 40 }        /* the second and third p */
  clip-path: inset(0 round 1in /* the round ends */
  /* the end of the code closes the rest */
```

## How it works

### 1. Three paragraphs, very few closing tags

A `<p>` cannot contain another `<p>`. So when a new one opens, the browser closes the one before it. In the same way, a new `<a>` closes the open one. I read the DOM in my Chrome: body has three `<p>`. The first is empty, the second holds three `<a>` side by side, and the third holds five `<img>` and the `<style>`, which is not displayed.

The margins have no unit: CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px. body keeps its default margin of 8px. With `52` more on each side, a paragraph starts at x = 60 and is 400 − 2 × 60 = 280px wide.

Vertical margins collapse: between two paragraphs, only the larger of 70 and 20 counts. The three boxes are 40px high and start at y = 20, 130 and 240.

### 2. The first row is a border

The first paragraph has no content, so its height is 0. Its border is `5vw`, 5% of 400px: 20px. 20 at the top and 20 at the bottom make a bar 40px high. The attribute `a` is there to target this paragraph alone, with `[a]`.

The border's width and color come from `var(--b,5vw#FFCA00)`. When `--b` does not exist, the browser takes what follows the comma. This is the case here, and for the images too.

### 3. One cut for the three rows

`clip-path:inset(0 round 1in)` keeps only what is inside the paragraph's box, with rounded corners. `1in` is 96px, but two 96px corners do not fit in a height of 40px. The browser scales the radius down until they fit: 20px. Each end is a half circle, and the bar becomes a pill.

This rule is on `p`, so the two other rows are cut the same way.

### 4. Links that are too tall

For the links, `--b` exists: `32q#5B9C`. `32q` is 32 quarters of a millimeter, 30.24px, and my Chrome computes a 30px border. A link is inline and empty: 30 + 0 + 30 = 60px wide. In height, there is also the line of text it would hold, 18px in my Chrome: 30 + 18 + 30 = 78px.

getBoundingClientRect gives three 60 × 78 boxes at x = 60, 170 and 280, from y = 100 to y = 178. The second paragraph goes from y = 130 to y = 170, thanks to `height:40`. Its cut removes the top and the bottom of the links, with their small round corners. The straight sides are left, and only the ends of the row are round.

`#5B9C` is a short form with transparency: `#55BB99` at 80%. Over the navy, it becomes `#4a9a88`.

### 5. Five images, from right to left

An `<img>` without a source is empty: only its border shows, a 40 × 40 square with 8.5px corners. Its margins are 240px on the left and −340px on the right.

The left margin puts the first image at 60 + 240 = 300, the right end of the row. Then the line has moved by 240 + 40 − 340 = −60px. So the second image is 60px further left, at 240, and the next ones are at 180, 120 and 60. There is 20px between two squares.

Why backward? From left to right, five squares and their 20px margins take 5 × 60 = 300px, more than the 280px of the paragraph. The fifth one goes to the next line, and the cut hides it. With a line that moves back, there is always room.

### 6. Both ends of the row

The cut also applies to the third paragraph. It rounds the right side of the first image and the left side of the last one, with a 20px radius. All the other corners keep their 8.5px.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The fallback of `var()` saves one character. With `border:5vw solid#FFCA00` in the shared rule and `border:32q solid#5B9C` in the links' rule, the code has 245 characters, and the picture is the same.
- `</a>` is the only closing tag. Without it (240 characters), the browser opens a fourth link in the third paragraph, with the images inside. They inherit `--b` and become green 60 × 60 squares: 9,632 pixels change. With the closing tags of the other links and of the first two paragraphs (260 characters), the picture is the same.
- The backward margin costs three characters. With `margin:0 20 0 0` (241 characters), the fifth square is gone: 1,433 pixels change. Adding `text-wrap:nowrap;` to the paragraphs brings it back, but the code grows to 258 characters.
- The attribute is needed. Without it and without `[a],` (238 characters), the first paragraph has no border: the yellow pill is gone, the other rows move up, and 39,792 pixels change.
- `height:40` is only for the paragraphs that follow another one. With `height:40` directly in `p` (241 characters), the first row becomes a frame 80px high: 36,431 pixels change. Without any height (231 characters), the second row is only 18px high: 13,018 pixels change.
- `clip-path` does two jobs, the cut and the round ends. With `border-radius:1in;overflow:hidden` in its place (250 characters), the first row keeps the `9q` corners of `[a]`, which weighs more than `p`: 362 pixels change.
- `1in` is shorter than `20px`. With `20px` (245 characters), the picture is the same.
- `5vw` is one character shorter than `20px`, and `32q` one shorter than `30px`. Each longer spelling gives 245 characters and the same picture. The neighbors of `32q` do not fit: 610 pixels change with `31q`, 480 with `33q`.
- `#5B9C` is two characters shorter than the opaque `#4A9A88`. With the opaque color (246 characters), no pixel changes by more than 8.
- Nesting avoids repeating `p`. With separate rules, `p{…}`, `p *{…}`, `a{…}` and `p+*{…}`, the code has 248 characters and the picture is the same.
- `&` is three characters shorter than `html`. With `html` (247 characters), the picture is the same.
- No space before a `#`, a minus sign or after a parenthesis. With a space in `5vw #`, `) solid`, `0 -340` and `32q #` (248 characters), the picture is the same.
- The end of the code closes everything. With `)}</style>` (254 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target. 573 pixels differ from the target by more than 8 in one channel. All of them are on the round corners, within 0.94px of the curves. The green is also slightly different: `#4a9a88` in my render, `#4a9a86` in the target. The CSS Battle judge gives the official code a 100% match.

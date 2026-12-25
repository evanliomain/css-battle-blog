---
title: "One background line for three boxes: a 6, a disc and a ring in 204 characters"
ref: 2025-02-16
permalink: /2025/02/16/one-background-line-for-three-boxes/
description: "How a single background declaration, with two variables, paints html, body and a link to draw the February 16, 2025 CSS Battle target."
target: /assets/targets/2025-02-16.png
target_url: https://cssbattle.dev/play/xB7hCEdOEGdG2o1rdZla
colors: ["#668884", "#eed9d9"]
player: selenit
chars: 204
score: 657.23
match: 100
code: |
  <a><style>a{padding:60 46;--p:0 0/200%207%;box-shadow:1q 1in 0-33q#668884}*{--g:#0000 30px,#668884;+*{--g:#668884 0 32q,#EED9D9;--p:}background:radial-gradient(1q,var(--g)0 60px,#0000)var(--p,0/50%#EED9D9
---

The February 16 target shows a gray-green drawing on a pale pink background. It looks like a 6, a big dot and an "o". The two rings are cut, on the side of the dot, by a pink circle. Ilya Streltsyn writes `background` only once, for three boxes: html, body and an empty link. Two variables change what each box paints: two rings on html, a disc and a pink circle on body, a quarter of a ring on the link. The shadow of the link draws the bar of the 6.

Use **Teaching colors** to see which box paints what, and **Wide view** to see the box of the link, which starts above the canvas.

{% include animations/2025-02-16.html lang=page.lang %}

## The code, spaced out

```css
<a>                                /* an empty link, in body */
<style>
a {
  padding: 60 46;                  /* 92px wide, 120px high plus one line */
  --p: 0 0/200%207%;               /* one tile, larger than the box */
  box-shadow: 1q 1in 0-33q#668884; /* 96px lower, 31.2px smaller on each side */
}
* {                                /* html, body and a */
  --g: #0000 30px,#668884;         /* a hole, then gray-green: a ring */
  + * {                            /* body only */
    --g: #668884 0 32q,#EED9D9;    /* a gray-green disc, then pink */
    --p:;                          /* empty */
  }
  background:
    radial-gradient(
      1q,
      var(--g)0 60px,              /* the last color of --g stops at 60px */
      #0000                        /* nothing after that */
    )
    /* html only: tiles 200px wide, on pink */
    var(--p,0/50%#EED9D9
```

## How it works

The sizes of the link depend on the default font. The ones below are with Times New Roman, which puts the 6 where the target has it. In my Chrome, the default font is Times, and one part of the 6 moves by 1px: see the end of the post.

### 1. Three boxes, one declaration

The browser adds html and body. `<a>` goes into body. It is never closed, so `<style>` ends up inside it. Three boxes are displayed: html, body and `a`.

`*` matches all three. It gives them the same `background` and the same `--g`. The `+*` written inside it means `*+*`: an element that comes after a sibling. Only body does, because it comes after head. `a` is the first child of body, and `<style>` is the first child of `a`.

Here is what I read in each box:

| | size | `--g` | `--p` |
| --- | --- | --- | --- |
| html | 400 × 300px | `#0000 30px,#668884` | not set: the fallback `0/50%#EED9D9` |
| body | 384 × 284px | `#668884 0 32q,#EED9D9` | empty |
| `a` | 92 × 137px | `#0000 30px,#668884` | `0 0/200%207%` |

A variable is inherited, but only when no rule sets it. `a` is inside body, yet it does not get the disc: `*` matches `a` too, and gives it the ring back. `--p` is different. `*` does not set it, so without its own `--p`, `a` would inherit the empty one from body.

### 2. A gradient cut in two

`1q` is the radius of the gradient, less than 1px. It could be another length: the positions of the colors are all in px or in q, so they do not depend on it. It is there to make the gradient a circle.

`--g` only holds the start of the color list. Its last color has no position. The position comes after the variable, in `0 60px`. With the ring, the browser reads:

`#0000 30px, #668884 0 60px, #0000`

A color with two positions fills everything between them. The `0` is smaller than the 30px before it, so it is moved up to 30px. The result is transparent up to 30px, gray-green from 30 to 60px, then transparent again, with no blur in between.

### 3. html: two rings

On html, `--p` does not exist. `var(--p,0/50%#EED9D9` uses what follows the comma: position `0`, size `50%`, and the pink as background color.

The tiles are 200px wide and 300px high. There are two of them side by side, so there are two rings, centered at (100, 150) and (300, 150).

### 4. body: the disc and the cut

On body, `--p:` has nothing after the colon. That is a valid value, and it is empty. The fallback is not used: no 50%, and no pink that would hide html.

The gradient is then centered in the box of body. With its 8px margin, this box is 384 × 284px, and its center is at (200, 150). In quirks mode, body fills the height of the window.

`--g` gives a gray-green disc with a radius of `32q`, or 30.24px, then pink up to 60px. body is painted over html. Its pink circle goes from x = 140 to x = 260, and the two rings reach x = 160 and x = 240. So it takes a bite out of each one.

### 5. a: a quarter of a ring

The link has no text. Its padding makes the box: 2 × 46 = 92px wide. For the height, there is 60px above and below an empty line, and that line is 17px high in Times New Roman: 137px. The line starts at y = 8, so the box goes from y = −52 to y = 85, and from x = 8 to x = 100.

`200%207%` makes a tile of 184 × 283.6px, more than twice the box. The ring is in the middle of the tile:

- 200% puts the center on the right edge of the box, at x = 100;
- 207% puts it 4.8px below the bottom edge, at y = 89.8.

Only the top left part of the tile is inside the box. It shows a quarter of the ring, without its last 4.8px. It is the top of the 6.

### 6. The shadow: the bar

The quarter stops at y = 85, and the ring of html is lower. The shadow of `a` joins them. It is a copy of the box, moved by `1in`, or 96px, to the bottom, and by `1q` to the right. The `-33q` makes it 31.2px smaller on each side.

What is left goes from x = 40.1 to x = 69.8, and from y = 75.2 to y = 149.8. A shadow is not painted inside its own box, so the bar shows from y = 85, right where the quarter stops. It ends at the middle of the ring, where the ring is furthest to the left.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| rings, outer edge | 40 to 160 and 240 to 360, before the cut | 90 to 210 |
| rings, holes | 70 to 130 and 270 to 330 | 120 to 180 |
| disc | 170 to 230 | 120 to 180 |
| pink circle | 140 to 260 | |
| top of the 6 | up to 100 | outer edge 30, inner edge 60 |
| bar of the 6 | 40 to 70 | |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Without variables, the gradient has to be written twice. The shortest way I found takes 250 characters for the same picture.
- The empty `--p:` takes 5 characters with its semicolon. Without it (199 characters), body gets the pink and the 50% tiles too. It hides html, and 21,680 pixels change.
- Without the `--p` of `a` (187 characters), `a` inherits the empty value. Its ring lands in the middle of its box, which cuts it on both sides, and 2,858 pixels change.
- `0 0` needs both zeros. With a single one (202 characters), the tile is centered vertically, and 2,629 pixels change.
- With `200%200%` (204 characters too), the center is on the bottom edge of the box. The top of the 6 goes up, and 435 pixels change.
- `+*{` is written inside `*`. With a separate `body` rule, the same picture takes 206 characters.
- `background` comes last, after the nested rule. The code can then stop in the middle of `var()`. With `)}</style>`, the same picture takes 214 characters.
- The `0` before `60px` keeps the edge sharp. Without it (202 characters), the colors fade into each other, and 24,435 pixels change.
- Without `1q,` (201 characters), the gradient is an ellipse as large as its tile, and 103,132 pixels change.
- The `1q` of the shadow moves the bar by almost 1px. With `0` (203 characters), the bar starts at x = 39.2, and 259 pixels change. With `1px` (205 characters), 130 pixels change, by 8 color levels at most.
- `1in` is one character shorter than `96px`, for the same picture.
- `32q` is one shorter than `30px`. With `30px` (205 characters), 48 pixels change around the disc.
- `#0000` is shorter than `transparent`. With the word written twice, the same picture takes 216 characters.
- The padding has no unit: quirks mode reads it as pixels. With `px` twice, the same picture takes 208 characters.
- `200%207%`, `0-33q`, `33q#668884`, `50%#EED9D9` and `)0 60px` all do without a space. Each space would add a character for the same picture.

## If you try it at home

In my Chrome (version 159 when this was written), 950 pixels differ from the target. The shapes are right, with one shift: the top of the 6 is at y = 31 instead of 30.

This comes from the font. By default, my Chrome uses Times, where the empty line of `a` is 18px high instead of 17. The box is then 138px high, and the center of its ring is 1px lower. With `font-family:times new roman` on `a`, the edges are at y = 30 and y = 60, like on the target. An older headless Chrome (version 134), where the default font is Times New Roman, gives exactly that picture with the official code.

Even then, 867 pixels differ. 839 of them are less than 1px away from the edge of a shape. The other 28 are at the bottom of the bar, and they are off by a single color level. In my Chrome, the gradients have no smoothing at all: without the shadow, my render has only two colors. The target has some smoothed pixels on its curves.

The page must have no doctype. With one, the padding is ignored, and 39,359 pixels change. With `padding:60px 46px`, 38,296 pixels still change: body is only 18px high, and html 34px, so the gradients are not centered at the same place. The CSS Battle judge gives the official code a 100% match.

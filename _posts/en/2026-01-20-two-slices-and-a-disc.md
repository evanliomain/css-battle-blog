---
title: "Two slices and a disc from one gradient: a twelve-ray sun in 156 characters"
ref: 2026-01-20
permalink: /2026/01/20/two-slices-and-a-disc/
description: "How one radial gradient, sliced twice on html and whole on body, draws the red sun of the January 20, 2026 CSS Battle target."
target: /assets/targets/2026-01-20.png
target_url: https://cssbattle.dev/play/sE7r0bPnmHOiAZqsWFIs
colors: ["#ac342e", "#fef6e2", "#fdf6e2"]
player: gunnar
chars: 156
score: 690.43
match: 100
code: |
  <style>*{*{--a:;font:2lh/1.5''}--g:radial-gradient(1q,#AC342E.56lh,#FEF6E2 0 5ch,#AC342E 0 60px,#0000);background:var(--g)var(--a,0/1q,var(--g)0/100%1q#eb22
---

The January 20 target shows a red disc in the center of a large cream disc. Three red bands go from it to each edge of the canvas, twelve in all, like the rays of a sun. Gunnar Bittersmann writes a single gradient, a set of rings, and uses it three times. On html, two thin slices of it are repeated and become the bands. On body, the whole gradient draws the two discs.

Turn on **Teaching colors** to tell the two images of html and the gradient of body apart.

{% include animations/2026-01-20.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  * {                            /* body only */
    --a: ;                       /* empty, but set */
    font: 2lh/1.5 '';            /* font of 36px, line of 54px */
  }
  --g: radial-gradient(1q,
    #AC342E .56lh,               /* a red disc */
    #FEF6E2 0 5ch,               /* then cream */
    #AC342E 0 60px,              /* then red */
    #0000);                      /* then nothing */
  background:
    var(--g)                     /* the gradient, on html and body */
    var(--a,
      0/1q,                      /* html only: slices 1q wide */
      var(--g) 0/100% 1q #eb22   /* html only: slices 1q high */
    );
}
```

## How it works

### 1. One rule for html, one for body

The `*` selector reaches html and body. The nested `*` means `* *`, an element inside another one. body is inside html, so it matches. html is inside nothing, so it does not.

The rules also reach head and style, but these are not displayed.

### 2. A gradient kept as text

`--g` is a custom property. It keeps the text of the gradient, and `.56lh` and `5ch` are only turned into pixels where `var(--g)` is used. So the same text gives two sizes.

`lh` is the line height, and `ch` is the width of a 0. In my Chrome:

| | html | body |
| --- | --- | --- |
| Font size | 16px | 36px |
| `1lh` | 18px | 54px |
| `1ch` | 8px | 18px |
| `.56lh` | 10.08px | 30.24px |
| `5ch` | 40px | 90px |

### 3. The font of body

`font:2lh/1.5''` sets three things: the size, the line height and the family. In a font size, `lh` is the line height of the parent. The parent is html, with a line of 18px, so the size is 36px. The line height is 1.5 × 36 = 54px.

`font` needs a family name to be valid. An empty name, `''`, is enough.

### 4. Hard edges

A stop at position 0 can't go back before the previous stop, so it moves up to it. The two colors meet at the same place, and the edge is sharp. `#FEF6E2 0 5ch` starts where the red ends, and goes up to `5ch`.

The last color, `#0000`, is transparent. It has no position, so it is at 100%, the radius of the gradient. This radius is only `1q`, a quarter of a millimeter, or 0.94px. That is before 60px too, so the last edge is also sharp. With a radius of 90px, the outer edges of the bands are blurred.

On html, this gives a red disc up to 10.08px, a cream ring up to 40px, a red ring up to 60px, then nothing.

### 5. A variable that is empty or not set

`var(--a,…)` uses what comes after the first comma only when `--a` is not set.

- On html, `--a` is not set. The rest is used, commas included: a position and a size for the first image, then a second image and a color.
- On body, `--a:;` sets it to an empty value. `var(--a,…)` gives nothing, and only `var(--g)` is left.

### 6. Two slices become bands

On html, the first image has the size `1q`. It is 0.94px wide, and as high as the canvas. The center of the rings is in the middle of the image, so only a thin column through the center fits. From top to bottom, it crosses red, cream, red, cream and red. The image is repeated from left to right, and each color becomes a horizontal band.

The second image has the size `100%1q`: the full width, and 0.94px high. It is repeated from top to bottom, and gives the vertical bands.

The center of the canvas is (200, 150). The horizontal bands go from y = 90 to 110, 140 to 160 and 190 to 210. The vertical bands go from x = 140 to 160, 190 to 210 and 240 to 260.

### 7. A cream almost like the other

`#eb22` is short for `#eebb2222`: a yellow with an opacity of 13%. Over the white of the page, I measure `#fdf6e2`. The cream of the gradient is `#fef6e2`: only one level of red more.

### 8. body covers the center

There is no doctype, so the page is in quirks mode, and body fills the height of the canvas. With its margins of 8px, it is 384 × 284px. Its center is also (200, 150).

Its gradient is not cut. The red disc has a radius of 30.24px, and the cream goes up to 90px. The next stop, 60px, is before 90px, so it moves up to 90px: the red ring has no width left. After it, the gradient is transparent, and the bands of html show.

The first image of html is painted over the second one, but you can't see it. The bands cross in nine squares, and their farthest corner is 84.9px from the center. The cream disc of body is painted in front, and covers them all.

| Shape | On the target |
| --- | --- |
| Horizontal bands | y = 90 to 110, 140 to 160, 190 to 210, cut by the left and right edges |
| Vertical bands | x = 140 to 160, 190 to 210, 240 to 260, cut by the top and bottom edges |
| Cream disc | radius of 90px, from x = 110 to 290 and from y = 60 to 240 |
| Red disc | radius of 30px, from x = 170 to 230 and from y = 120 to 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `--g` avoids writing the gradient again. With the gradient written twice, the same picture takes 202 characters.
- `--a` avoids a second `background`. Without it, and with `background:var(--g)` in the nested rule, the same picture takes 163 characters.
- `2lh` is one character shorter than `36px`. With `36px`, the same picture takes 157 characters.
- Without the `''`, the font is ignored. The gradient of body keeps the sizes of html, and 15,992 pixels change.
- A stop can have two positions. With `#FEF6E2 0,#FEF6E2 5ch` and `#AC342E 0,#AC342E 60px`, the same picture takes 172 characters.
- A radius of `1q` is shorter than `circle`, and the last color needs no position. With `circle` and `#0000 0`, the same picture takes 162 characters.
- `1q` is one character shorter than `1px`. With `1px` in the three places, the same picture takes 159 characters.
- `.56lh` starts with a dot, so it needs no space after `#AC342E`. With a space, the same picture takes 157 characters.
- `#eb22` is two characters shorter than `#FEF6E2`. With `#FEF6E2` (158 characters), 50,288 pixels change, by one level of red.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 166 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the bands are at the same place as on the target. 254 pixels differ by more than 8 in one channel. They are all on the edges of the two discs: 109 on the red one, and 145 on the cream one. The background also has one level of red less than the target, on 50,288 pixels.

With a doctype, the whole canvas is red. The CSS Battle judge gives the official code a 100% match.

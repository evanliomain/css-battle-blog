---
title: "The font stops at 6px: a blue arrow in 142 characters"
ref: 2025-01-03
permalink: /2025/01/03/the-font-stops-at-6px/
description: "How one border image, plain on html and cut by two rings on body, draws the blue arrow of the January 3, 2025 CSS Battle target."
target: /assets/targets/2025-01-03.png
target_url: https://cssbattle.dev/play/aTeiClAJnbFVNttbeacP
colors: ["#469dba", "#f5e3b5"]
player: selenit
chars: 142
score: 703.34
match: 100
code: |
  <style>*{background:#469DBA;border-image:radial-gradient(2%4%at 75%,#F5E3B5 20ch,#0000 0 30vw,#F5E3B5)75%180/60ch/30vw;*{margin:60 80;font:2%a
---

The January 3 target shows a blue arrow pointing right on a beige background. The back of its head is curved, and its two front corners are cut out as quarter circles. Ilya Streltsyn gives the same blue background and the same `border-image` to html and to body. Only the size of the font is different, and some lengths of the image follow it. On html, the image is a plain beige sheet. On body, it has two transparent rings, and the blue shows through them.

Use **Teaching colors** to tell the image of html from the one of body, and **Wide view** to see the rings in full.

{% include animations/2025-01-03.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  background: #469DBA;          /* the blue */
  border-image:
    radial-gradient(
      2% 4% at 75%,             /* on body, 1.75 times higher than wide */
      #F5E3B5 20ch,             /* beige: 160px on html, 60px on body */
      #0000 0 30vw,             /* transparent, up to 120px */
      #F5E3B5                   /* beige again */
    )
    75% 180                     /* slices: 75% at the top and bottom, 180px on the sides */
    / 60ch                      /* widths: 480px on html, 180px on body */
    / 30vw;                     /* outset: 120px more on each side */
  * {                           /* body only */
    margin: 60 80;              /* 240 × 180px */
    font: 2% a                  /* 6px in my Chrome */
```

## How it works

### 1. Two blue boxes

There is only a `<style>` tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The nested `*` only matches what is inside html, so only body gets the margins and the small font.

The page has no doctype, so it is in quirks mode, where html and body fill the height they are given, minus their margins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 80 to 320 | 60 to 240 | 240 × 180px |

The box of body is exactly the room the arrow takes. The background of html goes to the whole canvas. So everything is blue at first, and the beige is painted on top.

### 2. The font stops at 6px

`ch` is the width of a 0. With the 16px font of html, it is 8px in my Chrome.

`font:2%a` asks for 2% of 16px, or 0.32px. My Chrome does not go that low with a percentage: it gives body a font of 6px, and `ch` is 3px there. With `1%` or `37%`, I get 6px too, and the same picture. With `38%`, it is 6.08px.

Two lengths of the border image are in `ch`, so they change from one box to the other:

| | html | body |
| --- | --- | --- |
| font | 16px | 6px |
| `20ch` | 160px | 60px |
| `60ch` | 480px | 180px |
| `30vw` | 120px | 120px |

### 3. On html, the ring has no room

The gradient is beige up to `20ch`, transparent up to `30vw`, then beige again. On html, the beige goes to 160px, and the transparent part should stop at 120px. A color stop can't go back, so it is moved to 160px too. Nothing is left between the two, and the image is all beige.

`30vw` at the end is the outset: the image goes 120px out of the box on each side. Its area is 640 × 540px, much more than the canvas.

The widths of `60ch`, 480px, are too large: two of them don't fit in 540px. The browser reduces them all by the same factor, to 270px. The top pieces and the bottom pieces then meet at y = 150, and html is covered from end to end. The canvas is now beige.

### 4. On body, the ring opens

body is painted over html, first its blue background, then its image. The area of the image is 240 + 2 × 120 = 480px wide and 180 + 2 × 120 = 420px high. It goes from x = -40 to 440, and from y = -60 to 360.

This time, the beige stops at 60px, and the transparent part goes to 120px. There is a ring. These lengths are measured on the horizontal axis. The ellipse of the gradient is tiny, 2% of 480 by 4% of 420, so 9.6 × 16.8px, but it sets the proportions: 1.75 times higher than wide.

`at 75%` puts the center at 0.75 × 480 = 360px from the left of the image. On the canvas, that is x = 320, the right edge of body.

### 5. The ellipse becomes a circle

`75%180` says where to cut the image: 315px from the top and from the bottom, 180px from the left and from the right. `60ch` gives the sizes on the page: 180px on the four sides.

- In width, the side pieces go from 180px to 180px. The 120px between them stay 120px. Nothing changes.
- In height, each piece goes from 315px to 180px: × 4/7.

1.75 × 4/7 = 1. The ring becomes round, with radii of 60px and 120px.

The center was 210px from the top of the image. It is now at 210 × 4/7 = 120px, so at y = -60 + 120 = 60. This is the top right corner of body. For the bottom pieces, it is the same from the other end: y = 240, the bottom right corner.

### 6. The strip that gets nothing

The top pieces go from y = -60 to 120, the bottom ones from y = 180 to 360. Between them, 420 − 2 × 180 = 60px are left. The slices of 75% overlap in the image, so there is nothing to put on the left, on the right, or in the middle. This strip stays empty.

On body, that gives:

- the strip shows the blue from x = 80 to x = 320: the shaft and the flat tip;
- the two rings show the blue inside the box: the head;
- the outer circles, 120px in radius, make the curved back of the head;
- the inner discs, 60px in radius, cut the two front corners.

The rings and the strip also go past the box of body. There, the beige of html shows. Without the image of html, the blue of the canvas would come through, and 25,620 pixels change.

No border is needed: the computed border width is 0px on both boxes. The image is painted anyway, because its widths are lengths.

On the target, I measure:

| | value |
| --- | --- |
| shaft | from x = 80, y = 120 to 180 |
| head | x = 200 to 320, y = 60 to 240 |
| flat tip | x = 320, y = 120 to 180 |
| back of the head | circles of 120px, centers (320, 60) and (320, 240) |
| cut corners | circles of 60px, same centers |

The curves of the target follow these four circles, less than 0.7px away.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border image does two jobs. With the image on body only, in `60px` and `45vw`, and a beige background on html, the same picture takes 152 characters. The beige is then written three times.
- `20ch` has to follow the font. With `60px` (142 characters too), html gets a ring of its own, and 15,498 pixels change.
- So does `60ch`. With `180px` (143 characters), the image of html no longer covers the whole canvas. Blue shows on the left and on the right of the arrow, and 13,548 pixels change.
- Without the font (133 characters), body is all beige like html, the arrow disappears, and 22,524 pixels change.
- `2%a` is two characters shorter than `6px a`, which gives the same picture in 144 characters. In pixels, there is no minimum: with `1px a` (144 characters), the widths are only 30px, the image does not reach body any more, and body is a plain blue rectangle. 20,676 pixels change.
- `em` has no minimum either. With `10em` in place of `20ch`, same length, html gets the same 160px, but body gets 3.2px. The front corners are no longer cut, and 5,636 pixels change.
- `font` needs a name, and `a` is enough. Without it (141 characters), the declaration is ignored, and the arrow disappears. With `font-size:2%`, the same picture takes 146 characters.
- `2%4%` only counts for its proportions. With `1%2%`, the same length, I get the same picture. With a circle, `1q at` (141 characters), the rings come out too flat, and 3,938 pixels change.
- Without `at 75%` (136 characters), the rings are in the middle of body, and 18,260 pixels change.
- `75%` is one character shorter than `315 ` with its space, for the same picture. With `74%`, 290 pixels change, and with `76%`, 328.
- Without `180` (139 characters), the sides take 75% of the width too, and 25,424 pixels change.
- `30vw` is one character shorter than `120px`, twice, for the same picture. Without the outset (137 characters), the image is squeezed into the box of body, and 18,288 pixels change.
- The widths need a unit. With `60` (140 characters), they are 60 times the border, so 0, and the whole canvas stays blue.
- The `0` makes the edge of the disc sharp. Without it (140 characters), the beige fades into the blue, and 8,100 pixels change. The last color needs no position: with `#F5E3B5 0`, the same picture takes 144 characters.
- `#0000` is the short way to write `transparent`, which gives the same picture in 148 characters.
- The second rule is nested in the first. With `}* *{` in place of `;*{`, the same picture takes 144 characters.
- No space after a `%` or a `)`: in `2%4%at`, in `)75%180`, in `2%a`. Each one would add a character, for the same picture.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 146 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 152 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its blue is mostly `#469db9`. To compare, I give each pixel the closer of the two colors. In my Chrome (version 159 when this was written), 74 pixels then differ from the target. All of them are on the curves, less than 0.5px away from the four circles. The straight edges are identical.

There is no font named `a` on my computer, so my Chrome uses Times, and a 0 is half as wide as the font size. With Arial on body, `ch` is a little wider, and 12,120 pixels change.

The minimum of 6px also depends on html. If I give html a font of 20px, body really gets 2% of it, 0.4px. The arrow becomes a plain rectangle, and 20,676 pixels change.

Everything fits in the window, so the page does not scroll.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 8px high, and 58,240 pixels change. Adding `px` is not enough: body is 0px high, and 62,400 pixels change. With heights of 300px and 180px as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

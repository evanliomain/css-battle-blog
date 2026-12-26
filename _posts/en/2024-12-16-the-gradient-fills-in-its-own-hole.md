---
title: "The gradient fills in its own hole: a disc above two horns in 128 characters"
ref: 2024-12-16
permalink: /2024/12/16/the-gradient-fills-in-its-own-hole/
description: "How one radial gradient, ten times bigger on body, draws the bar, the disc and the horns of the December 16, 2024 CSS Battle target, and hides the hole it left in the bar."
target: /assets/targets/2024-12-16.png
target_url: https://cssbattle.dev/play/xxS37Kl0HaolgqQoUbMB
colors: ["#fade8c", "#222222"]
player: jrojko
chars: 128
score: 718.1
match: 100
code: |
  <style>*{margin:55%75 50;background:radial-gradient(1q at 50%5q,#222 4px,#0000 0 7px,#222)space#FADE8C;*{margin:-47%30%0;zoom:10
---

The December 16 target is near-black on light yellow. A disc floats above a wide bar. The middle of the bar rises toward the disc in two horns, on each side of a round hollow. Juraj Rojko draws the bar on html, and the disc and the horns on body, with a single gradient for both. On html, this gradient leaves a small hole in the bar. On body, it is ten times bigger, and its dark part lands on that hole and fills it in.

Use **Teaching colors** to tell html from body: in the real colors, you can't see where one stops and the other begins.

{% include animations/2024-12-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  margin: 55% 75 50;         /* html: 250 × 30px, the bar */
  background:
    radial-gradient(
      1q at 50% 5q,          /* a circle, centered near the top */
      #222 4px,              /* dark up to 4px, or 40 on body */
      #0000 0 7px,           /* see-through up to 7px, or 70 on body */
      #222                   /* dark beyond */
    )
    space                    /* a single tile */
    #FADE8C;                 /* yellow under everything */
  * {                        /* body only */
    margin: -47% 30% 0;      /* it rises 117.5px above html */
    zoom: 10                 /* the gradient × 10 */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both, and the nested one only body.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given.

| | margins on screen | x | y | size |
| --- | --- | --- | --- | --- |
| html | 220px, 75px, 50px | 75 to 325 | 220 to 250 | 250 × 30px |
| body | -117.5px, 75px, 0 | 150 to 250 | 102.5 to 250 | 100 × 147.5px |

A margin in % is a share of the width of the parent, even at the top. For html, 55% of 400px is 220px. For body, the parent is html: 47% of 250px is 117.5px, and 30% is 75px.

### 2. A bar with a flaw

A `q` is a quarter of a millimeter, 0.945px. The center of the gradient is halfway across the box, and `5q`, or 4.7px, below its top. From there, it is dark up to 4px, see-through up to 7px, then dark again.

`1q` is the radius of the gradient. A single length asks for a circle. The last `#222` has no position, so it would be at the end of the radius, at 0.945px. It can't come before the previous color, so the browser moves it to 7px, with no fade.

So html is all dark, except for a small ring near its top. That makes the bar, with a flaw in it. If I remove the background of body, the ring shows in yellow, from y = 220 to y = 232.

### 3. A single tile

The background of html goes to the whole canvas, but its tiles keep the size of html: 250 × 30px. By default, they repeat. Without `space`, the canvas is dark nearly everywhere, with a column of small rings.

`space` only keeps the tiles that fit whole in the box, and spreads them out. Here, exactly one fits. So the gradient is painted once, on the bar, and the rest of the canvas is yellow.

### 4. Ten times bigger on body

`zoom:10` multiplies the lengths of the gradient, but not the margins in %:

| | written | on html | on body |
| --- | --- | --- | --- |
| center, below the top | 5q | 4.7px | 47.2px |
| disc | 4px | 4px | 40px |
| edge of the ring | 7px | 7px | 70px |

The center is at 102.5 + 47.2 = 149.7. The dark dot is now the disc of the target.

### 5. Only the bottom of body is dark

The dark starts again 70px from the center. The two top corners of body are 68.8px away: they are still in the ring, with 1.2px to spare. With `6.8px` in place of `7px`, a dark pixel appears in each of them.

The two bottom corners are 112px away. So the dark is only at the bottom, under an arc of a circle. On the sides of body, this arc is higher than in the middle: 198.7 against 219.7. These are the two horns.

### 6. The hole is filled in

The arc ends at y = 219.7, and the bar starts at y = 220. From there down, body is dark over its whole width. It covers the middle of the bar, and the small ring of html is exactly there.

The yellow of body only covers the yellow of the canvas. With a see-through color in its place, no pixel changes. It is the dark that hides the flaw.

### 7. On the target

| | x | y |
| --- | --- | --- |
| disc | 160 to 240 | 110 to 190 |
| horns | 150 to 250 | from 199 |
| bar | 75 to 325 | 220 to 250 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient does it all. With a plain color for the bar, `conic-gradient(#222)`, and a second gradient at its real size for body, the same picture takes 156 characters.
- `space` is four characters shorter than `no-repeat`, for the same picture. Without it (123 characters), 100,322 pixels change. `round` is as short, but it repeats the tile: the same 100,322 pixels change.
- Without the zoom (120 characters), body is a dark block with a tiny ring at the top, and 6,020 pixels change. With `zoom:9` (127 characters), the disc and the hollow are too small, and 2,270 pixels change.
- The margins of body are in %, so the zoom leaves them alone, and a `%` can touch what follows. With `-11.75 7.5 0`, the same picture takes 132 characters.
- `-47%` is the right percentage: with `-46%`, 520 pixels change, and with `-48%`, 780.
- `55%` is one character shorter than `220 ` with its space, for the same picture.
- The `0` at the end of the margins of body is needed. Without it (127 characters), the bottom margin is also -47%: body goes past the bottom of the canvas, and 5,000 pixels change.
- `5q` is one character shorter than `5px`, which moves the disc down and changes 716 pixels.
- `1q` is shorter than `circle`, and the last `#222` needs no position. With `circle` (132 characters), the dark comes back little by little, and 8,126 pixels change. It needs a `0` after that `#222`, and then the same picture takes 134 characters.
- The `0` before `7px` stands for a second `4px`, which takes 130 characters for the same picture. With nothing (126 characters), the disc fades out little by little up to the edge of the ring, and 6,029 pixels change.
- `#0000` is two characters shorter than `#FADE8C`, for the same picture.
- The nested rule comes last, so nothing has to be closed. It could not come first: the margins of the outer rule would come after it, and win on body too. body then starts at x = 825, and 18,252 pixels change.
- The rules are nested. With two separate rules, `*` then `body`, the same picture takes 131 characters.
- With `px` on the margins of html, the same picture takes 132 characters. With `}}</style>` added at the end, it takes 138.

## If you try it at home

The yellow of the code is `#fade8c`, and the one of the target file is `#fade8b`: one level of blue apart, which you can't see. Apart from that, in my Chrome (version 159 when this was written), 226 pixels differ from the target: 147 on the edge of the disc and 79 along the hollow. In my render, these edges have no smoothing, and those of the target do. On the straight edges, no pixel differs.

The page does not scroll, and the default font changes nothing.

It must have no doctype. With one, the margins of html are ignored because `75` and `50` have no unit, and the canvas is all yellow: 13,162 pixels change. Adding `px` is not enough: html and body have no height any more, and the canvas stays yellow. With `height:14.75px` on body as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

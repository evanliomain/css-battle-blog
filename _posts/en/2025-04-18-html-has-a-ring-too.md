---
title: "html has a ring too, but body hides it: a two-color half ring in 98 characters"
ref: 2025-04-18
permalink: /2025/04/18/html-has-a-ring-too/
description: "How one radial gradient, painted on html and on body, draws the two-color half ring of the April 18, 2025 CSS Battle target."
target: /assets/targets/2025-04-18.png
target_url: https://cssbattle.dev/play/cW8fJAE6DkiTlq3Htkfi
colors: ["#2d3464", "#d9d9d9", "#646dab"]
player: 4rpbhNoSsrP1mSPLFW6nZi6fVTO2
chars: 98
score: 757.19
match: 100
code: |
  <style>*{background:radial-gradient(1q at 4in,#2D3464 5ch,#D9D9D9 0 60px,#646DAB 0+5em,#2D3464)2in
---

The April 18 target shows the left half of a ring on a midnight blue background. It looks like a letter C. Its outer band is blue-violet, its inner band is light gray, and a vertical line cuts it at the center of the canvas. Maxim Voloshin draws it with a single gradient, whose center is on the right edge of body. A shift of half a width then brings the half ring to the middle. html gets the same gradient, but its ring falls elsewhere, and body hides it.

Use **Teaching colors** to tell html from body, and **Wide view** to see the tiles that go past the canvas.

{% include animations/2025-04-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                        /* html and body */
  background:
    radial-gradient(
      1q at 4in,           /* a tiny circle, its center at x = 384px */
      #2D3464 5ch,         /* midnight blue up to 40px in my Chrome */
      #D9D9D9 0 60px,      /* light gray up to 60px */
      #646DAB 0+5em,       /* blue-violet up to 80px */
      #2D3464              /* midnight blue everywhere else */
    )
    2in                    /* the tile moves 192px to the right */
```

## How it works

### 1. Two boxes, the same background

The browser adds html, head and body. `*` matches all of them, and `<style>` too, but head and style are not displayed. Two boxes are left:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 8 to 392 | 8 to 292 | 384 × 284px |

body has its default margin of 8px on each side. It is empty, but the page has no doctype, so it is in quirks mode, where body fills the height of the window.

The background of html goes to the whole canvas. The one of body is painted over it, inside its own box. Its last color is opaque, so nothing of html shows through.

### 2. Sharp circles

`1q` is the size of the gradient. With a single length, the shape is a circle, here with a radius of 0.945px. The colors do not stop there: their positions can go further.

- `#2D3464 5ch`: midnight blue from the center to 40px. `5ch` is five times the width of a 0, and a 0 is 8px wide in my Chrome.
- `#D9D9D9 0 60px`: gray from 0 to 60px. But a position can't be lower than the one before it, so this 0 is raised to 40px. The color changes at once, with no blend.
- `#646DAB 0+5em`: a `+` can start a number, so the browser reads two values, `0` and `+5em`. The 0 is raised to 60px, and `5em` is 80px.
- `#2D3464` has no position. The last color goes to 100%, which is the radius of 0.945px. It is lower than 80px, so it is raised to 80px too.

This is why the circle is so small: the last edge is sharp without writing any position.

### 3. The center on the right edge of body

`4in` is 384px. This is exactly the width of body: 400 − 2 × 8. Without a second value, the center is in the middle of the height, at 8 + 142 = 150px.

The gradient fills a tile as big as the box. The center is on the right edge of the tile, so only the left half of the ring is painted. The right half would be outside, and the tile cuts it.

### 4. Half a width to the right

The `2in` after the gradient is the position of the background: the tile moves 192px to the right, half of the width of body. The background repeats, so another copy of the tile comes in from the left. In body:

- the copy on the left ends at 8 + 192 = 200px, and the half ring is at its end;
- the next tile starts there. Its own half ring is at x = 584, far off the canvas.

The cut is the edge between the two tiles. It is at the center of the canvas thanks to the margin of body: the ring is 192px from the edge of body, and body starts 8px from the edge of the canvas.

On the target, I measure:

| | x | y | radius |
| --- | --- | --- | --- |
| blue-violet band | 120 to 200 | 70 to 230 | 60 to 80px |
| gray band | 140 to 200 | 90 to 210 | 40 to 60px |

### 5. The ring that nobody sees

html is 400px wide, so its tile is too. The center, at 384px, is 16px away from the right edge of the tile. With the shift, the tile on the left ends at x = 192, and the center of the ring is at x = 176. This ring goes from x = 96 to x = 192: a bit more than a half, and not in the right place.

body covers all of it. With a transparent body, this ring appears, and 8,884 pixels change. Around body, an 8px frame of html stays visible, but it is midnight blue, like the edges of body.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `*` is needed for body. With `&` (98 characters too), only html has the background: the ring goes from x = 96 to x = 192, and 8,884 pixels change.
- `body` in place of `*` (101 characters) gives that same wrong picture. html has no background anymore, so the one of body goes to the canvas, with the size of html.
- The margin of body is part of the drawing. With `margin:0;` added (107 characters), body is as big as html, and the same 8,884 pixels change.
- `4in` is the width of body in three characters. With `384px` (100 characters) or `100%` (99 characters), it is the same picture.
- `2in` is two characters shorter than `192px`, which gives the same picture in 100 characters.
- `50%` is as long as `2in`, but it moves nothing: a tile as big as its box has no room left. The ring stays on the right edge of body, like without any position (94 characters), and 15,738 pixels change.
- `1q` sets a circle and a tiny radius at the same time. Without it (95 characters), the gradient is a large ellipse whose last color fades, and 117,846 pixels change. With `circle`, the last color needs a `0`, and the same picture takes 104 characters.
- `1q` is one character shorter than `1px`, `5ch` one shorter than `40px`, and `5em` one shorter than `80px`. Each of these gives the same picture in 99 characters.
- The two zeros avoid repeating the position before them. With `5ch` and `60px` in their place, the same picture takes 103 characters. Without them (94 characters), the colors blend, and 7,521 pixels change.
- The `+` of `0+5em` takes the place of a space: `0 5em` gives the same picture in 98 characters too. But one of the two is needed. `05em` (97 characters) is a single value, the gray then fades to blue-violet, and 4,384 pixels change.
- The last color has no position. With `5em` written after it, the same picture takes 102 characters. Without this color (90 characters), the blue-violet fills the canvas, and 109,946 pixels change.
- No space after the parenthesis. With a space before `2in`, the same picture takes 99 characters. With `2in` placed before the gradient, the space is needed, but the last parenthesis can go: 98 characters again.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 107 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is mostly `#2d3363`, not `#2d3464`. To compare, I give each pixel the closest of the three colors. In my Chrome (version 159 when this was written), 136 pixels then differ from the target. All of them are on the curves, less than 0.5px away from the three circles. The vertical cut is identical.

The page must have no doctype. With one, body has no height and html is only 8px high. Its background repeats every 8px and draws two vertical bands, and 18,496 pixels change. Adding `height:100%` is not enough: body is then 300px high, the half ring is 8px too low, and 2,880 pixels change. The CSS Battle judge gives the official code a 100% match.

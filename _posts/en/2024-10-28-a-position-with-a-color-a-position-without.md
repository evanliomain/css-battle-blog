---
title: "A position with a color, a position without: two half rings in 112 characters"
ref: 2024-10-28
permalink: /2024/10/28/a-position-with-a-color-a-position-without/
description: "How one gradient, shared by html and body, and one variable draw the two half rings of the October 28, 2024 CSS Battle target."
target: /assets/targets/2024-10-28.png
target_url: https://cssbattle.dev/play/oqtZFEhtWUQQXqyr9uYL
colors: ["#4a9a86", "#f0f0f0"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 112
score: 737.55
match: 100
code: |
  <style>*{*{--a:129q}background:radial-gradient(1q at bottom,#0000,60px,#F0F0F0 0 5em,#0000)0 var(--a,201q#4A9A86
---

The October 28 target shows two identical arches on a green background. They are very light gray half rings, open at the bottom. The second one is 60px lower, and its top goes between the feet of the first one. James Whitehead draws them with one gradient, given to html and to body. A variable tells how far each arch goes down. On html, it also holds the green. On body, it holds only a length, so body stays see-through.

Use **Teaching colors** to tell html from body, and **Wide view** to see the tiles, which go past the canvas at the top and at the bottom.

{% include animations/2024-10-28.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  * {                        /* body only */
    --a: 129q                /* 121.89px, and no color */
  }
  background:
    radial-gradient(
      1q at bottom,          /* a circle, centered at the bottom */
      #0000,                 /* see-through in the middle */
      60px,                  /* up to 60px */
      #F0F0F0 0 5em,         /* light gray from 60 to 80px */
      #0000                  /* see-through after that */
    )
    0                        /* no horizontal shift */
    var(--a, 201q#4A9A86     /* html: 189.92px, and the green */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left. The first `*` matches both. The second one is nested in it, so it needs a parent that is matched too: of the two boxes, only body has one.

The page has no doctype, so it is in quirks mode, where html and body fill the height. body keeps its default margin of 8px. Here is what I read in each box:

| | html | body |
| --- | --- | --- |
| x | 0 to 400 | 8 to 392 |
| y | 0 to 300 | 8 to 292 |
| `--a` | not set | `129q` |
| background position | `0px 189.921px` | `0px 121.89px` |
| background color | `#4a9a86` | transparent |

### 2. Half a ring per tile

`at bottom` puts the center of the gradient in the middle of the bottom edge. Only the top half of the circles is in the image, and that makes an arch.

`1q` is a quarter of a millimeter, 0.945px. A single length asks for a circle.

`60px` stands alone between two colors. It is a color hint: it tells where the middle of the mix falls. The gray asks for the position 0, but a position can't come before the previous one, so it is pushed to 60px too. There is no room left for a mix. The inside stays see-through up to 60px, and the gray starts at once.

The gray stops at `5em`, 80px. The last `#0000` has no position. It would be at the end of the radius, less than 1px, so it is pushed to 80px. That edge is sharp too. The arch is 160px wide, 80px high and 20px thick.

### 3. The arch comes from the tile above

The image has no size of its own, so a tile is as large as the box. With no shift, the arch of html would stand on the bottom of the canvas, at y = 300.

`201q` moves the tile down by 189.92px. Its arch lands at y = 489.92, far below the canvas. But a background repeats. Another tile sits just above, and it ends where the first one starts: at y = 189.92. Its arch is the one on the canvas.

The same goes for body, 8px lower because of its margin: 8 + 121.89 = 129.89.

| | tile | bottom of the arch on the canvas | next arch down |
| --- | --- | --- | --- |
| html | 400 × 300px | y = 189.92 | from y = 409.92, outside the canvas |
| body | 384 × 284px | y = 129.89 | from y = 333.89, outside body |

The background of body stops with its box, at y = 292.

Each tile is as wide as its box, so there is one arch per box. Both boxes have the same middle, x = 200.

### 4. One variable, one or two values

In `var(--a,201q#4A9A86`, everything after the comma is the fallback, used when `--a` does not exist. The parenthesis is never closed, but the end of the code closes it.

- **On html**, there is no `--a`. The browser reads `0 201q #4A9A86`: a position, then a color.
- **On body**, `--a` is `129q`. The browser reads `0 129q`: a position, and that's all. The background color goes back to its default, transparent.

The green of html goes to the whole canvas. body is painted over it, with an arch and nothing else.

This matters, because the box of body covers nearly all the canvas. With the green in `--a` as well, body hides the whole lower arch.

### 5. See-through inside the arch too

The top of the lower arch is inside the upper one, from y = 110 to y = 130. The upper arch belongs to body, so it is in front. Its inside is see-through, and the lower arch shows in it.

The two arches don't touch. On the target, just above y = 130, there are 7px of green between each foot of the first arch and the second one.

### 6. On the target

| | x | y | computed y |
| --- | --- | --- | --- |
| upper arch | 120 to 280 | 50 to 130 | 49.89 to 129.89 |
| lower arch | 120 to 280 | 110 to 190 | 109.92 to 189.92 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gradient is written once for two boxes. With a second `background` on body, and the gradient kept in a variable, the same picture takes 131 characters.
- One variable carries the position and the color. With one variable for each, the second one being empty on body, the same picture takes 126 characters. With the green in a separate rule for html, it takes 133.
- `129q` alone is enough to remove the green. With `129q#4A9A86` (119 characters), the lower arch is gone, and 4,562 pixels change.
- Without any variable, `201q#4A9A86` goes to both boxes (93 characters). body hides html, only one arch is left, and 7,442 pixels change.
- The rules are nested. With `* *{--a:129q}` written before the other rule, the same picture takes 114 characters.
- `129q` counts on the default margin of body. With `margin:0` in the nested rule (121 characters), the upper arch goes up by 8px, and 2,880 pixels change.
- The first `0` keeps the shift vertical. Without it (110 characters), the length is the horizontal position, and 17,713 pixels change: the arches slide to the right, at the bottom of the boxes.
- Without the hint (107 characters), the gray starts at the center. The arches become two full half discs, and 10,094 pixels change.
- The `0` before `5em` starts the gray at 60px. With `60px` written again, the same picture takes 115 characters. With nothing (110 characters), the see-through part fades into the gray, and 18,740 pixels change.
- `1q` sets a tiny radius, so the last color needs no position. With `circle` and a `0` at the end, the same picture takes 118 characters. With `circle` and no `0` (116 characters), the gray fades out over a long distance, and 112,230 pixels change.
- `#0000` is 6 characters shorter than `transparent`. With the word in both places, the same picture takes 124 characters. With the green as the first color (114 characters), the upper arch hides the top of the lower one, and 1,556 pixels change.
- `5em` is one character shorter than `80px`. With `80px`, the same picture takes 113 characters.
- `129q` and `201q` are one character shorter than `122px` and `190px`. With both in pixels (114 characters), 640 pixels change, all of them less than 1px away from the edges of the arches.
- No space after the bracket in `)0`, and none before the `#` of the green. With a space, each one gives the same picture in 113 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 122 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 758 pixels differ from the target. All of them are less than 1px away from the edges of the two arches. The shifts in `q` explain only a part of them: with `122px` and `190px`, 450 pixels still differ.

The page must have no doctype. With one, html is only 8px high, and so are its tiles. They only keep the feet of the arch, and repeat them into two bars from top to bottom. body has no height left and paints nothing. 15,324 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "The bar is the part left blank: a ring on a line in 82 characters"
ref: 2025-03-15
permalink: /2025/03/15/the-bar-is-the-part-left-blank/
description: "How one border-image on html, with a middle that is never painted, draws the March 15, 2025 CSS Battle target."
target: /assets/targets/2025-03-15.png
target_url: https://cssbattle.dev/play/r3VAqE9bFgqKDzqcdl5K
colors: ["#4e77ff", "#ffffff"]
player: selenit
chars: 82
score: 783.08
match: 100
code: |
  <style>&{border-image:radial-gradient(1q,#25fc 4em,#fff 0 1in,#25fc)214 72 54/auto
---

The March 15 target shows a large white ring on a bright blue background. Its bottom sinks into a wider white bar, a bit like an omega. Ilya Streltsyn writes no element, only a `<style>` tag. A single `border-image` on html paints the blue and the ring. It leaves a rectangle blank in the middle: the white page shows through, and that is the bar.

Use **Teaching colors** to tell the white of the ring from the white of the page.

{% include animations/2025-03-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                             /* html: 400 × 300px */
  border-image:
    radial-gradient(
      1q,                       /* a tiny circle, 0.945px */
      #25fc 4em,                /* blue at 80%, up to 64px */
      #fff 0 1in,               /* white, from 64px to 96px */
      #25fc                     /* blue again, from 96px on */
    )
    214 72 54                   /* cuts: top, sides, bottom */
    /auto                       /* each piece at its real size */
```

## How it works

### 1. One box, the whole canvas

The browser adds html, head and body. head and style are not displayed. body is there, but it is empty and has no color: it paints nothing.

Outside any other rule, `&` matches html. The page has no doctype, so it is in quirks mode, and html fills the window: 400 × 300px. It has no background, so the canvas stays white.

### 2. A disc and a ring

The gradient starts from the center of html, at (200, 150). Inside it, 1em is 16px and 1in is 96px:

| | from | to |
| --- | --- | --- |
| blue disc | 0 | `4em`, 64px |
| white ring | 64px | `1in`, 96px |
| blue | 96px | the edges |

The `0` of `#fff 0 1in` is a shortcut. A color can't start before the end of the previous one, so `0` is pushed to 64px. The blue stops and the white starts at the same place: the edge is sharp.

### 3. A circle too small on purpose

`1q` is a quarter of a millimeter, 0.945px. It gives the size of the gradient, and it does two things:

- a single length makes a circle. Without it, the gradient is an ellipse, wider than it is tall;
- it makes the outer edge of the ring sharp. The last `#25fc` has no position, so it sits at the edge of the circle, at 0.945px. That is before 96px, so it is pushed to 96px, right where the white stops.

With `circle` in place of `1q`, the edge of the circle is far away, in the corners of the canvas. The white then fades slowly to blue.

### 4. A blue at 80%

`#25fc` has four digits. The last one is the opacity: `c` is 80%. It is `#2255ff`, with the white canvas showing through:

| | `#2255ff` | over white, at 80% | target |
| --- | --- | --- | --- |
| red | 34 | 34 × 0.8 + 255 × 0.2 = 78.2 | 79 |
| green | 85 | 85 × 0.8 + 255 × 0.2 = 119 | 119 |
| blue | 255 | 255 | 255 |

In my render, the red is 78 on most of the blue pixels and 79 on the others.

### 5. Nine pieces, eight painted

A border image is cut into nine pieces: four corners, four sides and a middle. `214 72 54` gives the distance of the cuts: 214px from the top, 72px from the left and the right, 54px from the bottom.

`auto` gives each strip of the border the size of its slice. I get the same picture with `214px 72px 54px` written out. The gradient is as big as html, so each piece lands where it was cut, at the same size. Nothing is stretched. Outside the middle, the picture is the same as with this gradient as a plain background.

html has no border, and it does not need one: `border-image` brings its own width.

### 6. The middle is the bar

The middle piece is not painted: that would take the word `fill`. It is 400 − 2 × 72 = 256px wide and 300 − 214 − 54 = 32px tall. The white canvas shows there.

To check, I gave html a red background. The ring stays white, and the whole bar turns red.

The bar is as thick as the ring, 32px, and it lines up with it. The blue disc ends at y = 150 + 64 = 214, the top of the bar. The ring ends at y = 150 + 96 = 246, the bottom of the bar. On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| ring | 104 to 296 | 54 to 246 | 192px wide, 32px thick |
| bar | 72 to 328 | 214 to 246 | 256 × 32px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The bar costs 16 characters. With the same gradient as a `background`, and nothing after it (66 characters), the bar is gone, only the ring is left, and 5,018 pixels change.
- `#25fc` is two characters shorter than `#4f77ff`, the blue of the target, and it is there twice. With `#4f77ff`, the code takes 86 characters. With only three digits, the closest blue is `#57f` (80 characters), but its red is 85 instead of 79.
- `1q` replaces a word and a position. With `circle`, and a `0` after the last blue, the same picture takes 88 characters. Without that `0` (86 characters), the ring fades, and 86,014 pixels change. With no size at all (79 characters), 93,634 pixels change.
- `#fff 0` is two characters shorter than `#fff 4em`, where the position is written a second time.
- `4em` is one character shorter than `64px`, and `1in` one shorter than `96px`. Each of these gives the same picture in 83 characters.
- The left cut is not written: it copies the right one. With `214 72 54 72`, the same picture takes 85 characters. With `214 72` (79 characters), the bottom copies the top. The two strips no longer fit in 300px, they get squeezed, and 24,450 pixels change.
- The cuts have no unit. With `px` (88 characters), the declaration is not valid, and the page stays white.
- `/auto` is needed. Without it (77 characters), the width of the image is the one of the border, which is zero, and the page stays white.
- `/auto` is also shorter than the real sizes. With `/214px 72px 54px`, the same picture takes 93 characters.
- `&` is three characters shorter than `html`. `*` is as short, but body matches it too. It paints its own image over the first one, and 90,818 pixels change.
- No space between the `)` and the `214`. With it, the same picture takes 83 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 91 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the straight edges are at the same place as on the target. 420 pixels differ on the two circles of the ring, less than 1px away from the curve: the gradient has hard edges, the target has smooth ones. On the flat blue, 78,682 pixels have a red of 78 instead of 79, which can't be seen.

The page must have no doctype. With one, html is only 8px high, the image is squeezed into that strip, and 96,362 pixels change. With `;height:300px` added at the end, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

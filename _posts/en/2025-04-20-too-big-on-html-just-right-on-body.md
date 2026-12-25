---
title: "Too big on html, just right on body: an hourglass between two bars in 128 characters"
ref: 2025-04-20
permalink: /2025/04/20/too-big-on-html-just-right-on-body/
description: "How one round gradient and one outline, measured in em on html and body, draw the hourglass and the two bars of the April 20, 2025 CSS Battle target."
target: /assets/targets/2025-04-20.png
target_url: https://cssbattle.dev/play/WNUoMqFYYJGsQsFHKEUg
colors: ["#de9473", "#2b2a4a"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <style>*{margin:40 120;background:radial-gradient(9em,#DE9473 235%,#2B2A4A)0 42q;outline:solid 8em#2B2A4A;*{margin:70 0;font:4q'
---

The April 20 target shows three salmon shapes on a midnight blue background, one below the other. All three have the same width: a bar, an hourglass with curved sides, and another bar. Ilya Streltsyn gives html and body the same round gradient and the same outline, both measured in em. body has a tiny font. On html, the disc is so big that it fills everything. On body, it is small enough to carve the hourglass.

Use **Teaching colors** to tell the backgrounds and the outlines apart, and **Wide view** to see how far the outline of html goes.

{% include animations/2025-04-20.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 40 120;               /* html: 160 × 220px */
  background:
    radial-gradient(
      9em,                      /* 144px on html, 34px on body */
      #DE9473 235%,             /* salmon up to 338px, or 80px */
      #2B2A4A                   /* then dark, at once */
    )
    0 42q;                      /* the tile, 39.7px lower */
  outline: solid 8em#2B2A4A;    /* 128px on html, 30px on body */
  * {                           /* body */
    margin: 70 0;               /* 160 × 80px */
    /* a font size of 3.78px, and a name that never ends */
    font: 4q'
```

## How it works

### 1. Two boxes, one inside the other

The browser adds html, head and body. The `<style>` tag goes into head, and neither of them is displayed. Two boxes are left: html and body.

- The first `*` matches all the elements.
- The second one, inside, matches the elements that are inside another one. It matches body, but not html.

body gets both rules. The inner one comes last, so its margin wins. The background and the outline stay the same.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is in pixels. html fills the height of the window, minus its margins, and body fills html in the same way.

| | x | y | size |
| --- | --- | --- | --- |
| html | 120 to 280 | 40 to 260 | 160 × 220px |
| body | 120 to 280 | 110 to 190 | 160 × 80px |

### 2. A font to shrink everything

`font` needs a size and a font name. Here, the name is a quote that is never closed. At the end of the code, the browser closes it by itself, and the name is an empty text. That is enough for the declaration to count.

1q is a quarter of a millimeter, or 0.945px. So the font size of body is 3.78px. html keeps the default size, 16px. An em is worth the font size of the element, so the same values give two sets of lengths:

| | html | body |
| --- | --- | --- |
| 1em | 16px | 3.78px |
| `9em`, radius of the gradient | 144px | 34px |
| `235%` of that radius | 338.4px | 79.9px |
| `8em`, outline | 128px | 30px |

8 × 3.78 makes 30.2px, but Chrome keeps a whole number of pixels for the thickness of the outline: 30px.

### 3. A disc with a sharp edge

The salmon has its position at 235% of the radius. The dark color has none: as the last color, it is at 100%. That is before 235%, and a color can't come before the previous one. So the dark color moves to 235% too. The two colors change at the same place, and the edge is sharp.

- On html, the disc has a radius of 338.4px. The tile is 160 × 220px, and its corners are only 136px away from its center. The dark color never shows, and html is plain salmon.
- On body, the disc has a radius of 79.9px, almost half the width of the box. It touches the left and right sides, and it is too tall for the 80px of the box.

### 4. Half a tile lower

A gradient without a size fills the box, so the tile of body is 160 × 80px. `0 42q` moves it down by 39.7px, which is half of its height. The background repeats, so a copy of the tile fills the room left at the top.

| | visible part, y | center of the disc |
| --- | --- | --- |
| copy | 110 to 149.7 | (200,109.7) |
| tile | 149.7 to 190 | (200,189.7) |

At the top, I see the bottom half of a disc. It is 160px wide at y = 110, and gets narrower going down. At the bottom, I see the top half of another disc, which gets wider again. They meet in the middle of body, 40px away from both centers. There, the shape is about 138px wide: the two points are near x = 131 and x = 269.

The tile of html moves down by the same 39.7px. It is plain, so nothing changes.

### 5. Two outlines, two jobs

The background of html goes to the whole canvas. Without an outline, everything around the hourglass would be salmon.

- The outline of html is 128px thick. It goes from x = -8 to x = 408, and from y = -88 to y = 388. It covers the canvas all around html.
- The outline of body is 30px thick. It covers html from y = 80 to y = 110, and from y = 190 to y = 220. These are the two dark bands. On the sides, it falls on the outline of html, in the same color.

Of html, two bars are left: from y = 40 to y = 80, and from y = 220 to y = 260. The hourglass is the background of body.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top bar | 120 to 280 | 40 to 80 | 160 × 40px |
| hourglass | 120 to 280 | 110 to 190 | 160 × 80px |
| bottom bar | 120 to 280 | 220 to 260 | 160 × 40px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The quote is the shortest font name. With a letter in its place, `font:4q a`, the same picture takes 129 characters. With `font-size:4q`, it takes 132.
- Without the quote (127 characters), the declaration is not valid, and body stays at 16px. Its outline is 128px thick and covers the two bars, its disc covers the whole box, and 13,386 pixels change. Only a rectangle is left.
- One outline does two jobs, thanks to the em. With `128px` in place of `8em` (130 characters), the two bars disappear, and 12,800 pixels change. With `30px` (129 characters), a salmon frame is left around the picture, and 58,400 pixels change.
- The outline has to be on html too. Moved into the inner rule (128 characters too), it leaves the canvas salmon, and 76,400 pixels change.
- `9em` and `235%` make a length of 21.15em. Written that way, `1q,#DE9473 21.15em`, the same picture takes 130 characters.
- The disc needs the em too. With `1q,#DE9473 5pc` (126 characters), its radius is 80px on both boxes. The bars get cut by curves as well, and 7,600 pixels change.
- The last color has no position. With a `0` after it, the same picture takes 130 characters. With no position on the salmon either (123 characters), the disc is blurred, and 25,058 pixels change.
- `42q` is one character shorter than `40px`. With `0 40px` (129 characters), 44 pixels change, all on the curves.
- Without `0 42q` (123 characters), a single disc is in the middle of body. The shape is wide in the middle and narrow at the ends, like a barrel, and 876 pixels change.
- The two rules are nested. Side by side, with `* *{`, the same picture takes 130 characters.
- The margins have no unit. With `px`, the same picture takes 134 characters.
- No space after the `)` of the gradient, nor before the `#` of the outline. With one of them, the same picture takes 129 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 139 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its salmon is mostly `#de9373`, not `#de9473`. To compare, I give each pixel to the closer of the two colors. In my Chrome (version 159 when this was written), 38 pixels then differ from the target. All of them are on the curves of the hourglass, less than 1px away from the two circles. The straight edges are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 61,544 pixels change. Adding `px` is not enough: body is empty, it no longer fills the height, and 36,418 pixels change. The CSS Battle judge gives the official code a 100% match.

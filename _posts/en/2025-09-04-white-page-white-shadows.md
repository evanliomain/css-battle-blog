---
title: "White page, white shadows: four tilted squares in 106 characters"
ref: 2025-09-04
permalink: /2025/09/04/white-page-white-shadows/
description: "How a single box with no background, three white shadows and one giant teal shadow draw the four tilted squares of the September 4, 2025 CSS Battle target."
target: /assets/targets/2025-09-04.png
target_url: https://cssbattle.dev/play/8aTBQl5mjg6xyBSQBXtL
colors: ["#51a495", "#fff"]
player: mabster
chars: 106
score: 745.65
match: 100
code: |
  <style>&{margin:15%65%35%40;rotate:45deg;color:fff;box-shadow:7ch 7ch,15ch -4em,23ch -8em,0 0 0 9in#51A495
---

The September 4 target shows four white squares on a teal background, all tilted by 45°. Two are on top of each other on the left, two are side by side on the right, and the squares of each pair overlap. Matt Hamilton draws everything with html and its shadows. Three white shadows make three squares, and a giant teal shadow makes the background. The square at the top left is not painted at all: it is the white page, seen through a hole.

Use **Teaching colors** to tell the shadows apart, and **Wide view** to see where they are before html turns.

{% include animations/2025-09-04.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                        /* html */
  margin: 15% 65% 35% 40;  /* 60, 260, 140 and 40px: a 100px square is left */
  rotate: 45deg;           /* turns html and its shadows */
  color: fff;              /* the color of the first three shadows */
  box-shadow:
    7ch 7ch,               /* 56px, 56px: the square at the bottom left */
    15ch -4em,             /* 120px, -64px: the third square */
    23ch -8em,             /* 184px, -128px: the one on the right */
    0 0 0 9in#51A495       /* 864px on each side: the background */
```

## How it works

### 1. The margins leave a 100px square

`&` outside any other rule matches html. Percentages in margins are always taken from the width, even at the top and at the bottom. So `15%` is 60px, `65%` is 260px and `35%` is 140px. The `40` has no unit: the page has no doctype, so it is in quirks mode, and the browser reads 40px.

- Width: 400 − 260 − 40 = 100px.
- Height: in quirks mode, html fills the height of the window, minus its margins. 300 − 60 − 140 = 100px.

Before the rotation, html goes from x = 40 to x = 140 and from y = 60 to y = 160. Its center is at (90, 110). body is inside, empty and transparent: it shows nothing.

### 2. Three copies of the square

A shadow without blur is a copy of the box, moved by two offsets. No color is written for the first three. In that case, a shadow takes the color of the text, and `color:fff` makes it white.

In my Chrome, `1ch` is 8px and `1em` is 16px. All the offsets are multiples of 8px.

### 3. The offsets turn too

`rotate` turns html around its center, and the shadows turn with it. The offsets are measured along the sides of the tilted square, not along the canvas. An offset (a, b) becomes (a − b) ÷ √2 to the right and (a + b) ÷ √2 down.

| shadow | offset in the code | move on the canvas | center |
| --- | --- | --- | --- |
| `7ch 7ch` | 56, 56 | 0, 79.2 | (90, 189.2) |
| `15ch -4em` | 120, -64 | 130.1, 39.6 | (220.1, 149.6) |
| `23ch -8em` | 184, -128 | 220.6, 39.6 | (310.6, 149.6) |

Two equal offsets give a move straight down: that is the pair on the left. For the pair on the right, 120 − 64 and 184 − 128 are both 56. The two squares are at the same height.

On the target, I measure four squares of 100px. Their centers are within 0.3px of (90, 110), (90, 190), (220, 150) and (310, 150). A teal band of 20px separates the two pairs.

### 4. A shadow for the background

The last shadow has no offset and no blur. Its fourth value, `9in`, is the spread: the shadow grows by 9 × 96 = 864px on each side. It is a tilted square too, but so big that it covers the whole canvas.

### 5. The first square is a hole

html has no background, so it paints no square of its own. The giant shadow does not paint one either: a shadow is never drawn under its own box, even when the box is transparent. The 100 × 100px of html stay empty, and the white page shows through.

I checked it with two variants. With `color:red`, three squares turn red and the first one stays white. With `background:red` added to html, that background goes to the whole canvas: only the first square turns red.

The hole also cuts the `7ch 7ch` shadow, where it goes under html. It does not show, because the shadow and the page are both white.

### 6. The teal comes last

The first shadow of the list is painted on top, and the last one at the bottom. With the teal shadow first, it covers the three others. Only the hole is left, and 27,340 pixels change.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The first square costs no shadow and no background. With `background:#51A495` on html, the hole turns teal, and an inset shadow has to paint it white: `inset 9in 0`. That takes 120 characters, and 209 pixels on the edges change very slightly.
- `color:fff` colors three shadows at once. With `#fff` written in each of them, the same picture takes 108 characters.
- `color` accepts `fff` without the `#` in quirks mode. With `#fff`, the same picture takes 107 characters. `box-shadow` does not accept it: with `fff` in each shadow, the whole declaration is ignored, and the page is white.
- `margin:15%65%35%40` needs no space after a `%`. In pixels, `60 260 140 40`, the same picture takes 108 characters.
- The last margin is `40`, not `10%`. With `10%`, the same picture takes 107 characters.
- Shadows need a unit, even in quirks mode. With `px` for the six offsets, the same picture takes 113 characters.
- `ch` and `em` are mixed for a reason. With `ch` only, `-8em` becomes `-16ch`, and the same picture takes 107 characters. With `em` only, 56, 120 and 184px need decimals (`3.5em`, `7.5em`, `11.5em`), and it takes 113.
- `9in` is a big length in three characters. The spread has to reach the bottom right corner of the canvas: `304px` gives the same picture in 108 characters, and with `303px` one pixel changes.
- `rotate:45deg` is a property of its own. With `transform:rotate(45deg)`, the same picture takes 117 characters.
- No space before the `#` of the teal. With it, the same picture takes 107 characters. The space before `-4em` has to stay: `15ch-4em` is not a valid length, all the shadows are lost, and the page is white.
- `&` is html in one character. With `html`, the same picture takes 109 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 115 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,493 pixels differ from the target. All of them are on the slanted edges of the squares, less than 1.3px away from them. The offsets are multiples of 8px, so the centers of the shadows are up to 0.8px away from the round positions above. That is not the only cause: with decimal offsets that put the three shadows on those positions, 1,588 pixels still differ.

The page must have no doctype. With one, the `40` and the `fff` are ignored, and 41,107 pixels change. Writing `40px` and `#fff` is not enough: html no longer fills the height, and 35,997 pixels change. With `height:100px` added too, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

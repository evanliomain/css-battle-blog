---
title: "body hides a corner and leaves a tip: an open frame in 138 characters"
ref: 2025-10-09
permalink: /2025/10/09/body-hides-a-corner-and-leaves-a-tip/
description: "How a border on html and one conic gradient on body draw the open navy frame and its teal tip, for the October 9, 2025 CSS Battle target."
target: /assets/targets/2025-10-09.png
target_url: https://cssbattle.dev/play/JifHruTv42KU6VSBoAKy
colors: ["#59a4b4", "#f0cd48", "#243d86"]
player: selenit
chars: 138
score: 707.36
match: 100
code: |
  <style>*{background:conic-gradient(from 243deg at 51%7em,#8FD8 15%,#F0CD48 0);margin:-142-81%40 100}&{margin:60 80;border:solid 64q#243D86
---

The October 9 target shows a thick navy frame on a yellow background. Its top right corner is missing. The top bar ends with a teal tip that points to the right, and the right side starts lower down. Ilya Streltsyn draws the whole frame with the border of html. Then body comes over it with a conic gradient: its yellow part hides the corner, and a small sector, half transparent, makes the tip.

Use **Teaching colors** to tell the border, body and the tip apart, and **Wide view** to see where body goes past the canvas.

{% include animations/2025-10-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  background: conic-gradient(
    from 243deg                 /* starts at the bottom left */
    at 51% 7em,                 /* the end of the tip */
    #8FD8 15%,                  /* 54°, half transparent */
    #F0CD48 0                   /* the rest: yellow */
  );
  margin: -142 -81% 40 100      /* kept by body only */
}
& {                             /* html */
  margin: 60 80;                /* 240 × 180px */
  border: solid 64q#243D86      /* 60px, navy */
```

## How it works

### 1. html is a frame

The page has no doctype, so it is in quirks mode. There, numbers without a unit are pixels in the margins, and html fills the height of the window. `margin:60 80` leaves 400 − 2 × 80 = 240px by 300 − 2 × 60 = 180px.

`64q` is 60.47px (1q is a quarter of a millimeter). In my Chrome, the border is painted 60px thick. In the middle, a hole of 120 × 60px is left.

### 2. body goes to the top right

body also fills its parent in quirks mode, here the hole of html. Its four margins move its sides:

- on the left, 100px push it to x = 240;
- at the bottom, 40px stop it at y = 140;
- at the top, -142px take it up to y = -22, over the border and past the canvas;
- on the right, `-81%` is counted on the width of the hole: 81% of 120px is about 97.2px, over the border too.

| | x | y | size |
| --- | --- | --- | --- |
| html | 80 to 320 | 60 to 240 | 240 × 180px |
| hole of html | 140 to 260 | 120 to 180 | 120 × 60px |
| body | 240 to 357.19 | -22 to 140 | 117.19 × 162px |

### 3. A sector for the tip

The center of the gradient is at 51% of the width of body, so 59.77px from its left side. `7em` is 7 × 16 = 112px. On the canvas, that is the point (299.77, 90).

A conic gradient turns clockwise, and 0° points up. This one starts at 243°, at the bottom left. The first color takes 15% of a turn: 0.15 × 360 = 54°. The sector goes from 243° to 297°, 27° on each side of the left (270°).

It opens toward the left side of body, which cuts it straight at x = 240. There, it is 2 × 59.77 × tan 27° = 60.9px high, for a bar of 60px. The result is a triangle at the end of the top bar.

### 4. The yellow hides the corner

`#F0CD48 0` fills the rest of the turn, with no blend. This yellow is opaque. body is painted over the border of html, so it hides two parts of the frame:

- the top bar from x = 240 to x = 320, apart from the tip;
- the right side from y = 120 to y = 140.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| frame | 80 to 320 | 60 to 240 |
| inside of the frame | 140 to 260 | 120 to 180 |
| end of the top bar | 240 | |
| top of the right side | | 140 |
| tip | 240 to 300 | 60 to 120 |

### 5. Teal is aqua over navy

`#8FD8` is `#88ffdd` with an alpha of 88 in hexadecimal: 136 ÷ 255, or 53%. The background of body is painted over the border of html. So the tip mixes 53% of this light aqua with 47% of the navy `#243D86`. I measure `#59a4b4`, give or take one level per channel.

The whole visible sector is over the border. That is why it has only one color.

### 6. The same gradient, without a tip

`*` gives the gradient to html too, and this one goes to the whole canvas. Yet only one tip shows.

The background of html is sized on its hole, 120 × 60px, and repeated from there. In such a tile, `7em` puts the center 112px down, so 52px below the tile. The sector opens to the left from there, and never enters the tile. All the tiles are plain yellow.

That is easy to check: with body hidden and `30px` in place of `7em`, the center is inside the tile, and a tip shows in every tile.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient does three jobs: the canvas, the hidden corner and the tip. With `background:#F0CD48` added for html, the same picture takes 157 characters.
- The -142px keep the center far from the top of body. With `-60` and `30px` (138 characters too), body still hides the corner and the center is still at y = 90. But 30px is inside the tiles of html: tips appear all over the canvas, and 24,230 pixels change.
- The rule for html comes last. `*` and `&` have the same weight here, so the last margin wins. With the two rules swapped (138 characters too), html takes the margins of body, and 53,777 pixels change.
- `&` is three characters shorter than `html`, for the same picture.
- `#8FD8` borrows its navy from the border. With `#59A4B4`, the color you see, the code takes 140 characters, and no pixel moves by more than one level. Without the last 8 (137 characters), the tip is a light aqua, and its 1,815 pixels change.
- `15%` is two characters shorter than `54deg`, for the same picture. With `14%`, 136 pixels change, and with `16%`, 145.
- `#F0CD48 0` needs its 0. Without it (136 characters), the two colors blend all around the turn, and 88,161 pixels change. With `15%` in its place, the same picture takes 140 characters.
- Without `from 243deg` (126 characters), the sector points up. From below, it enters every tile of html, and 40,511 pixels change.
- `7em` is two characters shorter than `112px`. It can touch `51%`, because the `%` ends the number. With a space, the same picture takes 139 characters.
- `-81%` works the same way: no space before `40`. With `-100`, the space comes back (139 characters), and 91 pixels change. With `0` (137 characters), body is only 20px wide, and 5,765 pixels change.
- Without the 40px at the bottom, with a `0` (137 characters), body goes down to y = 180 and hides 40px more of the right side: 2,400 pixels change.
- `64q` is one character shorter than `60px`, for the same picture. It can touch the `#`: with a space, the same picture takes 139 characters.
- The margins have no unit. With `px`, the same picture takes 149 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 147 characters.

## If you try it at home

The target image is a JPEG, with slightly shifted colors and some noise around the edges: its flat areas are `#efcd48`, `#253d83` and `#59a4b7`. So I gave each pixel the closest of the three colors of the code, and compared again. In my Chrome (version 159 when this was written), 45 pixels differ. All of them are on the two slanted edges of the tip, less than 1px away from the line. The straight edges are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 61,431 pixels change. Adding `px` is not enough: the hole of html has no height left, the canvas turns white, and 104,400 pixels change. With a height of 60px on html and 162px on body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

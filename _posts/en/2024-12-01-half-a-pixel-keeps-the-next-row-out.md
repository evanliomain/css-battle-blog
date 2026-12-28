---
title: "Half a pixel keeps the next row out: three triangles in 119 characters"
ref: 2024-12-01
permalink: /2024/12/01/half-a-pixel-keeps-the-next-row-out/
description: "How one tiled conic gradient on html and body, and a scale of -.5, draw the three teal triangles of the December 1, 2024 CSS Battle target."
target: /assets/targets/2024-12-01.png
target_url: https://cssbattle.dev/play/489akgLd6hU3e5e9vBEs
colors: ["#4a7d7b", "#0b2429"]
player: selenit
chars: 119
score: 728.67
match: 100
code: |
  <style>*{*{margin:-37%100;scale:-.5}background:0 0/50vw 63.4%conic-gradient(from.41turn at 50%58%,#4A7D7B 18%,#0B2429 0
---

The December 1 target shows three teal triangles in a row on a very dark blue background. The first and the third point up, the middle one points down. Ilya Streltsyn draws them with one conic gradient, cut into tiles, on html and on body. The tiles of html make the two outer triangles. body is about twice as high as html, so its triangle is about twice as large, and `scale:-.5` brings it back to size, upside down. The tiles repeat downward too, but the tips of the next row fall half a pixel outside the canvas.

Use **Wide view** to see the next row and the full height of body, and **Teaching colors** to tell html from body.

{% include animations/2024-12-01.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html and body */
  * {                          /* body only */
    margin: -37% 100;          /* 200 × 596px */
    scale: -.5                 /* half the size, and a half turn */
  }
  background:
    0 0 /                      /* the tiles start at the top left */
    50vw 63.4%                 /* 200px wide, 63.4% of the box high */
    conic-gradient(
      from .41turn             /* starts at 147.6° */
      at 50% 58%,              /* the tip of the triangle */
      #4A7D7B 18%,             /* teal for 64.8° */
      #0B2429 0                /* dark blue for the rest */
```

## How it works

### 1. Two boxes

There is only a `<style>` tag. The browser puts it in head, and adds html and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The nested one only matches what is inside html, so body.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given.

### 2. A triangle in a tile

html is 400 × 300px. Its tile is `50vw`, or 200px wide, and 63.4% of 300px high: 190.2px.

A conic gradient turns around a point, clockwise, and 0° points up. Here the point is at 50% and 58% of the tile, so at (100, 110.3). Teal starts at `.41turn`, or 147.6°, and takes 18% of the turn, or 64.8°. It ends at 212.4°.

Straight down is 0.5 turn, and 0.41 + 0.18 ÷ 2 = 0.5. So the wedge goes as far to the left as to the right, 32.4° on each side. The bottom of the tile cuts it, and that makes a triangle: its tip is at y = 110.3, and its base at y = 190.2.

The `0` of the dark blue asks for a position before 18%. A color stop can't go back, so the browser moves it to 18%. The two colors meet with no fade.

### 3. The next row

Two tiles of 200px fit in 400px. That gives the two outer triangles.

The background also repeats downward. The second row starts at y = 190.2, with its tips at 190.2 + 110.3 = 300.5. The canvas stops at 300: only the dark part of these tiles shows.

It works in the same way in any box. The tips of the second row are at 63.4% × 1.58 = 100.2% of its height, so just outside. This matters for body too.

### 4. A very tall body

100px on each side leave 400 − 200 = 200px, the width of exactly one tile.

A margin in % is counted on the width of the parent, even at the top and at the bottom. 37% of 400px is 148px. These margins are negative, so body gets higher: 300 + 2 × 148 = 596px. It goes from y = -148 to y = 448.

`50vw` depends on the window only. The tile of body is still 200px wide. But the 63.4% are now counted on 596px. The angles are the same, in a tile almost twice as high, so the triangle is almost twice as large.

### 5. Half the size, upside down

`scale:-.5` does two things. The `.5` makes everything half as large, from the center of body, (200, 150). The minus sign flips body in both directions, which is the same as a half turn.

| | html | body, before the scale | body, on screen |
| --- | --- | --- | --- |
| box | 400 × 300px | 200 × 596px | 100 × 298px |
| tile | 200 × 190.2px | 200 × 377.9px | 100 × 188.9px |
| triangle, height | 79.9px | 158.7px | 79.4px |
| triangle, base | 101.4px | 200px | 100px |

body now goes from x = 150 to x = 250 and from y = 1 to y = 299. Its first tile starts from the bottom, since it is turned over. The base of its triangle is at 299 − 188.9 = 110.1, and its tip at 189.4.

The wedge would be 201.4px wide at the bottom of the tile. The sides of the tile cut it at 200px.

### 6. Dark over dark

body is opaque. If I paint it red, I see a rectangle of 100 × 298px in the middle of the canvas. But html has nothing to show there. With body hidden, I find no teal pixel between x = 150 and x = 250. So body only covers dark blue, and most of what it paints is the same dark blue.

### 7. Against the target

| | computed | on the target |
| --- | --- | --- |
| outer triangles, base | y = 190.2 | y = 190 |
| outer triangles, tip | y = 110.3 | y = 110 |
| middle triangle, base | y = 110.1 | y = 110 |
| middle triangle, tip | y = 189.4 | y = 189 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The height of the tile has to follow the box. With `190px` and the space it needs before `conic` (120 characters), body gets three small triangles, one above the other, and 5,656 pixels change.
- The width must not follow it. With `50%` in place of `50vw` (118 characters), the tile of body is only 100px wide. Its triangles are cut and merge into one block, and 3,052 pixels change. `200px` gives the same picture in 120 characters.
- `63.4%` needs its decimal. With `63%` (117 characters), the bases move, the next row comes in with 4 teal pixels at the very bottom of the canvas, and 1,026 pixels change. With `64%` (117 characters), 1,202 pixels change.
- `-37%` is one character shorter than `-148` with the space it needs, for the same picture. With `-36%` and `-38%`, 294 and 316 pixels change.
- With `margin:0 100` (117 characters), body is only 300px high, its triangle is half the size of the others, and 3,126 pixels change.
- `scale:-.5` halves and turns over. With `scale:.5` (118 characters), the middle triangle points up like the others, and 4,160 pixels change. With `scale:.5;rotate:180deg`, the same picture takes 132 characters.
- Without the scale (109 characters), body shows its large triangle, over the edges of the two others, and 16,330 pixels change.
- `.41turn` starts with a dot, so it can touch `from`. With a space, the same picture takes 120 characters. With `147.6deg`, it takes 121. `from 148deg` is as long as the official code, but the wedge is no longer centered, and 359 pixels change.
- `18%` is two characters shorter than `65deg`, which changes 84 pixels.
- `at 50%58%` places the tips. Without it (109 characters), the center of the tile is used, the wedges are longer, and 5,514 pixels change.
- `0 0` puts the tiles at the top left. With a single `0` (117 characters), they are centered vertically, and 33,558 pixels change.
- The size goes in the shorthand, after the `/`. With `background-size` written separately, the same picture takes 133 characters.
- `0` for the dark blue is two characters shorter than a second `18%`, for the same picture. With no position at all (117 characters), the teal fades out slowly all around, and 107,714 pixels change.
- html has to stay out of the nested rule. With everything in a single `*{…}` (117 characters), it gets the margins too, and 35,562 pixels change.
- The nested rule comes first, so the parenthesis of the gradient can stay open. With the nested rule at the end, the same picture takes 120 characters. With two rules side by side, `* *{` and `*{`, it takes 121, and with `body{` in place of the nested `*{`, 122.
- No space after a `%`: with one between the two margins, or between `50%` and `58%`, or before `conic`, the same picture takes 120 characters.
- The 100px margin has no unit, thanks to quirks mode. With `px`, the same picture takes 121 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 129 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its teal is mostly `#4b7d7c` instead of `#4a7d7b`. In my Chrome (version 159 when this was written), 15,928 pixels differ from it, by 97 levels out of 255 at most. When I give each pixel the closer of the two colors, 160 pixels differ. All of them are less than 0.5px away from the slanted sides of the triangles.

The page has no text, and the default font changes nothing: with a 20px monospace font on html, I get the same picture. The page does not scroll.

The page must have no doctype. With one, the margin is ignored because `100` has no unit, and html is only 8px high. Its tile is 5px high, repeated down the canvas, and 12,822 pixels change. With `100px`, html has no height at all, and the canvas is white. With heights of 300px for html and 596px for body as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

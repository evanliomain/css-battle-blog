---
title: "Two bars and a box with no height: a cross with dark ends in 144 characters"
ref: 2026-01-06
permalink: /2026/01/06/two-bars-and-a-box-with-no-height/
description: "How body, dt and p, all centered by offset:ray(0deg) and each a quarter turn further, draw the red and dark green cross of the January 6, 2026 CSS Battle target."
target: /assets/targets/2026-01-06.png
target_url: https://cssbattle.dev/play/XrZWUyRrxmJ7J8uh21xD
colors: ["#f3ead2", "#c36768", "#37493a"]
player: cubachatou
chars: 144
score: 701.39
match: 100
code: |
  <dt><p><style>*{background:#F3EAD2;*{offset:ray(0deg);width:40;height:10lh;background:#C36768;border-block:5ch solid#243D}p{width:60;font:13q/0'
---

The January 6 target shows a red cross on a cream background. Its four ends are dark green, and so is a wider square at the center. Vegy draws it with three boxes, one inside the other: body, dt and p. The first two are the same bar. The third one has no height, only two borders: it is the square. `offset:ray(0deg)` puts all three at the center and turns each one a quarter turn more than its parent.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2026-01-06.html lang=page.lang %}

## The code, spaced out

```css
<dt><p>                          /* body > dt > p */
<style>
* {
  background: #F3EAD2;           /* html: the cream canvas */
  * {                            /* body, dt and p */
    offset: ray(0deg);           /* to the center, a quarter turn more */
    width: 40;
    height: 10lh;                /* 180px, but 0 for p */
    background: #C36768;         /* red, under the borders too */
    border-block: 5ch solid#243D /* 40px at each end, 30px for p */
  }
  p {
    width: 60;
    font: 13q/0 '                /* 12.28px, line height 0 */
```

## How it works

### 1. Which rule goes where

The browser adds html, head and body. dt goes in body, and p goes in dt. The `<style>` tag comes after `<p>`, so it ends up inside p. head and style are not displayed: three boxes are left inside html.

The outer `*` matches everything, but only html keeps its cream background. That background goes to the whole canvas.

The nested `*` needs an element inside another one: it matches body, dt and p, but not html. It comes later than the outer `*`, so its red wins. The nested `p` rule names an element, so it beats `*`: p takes its width from there.

### 2. Two bars

body and dt have the default font, Times at 16px. In my Chrome, one line is 18px high, so `10lh` is 180px. The "0" is 8px wide, so `5ch` is 40px.

`border-block` puts a border at the top and at the bottom only. Each bar is 40px wide and 40 + 180 + 40 = 260px high.

The page has no doctype, so it is in quirks mode. There, `width:40` needs no unit.

### 3. A box with no height

p gets the same `10lh` and `5ch`, but its own font changes both. `font:13q/0'` sets a size of 12.28px and a line height of 0.

- `10lh` is ten times 0: p has no height inside its borders.
- `5ch` is now 30.7px, and Chrome draws the border at 30px.

The two borders touch: 30 + 0 + 30 = 60px high. With `width:60`, p is a square, made of border only.

`font` needs a font family. The quote at the end opens a string that nothing closes: the family is an empty name. That is enough to make the declaration valid.

### 4. Everything at the center

`offset` puts a box on a path. Here, the path is a ray that starts at the center of the containing block. The box stays at the start of the ray, held by its own center. Its margins and its place on the page don't matter for that.

| | without `offset` | with `offset` |
| --- | --- | --- |
| body | center at (28, 138) | center at (200, 150) |
| dt | center at (28, 178) | center at (200, 150) |
| p | center at (38, 130.28) | center at (200, 150) |

html is as big as the canvas, so its center is (200, 150). body lands there. dt is centered on the inside of body, and p on the inside of dt: all three have the same center.

### 5. A quarter turn more each time

`ray(0deg)` points straight up. By default, the box turns so that its horizontal axis follows the ray. That axis pointed to the right: it is a turn of −90°, to the left.

A box also turns with its parent, so the turns add up:

- body is at −90°: a flat bar, x = 70 to 330 and y = 130 to 170.
- dt is at −180°: an upright bar, x = 180 to 220 and y = 20 to 280.
- p is at −270°: a square, x = 170 to 230 and y = 120 to 180.

I checked the angles by giving the top border and the bottom border of each box a different color.

### 6. One green, three boxes

`#243D` is `#224433` with some transparency: it is 87% opaque. The background of a box also goes under its borders, so the green always lies on the red of its own box. In my Chrome, the result is `#37493a`.

dt is painted over body, and p over both. But each box has its own opaque red under its borders, so nothing below shows through. The ends and the square have the same green.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `offset` both centers and turns the three boxes. Without it (127 characters), the boxes stay at the top left, and 32,500 pixels change. With `ray(90deg)` (145 characters), nothing turns: body stays upright under dt, and 8,240 pixels change.
- `offset` is the short way to write it. With `offset-path:ray(0deg)`, the same picture takes 149 characters.
- `dt` can hold a `p`. With `<p><p>` (143 characters), the second p closes the first one. They are side by side in body, both at −180°: the upright bar is missing, and 8,199 pixels change.
- `10lh` and `5ch` depend on the font, so one `font` resizes p twice. With `height:180` in the shared rule, p needs `height:0`, and the `/0` can go: the same picture takes 150 characters.
- `/0` removes the height of p. Without it (142 characters), one line of p is 14px high: p becomes 200px long and lies flat over the middle of body. 8,200 pixels change.
- The quote is the shortest font family. With ` a` instead, the same picture takes 145 characters. With nothing (143 characters), the whole `font` is ignored, and 7,660 pixels change.
- `width:60` makes the square. Without it (135 characters), p is 60 × 40px on screen, and 1,320 pixels change.
- `#243D` has 5 characters. The opaque `#37493A` takes 146 characters in total, and 120 pixels change, by 6 levels at most. With `#243` (143 characters), the green is darker, and 10,060 pixels change.
- The second rule is nested. With `}*>*{` instead of `;*{`, the same picture takes 146 characters.
- No unit in the widths. With `px`, the same picture takes 148 characters.
- No space before the `#`. With it, the same picture takes 145 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 155 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are in the same place as in the target, but 10,060 pixels differ.

- 9,940 of them are the green: `#37493a` in my render, `#38483c` in the target. That is 2 levels at most.
- The other 120 are the rows y = 120 and y = 180, at the edges of the square: they are blended. p keeps its default margin of one font size, 12.28px, which is not a whole number of pixels. With `margin:0` added for p, both rows are sharp.

The page must have no doctype. With one, the widths are ignored, and 98,700 pixels change. With `px` added, html is only 276px high, the cross is 12px too high, and 8,280 pixels change. The CSS Battle judge gives the official code a 100% match.

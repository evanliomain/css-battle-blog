---
title: "The bar is a ring without its hole: a prohibition sign in 107 characters"
ref: 2025-02-08
permalink: /2025/02/08/the-bar-is-a-ring-without-its-hole/
description: "How one radial gradient, read with a font size of 16px on html and 0 on body, draws the red ring and the diagonal bar of the February 8, 2025 CSS Battle target."
target: /assets/targets/2025-02-08.png
target_url: https://cssbattle.dev/play/D7O5HDOWeJkClyDTqb0i
colors: ["#cc5252", "#ededc0"]
player: zpiboo
chars: 107
score: 744.26
match: 100
code: |
  <style>*{*{margin:125;font:0''}rotate:75deg;background:radial-gradient(1q,#BB14 4.7em,#CC5252 0 125px,#BB14
---

The February 8 target shows a prohibition sign on a pale beige background: a thick red ring, crossed by a red bar that goes up to the right. Zpiboo draws it with html and body only, and with a single gradient for both. On html, the gradient has a hole, and it makes the ring. On body, the font size is 0. The hole closes, and all that is left is a red bar.

Use **Teaching colors** to tell html from body, and **Wide view** to see html turn.

{% include animations/2025-02-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                      /* html and body */
  * {                    /* body only */
    margin: 125;         /* 150 × 50px */
    font: 0''            /* on body, 1em = 0 */
  }
  rotate: 75deg;         /* html, then body once more: 150deg */
  background:
    radial-gradient(
      1q,                /* a circle */
      #BB14 4.7em,       /* beige up to 75.2px, or 0 on body */
      #CC5252 0 125px,   /* red up to 125px */
      #BB14              /* beige beyond */
```

## How it works

### 1. Two boxes with the same center

The browser adds html, head and body. head and style are not displayed, so two boxes are left. The first `*` matches both. The second `*` is nested in the first one, so it needs a parent that matches too: among the two boxes, only body has one.

The page has no doctype, so it is in quirks mode. There, a margin can do without its unit, and html and body fill the height they are given. html fills the canvas, 400 × 300px. body loses 125px on each side: 400 − 250 = 150px wide, 300 − 250 = 50px high.

| | size | x | y |
| --- | --- | --- | --- |
| html | 400 × 300px | 0 to 400 | 0 to 300 |
| body, before the rotations | 150 × 50px | 125 to 275 | 125 to 175 |

Both boxes have their center at (200, 150). The gradient starts from there, and the rotations turn around it.

### 2. A ring on html

The gradient has three parts: beige up to 4.7em, red up to 125px, then beige. On html, the font size is the one of the browser, 16px. So 4.7em is 75.2px, and the red is a ring, 49.8px thick.

`1q` is a quarter of a millimeter, or 0.945px. A single length asks for a circle. The first stops have their own positions, so they don't use this radius. The last beige has no position, so it would be at 0.945px. A stop can't be before the previous one: the browser moves it to 125px. Red stops there, and beige starts there, with no fade. The `0` after `#CC5252` works the same way for the edge of the hole.

### 3. No hole on body

An `em` is counted with the font size of the element itself. `font:0''` sets the one of body to 0, so 4.7em is 0 too. The first beige has no room left: the gradient is red from the center up to 125px.

The corners of body are 79px away from the center. It is less than 125px, so the last beige never shows on body either. I checked it with blue in place of the two beiges, on body only: no pixel changes. body is a plain red bar.

Without `font:0''`, body has the same hole as html, 75.2px in radius. Only the tips of its corners go past it. Its beige falls on the beige of html, and the bar becomes a slightly darker beige, `#dfdf91`.

### 4. An empty font name

`font` needs a size and a font name. The size is `0`, which needs no unit. The name is `''`, an empty string. Chrome accepts it: the computed font size of body is 0px. With `font:0` alone, the declaration is ignored, and body keeps its 16px.

### 5. 75 degrees, twice

`rotate:75deg` is for both boxes. body is inside html, so it turns with it, then turns by 75° again: 150° in all. A bar looks the same after half a turn, and 150 − 180 = -30°. So the bar goes up to the right, at 30°.

On html, the rotation does not show. The background of html goes to the whole canvas, and in my Chrome it does not turn with the box. I checked it with a gradient from left to right on html: it stays from left to right. So the corners of the canvas are filled too.

### 6. A see-through beige

`#BB14` has four digits: B, B, 1 for red, green and blue, and 4 for the opacity. It is `rgb(187, 187, 17)`, a dark yellow, at 4/15, or 27%. The page under it is white. In my Chrome, the mix is mostly `#ededc0`. The beige of the target is `#edecc1`.

### 7. The ends of the bar

The bar ends inside the ring, but only just. In the middle of its short sides, it stops 75px away from the center, and the hole goes up to 75.2px. In my Chrome, a very thin trace is left at each end: 24 pixels in all, slightly lighter than the red. The target has none.

### 8. Against the target

| | computed | on the target |
| --- | --- | --- |
| ring, outer radius | 125px | 125px |
| ring, inner radius | 75.2px | 75px |
| bar, thickness | 50px | 50px |
| bar, slope | 30° | 30° |
| red | `#cc5252` | `#cc5252` |
| beige | mostly `#ededc0` | `#edecc1` |

## Golf notes

My Chrome does not give the see-through beige a single value: it wavers by one level from one pixel to the next. So below, "the same picture" means that no pixel changes, compared with my render of the official code, and a changed pixel is one that moves by more than 2 levels out of 255.

- The nested rule costs 22 characters: `*{margin:125;font:0''}`. Without it (85 characters), there is no bar.
- `4.7em` opens the hole on html and closes it on body. With `75px` (106 characters), body has a hole too, and 7,603 pixels change.
- `font:0''` is shorter than `font-size:0`, which gives the same picture in 110 characters. Any font name will do: `font:0 a` gives the same picture in 107 characters too.
- `rotate` is written once, for both boxes. With `rotate:-30deg` on body only, the code takes 108 characters. The bar falls in the same place, and 131 pixels change, all on its edges.
- The nested rule comes first, and the gradient ends the code: no `)` to close it, and no `;` after it. With the nested rule at the end, the same picture takes 108 characters, or 107 without the last quote.
- `*{` is shorter than naming body. With `body{` in its place, the same picture takes 110 characters.
- `#BB14` is shorter than an opaque beige. With the `#EDECC1` of the target, twice, the code takes 111 characters, and 3 pixels change.
- `1q` is shorter than `circle`, and it makes the outer edge of the ring sharp. With `circle` (111 characters), the last beige goes to the corner of the box. It fades in slowly, and 70,901 pixels change. It needs a `0` after the last color, and then the same picture takes 113 characters.
- Without `1q,` (104 characters), the gradient is an ellipse, and 85,664 pixels change. With a radius of `0` (106 characters), there is no red at all, and 38,880 pixels change.
- The `0` after `#CC5252` stands for a second `4.7em`. With `4.7em`, the same picture takes 111 characters. With nothing (105 characters), the red fades in from the edge of the hole, and 38,232 pixels change.
- The margin has no unit, thanks to quirks mode. With `px`, the same picture takes 109 characters. With `124` or `126`, the bar is 2px larger or 2px smaller each way, and 594 or 708 pixels change.
- No space between the `0` of `font` and the quotes. With one, the same picture takes 108 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 117 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the beige is at most 2 levels away from the target. To compare the shapes, I give each pixel the closer of the two colors. 343 pixels then differ from the target. All of them are on the circles of the ring or on the edges of the bar, less than 0.35px away from the line. Part of it comes from the ring: in my Chrome its edges have no smoothing, and those of the target do.

The page has no text, but the hole depends on the default font size. With 20px on html in place of 16px, its radius is 94px, and 9,926 pixels change. The font itself changes nothing: with a 16px monospace font on html, I get the same picture.

The page must have no doctype. With one, the margin without a unit is ignored, html is only 8px high, body is 0px high, and 40,935 pixels change. The CSS Battle judge gives the official code a 100% match.

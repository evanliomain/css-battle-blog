---
title: "Twelve shadows around a box you can't see: a hollow diamond in 126 characters"
ref: 2025-08-19
permalink: /2025/08/19/twelve-shadows-around-a-box-you-cant-see/
description: "How html and body, in the same place, draw the twelve bars of the August 19, 2025 CSS Battle target with one list of six shadows, turned over once by scale:-1."
target: /assets/targets/2025-08-19.png
target_url: https://cssbattle.dev/play/ftyzL7ZK1Istn928KBRt
colors: ["#fdebeb", "#de6b67"]
player: eguiluz
chars: 126
score: 720.37
match: 100
code: |
  <style>*{margin:35%170;color:DE6B67;box-shadow:0 5ch,0 5pc,0 30vw,63Q 5vw,63Q -5vw,30vw 0;*{background:#e662;margin:0;scale:-1
---

The August 19 target shows twelve small coral bars on a very pale pink background. Eight of them touch at their corners and form a hollow diamond, with steps on its sides. Two more bars are above it, and two below. David Eguiluz puts html and body in the same place, in the center of the canvas, and gives them the same six shadows. `scale:-1` turns body over, and its six bars go to the other side. The two boxes themselves are never seen.

Use **Teaching colors** to see which bars come from html and which from body.

{% include animations/2025-08-19.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                     /* html, and body too */
  margin: 35%170;       /* html: 60 × 20px, in the center */
  color: DE6B67;        /* the color of the shadows */
  box-shadow:
    0 5ch,              /* 40px down */
    0 5pc,              /* 80px down */
    0 30vw,             /* 120px down */
    63Q 5vw,            /* 59.53px to the right, 20px down */
    63Q -5vw,           /* 59.53px to the right, 20px up */
    30vw 0;             /* 120px to the right */
  * {                   /* body */
    background: #e662;  /* goes to the canvas */
    margin: 0;          /* the same box as html */
    scale: -1           /* half a turn, with its shadows */
```

## How it works

### 1. A box as large as one bar

A margin in % is always counted from the width, even at the top and at the bottom. 35% of 400px is 140px. The second value has no unit. The page has no doctype, so it is in quirks mode, and `170` is read in px.

In quirks mode, html also fills the height of the window, minus its margins. It is 400 − 2 × 170 = 60px wide and 300 − 2 × 140 = 20px high: exactly the size of one bar. It goes from x = 170 to x = 230, and from y = 140 to y = 160.

### 2. body in the same place

The second `*` is inside the first one: it matches what is inside html, so body. head and style match too, but they are not displayed. With `margin:0`, body fills html. I measure the same box for both.

### 3. A see-through red makes the pink

`#e662` is short for `#ee666622`: a red with an opacity of 34/255, about 13%. html has no background, so the one of body goes to the whole canvas. Over the white of the page, it gives `#fdebeb` in my Chrome.

body does not paint it a second time in its own box. So the box has the same color as the rest, and nothing shows in the center.

### 4. Six shadows, three down and three to the right

The shadows have no color of their own, so they take the one of the text, `DE6B67`. In quirks mode, `color` accepts a hex color without its `#`. There is no blur and no spread: each shadow is a sharp copy of the box, 60 × 20px.

| shadow | in px | bar of html, x | y |
| --- | --- | --- | --- |
| `0 5ch` | 0, 40 | 170 to 230 | 180 to 200 |
| `0 5pc` | 0, 80 | 170 to 230 | 220 to 240 |
| `0 30vw` | 0, 120 | 170 to 230 | 260 to 280 |
| `63Q 5vw` | 59.53, 20 | 229.53 to 289.53 | 160 to 180 |
| `63Q -5vw` | 59.53, -20 | 229.53 to 289.53 | 120 to 140 |
| `30vw 0` | 120, 0 | 290 to 350 | 140 to 160 |

A `Q` is a quarter of a millimeter, 0.945px. A `pc` is 16px. `vw` is 1% of the width of the canvas, 4px. `5ch` is five times the width of a 0: 40px in my Chrome.

### 5. Half a turn

body has the same box and the same shadows, so without `scale` its bars would cover those of html. `scale:-1` flips it from left to right and from top to bottom. That is half a turn around its center, (200, 150), which is also the center of the canvas.

The box stays in the same place, and the six bars change sides: three go up, three go to the left. No bar covers another one. That makes twelve.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| middle column, 6 bars | 170 to 230 | 20, 60, 100, 180, 220 and 260 | 60 × 20px each |
| left, 2 bars | 110 to 170 | 120 and 160 | 60 × 20px each |
| right, 2 bars | 230 to 290 | 120 and 160 | 60 × 20px each |
| ends, 2 bars | 50 to 110, 290 to 350 | 140 | 60 × 20px each |
| hole in the center | 170 to 230 | 120 to 180 | 60 × 60px |

For the bars, y is the top edge.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `scale:-1` saves half of the list. With a single box, `&{margin:35%170;color:DE6B67;box-shadow:0 5ch,0 5pc,0 30vw,63Q 5vw,63Q -5vw,30vw 0,0-5ch,0-5pc,0-30vw,-63Q -5vw,-63Q 5vw,-30vw 0;background:#e662` after the `<style>` gives the same picture in 152 characters in all.
- Without `scale:-1` (117 characters), the bars of body cover those of html. Six bars are missing, and 7,320 pixels change.
- `scale:-1` is shorter than `rotate:180deg`, which gives the same picture in 131 characters.
- `margin:0` is needed. Without it (117 characters), body takes 170px of margin on each side again, in a box that is only 60px wide. It is 0px wide and its bars are gone. html also gets 1px higher, and so do its bars. 7,680 pixels change.
- `#e662` is 5 characters long. The opaque color `#fdebeb` gives the same picture in 128 characters.
- With this see-through color, the background has to be in the inner rule. In the outer one (126 characters too), html has its own, and body paints its background a second time in its box: a rectangle of 60 × 20px gets darker, 1,200 pixels.
- `35%170` needs no space, since the `%` ends the first value. `140 170` gives the same picture in 127 characters.
- `63Q -5vw` keeps its space. In `63Q-5vw` (125 characters), the browser reads `Q-5vw` as one unknown unit. It then ignores the whole `box-shadow`, and the twelve bars are gone.
- `5ch`, `5pc`, `5vw` and `30vw` are each one character shorter than `40px`, `80px`, `20px` and `120px`. Each of these gives the same picture. `5vw` and `30vw` are used twice.
- `63Q` is one character shorter than `60px`, and it is used twice too. With `60px`, the code takes 128 characters. The edges then fall on whole pixels, and 160 pixels change.
- The six shadows share the color of the text. With `#DE6B67` written in each of them, and no `color`, the same picture takes 155 characters.
- `DE6B67` saves the `#`. With it, the same picture takes 127 characters. The background keeps its own: with `e662` (125 characters), it is not valid, and the canvas is white.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 128 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 105,680 pixels differ from the target:

- 105,520 are in the background. It is `#fdebeb` in my render and `#fcebeb` in the target, a single level apart in the red;
- 160 are on the left and right edges of the four `63Q` bars. 59.53px is not a whole number of pixels, so these edges are a little soft.

With `60px` in place of `63Q` and `#fcebeb` in place of `#e662` (130 characters), no pixel differs from the target.

The page must have no doctype. With one, the margins and the color are ignored, and the twelve bars are gone. Writing `170px` and `#DE6B67` is not enough. With `height:20px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

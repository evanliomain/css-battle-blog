---
title: "A mint shadow cuts the V: two lobes and a diamond in 157 characters"
ref: 2025-11-16
permalink: /2025/11/16/a-mint-shadow-cuts-the-v/
description: "How one list of four shadows, used by html and by a turned body with a tiny font size, draws the two lobes, the V and the diamond of the November 16, 2025 CSS Battle target."
target: /assets/targets/2025-11-16.png
target_url: https://cssbattle.dev/play/eeT9VJRQxbeQJeAtKfTk
colors: ["#8cfadc", "#1a4341"]
player: h_blierzt
chars: 157
score: 689.58
match: 100
code: |
  <stylE>*{border-radius:4em;margin:97%35%-207;box-shadow:-20q -3in,20q -3in,66q 66q,0 0 0 488em#8CFADC;color:1A4341;*{rotate:45deg;margin:-381 35 450;font:1%a
---

The November 16 target shows a very dark green shape on a mint background. Two round lobes overlap at the bottom, and a V opens them at the top. A small diamond of the same color sits above the V. H_Bliertz gives the same four shadows to html and to body, and only the shadows show. html draws the background and the two lobes. body is turned by 45° and has a tiny font size: its mint shadow cuts the V, and a dark one makes the diamond.

Use **Wide view** to see html, below the canvas, and **Teaching colors** to tell the shadows of html from those of body.

{% include animations/2025-11-16.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                          /* html, and body too */
  border-radius: 4em;        /* html: 64px, body: 0.64px */
  margin: 97% 35% -207;      /* html: 120 × 119px, below the canvas */
  box-shadow:
    -20q -3in,               /* html: left lobe */
    20q -3in,                /* html: right lobe */
    66q 66q,                 /* body: the diamond */
    0 0 0 488em#8CFADC;      /* html: the background, body: the V */
  color: 1A4341;             /* the dark green, without its # */
  * {                        /* body */
    rotate: 45deg;           /* the shadows turn too */
    margin: -381 35 450;     /* 50 × 50px, at the top of the canvas */
    font: 1% a               /* em is 100 times smaller */
```

## How it works

### 1. Two boxes with no color

The browser adds html, head and body, and puts the style tag in head. Neither of these two is displayed. Two boxes are left: html and body.

`*` matches both. The `*` inside the rule only matches what is inside html, so body. body gets the whole list of html, plus a rotation, other margins and a font size.

Neither box has a background. All we see is shadows.

### 2. html hides below the canvas

A margin in % is a part of the width, even at the top. `97%` is 97% of 400, so 388px. The canvas is 300px high: html is entirely below it.

- For the width, 35% on each side leave 400 − 2 × 140 = 120px.
- For the height, the page has no doctype, so it is in quirks mode, and html fills the window minus its margins: 300 − 388 + 207 = 119px.

`4em` is 64px. Two such corners don't fit in 119px, so the browser reduces them to 59.5px. html is almost a disc.

### 3. Two copies come back up

`-3in` is -288px. `20q` is 18.9px. The first two shadows are copies of html, 288px higher. One goes to the left, the other to the right:

- the left one goes from x = 121.1 to x = 241.1;
- the right one goes from x = 158.9 to x = 278.9;
- both go from y = 100 to y = 219.

They overlap in the middle. They have no color of their own, so they take the one of the text, `color:1A4341`.

The third shadow, `66q 66q`, is no use on html. It goes 62.4px to the right and 62.4px down, even further below the canvas.

### 4. The background is a shadow

The last shadow is not moved. Its fourth value makes it bigger on every side: 488 × 16 = 7,808px. It covers the whole canvas in mint.

In a list of shadows, the first one is on top. The mint one is the last, so the two lobes stay visible.

### 5. body goes back to the top

body is inside html, so it starts below the canvas too. Its top margin brings it back: 388 − 381 = 7px. The other margins leave 120 − 2 × 35 = 50px for the width, and 119 + 381 − 450 = 50px for the height.

body is a square of 50px, from x = 175 to x = 225 and from y = 7 to y = 57. `rotate:45deg` turns it around its center, (200, 32).

### 6. The rotation sends the shadows elsewhere

The shadows of a box turn with it. On body, the same offsets go in other directions:

| | on html | on body |
| --- | --- | --- |
| `-20q -3in` | left lobe | top right, off the canvas |
| `20q -3in` | right lobe | top right, off the canvas |
| `66q 66q` | below the canvas | straight down |

62.4px to the right and 62.4px down is a diagonal. Turned by 45°, it points down, and it is 62.36 × √2 = 88.2px long. The center of this copy is at y = 32 + 88.2 = 120.2. This is the dark diamond.

### 7. A small em for the V

`font:1%a` gives body a font size of 1% of 16px, with a family named `a`. In my Chrome, `1em` is now 0.16px for the corners and the shadows of body:

- `4em` is 0.64px: the corners of the square are almost sharp;
- `488em` is 78.08px: the mint shadow no longer covers everything.

This shadow is a square of 50 + 2 × 78.08 = 206.2px, turned like body. body is painted after html, so it hides the top of the two lobes. Its bottom corner lands at y = 176.8 in my render: this is the V. The dark diamond comes earlier in the list, so it stays on top.

A shadow is never painted under its own box. The mint diamond has a hole, the size of body. Through it, we see the mint shadow of html: the same color, so nothing shows.

### 8. On the target

| | x | y |
| --- | --- | --- |
| diamond | 165 to 235 | 85 to 155 |
| two lobes | 121 to 278.6 | 116 to 218.6 |
| bottom of the V | 200 | 177 |

22px separate the diamond from the bottom of the V. Under the V, the two lobes meet at y = 216.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows does all the work. With the mint as a `background` on `*`, two shadows for html, and `66q 66q,0 0 0 78px#8CFADC` for body, the same shapes take 186 characters. 575 pixels change slightly, but none goes from one color to the other.
- `font:1%a` costs 9 characters with its semicolon. Without it (148 characters), the mint shadow of body covers the two lobes, and the diamond becomes a disc. 11,865 pixels change.
- The family name is needed. With `font:1%` (156 characters), the declaration is ignored, and the same 11,865 pixels change. `font-size:1%` gives the same picture in 161 characters.
- `9%` and `54em` give almost the same size, 77.8px, in 156 characters. But then `4em` is 5.76px on body. The corners get round, the bottom of the V goes up by almost 9px, and 1,038 pixels change.
- `4em` also follows the font. With `64px` (158 characters), body becomes a disc. So does the dark diamond, the V becomes a round bite, and 3,224 pixels change.
- `488em` can't be `78px`. With it (156 characters), the mint is no longer around the shapes, only around body, and 83,448 pixels change.
- The mint shadow has to be the last one. Placed first (157 characters too), it covers everything, and 13,155 pixels change.
- Without `rotate:45deg;` (144 characters), the mint square cuts the lobes flat, the dark square goes to the right, and 7,456 pixels change.
- `66q 66q` is only there for body. Without it (149 characters), the diamond is gone, and 2,591 pixels change.
- The -207 gives html its height. Without it (153 characters), html is only 69px high and body 0px. The diamond is gone, the lobes are flattened, and 12,841 pixels change.
- `97%` needs no space after it. With `388 35%-207`, the same picture takes 158 characters.
- `-3in` is 2 characters shorter than `-288px`. Written in pixels both times, the same picture takes 161 characters.
- The dark green is written once. With `#1A4341` in each of the three shadows and no `color`, the same picture takes 165 characters. In `color`, quirks mode accepts the value without its `#`. With the `#`, the same picture takes 158 characters.
- Four margins have no unit, the -207 among them: quirks mode reads them as pixels. With `px` on these four values, the same picture takes 165 characters.
- The rules are nested. With the second one written after the first, `}*>*{`, the same picture takes 159 characters.
- No space before the `#` of the shadow. With it, the same picture takes 158 characters.
- Nothing is closed at the end. With `}}</stylE>` added, the same picture takes 167 characters.

## If you try it at home

To compare, I give each pixel to the closest of the two colors. In my Chrome (version 159 when this was written), 179 pixels then differ from the target. All of them are along the edges of the shapes, about 1px away at most. In my render, the lobes go down to y = 219, against 218.6 on the target. The animation shows the shapes where the target has them.

The page must have no doctype. With one, the margins and the color are ignored, and 16,268 pixels change. Adding `px` and the `#` is not enough: html is only 69px high, body 0px, and 12,550 pixels change. With heights of 119px and 50px added, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

---
title: "Thick on the sides, thin on top: a slotted square in 101 characters"
ref: 2025-12-04
permalink: /2025/12/04/thick-on-the-sides-thin-on-top/
description: "How one border on html and body, squashed by a scale with two numbers, draws the slotted square and the two rectangles of the December 4, 2025 CSS Battle target."
target: /assets/targets/2025-12-04.png
target_url: https://cssbattle.dev/play/V3r1C7IWR7E3tMuj1gaf
colors: ["#e8ad6d", "#de6b66", "#305b76"]
player: emohdaziz
chars: 101
score: 752.75
match: 100
code: |
  <style>&{scale:.698.336}*{background:#e8ad6d;color:#d66e;border:93Q solid;*{margin:-174-2;color:#257e
---

The December 4 target shows a dark blue square on a sandy orange background. A vertical slit in its middle lets the orange show. A pink rectangle sticks out on each side. Mohamed Ali gives the same border to html and to body, with the same thickness on all four sides. A `scale` with two numbers then squashes the page more in height than in width: the border ends up thick on the sides and thin at the top and bottom.

Use **Wide view** to see how far body goes past the canvas before the scale, and **Teaching colors** to tell the two borders apart.

{% include animations/2025-12-04.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                       /* html */
  scale: .698.336         /* 0.698 in width, 0.336 in height */
}
* {                       /* html and body */
  background: #e8ad6d;    /* the canvas, and the slit */
  color: #d66e;           /* html: the pink of its border */
  border: 93Q solid;      /* 87px, in the color of the text */
  * {                     /* body */
    margin: -174-2;       /* 230 × 474px, before the scale */
    color: #257e          /* the blue of its border */
```

## How it works

### 1. One border for two boxes

The browser adds html, head and body. The `<style>` tag ends up in head, which is not displayed. Two boxes are left: html, and body inside it.

`*` matches both. The nested `*` matches what is inside another element, so body but not html. `border:93Q solid` gives no color, so each border takes the `color` of its own box: pink for html, blue for body.

A `Q` is a quarter of a millimeter, 0.945px. 93Q make 87.87px, and Chrome draws a border of 87px.

### 2. The boxes before the scale

The page has no doctype, so it is in quirks mode, where html fills the height of the window. It has no margin: it is 400 × 300px, borders included. 400 − 2 × 87 = 226px and 300 − 2 × 87 = 126px are left inside.

body fills this inside too, minus its margins. They are negative, so they make it bigger:

- in height, 126 + 2 × 174 = 474px;
- in width, 226 + 2 × 2 = 230px.

174 is twice 87. body goes up by two borders: one brings it to the top edge of html, the other puts its own border above that edge. The same goes for the bottom. So the inside of body is exactly as high as html, 300px. In width, 230 − 2 × 87 = 56px are left. This is the slit.

### 3. The scale squashes everything

Outside any other rule, `&` matches html. `scale:.698.336` holds two numbers: 0.698 in width and 0.336 in height. html is scaled around its center, which is the center of the canvas, and body follows since it is inside.

The 87px of border become 87 × 0.698 = 60.7px on the sides, and 87 × 0.336 = 29.2px at the top and bottom. In my Chrome, I measure:

| | before the scale | x | y | after the scale |
| --- | --- | --- | --- | --- |
| html | 400 × 300px | 60.4 to 339.6 | 99.6 to 200.4 | 279.2 × 100.8px |
| body | 230 × 474px | 119.7 to 280.3 | 70.4 to 229.6 | 160.5 × 159.3px |
| inside of body | 56 × 300px | 180.5 to 219.5 | 99.6 to 200.4 | 39.1 × 100.8px |

On the target, all the edges are on whole pixels:

| | x | y | visible size |
| --- | --- | --- | --- |
| pink rectangles | 60 to 120, 280 to 340 | 100 to 200 | 60 × 100px each |
| blue square | 120 to 280 | 70 to 230 | 160 × 160px |
| slit | 180 to 220 | 100 to 200 | 40 × 100px |

### 4. What body hides

The background of html goes to the whole canvas, and the scale does not shrink it. The one of body stays in its box.

html has a pink border at the top and at the bottom too. body is painted over them. Its background hides them in the slit, and its border covers the rest. Of the border of html, only the left and right sides stay visible. body covers 2px of each before the scale, 1.4px after it.

### 5. Two slightly transparent colors

`#d66e` is short for `#dd6666ee`, and `#257e` for `#225577ee`. The last digit is the opacity: `ee` is 238 out of 255, or 93%. A bit of the orange shows through. On screen, I measure `#de6b66` for the pink and `#305b76` for the blue.

The border of body lies on the background of body, not directly on the border of html. So the blue is the same everywhere, even where the two borders overlap.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Three digits and an opacity are enough for each color. With `#d66` and `#257`, the code takes 99 characters, but the pink and the blue are different: 34,156 pixels change. The colors seen on screen, written `de6b66` and `305b76`, need 103 characters.
- `scale` changes the proportions of all the borders at once. Without its rule (84 characters), the pink and the blue fill the whole height of the canvas, and 87,128 pixels change.
- The two numbers of the scale need no space: the second dot starts a new number. With a space, the same picture takes 102 characters.
- The scale is only on html. Moved into `*` (99 characters), it applies to body a second time, and 21,344 pixels change. With `scale:1` on body to cancel that, the same picture takes 107 characters.
- `*` gives the background to both boxes. Moved to the `&` rule (101 characters too), it is missing on body: the pink shows in the slit and through the blue, and 10,030 pixels change.
- The border is written once. With `border:93Q solid` and its color written for each box, the same picture takes 104 characters.
- `93Q` is one character shorter than `87px`, which gives the same picture in 102 characters.
- `-174-2` needs no space either, thanks to the minus sign. With a space, the same picture takes 102 characters.
- The -2 widens the slit from 52px to 56px, before the scale. With `-174 0` (101 characters too), 1,368 pixels change.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 106 characters.
- The rule of body is nested. Written after the first one, as `* *{`, it takes the same picture to 103 characters.
- The `&` rule comes first. At the end, the two rules before it have to be closed, and the same picture takes 102 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 111 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no edge is more than half a pixel away from the target. But the edges fall between two pixels, so they are slightly blurred: 1,356 pixels along them are a mix of two colors. The target is also a JPEG, with small variations of color around the edges. In all, 1,603 pixels differ from it by more than 8 levels on a channel, all of them less than 4px from an edge. A clean drawing of the shapes in the table above still differs from it on 421 pixels.

The page must have no doctype. With one, the margin without a unit is ignored, and 28,630 pixels change. Adding `px` is not enough: html and body no longer fill the height, and 42,114 pixels change. The CSS Battle judge gives the official code a 100% match.

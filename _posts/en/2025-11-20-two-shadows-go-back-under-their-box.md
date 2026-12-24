---
title: "Two shadows go back under their box: four half pills in 144 characters"
ref: 2025-11-20
permalink: /2025/11/20/two-shadows-go-back-under-their-box/
description: "How one list of three shadows, used by html and by a body with a font size of 0, draws the four half pills of the November 20, 2025 CSS Battle target."
target: /assets/targets/2025-11-20.png
target_url: https://cssbattle.dev/play/zAPJfsC39UBhiIoQpKDR
colors: ["#eedada", "#c67455", "#668884"]
player: ludvig
chars: 144
score: 701.39
match: 100
code: |
  <STYLE>*{color:668884;margin:7.8em 21.9ch;border-radius:1in 0 0 1in;box-shadow:-53q 0#C67455,0-6.3ch,0 6.3ch;*{background:#A443;scale:-1;font:0'
---

The November 20 target shows four half pills on a pale pink background, around an empty square. Two are orange, on the left and on the right. Two are gray-green, at the top and at the bottom. Ludvig gives the same three shadows to html and to body. html draws three of the shapes. On body, a font size of 0 sends the two gray-green shadows back under the box, and a half turn moves the orange one to the right.

Use **Teaching colors** to see what comes from html and what comes from body.

{% include animations/2025-11-20.html lang=page.lang %}

## The code, spaced out

```css
<STYLE>
* {                             /* html, and body too */
  color: 668884;                /* the gray-green, without its # */
  margin: 7.8em 21.9ch;         /* html: 124.8px and 175.2px, body: 0 */
  border-radius: 1in 0 0 1in;   /* round on the left, flat on the right */
  box-shadow:
    -53q 0#C67455,              /* orange, 50.1px to the left */
    0-6.3ch,                    /* gray-green, up: 50.4px, or 0 on body */
    0 6.3ch;                    /* gray-green, down: the same */
  * {                           /* body */
    background: #A443;          /* red at 20%, for the canvas */
    scale: -1;                  /* a half turn, shadows included */
    font: 0'                    /* font size 0, so em and ch are 0 */
```

## How it works

### 1. Two boxes, one rule

The browser adds html, head and body, and puts the style tag in head. Neither head nor `<STYLE>` is displayed. Two boxes are left: html and body.

`*` matches both of them. The `*` inside the rule only matches what is inside html, so body. body gets everything html gets, plus a background, a half turn and a font size.

### 2. A small box in the middle

The margins of html are in `em` and `ch`, two units that depend on the font. In my Chrome, the font size is 16px and a 0 is 8px wide:

- `7.8em` is 7.8 × 16 = 124.8px, at the top and at the bottom;
- `21.9ch` is 21.9 × 8 = 175.2px, on the left and on the right.

This leaves 400 − 2 × 175.2 = 49.6px for the width. The page has no doctype, so it is in quirks mode, and html fills the height of the window: 300 − 2 × 124.8 = 50.4px. html is a small box in the center of the canvas.

`border-radius:1in 0 0 1in` rounds the two left corners. `1in` is 96px, and two of them don't fit in a height of 50.4px. The browser reduces both to 25.2px, half the height. The left side becomes a half circle, and the right side stays flat.

### 3. html draws three shapes

The box itself has no color of its own. What we see is its shadows. They have no blur and no spread, so they are exact copies of the box:

- `-53q 0` moves the orange one by 50.1px to the left;
- `0-6.3ch` moves a gray-green one up by 50.4px;
- `0 6.3ch` moves another one down by 50.4px.

50.4px is also the height of the box, so the gray-green copies start right where the box stops. The two last shadows have no color. They take the one of the text, `color:668884`. All three copies are round on the left.

### 4. A font size of 0 changes the rule for body

`font:0'` gives body a font size of 0. The font shorthand also needs a family name, and the quote opens one that is never closed.

With this font, `1em` and `1ch` are both 0. The same declarations now give something else:

| | on html | on body |
| --- | --- | --- |
| `margin:7.8em 21.9ch` | 124.8px and 175.2px | 0 and 0 |
| `-53q 0` | 50.1px to the left | 50.1px to the left |
| `0-6.3ch` | 50.4px up | 0 |
| `0 6.3ch` | 50.4px down | 0 |

Without margins, body fills html exactly. Its two gray-green shadows don't move any more. A shadow is never painted under its own box, so nothing is left of them. I checked: with only the orange shadow on body, no pixel changes.

`q` is a quarter of a millimeter. It doesn't depend on the font, so the orange shadow still moves.

### 5. The half turn makes the fourth shape

At this point, the orange copy of body is right on top of the one of html. `scale:-1` flips body in both directions, which is the same as a half turn. The box is in the center of the canvas and stays there. Its shadow turns with it: it goes to the right, with its round side on the right.

### 6. The pink is a see-through red

`#A443` is short for `#AA444433`. The last two digits are the opacity: 20%. html has no background, so the browser takes the one of body for the whole canvas. Over the white of the page, this red gives `#eedada`.

It is painted only once. In my render, the empty square in the middle has the same color as the rest of the canvas.

### 7. On the target

All four shapes are 50 × 50px. The empty square between them is 50 × 50px too. The right shape touches each gray-green one at a single corner. The left one touches nothing: the gray-green ones are round on its side.

| Shape | x | y | Flat side | Made of |
| --- | --- | --- | --- | --- |
| left, orange | 125 to 175 | 125 to 175 | right | first shadow of html |
| top, gray-green | 175 to 225 | 75 to 125 | right | second shadow of html |
| bottom, gray-green | 175 to 225 | 175 to 225 | right | third shadow of html |
| right, orange | 225 to 275 | 125 to 175 | left | first shadow of body |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `font:0'` does two jobs: it removes the margins of body and its two gray-green shadows. With `margin:0` in its place (145 characters), the two shadows come back, turned around. The two gray-green shapes become squares, and 864 pixels change.
- Without `font:0'` and its semicolon (136 characters), body keeps its margins. It is 0px wide, so its shadow is gone, and it stretches html to a height of 124.8px. 12,355 pixels change.
- The quote is needed. With `font:0` (143 characters), the declaration is ignored, and the same 12,355 pixels change. `font:0 a` gives the same picture in 145 characters, and `font-size:0` in 148.
- `7.8em 21.9ch` is 5 characters longer than `125 175`. But pixels don't follow the font. With `margin:125 175` (139 characters), body keeps its margins, and 12,355 pixels change.
- The same goes for `6.3ch`. With `0-53q,0 53q` (140 characters), body shows its gray-green shadows, the two shapes become squares again, and 972 pixels change.
- `21.9ch` and `6.3ch` are in `ch`, but the first margin is in `em`: `7.8em` is one character shorter than `15.6ch`, which gives the same picture in 145 characters.
- `color:668884` feeds two shadows. With `#668884` written in each of them instead, the same picture takes 145 characters. In `color`, quirks mode also accepts the value without its `#`. With the `#`, the same picture also takes 145 characters.
- In `box-shadow`, the `#` can't go. With a space in its place (144 characters too), the whole declaration is ignored, and all four shapes are gone.
- `#A443` is 2 characters shorter than `#EEDADA`. With the opaque color, the same picture takes 146 characters.
- The background has to be in the second rule. In the first one (144 characters too), html gives its own to the canvas, and body paints a second layer in the middle: 2,327 pixels change.
- `scale:-1` costs 9 characters with its semicolon. Without it (135 characters), the right shape is missing, and 2,477 pixels change. `rotate:180deg` gives the same picture in 149 characters.
- `1in` is a short way to write a big enough radius. With `25px`, the same picture takes 146 characters. A radius needs its unit, even in quirks mode: `25` (142 characters) is ignored, and 1,659 pixels change. With a single `1in` (136 characters), all the corners are round, and the shapes become discs: 1,389 pixels change.
- `-53q` is one character shorter than `-50px`. With `-50px` (145 characters), the orange shapes move by less than 0.1px, and 286 pixels change slightly.
- The rules are nested. With the second one written after the first, `}*>*{`, the same picture takes 146 characters.
- No space before the `#` of the shadow, and none before the minus sign. With these two spaces, the same picture takes 146 characters.
- Nothing is closed at the end. With `'}}</STYLE>` added, the same picture takes 155 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off everywhere. To compare, I give each pixel to the closest of the three colors. In my Chrome (version 159 when this was written), 173 pixels then differ from the target. All of them are along the edges of the shapes, less than 1px away. In my render, the gray-green shapes go 0.6px too far at the top and at the bottom. The animation shows the shapes where the target has them.

The page must have no doctype. With one, html and body are 0px high, and the color without a `#` is ignored. All four shapes are gone, and 9,202 pixels change. With a `#` and a height of 50.4px added, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

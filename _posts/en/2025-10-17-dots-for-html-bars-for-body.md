---
title: "Dots for html, bars for body: two bumps on a bar in 138 characters"
ref: 2025-10-17
permalink: /2025/10/17/dots-for-html-bars-for-body/
description: "How one border, with a variable and its fallback, draws the two bars and the two bumps of the October 17, 2025 CSS Battle target."
target: /assets/targets/2025-10-17.png
target_url: https://cssbattle.dev/play/I9Ratam49dRSf0WGLZP9
colors: ["#243d83", "#e8ad6d"]
player: h_blierzt
chars: 138
score: 707.36
match: 100
code: |
  <stylE>*{background:#243D83;border-top:var(--b,dotted 6lh)#E8AD6D;margin:96 65-9%109;*{--b:double 64q;margin:-84 0-9-44;border-radius:0 9%
---

The October 17 target shows two light orange horizontal bars on a navy blue background. The top one carries two round bumps. H_Bliertz writes a single border for the whole page, with a variable inside. On html the variable does not exist, and the fallback makes two big dots. On body it exists, and the same border makes two bars.

Use **Teaching colors** to tell the dots from the bars, and to see the background of body, which hides the bottom of the dots.

{% include animations/2025-10-17.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                         /* html and body */
  background: #243D83;
  border-top: var(--b, dotted 6lh)#E8AD6D;  /* html: two dots of 108px */
  margin: 96 65 -9% 109;    /* html: 226 × 240px */
  * {                       /* body */
    --b: double 64q;        /* body: two bars of 20px */
    margin: -84 0 -9 -44;   /* up over the dots, wider on the left */
    border-radius: 0 9%     /* the right end of the top bar */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head is not displayed, so two boxes are left. `*` matches both of them. The nested `*` only matches what is inside html, so its rule goes to body.

| | x | y | size |
| --- | --- | --- | --- |
| html | 109 to 335 | 96 to 336 | 226 × 240px |
| body | 65 to 335 | 120 to 345 | 270 × 225px |

The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins. The bottom margin is negative, -9% of the 400px of the width: -36px. This gives 300 − 96 + 36 = 240px. The background of html goes to the whole canvas.

### 2. html takes the fallback

`var(--b,dotted 6lh)` reads the variable `--b`, or `dotted 6lh` when it does not exist. It never exists on html, so its top border is `dotted 6lh#E8AD6D`.

`1lh` is the height of a line, 18px in my Chrome. The border is 6 × 18 = 108px thick, and so are its dots, which are round. In 226px, there is room for two dots, with 226 − 2 × 108 = 10px between them. Their centers are at (163, 150) and (281, 150).

### 3. body takes the variable

On body, `--b` is `double 64q`. The top border becomes `double 64q#E8AD6D`. A `q` is a quarter of a millimeter: 64q is 60.47px, and Chrome makes a border of 60px out of it. `double` cuts it in three: a bar of 20px, a gap of 20px, a bar of 20px.

The style, the thickness and the color of a border are written in one declaration. The variable changes the first two and leaves the color alone.

### 4. body climbs over the dots

Without its margins, body would start under the border of html, at 96 + 108 = 204px. Its top margin of -84px moves it up to y = 120. The one on the left, -44px, moves its left edge from 109 to 65px. The right edge does not move.

body is painted over html, and it has the background of the canvas. This background also fills the gap of the double border. It hides everything the dots have below y = 120, between the bars and under them. With a see-through body, 7,476 pixels change. Above y = 120, 24px of each dot are left: these are the bumps.

### 5. One round corner

The right dot ends at x = 335, just like body. At the height of the top bar it is already narrower: its edge goes from x = 326 to x = 334. On the target, the bar follows this curve. A square corner would stick out.

`border-radius:0 9%` rounds the top right corner and the bottom left one. 9% of the 270 × 225px of body makes a radius of 24.3px in width and 20.25px in height. The bar is 20px thick, so the curve takes all its height. In the upper part, the rounding goes inside the dot, and the dot fills the corner. In the lower part, the bar goes past the dot by 1.3px at most.

The other bar starts 40px below the top of body, after the end of the rounding: it stays straight. The bottom left corner is under the canvas, and it has the color of the background anyway.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left bump | 118 to 208 | 96 to 120 |
| right bump | 236 to 326 | 96 to 120 |
| top bar | 65 to 334 | 120 to 140 |
| bottom bar | 65 to 335 | 160 to 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids writing the border twice. With `border-top:dotted 6lh#E8AD6D` and then `border-top:double 64q#E8AD6D`, the same picture takes 143 characters. It takes 143 too with the color put once in `color`.
- The fallback saves one more declaration. With `var(--b)` and `--b:dotted 6lh` on html, the same picture takes 142 characters.
- Without `--b:double 64q` (123 characters), body takes the fallback too. It gets dots instead of bars, and 14,835 pixels change.
- `6lh` is two characters shorter than `108px`, and `64q` one shorter than `60px`. The same picture takes 140 and 139 characters.
- With `solid` in place of `double` (137 characters), the gap between the bars is filled, and 5,402 pixels change.
- Without the -44 on the left, `margin:-84 0-9` (135 characters), body is only as wide as html. The bars start at x = 109, and 1,808 pixels change.
- `0 9%` takes two characters more than `9%`. With `9%` alone (136 characters), the left end of the top bar gets round too, and 137 pixels change. Without the rounding (119 characters), the right end is square, and 108 pixels change.
- The two bottom margins only set the height of body, and so the height of the rounding. They are free: ` 0 ` takes as much room as `-9%`, and `0 0-44` as much as `0-9-44`. With 0 for html, 54 pixels change. With 0 for body, 39 pixels change.
- The minus sign separates two values without a space: `65-9%` and `0-9-44`. After a `%`, no space is needed either: `9%109`.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the spaces before the minus signs have to come back, and the same picture takes 152 characters.
- The rule of body is nested. Written after the other one, as `}* *{`, it gives the same picture in 140 characters.
- No space before the `#` of the border. With it, the same picture takes 139 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 148 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 300 pixels differ from the target. 246 of them are on the edges of the two bumps, less than 1px away from the curve. The 54 others are at the right end of the top bar, where the rounding does not follow the dot exactly. The rest is identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 38,507 pixels change. Adding `px` is not enough: html and body no longer fill the height, body is only 60px high, and it does not hide the bottom of the dots any more. 3,377 pixels change. The CSS Battle judge gives the official code a 100% match.

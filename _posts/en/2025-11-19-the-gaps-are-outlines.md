---
title: "The gaps are outlines: a cross of four hooks in 126 characters"
ref: 2025-11-19
permalink: /2025/11/19/the-gaps-are-outlines/
description: "How two white frames, cut by the orange outlines of body and of an empty h2, draw the four hooks of the November 19, 2025 CSS Battle target."
target: /assets/targets/2025-11-19.png
target_url: https://cssbattle.dev/play/srERoVfei1SLjR6Fo6qg
colors: ["#d86f45", "#ffffff"]
player: ludvig
chars: 126
score: 720.37
match: 100
code: |
  <h2><STYLE>&,&>*{border:5vw solid#FFF;background:#D86F45;margin:105 55;*{margin:-80 80;outline:solid#D86F45.63em;*{margin:85-5
---

The November 19 target shows a white cross on an orange background. It is made of four hooks: one at the top, one at the bottom and one on each side, all open toward the center. Ludvig draws two white frames, a wide one with html and a tall one with body. Then the outlines of body and of an empty h2, in the color of the background, cut the frames into four hooks.

Use **Teaching colors** to see the outlines: in the real colors, only the cuts they make are visible.

{% include animations/2025-11-19.html lang=page.lang %}

## The code, spaced out

```css
<h2>                              /* body > h2, with no visible content */
<STYLE>
&, & > * {                        /* html and body (head is not displayed) */
  border: 5vw solid#FFF;          /* 20px */
  background: #D86F45;
  margin: 105 55;                 /* html: 290 × 90px */
  * {                             /* body and h2 */
    margin: -80 80;               /* body: 90 × 210px */
    outline: solid#D86F45.63em;   /* 10px on body, 15px on h2 */
    * {                           /* h2 */
      margin: 85-5                /* a line of 60 × 0px, in the middle */
```

## How it works

### 1. Who gets what

The browser adds html, head and body. The `<STYLE>` tag ends up inside h2. head and the style tag are not displayed, so three boxes are left, one inside the other: html, body and h2.

Outside any other rule, `&` matches html. So:

- `&,&>*` matches html and its children: html and body;
- the first nested `*` matches what is inside those: body and h2;
- the second nested `*` goes one level deeper: h2, but not body.

These selectors all have the same specificity, zero. When two rules set the same margin, the last one wins: `-80 80` for body, `85-5` for h2.

| | border and background | outline | margin |
| --- | --- | --- | --- |
| html | yes | no | `105 55` |
| body | yes | 10px | `-80 80` |
| h2 | no | 15px | `85-5` |

### 2. html is a wide frame

`5vw` is 5% of the 400px of the canvas: a 20px border.

The margins leave 400 − 2 × 55 = 290px in width. The page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins: 300 − 2 × 105 = 90px. Its orange background goes to the whole canvas.

### 3. body is a tall frame

Inside the borders of html, 250 × 50px are left. The 80px margins on the sides make body narrower: 250 − 2 × 80 = 90px. In quirks mode, body fills the height of html too, minus its own margins. They are negative, so they add up: 50 + 2 × 80 = 210px. body goes from (155, 45) to (245, 255).

body is painted over html. Its orange background hides the middle of the two horizontal bars of html, 50 × 20px each.

### 4. The outline of body cuts html

An outline is drawn around the box, takes no room, and here it is painted over the border of html. In `.63em`, an em is the font size of the element. On body, it is 16px: 0.63 × 16 = 10.08px, and Chrome rounds it down to 10px.

This orange outline covers html all around body. It cuts each bar of html on both sides of body: four cuts, 10px wide.

### 5. h2 is only there for its outline

h2 has no border, no background and no height. Inside the borders of body, the room is 50px wide and starts at y = 65. The top margin of 85px puts h2 at y = 150, right in the middle. The side margins of -5px widen it by 5px on each side: 60px.

It is a 60 × 0px box, but its outline can be seen. In Chrome, the text of an h2 is 1.5 times bigger: 24px here. So 0.63 × 24 = 15.12px, rounded down to 15px. The outline covers 60 + 2 × 15 = 90px in width, exactly the width of body, and 2 × 15 = 30px in height. It cuts the left and right sides of body, and the tall frame becomes two hooks.

### 6. Four times the same hook

On the target, I measure:

| | x | y | open |
| --- | --- | --- | --- |
| top hook | 155 to 245 | 45 to 135 | at the bottom |
| bottom hook | 155 to 245 | 165 to 255 | at the top |
| left hook | 55 to 145 | 105 to 195 | on the right |
| right hook | 255 to 345 | 105 to 195 | on the left |

Each one is 90 × 90px, with lines 20px thick. The top and bottom hooks are 30px apart: that is the height of the outline of h2. The side hooks are 10px away from them: that is the outline of body.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One outline declaration gives two thicknesses. With ` 10px` in it and `outline-width:15px` added for h2, the same picture takes 145 characters.
- The two decimals are needed. With `.6em` (125 characters), the outlines are 9px and 14px thick, and 216 pixels change. With `.7em` (125 characters too), they are 11px and 16px thick, and 160 pixels change.
- The h2 tag matters for its font size. With `<p>` (125 characters), the second outline is only 10px thick, like the first one, and 600 pixels change. With `<h1>` (126 characters), it is 20px thick, and 400 pixels change.
- Without any tag before the style (122 characters), there is no second outline: the sides of body stay whole, and 1,200 pixels change.
- The -5px of h2 matter. With `85 0` (126 characters too), the outline of h2 is only 80px wide. It leaves 5px of white on each side, and 300 pixels change.
- html must not have the outline. With `*{outline:solid#D86F45.63em;margin:85-5}` first, then `&,&>*{` for html and body, and `&>*{margin:-80 80` for body (128 characters), the outline of html cuts the sides of body too, and 800 pixels change.
- body needs its background. Given to html only, with `&{background:#D86F45}` (128 characters), the bars of html show through body, and 2,000 pixels change.
- The rules are nested. Written side by side, `&,&>*{`, `& *{` and `h2{`, the same picture takes 129 characters.
- `5vw` is one character shorter than `20px`, which gives the same picture in 127 characters.
- `#D86F45.63em` and `85-5` need no space: a dot cannot be part of a color, and the minus sign starts a new number. With these two spaces, and the ones before each `#` of the border and the outline, the same picture takes 130 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, `85px -5px` needs its space back, and the same picture takes 139 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 137 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives the target exactly: no pixel differs.

The page must have no doctype. With one, the margins without a unit are ignored, and 38,440 pixels change. Adding `px` is not enough: html is only 40px high and body 125px, and 12,250 pixels change. The CSS Battle judge gives the official code a 100% match.

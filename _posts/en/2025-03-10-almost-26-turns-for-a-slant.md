---
title: "Almost 26 turns for a slant: a leaning H in 99 characters"
ref: 2025-03-10
permalink: /2025/03/10/almost-26-turns-for-a-slant/
description: "How the borders of html and body, and an angle of 163 radians, draw the slanted H of the March 10, 2025 CSS Battle target."
target: /assets/targets/2025-03-10.png
target_url: https://cssbattle.dev/play/Vq8RqscShb7Qn91nq12z
colors: ["#f58220", "#ffffff"]
player: h_blierzt
chars: 99
score: 755.69
match: 100
code: |
  <stylE>&{border:solid 35vw#F58220;*{margin:-70-30;border-inline:solid 64q#fff;transform:skew(163rad
---

The March 10 target shows a large white H on an orange background. Its two thick legs lean to the right. A thin horizontal bar joins them in the middle. H_Bliertz draws it with borders only. The one of html is so thick that it leaves just the crossbar. The two of body are the legs. An angle of 163 radians, almost 26 full turns, makes them lean.

Use **Teaching colors** to tell html from body.

{% include animations/2025-03-10.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
& {                                 /* html */
  border: solid 35vw#F58220;        /* 140px, leaves 120 × 20px */
  * {                               /* body */
    margin: -70 -30;                /* 180 × 160px */
    border-inline: solid 64q#fff;   /* two legs of 60px */
    transform: skew(163rad          /* the same slant as -20.8° */
```

The capital E of `<stylE>` changes nothing: the name of a tag can be written in either case.

## How it works

### 1. Two boxes

The code only has a style tag. The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

Outside any other rule, `&` matches html. The `*` is inside this rule: it matches what is in html. Of the two boxes, that is only body.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| inside of html | 140 to 260 | 140 to 160 | 120 × 20px |
| body, before the skew | 110 to 290 | 70 to 230 | 180 × 160px |
| inside of body, before the skew | 170 to 230 | 70 to 230 | 60 × 160px |

### 2. The crossbar is what html leaves

The page has no doctype, so it is in quirks mode. There, html fills the height of the canvas: 400 × 300px.

`35vw` is 35% of the 400px of the canvas: 140px. With 140px on each side, 400 − 2 × 140 = 120px are left in width, and 300 − 2 × 140 = 20px in height.

No box has a background. In this small rectangle, the white of the page shows. This is the crossbar.

### 3. The legs are the borders of body

body is inside html, in the 120 × 20px. In quirks mode, it fills that height too. Its margins are negative, so they make it bigger:

- 120 + 2 × 30 = 180px in width;
- 20 + 2 × 70 = 160px in height.

`border-inline` only gives it a left and a right border. `64q` is 60.47px, because 1q is a quarter of a millimeter, about 0.945px. My Chrome rounds the border down to 60px. The two legs are 60px wide, and 180 − 2 × 60 = 60px are left between them.

body has no background either. Between the legs, the orange border of html and the crossbar show through.

### 4. 163 radians, or -20.8°

A full turn is 2π radians, about 6.283. So 163 radians are 25.94 turns. 26 turns would be 163.363 radians: 0.363 radians are missing, or 20.8°.

A slant is the same again after each full turn. `skew(163rad)` does the same thing as a skew of -20.8°.

It works from the center of body, at (200, 150), which is also the center of the canvas. The rows of body slide sideways, the further from the center the more:

- the top is 80px above the center, and moves 80 × tan(20.8°) = 30.4px to the right;
- the bottom moves by the same 30.4px to the left;
- the middle stays in place.

The top of body goes from x = 140.4 to x = 320.4, and the bottom from x = 79.6 to x = 259.6. The heights do not change.

### 5. The crossbar does not lean

Only body has the skew. The crossbar belongs to html: its ends are upright, at x = 140 and x = 260.

They can't be seen. body is painted over html, and its legs cover both ends. From y = 140 to y = 160, the left leg covers at least x = 113.8 to x = 166.2, and the right leg x = 233.8 to x = 286.2. The crossbar never sticks out on the other side. At each height, 60px of it are in sight, cut along the slant of the legs.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| legs, in y | 70 to 230 | 70 to 230 |
| crossbar, in y | 140 to 160 | 140 to 160 |
| left edge of the H, at the top | x = 140.4 | x = 139.6 |
| left edge of the H, at the bottom | x = 79.6 | x = 79.6 |

I measured the slanted edges from their blended pixels. On the target, this edge moves 60.0px between the top and the bottom. In my render, it moves 60.7px. The three other slanted edges show the same thing.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The angle has six characters, unit included. `-21deg` has the same length, but it moves the top by 30.7px, and 831 pixels change. The target moves it by 30.0px, so 163 radians are closer.
- I tried all the angles of six characters, in degrees, gradians, turns and radians. Only `518rad` and `873rad` get closer to 30px, by less than 0.01px. `97rad` saves a character, but the top moves 32.8px, and 1,538 pixels change.
- Without the skew (77 characters), the H is upright, and 10,019 pixels change.
- The skew has to be on body. On html (100 characters), the H is still slanted, but the orange border leans too: two corners of the canvas turn white, and 8,846 pixels change.
- The nested `;*{` is the shortest way to body. With `}* *{` or `}&>*{`, the same picture takes 101 characters. With `;body{`, it takes 102.
- `&` keeps the first border on html. With `*` in its place (99 characters too), body gets orange borders at the top and bottom, and 23,839 pixels change.
- Without the -70px, `margin:0-30` (97 characters), body is only 20px high, and 17,136 pixels change. Without the -30px, `margin:-70 0` (98 characters), the two legs touch, and 18,534 pixels change.
- `border-inline` draws the two sides only. With `border` (92 characters), body also gets a top and a bottom, and 7,717 pixels change.
- `35vw` is one character shorter than `140px`, and `64q` one shorter than `60px`. Each of these gives the same picture in 100 characters.
- `-70-30` needs no space: the minus sign starts a new number. With a space, the same picture takes 100 characters.
- These margins have no unit: quirks mode reads them as pixels. With `-70px -30px`, the same picture takes 104 characters.
- There is no space before either `#`. Each of the two saves a character.
- Nothing is closed at the end, not even the parenthesis. With `)}}</style>` added, the same picture takes 110 characters. With `}}</style>` alone, the parenthesis stays open, the skew is lost, and 10,019 pixels change.

## If you try it at home

In my Chrome (version 159 when this was written), 805 pixels differ from the target. All of them are on the slanted edges of the legs, less than 1px away from the edge. The horizontal edges and the colors are identical.

The page must have no doctype. With one, the margins without a unit are ignored, body has no height, the H is gone, and 24,596 pixels change. With `px` on the margins and `height:160px` on body, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

---
title: "Ten bars make twenty legs: an electronic chip in 201 characters"
ref: 2024-12-11
permalink: /2024/12/11/ten-bars-make-twenty-legs/
description: "How two boxes made of a single bar, their shadows and an empty heading draw the chip and the twenty legs of the December 11, 2024 CSS Battle target."
target: /assets/targets/2024-12-11.png
target_url: https://cssbattle.dev/play/0hBcceIGrY0kjBSv8BK6
colors: ["#fff6d2", "#e88933", "#67645e"]
player: jrojko
chars: 201
score: 658.89
match: 100
code: |
  <h1><style>&,&>*{box-shadow:0-32q,0-60px,0 32q,0 60px}*{margin:143 90;background:#FFF6D2;border-radius:5vw;color:E88933;border:solid 1ex;*{margin:-7;rotate:90deg;*{margin:-90 13;height:152;color:67645E
---

The December 11 target shows an electronic chip on a cream background: a gray square with rounded corners, empty in the middle, and five orange legs with round ends on each side. Juraj Rojko doesn't draw twenty legs, but ten long bars: html and four shadows, then body and the same four shadows, a quarter turn away. An empty heading, laid over the middle, hides the center of the bars. Only their ends stick out.

Use **Teaching colors** to tell the bars of html from those of body.

{% include animations/2024-12-11.html lang=page.lang %}

## The code, spaced out

```css
<h1>                            /* body > h1, empty: the chip */
<style>
&, & > * {                      /* html and body, not the h1 */
  box-shadow:
    0-32q, 0-60px,              /* two copies up: 30.24px and 60px */
    0 32q, 0 60px               /* two copies down */
}
* {                             /* every element */
  margin: 143 90;               /* html: 220 × 14px */
  background: #FFF6D2;          /* the canvas, and the inside of the chip */
  border-radius: 5vw;           /* 20px on the h1, 7px on the bars */
  color: E88933;                /* the borders and the shadows */
  border: solid 1ex;            /* 7px, but 14px on the h1 */
  * {                           /* body, and the h1 */
    margin: -7;                 /* over the borders of html */
    rotate: 90deg;
    * {                         /* the h1 */
      margin: -90 13;           /* 180px wide, centered */
      height: 152;              /* 180px high with the borders */
      color: 67645E
```

## How it works

### 1. Three boxes, one rule per level

The browser adds html, head and body. `<h1>` goes in body, and the `<style>` tag ends up inside it. head and style are not displayed. Three boxes are left, one inside the other: html, body and the h1.

The three `*` are nested. The first one matches the three boxes, the second one matches body and the h1, and the third one matches the h1 only. When a property is set twice, the deepest rule wins.

The first rule works differently. Outside any other rule, `&` matches html, and `&>*` matches its children, head and body. The h1 is a level too deep: it gets no shadow.

In my Chrome, I measure, before any rotation:

| | margins | border | size | x | y |
| --- | --- | --- | --- | --- | --- |
| html | 143px 90px | 7px | 220 × 14px | 90 to 310 | 143 to 157 |
| body | -7px | 7px | 220 × 14px | 90 to 310 | 143 to 157 |
| h1 | -90px 13px | 14px | 180 × 180px | 110 to 290 | 60 to 240 |

### 2. html is only a border

90px on each side leave 400 − 2 × 90 = 220px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 143 = 14px.

`1ex` is the height of a lowercase x in the font of the box. In my Chrome, with its default font at 16px, that is 7.18px, and a border is rounded down: 7px. The top border and the bottom border take the 14px between them. Nothing is left for the inside, and the box is a solid orange bar.

### 3. Five bars with four shadows

A shadow is a copy of the box. `0-32q` and `0-60px` move it up, `0 32q` and `0 60px` move it down. 1q is a quarter of a millimeter, or 0.945px, so 32q is 30.24px. With the box itself, that makes five bars, about 30px apart.

The shadows have no color of their own. They take the one of the text, like the borders.

### 4. The same bars, a quarter turn away

body should start inside the borders of html. Its margin of -7px pulls it over them, by exactly their thickness. It gets the same size and the same place as html, with the same shadows. Without a turn, it would hide the five bars of html.

`rotate:90deg` turns body around its center, at (200, 150), which is also the center of the canvas. The shadows turn with it. Five bars stand upright, the five of html are still lying down, and that makes ten.

### 5. The h1 cuts the bars

body is 206px wide inside its borders. With 13px on each side, the h1 has 206 − 2 × 13 = 180px. The default font of an h1 is twice as big, 32px, and `1ex` follows: 14.73px, rounded down to 14px. For the height, that makes 14 + 152 + 14 = 180px too.

The -90px at the top lift the square by half its height, so its center is in the center of the canvas. The -90px at the bottom cancel the other half: body stays 14px high, even with a 180px box inside.

The h1 turns with body, and once more on its own. As it is a square around the same center, that doesn't show.

It is painted last, in front of the bars. Its inside is cream, like the canvas. Out of the 220px of each bar, it hides 180px. 20px are left at each end: one bar makes two legs.

### 6. The same radius everywhere

`5vw` is 5% of the 400px of the window: 20px. The h1 has room for it. Its border is 14px thick, so the corners of the inside have a radius of 20 − 14 = 6px.

The bars are only 14px thick. Two radii of 20px don't fit there, so the browser reduces them until they do: 7px, half the thickness. The ends of the bars are half discs.

### 7. Against the target

On the target, I measure:

| | x | y |
| --- | --- | --- |
| chip | 110 to 290 | 60 to 240 |
| inside of the chip | 124 to 276 | 74 to 226 |
| legs on the left and on the right | 90 to 110, 290 to 310 | 83 to 97, then every 30px |
| legs at the top and at the bottom | 133 to 147, then every 30px | 40 to 60, 240 to 260 |

In my render, the legs made by the 32q shadows are 0.24px further from the middle. All the others are in the right place.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `&,&>*` keeps the shadows away from the h1. With the shadows in the `*` rule (195 characters), the h1 gets gray copies too. They hide the legs at the top and at the bottom, and 21,736 pixels change. With `box-shadow:0 0` added on the h1 to remove them, the same picture takes 210 characters.
- `&,&>*` is shorter than the names of the two tags: with `html,body`, the same picture takes 205 characters.
- With the shadows on `&` only (197 characters), body is a single bar. Eight legs are missing at the top and at the bottom, and 2,198 pixels change.
- `32q` is one character shorter than `30px`, and it is there twice. With `30px`, the code takes 203 characters, and 430 pixels change.
- `1ex` gives two thicknesses with one border. With a `<p>` in place of the h1, `8q` for the border and `border-width:15q` on the p, the same picture takes 216 characters.
- `<h1>` brings the 32px font. With `<p>` (200 characters), the border of the chip is only 7px, and 6,927 pixels change. With `<p>` and `font:2em'` at the end, the same picture takes 210 characters.
- `color` serves the borders and the shadows. With `#E88933` on the border and on each of the four shadows, and `border-color:#67645E` on the h1, the same picture takes 231 characters.
- `color` does without its `#`, twice: quirks mode accepts that. With the two `#`, the same picture takes 203 characters. `background` needs its own: without it (200 characters), nothing is cream anymore, and 106,302 pixels change.
- The background has to reach the h1. With `background` in the first rule (201 characters too), the bars show through the chip, and 16,704 pixels change.
- The -7px matter. With `margin:0` on body (200 characters), body no longer fits over html, which becomes 28px high, and 13,170 pixels change.
- Without `rotate:90deg;` (188 characters), body hides the bars of html, there are only legs on the left and on the right, and 3,078 pixels change.
- `5vw` is one character shorter than `20px`, which gives the same picture in 202 characters. Without the radius (183 characters), everything has square corners, and 1,425 pixels change.
- `0-32q` and `0-60px` need no space: the minus sign starts a new number. With the two spaces, the same picture takes 203 characters.
- The rules are nested. With `}&>*{` in place of the first `;*{`, and `}h1{` in place of the second one, the same picture takes 204 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 213 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 212 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 872 pixels differ from the target. 208 of them are on the long edges of the legs made by the 32q shadows, because of the 0.24px. The 664 others are on the round ends of the legs (489) and on the corners of the chip (175), less than 1px away from the curve. With `30px` in place of `32q`, 655 pixels differ, all of them on the curves.

The default font counts, because of `ex`. With the default font at 18px, the borders are 8px and 16px thick, and 8,199 pixels change.

The page must have no doctype. With one, the colors without a `#`, the margins and the height are ignored, and 57,991 pixels change. With `px` and the two `#` added, the doctype no longer changes anything. The CSS Battle judge gives the official code a 100% match.

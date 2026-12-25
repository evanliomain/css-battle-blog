---
title: "The same -60 widens two boxes: a stepped frame in 101 characters"
ref: 2025-01-23
permalink: /2025/01/23/the-same-60-widens-two-boxes/
description: "How one border on html and body, and one negative margin on body and an empty p, draw the stepped blue frame of the January 23, 2025 CSS Battle target."
target: /assets/targets/2025-01-23.png
target_url: https://cssbattle.dev/play/Yho8RtBZB9XFM4O2hSQq
colors: ["#a1e6e4", "#2f5a76"]
player: levito
chars: 101
score: 752.75
match: 100
code: |
  <P><style>&,&>*{margin:50 80;border:32q solid#2F5A76;*{margin:0-60;padding:25 60 5;background:#A1E6E4
---

The January 23 target shows a thick dark blue frame on a pale turquoise background. Its corners are cut in steps, like pixel art. The hole in the middle has steps too, with a notch on each side. Veit Lehmann gives the same border to html and to body, and a margin of -60px makes body wider than html. The same -60px then widens an empty p, which cuts the two notches.

Use **Teaching colors** to tell the three boxes apart: in the real colors, html and body are the same blue.

{% include animations/2025-01-23.html lang=page.lang %}

## The code, spaced out

```css
<P>                             /* body > p, empty: the notches */
<style>
&, & > * {                      /* html and body, not p */
  margin: 50 80;                /* html: 240 × 200px */
  border: 32q solid#2F5A76;     /* 30px */
  * {                           /* body and p, not html */
    margin: 0 -60;              /* 60px wider on each side */
    padding: 25 60 5;           /* top, sides, bottom */
    background: #A1E6E4         /* the canvas, and the color of p */
```

## How it works

### 1. Two rules, three mixes

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style get some of the rules too, but they are not displayed. Three boxes are left, one inside the other: html, body and p.

Outside any other rule, `&` matches html. So:

- `&,&>*` matches html and its children: html and body;
- the nested `*` matches everything inside those: body and p.

body gets both rules, with two different margins. The two selectors have the same specificity, so the last one wins: `0-60`. I checked it by writing the nested rule first: body then keeps `50 80`.

Here is what Chrome computes:

| | border | margin | padding | background |
| --- | --- | --- | --- | --- |
| html | 30px | 50px 80px | 0 | none |
| body | 30px | 0 -60px | 25px 60px 5px | yes |
| p | none | 0 -60px | 25px 60px 5px | yes |

And where the boxes end up:

| | x | y | size |
| --- | --- | --- | --- |
| html | 80 to 320 | 50 to 250 | 240 × 200px |
| body | 50 to 350 | 80 to 220 | 300 × 140px |
| p | 80 to 320 | 135 to 165 | 240 × 30px |

### 2. html is the tall frame

A `q` is a quarter of a millimeter, so `32q` is 30.24px. Chrome rounds a border down to a whole number of pixels: 30px.

The margins leave 400 − 2 × 80 = 240px in width. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 50 = 200px.

### 3. body is the wide frame

Inside the borders of html, 180 × 140px are left. The margins of -60px push body out on both sides: 180 + 2 × 60 = 300px. In quirks mode, body also fills the height of html: 140px.

body is 60px wider than html, and 60px less high. That is 30px on each side, the thickness of the border. The outline of the two frames together makes the steps.

### 4. body does not hide the sides of html

body has a background and it is painted over html. It should hide the left and right sides of html, which run through the inside of body.

It does not. html has no background, so the one of body goes to the whole canvas, and body stays see-through. The sides of html show inside it, from x = 80 to 110 and from x = 290 to 320. They make the steps of the hole.

I checked it: with a background on html too, body paints its own in its box, the sides are hidden, and 3,000 pixels change.

### 5. p cuts the notches

The same margin and the same padding work once more, on p:

- the padding of body puts p at 80 + 30 + 25 = 135px from the top. On the sides, it leaves 240 − 2 × 60 = 120px;
- the margin of p widens it by 60px on each side: 120 + 2 × 60 = 240px. It goes from x = 80 to x = 320, like html;
- p is empty, so its height only comes from its own padding: 25 + 5 = 30px.

The background of p stays on p, in the color of the canvas. p is painted last, and it hides 30px in the middle of each side of html. These are the two notches.

In body, the 5px at the bottom move nothing. In p, the 60px on the sides don't show. Each box uses its share of the same padding.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| top of the frame | 80 to 320 | 50 to 80 |
| middle of the frame | 50 to 350 | 80 to 220 |
| bottom of the frame | 80 to 320 | 220 to 250 |
| hole | 110 to 290 | 110 to 190 |
| notches | 80 to 110, 290 to 320 | 135 to 165 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `&,&>*` keeps the border away from p. With `*` alone (97 characters), p gets it too: p is 90px high, it makes html and body higher, and 21,000 pixels change. With a `border:0` added for p, the same picture takes 108 characters.
- `&,&>*` is four characters shorter than `html,body`, which gives the same picture in 105 characters.
- The rules are nested. Written one after the other, `&,&>*{` and `* *{`, the same picture takes 103 characters.
- The nested rule has to come last. Placed before the margin and the border (101 characters too), it loses the margin of body, and 32,100 pixels change.
- The -60px are used twice. With `margin:0` (98 characters), body is only 180px wide, p only covers one side of html, and 13,200 pixels change.
- The third value of the padding sets the height of p. With `25 60` (99 characters), p is 50px high, it makes html and body 20px higher, and 10,800 pixels change. With `15 60` (99 characters too), p has the right height but it is 10px too high, and 1,200 pixels change.
- The 60 is for body. With `25 0 5` (100 characters), p is 360px wide, it cuts the sides of body too, and 1,800 pixels change.
- Without the padding (85 characters), p has no height. There are no notches, and 1,800 pixels change: 2 × 30 × 30. Without the p tag (98 characters), it is the same picture as without the padding.
- `32q` is one character shorter than `30px`, which gives the same picture in 102 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 113 characters.
- `0-60` needs no space: the minus sign starts a new number. With a space, the same picture takes 102 characters. It is the same with a space before the `#` of the border.
- The capital `P` of `<P>` saves nothing. Upper and lower case are the same in a tag name, and `<p>` gives the same picture in 101 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 111 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives the target exactly: no pixel differs. Everything fits in the window, so the page does not scroll.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 59,472 pixels change. Adding `px` is not enough: html and body no longer fill the height, each one is 20px less high, and 9,600 pixels change. The CSS Battle judge gives the official code a 100% match.

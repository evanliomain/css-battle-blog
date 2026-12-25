---
title: "Two slits around body, one inside: a winding ribbon in 113 characters"
ref: 2025-01-20
permalink: /2025/01/20/two-slits-around-body-one-inside/
description: "How the same open border on html and body, half a turn and a -26px margin draw the winding ribbon of the January 20, 2025 CSS Battle target."
target: /assets/targets/2025-01-20.png
target_url: https://cssbattle.dev/play/0uCOueFkt38UK4dLaR5Y
colors: ["#594c94", "#f9ddc6"]
player: levito
chars: 113
score: 736.25
match: 100
code: |
  <style>*{margin:11 90;border:solid#F9DDC6;border-width:50 26 50 0;background:#594C94;*{scale:-1;margin:26-26 26 0
---

The January 20 target shows a cream block on a purple background. Three slits cut it, open on the left, then on the right, then on the left again. What remains is a wide ribbon that winds from side to side. Veit Lehmann draws it with two boxes that have the same border, open on one side. Two of the slits are the space left around body, the third one is the inside of body.

Use **Teaching colors** to tell html from body: in the real colors, their borders are the same cream.

{% include animations/2025-01-20.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  margin: 11 90;             /* html: 220 × 278px */
  border: solid#F9DDC6;
  border-width: 50 26 50 0;  /* top, right, bottom, left */
  background: #594C94;       /* the canvas, and the inside of body */
  * {                        /* body only */
    scale: -1;               /* half a turn */
    margin: 26 -26 26 0      /* 26px above and below, 26px over the right */
```

## How it works

### 1. Two boxes, one border

The browser adds html, head and body. head and style get the rules too, but they are not displayed. Two boxes are left: html, and body inside it.

The first `*` matches both. The nested `*` matches what is inside another element, so body and not html. Here is what Chrome computes:

| | margin | border | background | scale |
| --- | --- | --- | --- | --- |
| html | 11px 90px | 50px 26px 50px 0 | `#594c94` | none |
| body | 26px -26px 26px 0 | 50px 26px 50px 0 | `#594c94` | -1 |

The border has no left side. Each box is open on the left, before any turn.

### 2. html is the outside

The margins leave 400 − 2 × 90 = 220px in width. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 11 = 278px.

Its border makes the top bar, the bottom bar, and the whole right side. Inside, 194 × 178px are left, from x = 90 to 284 and from y = 61 to 239.

### 3. body goes over the right side

In quirks mode, body also fills the height of html. Its margins take 26px at the top and 26px at the bottom: 178 − 2 × 26 = 126px.

In width, the inside of html is 194px. The right margin is -26px, so body goes 26px further, over the right side of html: 194 + 26 = 220px. It is exactly as wide as html.

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 310 | 11 to 289 | 220 × 278px |
| body | 90 to 310 | 87 to 213 | 220 × 126px |
| inside of html | 90 to 284 | 61 to 239 | 194 × 178px |
| inside of body | 116 to 310 | 137 to 163 | 194 × 26px |

### 4. Half a turn swaps the open side

`scale:-1` flips body from left to right and from top to bottom. That is half a turn around its center, (200, 150). body stays in the same place, but its 26px side goes from the right to the left. Now body is open on the right.

The top and bottom borders are both 50px, so only the flip from left to right shows. `scale:-1 1`, which is that flip alone, gives the same picture.

### 5. Two slits around body

body leaves 26px free above it and 26px below it. These are its margins. The inside of html shows there, and it has the color of the canvas. The two slits are open on the left, and the right side of html closes them.

### 6. One slit inside body

body is 126px high, and its two borders take 100px. 26px are left: this is the middle slit.

The right side of html runs behind body, so it should close this slit too. The background of body hides it. html has its own background, and that one goes to the canvas. So body keeps its own, and paints it in its box, over html.

I checked it with the background on html only: a cream square closes the middle slit, from x = 284 to 310. That is 26 × 26 = 676 pixels.

### 7. Seven levels

From top to bottom, bars of 50px and slits of 26px take turns: 4 × 50 + 3 × 26 = 278px, the height of html. On the target, I measure:

| | x | y |
| --- | --- | --- |
| whole block | 90 to 310 | 11 to 289 |
| first slit | 90 to 284 | 61 to 87 |
| second slit | 116 to 310 | 137 to 163 |
| third slit | 90 to 284 | 213 to 239 |

The sides that close the slits are 26px wide too: from x = 284 to 310 for the first and the third, from x = 90 to 116 for the second.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `scale:-1` saves a second list of border widths. With `border-width:50 0 50 26` in its place, the same picture takes 128 characters.
- `scale:-1` is shorter than `rotate:180deg` or `rotate:.5turn`, which both give the same picture in 118 characters.
- Without `scale:-1` (104 characters), the middle slit is open on the left, like the two others. 1,352 pixels change: two squares of 26 × 26.
- The right margin has to be negative. With `margin:26 0` (107 characters), body stops at x = 284, the side of html is not covered, and 676 pixels change.
- The 0 at the end is needed. With `margin:26-26` (108 characters), body also goes 26px past html on the left, and 3,952 pixels change.
- The background is written once for both boxes. In the nested rule (113 characters too), it goes to the canvas and body no longer paints it: the same 676 pixels change.
- `border` has to come before `border-width`, because it resets the widths. The other way round (113 characters too), every side is 3px thick, and 43,196 pixels change.
- `border` gives no width, since the next line sets them all. With `26px solid#F9DDC6`, the same picture takes 118 characters.
- The nested rule has to come last. Placed first (113 characters too), it loses its margin to `11 90`, and 19,608 pixels change.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 115 characters.
- The margins and the borders have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 130 characters.
- `26-26` needs no space: the minus sign starts a new number. With a space, the same picture takes 114 characters. It is the same with a space before the `#` of the border.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 123 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives the target exactly: no pixel differs. Everything fits in the window, so the page does not scroll.

The page must have no doctype. With one, the margins and the widths without a unit are ignored, and 46,868 pixels change. Adding `px` is not enough: html and body no longer fill the height, each one is 26px less high, the middle slit is gone, and 20,852 pixels change. With `height:178px` on html and `height:26px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

---
title: "A square that joins two shadows: a ring between two discs in 162 characters"
ref: 2025-12-01
permalink: /2025/12/01/a-square-that-joins-two-shadows/
description: "How html makes the background, two discs and a ring from one 60px circle, and how body joins them, in the December 1, 2025 CSS Battle target."
target: /assets/targets/2025-12-01.png
target_url: https://cssbattle.dev/play/5COJ97sQEpnrBi7n6iaQ
colors: ["#f8b140", "#2f434e", "#cf6939"]
player: nicktheromaniancoder
chars: 162
score: 685.41
match: 100
code: |
  <style>*{background:#F8B140;margin:-20}&{outline:11q solid;color:CF6939;border-radius:7in;margin:30%170;box-shadow:0-80q 0 37q#F8B140,0 80q 0 37q,0 0 0 7in#2F434E
---

The December 1 target shows two large discs on a slate blue background, a yellow one at the top and an orange one at the bottom. A yellow square joins them, with an orange ring in its center. Nick uses no tag for the shapes. html is a 60px circle: its three shadows make the background and the two discs, and its outline makes the ring. body is the square.

Use **Teaching colors** to tell the three shadows, body and the outline apart.

{% include animations/2025-12-01.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  background: #F8B140;
  margin: -20                /* for body: 20px bigger on each side */
}
& {                          /* html */
  outline: 11q solid;        /* the ring, in the text color */
  color: CF6939;             /* orange */
  border-radius: 7in;        /* a circle */
  margin: 30% 170;           /* 60 × 60px */
  box-shadow:
    0 -80q 0 37q #F8B140,    /* the yellow disc */
    0 80q 0 37q,             /* the orange disc */
    0 0 0 7in #2F434E        /* the background */
```

## How it works

### 1. Two boxes

The `<style>` tag is in the head, which is not displayed. Only html and body are left.

`*` matches both of them. Outside any other rule, `&` matches html. Both selectors have a specificity of 0, so the last rule wins: html gets the margins of `&`, and body keeps those of `*`.

The page has no doctype, so it is in quirks mode. There, html fills the height of the window minus its margins, and body fills html. `30%` is 30% of the width, even at the top and at the bottom: 120px.

- html: 400 − 2 × 170 = 60px wide, 300 − 2 × 120 = 60px high.
- body: its margins are negative, so they add up. 60 + 2 × 20 = 100px, both ways.

| | x | y | size |
| --- | --- | --- | --- |
| html | 170 to 230 | 120 to 180 | 60 × 60px |
| body | 150 to 250 | 100 to 200 | 100 × 100px |

### 2. A circle

`7in` is 672px. Two such radii do not fit on a 60px side, so the browser reduces them to 30px. html is a circle. body does not inherit this radius, and stays square.

### 3. The first shadow of the list is on top

The three shadows have no blur. Each one is a copy of html, moved and grown. When a shadow grows, its radius grows by the same amount, so the three of them are circles.

| | center | radius |
| --- | --- | --- |
| `0-80q 0 37q#F8B140` | (200, 74.41) | 64.96px |
| `0 80q 0 37q` | (200, 225.59) | 64.96px |
| `0 0 0 7in#2F434E` | (200, 150) | 702px |

`80q` is 75.59px and `37q` is 34.96px. The second shadow names no color, so it takes the text color, orange.

The last one is painted first, under the two others. The corners of the canvas are 250px away from its center, so it covers everything, except the inside of html: a shadow is never painted under its own box.

### 4. body joins the two discs

The yellow disc stops at y = 139.37, and the orange one starts at y = 160.63. The square of body goes from y = 100 to y = 200. It is painted over the shadows of html, so it hides the bottom of the first disc and the top of the second one.

At the top, both yellows are the same, so the join cannot be seen. At the bottom, the edge of body cuts the orange disc straight, at y = 200.

With a see-through body, 3,519 pixels change: the top of the orange disc comes back, and so does the slate blue on both sides of html.

### 5. The background of html goes to the canvas

html has a background too, yellow as well. The browser gives it to the whole canvas, and the big shadow covers it. It still matters. When html has no background, the browser takes the one of body for the canvas, and body no longer paints its own square.

### 6. The outline is painted late

The outline sits around html, outside its circle, and follows it. body covers this area. But the browser paints outlines after the backgrounds of the boxes inside, so the ring is on top of body.

`11q` is 10.39px. My Chrome only keeps whole pixels here, and draws 10px. The outer radius of the ring is 30 + 10 = 40px. `outline` names no color either, so the ring is orange too.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| yellow disc | 135 to 265 | from 10 |
| orange disc | 135 to 265 | to 290 |
| square | 150 to 250 | to 200 |
| ring, outside | 160 to 240 | 110 to 190 |
| ring, inside | 170 to 230 | 120 to 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `*` gives the yellow to html and body at once. With `body{` instead (165 characters), html has no background, the square disappears, and 3,519 pixels change. The same happens with `*{…}` nested at the end of the rule of html (162 characters too).
- The order of the two rules matters. With `&` first and `*` after it (162 characters too), html gets the margin of -20px and becomes larger than the canvas. 102,598 pixels change.
- The big shadow is shorter than a background on html. With `background:#2F434E` in the rule of `&` instead, the same picture takes 164 characters.
- This shadow has to be the last one. Placed first (162 characters too), it hides both discs, and 20,374 pixels change.
- The orange is written once, in `color`. With `#CF6939` in the outline and in the shadow instead, the same picture takes 163 characters.
- `CF6939` has no `#`: quirks mode accepts it in `color`. With the `#`, the same picture takes 163 characters.
- With `border` in place of `outline` (161 characters), the ring is inside html, under body, which hides it. body also shrinks to 80px, and 4,832 pixels change.
- `11q` is one character shorter than `10px`: with `10px`, the same picture takes 163 characters. With `10q`, my Chrome draws 9px, and 547 pixels change.
- `7in` is one character shorter than `30px`: with `30px` for the radius, the same picture takes 163 characters. Without a radius (144 characters), the discs and the ring are squares, and 8,752 pixels change.
- `80q` and `37q` are one character shorter than `75px` and `35px`. With these pixel values, the code takes 166 characters, and 858 pixels change, all of them on the edges of the discs.
- `30%` is as long as `120`, but needs no space after it. With `120 170`, the same picture takes 163 characters.
- The minus sign replaces a space in `0-80q`. With the space, the same picture takes 163 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px` on both, the same picture takes 166 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 171 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,239 pixels differ from the target, 630 of them by more than 20 levels out of 255. All of them are on the edges of the discs and of the ring, at most 1.1px away from the curve. The straight edges of the square are identical. With `75px` and `35px` in the shadows, 1,173 pixels still differ.

The page must have no doctype. With one, the orange and the margins without a unit are ignored, and 59,126 pixels change. Adding `px` and the `#` is not enough: html and body no longer fill the height, both are 0px high, and 20,862 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "Three sides, straight then bent: a frame and a half ring in 125 characters"
ref: 2024-12-15
permalink: /2024/12/15/three-sides-straight-then-bent/
description: "How one border with three sides, straight on html and rounded on body, draws the frame and the half ring of the December 15, 2024 CSS Battle target."
target: /assets/targets/2024-12-15.png
target_url: https://cssbattle.dev/play/q2glq64E99SHqBhO4tfa
colors: ["#f0f0f0", "#e05947"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>*{border:solid 32q#E05947;margin:50 75;border-right:0;*{background:#2221;margin:-30 0-30 120;border-radius:2in 0 0 2in
---

The December 15 target shows a red-orange frame on a very light gray background. The frame is open on the right, and a half ring of the same thickness stands against its opening. It is open on the right too, and its two ends melt into the top and bottom bars. Ilya Streltsyn draws both with a single border, which has only three sides. On html, the sides are straight: that is the frame. On body, two rounded corners bend them into a half ring.

Use **Teaching colors** to see where body covers html, and where html shows again around the half ring.

{% include animations/2024-12-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  border: solid 32q#E05947;     /* 30px in the end */
  margin: 50 75;                /* html: 250 × 200px */
  border-right: 0;              /* three sides are left */
  * {                           /* body */
    background: #2221;          /* goes to the canvas: light gray */
    margin: -30 0 -30 120;      /* 100 × 200px, against the right edge */
    border-radius: 2in 0 0 2in  /* 192px, shrunk to 100px */
```

## How it works

### 1. Two boxes, one border

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches both, and gives them the same border. The nested `*` matches what is inside another element. Of the two boxes, that is only body. It gets a background, other margins and rounded corners.

| | x | y | size with the borders | radius on the left |
| --- | --- | --- | --- | --- |
| html | 75 to 325 | 50 to 250 | 250 × 200px | 0 |
| body | 225 to 325 | 50 to 250 | 100 × 200px | 100px |

### 2. html: a frame with three sides

The side margins leave 400 − 2 × 75 = 250px. The page has no doctype, so it is in quirks mode. There, html also fills the height of the window, minus its margins: 300 − 2 × 50 = 200px.

`32q` is 32 quarters of a millimeter, or 30.24px. My Chrome rounds a border down to a whole pixel: 30px. `border` sets all four sides, then `border-right:0` removes one. Inside html, 220 × 140px are left.

### 3. body: as high as html

`-30 0-30 120` is four values: -30px at the top, 0 on the right, -30px at the bottom, 120px on the left.

- The 120px leave 220 − 120 = 100px for the width.
- In quirks mode, body fills the height of html too, minus its margins. They are negative, so they add up: 140 + 2 × 30 = 200px.

The border of html is 30px thick, and body goes 30px over it at each end. So the two boxes have the same top, the same bottom, and also the same right edge. Without rounded corners, the top and bottom borders of body lie exactly on those of html.

### 4. 192px that become 100px

`2in` is 2 × 96 = 192px. The left side of body is only 200px high, and the two radii ask for 384px there. In that case, the browser shrinks all the radii by the same factor: 200/384. They end up at 100px.

That is also the width of body. So the two quarter circles take the whole box and meet halfway down, at y = 150. body is exactly a half disc, with its center at (325, 150), on its right edge.

### 5. The same thickness all along

The inner edge of a border has its own radius: the outer one, minus the thickness of the border. Here, it is 100 − 30 = 70px, both across and down. The two edges are circles with the same center, so the half ring is 30px thick everywhere.

The right border is missing, so nothing closes the half ring on that side. It just stops at x = 325, where the frame stops too.

The inner circle goes from y = 150 − 70 = 80 to y = 150 + 70 = 220. These are the inner edges of the two bars of html. The circle touches them right at the end of the bars, and there is no step where they meet.

### 6. html shows again in the corners

Outside the half disc, body paints nothing. In its two left corners, you see the bars of html again, and they are the same red. The outer edge of the ring only comes out of the bars at y = 80 and y = 220, at x = 253.6.

### 7. A light gray made of dark gray

`#2221` has four digits: 2, 2, 2 for red, green and blue, and 1 for the opacity. It is `#222222` at 1/15. html has no background, so the one of body goes to the whole canvas. Over the white page, it gives `#f0f0f0`, the gray of the target.

body then paints no background in its own box. If it did, the gray would be darker inside the half ring.

On the target, I measure:

| | position |
| --- | --- |
| frame, outside | x = 75 to 325, y = 50 to 250 |
| frame, inside | from x = 105, y = 80 to 220 |
| half ring, at y = 150 | x = 225 to 255 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border does everything. Without the one of body, the half ring is gone, and 5,438 pixels change. Without the one of html, the frame is gone, and 16,347 pixels change.
- `border-right:0` opens both boxes at once, for 15 characters with its semicolon. Without it (110 characters), html gets a right side, body is only 70px wide, and 9,221 pixels change.
- It has to come after `border`, which sets the four sides. Before it (125 characters too), the right side is back, and the same number of pixels change.
- The three sides can be written another way. With `border:solid#E05947;border-width:30 0 30 30`, the same picture takes 130 characters.
- `32q` is one character shorter than `30px`, for the same picture. `31q` is drawn 29px thick, and 1,750 pixels change.
- `2in` lets the browser find the 100px. With `100px 0 0 100px`, the same picture takes 129 characters. `1in` is just too short: the radii stay at 96px, and 1,121 pixels change.
- With `50%0 0 50%` (124 characters), the corners are 50px wide and 100px high. They are ellipses, and 2,781 pixels change.
- The two `0` of the radius matter. With `2in` alone (117 characters), the four corners are rounded, with only 50px each, and 4,045 pixels change.
- The -30 brings body up to the edges of html. With `0 0 0 120` (122 characters), body is 140px high, its radii are 70px, and 4,203 pixels change.
- With `-30 0` (118 characters), the left margin is 0. body is 220px wide, the half ring goes to the left, and 10,876 pixels change.
- `#2221` is two characters shorter than `#F0F0F0`, which gives the same picture in 127 characters.
- The background has to be in the nested rule. In the first one (125 characters too), html gives its own to the canvas, and body adds a second layer in its box. The inside of the half ring turns to `#e2e2e2`, and 7,793 pixels change.
- The rules are nested. With `}* *{` after the first one, the same picture takes 127 characters. With `}body{`, it takes 128.
- `0-30` needs no space: the minus sign starts a new number. With a space, the same picture takes 126 characters. The same goes for a space before the `#` of the border.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 136 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 135 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 607 pixels differ from the target, 425 of them by more than one level out of 255. All of them are at most 0.7px away from one of the two curves. The straight edges and the gray are identical.

The page does not scroll, and the default font changes nothing.

The page must have no doctype. With one, the margins without a unit are ignored, and 50,229 pixels change. Adding `px` is not enough: html and body no longer fill the height, they are only 60px high, and 20,268 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "The left border of html moves the stem: a letter f in 126 characters"
ref: 2024-11-02
permalink: /2024/11/02/the-left-border-of-html-moves-the-stem/
description: "How one border with two sides, on html and body, draws the crossbar, the stem and the bend of the letter f of the November 2, 2024 CSS Battle target."
target: /assets/targets/2024-11-02.png
target_url: https://cssbattle.dev/play/1TXlzJBIT9G9zjA7sMMR
colors: ["#9d92c8", "#f9ddc6"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  <style>*{margin:175 35%;border:solid#F9DDC6;border-width:40 0 0 40;*{background:#9D92C8;margin:-163 0-43;border-radius:1in 0 0
---

The November 2 target shows a big pale peach letter f on a lavender background. All its strokes are 40px thick. The top of the stem bends to the right, and the crossbar sticks out by 40px on each side. Ilya Streltsyn draws it with html and body, and a single border that has only two sides: top and left. On html, the top side is the crossbar. The left side has no height left to show, but it still pushes body 40px to the right. That is where the stem goes.

Use **Teaching colors** to tell the two borders of html apart, and to see where body covers them.

{% include animations/2024-11-02.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 175 35%;              /* html: 120px wide, 0px high inside */
  border: solid#F9DDC6;
  border-width: 40 0 0 40;      /* only the top and the left */
  * {                           /* body */
    background: #9D92C8;        /* goes to the canvas */
    margin: -163 0-43;          /* 206px high, from y = 52 to y = 258 */
    border-radius: 1in 0 0      /* the bend: 96px, cut down to 80px */
```

## How it works

### 1. Two boxes, one border

The browser adds html, head and body. head and `<style>` are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches both, and gives them the same border. `40 0 0 40` is the top, the right, the bottom and the left. The nested `*` matches what is inside another element. Of the two boxes, that is only body.

| | x | y | size with the borders | inside |
| --- | --- | --- | --- | --- |
| html | 140 to 260 | 175 to 215 | 120 × 40px | 80 × 0px |
| body | 180 to 260 | 52 to 258 | 80 × 206px | 40 × 166px |

### 2. html: only a top border

35% of the 400px of the canvas is 140px. On both sides, that leaves 400 − 2 × 140 = 120px.

For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. But 2 × 175 = 350px is more than the 300px of the window. The inside of html is 0px high, and only its top border is left: 40px, from y = 175 to y = 215. That is the crossbar.

### 3. A left border with only a corner

A left border goes along the inside of the box, and here the inside has no height. All that is left of it is the corner it shares with the top border. I colored the two sides to see them: they split this square of 40 × 40px along its diagonal, and the left border gets the lower triangle, 800 pixels.

It has the same color as the top border, so you can't see it. But it takes 40px of the width of html. body is laid out to its right: it starts at x = 140 + 40 = 180, and 120 − 40 = 80px are left for it.

This is why the crossbar sticks out by 40px on the left of the stem. With no left border on html, body would start at x = 140, like the crossbar.

### 4. body: a height made of margins

`-163 0-43` is three values: -163px at the top, 0 on the sides, -43px at the bottom.

In quirks mode, body fills the inside of html, minus its own margins. There are 0px to fill, but the margins are negative, so they add up: 0 + 163 + 43 = 206px. body goes from 215 − 163 = 52 to 215 + 43 = 258.

html does not grow. The margins of body take away 206px, exactly as much as its height.

On body, the left border has room: 206px. It makes the stem, from x = 180 to x = 220. The top border goes from x = 180 to x = 260.

### 5. The bend

`1in 0 0` is one round corner, at the top left. An inch is 96px, but body is only 80px wide. The browser cuts the radius down to 80px, so the curve takes the whole width of body.

The inner edge of the border has its own radius: 80 − 40 = 40px. The two quarter circles have the same center, (260, 132), so the bend keeps the same thickness all along. There is no right border, so it stops with a straight cut at x = 260.

### 6. A background that must not stay in body

body covers the right end of the crossbar, from x = 220 to x = 260. If body painted its background there, these 40 × 40 = 1,600 pixels would be hidden.

But html has no background. In that case, the one of body goes to the whole canvas, and body paints nothing inside its borders. The end of the crossbar shows through.

The stem also crosses the crossbar, from x = 180 to x = 220. body is painted over html there, in the same color.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| crossbar | 140 to 260 | 175 to 215 |
| stem, below the bend | 180 to 220 | 132 to 258 |
| flat end of the bend | ends at 260 | 52 to 92 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is shared, with its left side, even if this side adds nothing visible on html. With only `border-top` on html, body needs a `border-left` of its own and a left margin of 40px, and the same picture takes 145 characters.
- `border-width` sets the two sides in one go. With `border-top` and `border-left` written in full, the same picture takes 142 characters.
- With `border-width:40` (119 characters), the border goes all around both boxes, and 6,370 pixels change.
- The background has to be in the nested rule. In the first one, the length is the same (126), but html gets it too. Then body paints its own, hides the right end of the crossbar, and 1,600 pixels change.
- Without the `-43`, `margin:-163 0 0` (125 characters) stops the stem at the bottom of the crossbar. 1,720 pixels are missing.
- With `margin:-163 0` (123 characters), the bottom margin is -163px too. The stem goes down to the edge of the canvas, and 1,680 pixels change.
- `1in` is more than needed, but it is one character shorter than `80px`, which gives the same picture in 127 characters.
- The two zeros after `1in` keep the other corners square. With `1in 0` (124 characters), the bottom right corner is round too. It cuts the foot of the stem, and 163 pixels change. With `1in` alone (122 characters), the four corners share the width, the bend shrinks, and 2,194 pixels change.
- The nested rule only holds what changes. With `}* *{` after the first one, the same picture takes 128 characters. With `}body{`, it takes 129.
- `0-43` needs no space: the minus sign starts a new number. With a space, the same picture takes 127 characters.
- No space before the `#` of the border. With one, the same picture takes 127 characters.
- The margins and the border have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 136 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 136 characters.

## If you try it at home

The target is a JPEG, and its colors are slightly shifted: its background is mostly `#9c92c7` instead of `#9d92c8`, and its peach mostly `#f9ddc7` instead of `#f9ddc6`. In my Chrome (version 159 when this was written), every pixel of the canvas differs from it, by up to 69 levels out of 255 near the edges. When I give each pixel of the target and of my render the closest of the two colors, 74 pixels differ. All of them are on the edge of one of the two quarter circles. The straight edges are identical.

The page must have no doctype. With one, the margins and the border widths without a unit are ignored, and 16,905 pixels change. Adding `px` is not enough: body no longer fills the height, it is only 40px high, and 6,278 pixels change. The CSS Battle judge gives the official code a 100% match.

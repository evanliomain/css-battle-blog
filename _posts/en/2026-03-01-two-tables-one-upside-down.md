---
title: "Two tables, one upside down: a cream creature in 112 characters"
ref: 2026-03-01
permalink: /2026/03/01/two-tables-one-upside-down/
description: "How one inner shadow draws a table on html and on body, and how scale:-1 turns the second one upside down: the March 1, 2026 CSS Battle target."
target: /assets/targets/2026-03-01.png
target_url: https://cssbattle.dev/play/3yjzftqyau0TTVANhkv6
colors: ["#ffedb7", "#ac342e"]
player: underdude
chars: 112
score: 737.55
match: 100
code: |
  <style>*{box-shadow:inset 0 5pc 0 53q#FFEDB7;margin:70 90 5%40;*{background:#AC342E;margin:-50-50 50 50;scale:-1
---

The March 1 target shows a cream shape on a brick-red canvas. It looks like a small pixel creature: a wide body, two square tabs at the top and two at the bottom. The bottom tabs sit 50px further left than the top ones. Janne Ala-Äijälä draws it with two tables, one of them upside down. html and body share one inner shadow, which draws a table, and body makes a half turn.

**Teaching colors** tell the two tables apart. In the final picture, they have the same cream.

{% include animations/2026-03-01.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                      /* html and body */
  box-shadow: inset 0 5pc 0 53q #FFEDB7; /* 80px down, 50px of spread, cream */
  margin: 70 90 5% 40;                   /* html: 270 × 210px */
  * {                                    /* body, inside html */
    background: #AC342E;                 /* brick red, goes to the canvas */
    margin: -50 -50 50 50;               /* same size, 50px right and 50px up */
    scale: -1;                           /* a half turn */
```

## How it works

### 1. html is 270 × 210px

There is no doctype, so the page is in quirks mode. There, a margin without a unit is in px, and html fills the height of the window, minus its margins.

`margin:70 90 5%40` is four values: 70px at the top, 90px on the right, `5%` at the bottom and 40px on the left. A percentage in a margin is a part of the width, even at the bottom: 5% of 400 is 20px.

html is 400 - 90 - 40 = 270px wide and 300 - 70 - 20 = 210px tall. It goes from x = 40 to 310, and from y = 70 to 280.

### 2. A shadow with a hole

An `inset` shadow is painted inside the box, around a hole. `53q` is the spread: 53 quarter-millimeters, or 50.08px. The hole is smaller than the box by that much on each side. That leaves 170 × 110px, to the nearest pixel.

`5pc` is the vertical offset: 5 picas of 16px, or 80px. The hole moves down by 80px, and goes from y = 200 to 310. The box stops at y = 280, so the hole goes 30px past it. There is no cream left at the bottom.

What is left is a table: a top of 130px, and two legs, 50px wide and 80px tall. The legs go from x = 40 to 90 and from 260 to 310.

### 3. body, same size, 50px away

The nested `*` only matches what is inside another element. On screen, that is body. It gets its own margin.

`-50-50 50 50` is four values too, because a minus sign starts a new number: -50 at the top, -50 on the right, 50 at the bottom, 50 on the left. In each direction, the two margins add up to 0. So body has the size of html, 270 × 210px, but it sits 50px further right and 50px higher. It goes from x = 90 to 360, and from y = 20 to 230.

### 4. A half turn

The first `*` also matches body, so body gets the same shadow: the same table, with its legs down.

`scale:-1` flips body horizontally and vertically. This is the same as a half turn around its center, (225, 125). body lands on the same rectangle, but its legs now point up. They go from x = 90 to 140 and from 310 to 360. Its top is now at the bottom, from y = 100 to 230.

Without `scale:-1`, the two tables stand the same way, and there are no tabs at the top.

### 5. A background that leaves its box

html has no background. In that case, the browser takes the one of body for the whole canvas, and does not paint it in the box of body.

This matters here. body is painted after html, so it is in front. Its hole goes from x = 140 to 310, down to y = 100. html starts at y = 70, so a strip of its cream, 30px tall, shows through the hole. A red box would hide this strip.

### 6. Two tables make one creature

| Part of the picture | Drawn by |
| --- | --- |
| tabs at the top, x = 90 to 140 and 310 to 360 | the legs of body |
| tabs at the bottom, x = 40 to 90 and 260 to 310 | the legs of html |
| left side, x = 40 to 90 | html |
| right side, x = 310 to 360 | body |
| strip between the top tabs, y = 70 to 100 | html, through the hole of body |
| middle, y = 100 to 200 | both |
| strip between the bottom tabs, y = 200 to 230 | body, over the hole of html |

The picture is its own half turn, around the center of the canvas. That is why one table, drawn twice, is enough.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- `*{…;*{` shares one shadow between two boxes. With `&{…;*{` instead, body does not get the shadow of html. It has to be written twice, and the same picture takes 148 characters.
- The nested `*` is 3 characters shorter than `body`, which takes 115 for the same picture.
- `scale:-1` is 8 characters. With `rotate:180deg`, the same picture takes 117 characters. Instead of the turn, body can have its own shadow with an offset of `-5pc`: the same picture takes 139.
- The background has to be in the nested rule. In the outer one, the length is the same (112), but html gets it too. Then the canvas takes the background of html, and body paints its own red in its box. The strip of html is hidden, and 5,100 pixels change.
- The `%` ends the number, so `5%40` needs no space and takes 4 characters. `20 40` takes 5, and the same picture takes 113.
- The offset does not have to be exact. The two tables overlap, and each one hides where the top of the other one ends. With `4pc` (64px) or `6pc` (96px), no pixel changes. With `3pc` (48px), the hole does not reach the bottom of the box anymore. With `7pc` (112px), each top is 162px thick, and sticks out 2px past the other table. In both cases, 680 pixels change.
- `5pc` is one character shorter than `80px`, which takes 113.
- `53q` is 0.08px more than the 50px of the target. `50px` takes 113 characters. The neighbors move the edges of the legs: with `52q`, 462 pixels change, and with `54q`, 200.
- In a shadow, the unit is required, even in quirks mode. With `80` instead of `5pc`, the shadow is not valid, and only the red canvas is left: 61,400 pixels change.
- `-50-50` needs no space before the minus sign, and `53q#FFEDB7` none before the `#`. With a space in either place, the same picture takes 113 characters.
- `margin:-50-50 50 50` moves body and replaces the margin it shares with html. With `margin:0;translate:50px -50px`, the same picture takes 122 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 122 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shape as the target, with the same edges. The target image is a JPEG, and its colors vary a little around the shape. 456 pixels differ from it by more than 8 in one channel, up to 43, and all of them are within 6px of an edge. The CSS Battle judge gives the official code a 100% match.

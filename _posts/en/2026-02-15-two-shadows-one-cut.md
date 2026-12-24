---
title: "Two shadows, one cut: a bent pipe in 108 characters"
ref: 2026-02-15
permalink: /2026/02/15/two-shadows-one-cut/
description: "How one shadow, shared by html and body and cut by html itself, draws the February 15, 2026 CSS Battle target, an olive pipe with a concave curve."
target: /assets/targets/2026-02-15.png
target_url: https://cssbattle.dev/play/UCXB2cWIrV9BuZ7kWHEy
colors: ["#b5bd49", "#2b2e81"]
player: h_blierzt
chars: 108
score: 742.9
match: 100
code: |
  <style>*{border-radius:64q;margin:55%120-80 0;box-shadow:2in -5pc#B5BD49;*{background:#2B2E81;margin:0-72 80
---

The February 15 target shows an olive pipe on an indigo background. It comes in from the right side, stops at a round end on the left, and has a wide leg going down to the bottom of the canvas. A concave curve joins the bar and the leg. H_Bliertz draws it with one shadow, given to two boxes. The shadow of body makes the bar with its round end. The shadow of html makes the leg, and html itself cuts the curve out of it.

The two boxes paint nothing, and they go past the canvas. With **Wide view** and **Teaching colors**, you can see both of them and tell their shadows apart.

{% include animations/2026-02-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  border-radius: 64q;        /* 60.47px */
  margin: 55% 120 -80 0;     /* html is 280 × 160, at (0, 220) */
  box-shadow: 2in -5pc #B5BD49;   /* olive, 192px right, 80px up */
  * {                        /* everything inside html: body */
    background: #2B2E81;     /* indigo, painted on the canvas */
    margin: 0 -72 80         /* body is 424 × 80, at (-72, 220) */
```

## How it works

### 1. Two rules for two boxes

`*` matches every element: html, head, style and body. The nested `*` matches every element inside another one, so all of them except html. head and style are not displayed. That leaves two boxes.

html gets the outer rule only. body gets both. It keeps the radius and the shadow of the outer rule, adds a background, and replaces the margins: both rules have the same weight, zero, so the last one wins.

### 2. The box of html

CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px in `margin`. The four values are the top, the right, the bottom and the left.

A margin in % is a share of the width, even at the top: 55% of 400 is 220px. html is 400 - 120 = 280px wide.

In quirks mode, html also fills the height of the window, minus its margins. The bottom margin is negative, so it adds height: 300 - 220 + 80 = 160px. The box goes from (0, 220) to (280, 380). Its lower half is below the canvas.

### 3. The box of body

In quirks mode, body fills html in the same way. The -72 on each side makes it wider than html: 280 + 72 + 72 = 424px. The 80 at the bottom leaves 160 - 80 = 80px of height. The box goes from (-72, 220) to (352, 300).

### 4. A background for the canvas

html has no background. In that case, the browser takes the one of body and paints it on the whole canvas. The box of body is then left empty. You can see it in the picture: the point (300, 260) is inside this box, but it is olive.

### 5. One radius, two curves

`64q` is 60.47px, because a q is a quarter of a millimeter. html is 160px tall, so there is room for two such corners on each side.

body is only 80px tall. Two corners of 60.47px don't fit, so the browser reduces all of them until they do: 40px. The left and right ends of body are half circles. A shadow has the same corners as its box.

### 6. The shadow of html: the leg

`2in` is 192px and `-5pc` is 80px up. The shadow of html goes from (192, 140) to (472, 300). The canvas cuts it at x = 400, so its two right corners are never seen.

A shadow is not painted under its own box, even when the box is transparent. Here, html hides the lower left part of its shadow: everything left of x = 280 and below y = 220, except outside its rounded corner. That corner, with its 60.47px radius, is the concave curve of the pipe. The indigo below it is the canvas.

### 7. The shadow of body: the bar

The shadow of body moves by the same distance. It goes from (120, 140) to (544, 220), and the canvas cuts its right end too. Its left end is the half circle of the target.

It ends at y = 220, where the box of body starts, so nothing is cut out of it.

### 8. Two shadows, one shape

body is inside html, so its shadow is painted after, on top. The two shadows overlap from x = 192 to the right side of the canvas, between y = 140 and y = 220. They have the same color, so the overlap doesn't show. It is useful: the shadow of html also has a round corner at (192, 140), and the bar covers it.

The leg stays visible inside the box of body. A shadow is only cut by its own box, and that one belongs to html.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One radius and one shadow for two boxes. With both lines written in each rule, and `&` for html alone, the same picture takes 153 characters.
- The outer selector has to match body too. With `&`, the length is the same, but body has no shadow, and 5,945 pixels change: the bar starts at x = 192 instead of 120.
- `*` is enough for body. With `body` in its place, the same picture takes 111 characters.
- The background has to be in the nested rule. In the outer one, the length is the same, but html has it too. body then paints its own box, over the leg, and 5,949 pixels change.
- The -72 is needed. With `0 0 80` (107 characters), body is as wide as html, its shadow starts at x = 192, and 5,511 pixels change.
- The 80 at the end is needed. Without it (105 characters), body is 160px tall and keeps its 60.47px radius. The left end is no longer a half circle, and 871 pixels change.
- Three values are enough for the margins of body, because the left one copies the right one. The right one isn't needed for the picture, but writing the left one alone takes four values: `0 0 80-72`, and 110 characters.
- A minus sign can touch the number before it, as in `120-80` and `0-72`, and `120` can touch the `%`. But `2in -5pc` needs its space: `2in-5pc` reads as one number with a strange unit, and there is no shadow at all.
- `55%` is one character shorter than `220 `, with the space that 220 needs.
- `5pc` is one character shorter than `80px`, and `2in` two shorter than `192px`.
- `64q` is one character shorter than `60px`. The curve is 0.47px bigger, and 86 pixels differ between the two.
- In quirks mode, the margins need no unit. With `px` on the four numbers other than 0, the same picture takes 117 characters.
- Nothing is closed. With the two braces and the `</style>`, the same picture takes 118 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target, in the same places. The target image is a JPEG, and its colors vary a little around the shapes. 1,211 pixels differ from it by more than 8 in one channel, all of them within 7px of an edge. 48 of them differ by more than 60, all on the curves. 40 are on the round end, where the olive of the target goes a little further out. The last 8 are on the concave curve, where the indigo does.

My Chrome also counts a page 380px tall, more than the canvas. If your browser shows a scroll bar that takes some width, the picture is distorted: with a 15px bar, 55% is 211.75px, the bar of the pipe is 88.25px tall instead of 80, and the leg starts at x = 265 instead of 280. The CSS Battle judge gives the official code a 100% match.

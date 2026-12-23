---
title: "A ring and a head per box: two people in 131 characters"
ref: 2026-04-09
permalink: /2026/04/09/a-ring-and-a-head-per-box/
description: "How one list of two shadows gives html and body a head and shoulders each, and how body's background goes to the canvas and leaves body see-through, in the April 9, 2026 CSS Battle target."
target: /assets/targets/2026-04-09.png
target_url: https://cssbattle.dev/play/AIu3P1bpWnDmDnoHLIg7
colors: ["#594c94", "#000", "#fff"]
player: kieron
chars: 131
score: 714.77
match: 100
code: |
  <style>*{box-shadow:0 0 0 5ch,0-50vw 0-5ch;margin:210 170-90 50;border-radius:50%;*{background:#594c94;margin:0-120 0 120;color:fff
---

The April 9 target shows two people on a purple canvas, one black and one white: a round head, and thick round shoulders cut by the bottom edge. Kieron draws each person with one empty circle and its two shadows. html is the black one, body the white one, and both share the same list of shadows.

With **Wide view**, you see the two circles go on below the canvas. With **Teaching colors**, each shadow gets its own color.

{% include animations/2026-04-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body (head and style are not displayed) */
  box-shadow:
    0 0 0 5ch,               /* grown by 40px: the shoulders */
    0 -50vw 0 -5ch;          /* moved up by 200px, shrunk by 40px: the head */
  margin: 210 170 -90 50;    /* html: a 180 × 180 box at (50, 210) */
  border-radius: 50%;        /* a circle */
  * {                        /* * *: body */
    background: #594c94;     /* goes to the whole canvas */
    margin: 0 -120 0 120;    /* the same size, 120px further right */
    color: fff               /* body's shadows turn white */
    /* the end of the code closes the rest */
```

## How it works

### 1. html is an empty circle

`*` targets every element, html included. Its margins have no unit: CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px.

- Width: 400 − 50 − 170 = 180px.
- Height: in quirks mode, html fills the height of the window minus its margins. The bottom margin is negative, so it adds height: 300 − 210 + 90 = 180px.

getBoundingClientRect gives 180 × 180 at (50, 210). With `border-radius:50%`, it is a circle with a radius of 90px. Its center is (140, 300), on the bottom edge of the canvas. So only its top half can be seen.

### 2. The shoulders

The first shadow, `0 0 0 5ch`, has no offset and no blur, only a spread. `1ch` is 8px in my Chrome, so the shadow grows by 40px all around: its radius is 90 + 40 = 130px.

A shadow is never painted under its own box. The middle stays empty, and what is left is a ring, 40px thick.

The shadow has no color of its own. It takes the text color, which is black by default.

### 3. The head

The second shadow, `0 -50vw 0 -5ch`, has a negative spread: it shrinks by 40px all around. Its radius is 90 − 40 = 50px. `-50vw` is half of 400px, upward: its center goes from y = 300 to y = 100. That is a 100px disc, right above the ring.

### 4. body, 120px further right

The nested `*` means `* *`: an element inside another one. head and style are not displayed, so body is the only box left.

body also matches the first `*`: it already has the radius and the two shadows. The nested rule only changes three things.

`margin:0-120 0 120` is one of them. The left margin moves body by 120px. The right margin, −120, gives it the same width back: 180 − 120 + 120 = 180px. In quirks mode, body fills the height of html, 180px too. getBoundingClientRect gives 180 × 180 at (170, 210): the same circle, 120px further right.

`color:fff` turns its two shadows white. body is inside html, so its ring is painted over html's ring.

### 5. A see-through body

Inside the white ring, the target shows a piece of the black ring. So body must not hide it, even though it has a purple background.

It works because html has no background. In that case, the browser takes body's background and paints it on the whole canvas, not in body's box. One declaration colors the page, and body stays see-through.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One list of shadows serves both boxes, because the shadows take `color`. With a second list in body, `#fff` in each shadow and no `color` (163 characters), the picture is the same.
- The place of `background` matters, not its length. In the first rule (131 characters too), html gets a background as well. Then body keeps its own, which hides the black ring inside the white one: 3,572 pixels change.
- `0-120 0 120` moves body and keeps its width. `margin:0 0 0 120` is two characters shorter (129), but body is only 60px wide: 22,221 pixels change. With `margin:0;translate:120px` (137 characters), the picture is the same.
- `-90` keeps html's circle round. With `margin:210 170 0 50` (130 characters), html is only 90px tall: 28,371 pixels change.
- A minus sign starts a new value, so it needs no space before it. The code does this four times: `0-50vw`, `0-5ch`, `170-90` and `0-120`. With the four spaces (135 characters), the picture is the same.
- `5ch` is one character shorter than `40px`, and `-50vw` one shorter than `-200px`. With any one of the three values in px (132 characters each time), the picture is the same.
- `fff` works without its `#`: quirks mode accepts it for `color`. With `#fff` (132 characters), the picture is the same. The `background` shorthand does not accept it: with `594c94` (130 characters), the purple is gone and 79,366 pixels change.
- `border-radius:50%;` costs 18 characters. Without it (113 characters), the heads and the shoulders are square: 23,263 pixels change.
- The nested `*` is three characters shorter than `body`. With `body{` (134 characters), the picture is the same.
- The end of the code closes both rules. With `}}` at the end (133 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws the same shapes as the target. 1,867 pixels differ from the target by more than 8 in one channel. All of them are on the edges of the heads and of the rings, within 0.70px of the six circles. The edge pixels have other shades there: I count 85 colors in the whole target and 470 in my render. The CSS Battle judge gives the official code a 100% match.

---
title: "Each box fills the other's hole: a V-neck dress in 121 characters"
ref: 2026-02-22
permalink: /2026/02/22/each-box-fills-the-others-hole/
description: "How one inset shadow, drawn on html and mirrored on body, makes a dark V-neck dress in the February 22, 2026 CSS Battle target."
target: /assets/targets/2026-02-22.png
target_url: https://cssbattle.dev/play/6NrSWJ0sN3E4OGFcbeun
colors: ["#11092d", "#b5bd49"]
player: emohdaziz
chars: 121
score: 726.24
match: 100
code: |
  <style>*{scale:.5.666;border-radius:99%0 0;box-shadow:inset 7lh 69Q 0 90Q#11092d;*{background:#b5bd49;scale:-1 1;margin:0
---

The February 22 target shows a dark, almost black shape on olive green. It looks like a dress: a V neck, two square sleeves, a small notch under each sleeve, and a skirt that gets wider toward the bottom. Mohamed Ali draws a quarter ellipse with a hole in it, on html. body is the same drawing in a mirror, on top. Each box fills most of the other's hole.

With **Teaching colors**, the shadow of html is orange and the shadow of body is blue.

{% include animations/2026-02-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  scale: .5 .666;            /* html: 200 × 199.8px, centered */
  border-radius: 99% 0 0;    /* only the top left corner */
  box-shadow: inset          /* dark inside, with a hole */
    7lh 69Q                  /* the hole moves right and down */
    0                        /* no blur */
    90Q                      /* the hole shrinks on every side */
    #11092d;
  * {                        /* body */
    background: #b5bd49;     /* goes to the whole canvas */
    scale: -1 1;             /* a mirror, and no second reduction */
    margin: 0                /* the same box as html */
```

## How it works

### 1. One rule for two boxes

The first `*` matches html and body. The second one, nested in it, only matches what is inside another element, so it matches body but not html. Both also match head and style, but they are not displayed.

CSS Battle pages have no doctype, so they are in quirks mode, and html and body fill the height of the page. With `margin:0`, body has exactly the same box as html: 400 × 300px.

### 2. The green goes to the canvas

html has no background. In that case, the background of body is painted on the whole canvas, and not in the box of body. So body stays transparent, and that matters later: html shows through its hole.

### 3. Half as wide, two thirds as tall

`.5.666` is two numbers. A number can only have one dot, so the second dot starts a new one: .5 across and .666 down.

html is drawn around its center, at 400 × .5 = 200px by 300 × .666 = 199.8px. It goes from (100, 50.1) to (300, 249.9), the frame around the dress. body is inside html, so it gets the same reduction.

### 4. A quarter ellipse

`99%0 0` has three values: the top left corner, then the top right and bottom left ones, then the bottom right one. Only the top left corner is round.

A percentage counts the width for the horizontal radius, and the height for the vertical one. That gives 396 × 297px. The corner takes almost the whole box, and what is left is a quarter ellipse. On the canvas, its radii are 198 × 197.8px, so it looks like a quarter circle.

### 5. An inset shadow with a hole

An inset shadow fills the box, except a hole. The hole starts with the shape of the box. Here are its numbers, before the scale:

- `7lh 69Q` moves it. The line height is 18px in my Chrome, so `7lh` is 126px to the right. `69Q` is 65.2px down.
- `90Q` is the spread. It takes 85px off each side, so 230 × 130px are left.
- The hole starts at 126 + 85 = 211px from the left and 65.2 + 85 = 150.2px from the top, about the middle of the box both ways.
- On the right, it goes past the box, which cuts it. At the bottom, it stops 19.8px before the edge, and a dark strip stays there.

The round corner of the hole shrinks by 85px too, to 311 × 212px. That is larger than the hole itself. The notches of the target fit a corner reduced to the height of the hole: 190.6 × 130px, or 95 × 87px on the canvas. The animation uses that one.

### 6. The mirror

On body, `scale:-1 1` replaces the scale of the first rule. `-1` flips body left to right, and `1` keeps its height. With the scale of html, body ends up at -.5 across and .666 down: the same box on the canvas, with the round corner at the top right and the hole at the bottom left.

### 7. Two holes, two notches

- At the top, the two arcs cross at x = 200, y = 76. That is the V neck.
- Each square sleeve comes from the straight corner of one box.
- The hole of html is on the right. body covers most of it.
- The hole of body is on the left. body has no background there, so the shadow of html shows through.
- What is left is the small part of each hole that is outside the arc of the other box. Those are the two notches. Below them, the same arcs draw the sides of the skirt.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The shadow and the round corner are written once, for two boxes. Drawing body without a mirror means writing them again with `scale:1;border-radius:0 99%0 0;box-shadow:inset -7lh 69Q 0 90Q#11092d`. The picture is the same, in 180 characters.
- `scale:-1 1` does two jobs. Without it (110 characters), body has no mirror and is reduced twice, and 9,760 pixels change.
- `scale:-1` is 2 characters shorter, but it also flips body upside down, and 9,784 pixels change.
- `.5.666` needs no space. With `.5 .666`, it is 122 characters.
- The third decimal of `.666` counts. With `.67` (120 characters), the box is 201px tall, and 581 pixels change.
- The background has to be on body only. In the first rule, it costs the same 121 characters, but html gives its green to the canvas, and body paints its own. Its hole hides the shadow of html, and 3,651 pixels change.
- `margin:0` can't go. Without it (112 characters), body keeps its default 8px margins, its box is smaller than the one of html, and 1,325 pixels change.
- With `99%0`, only two values (119 characters), the bottom right corner is round too, and 4,271 pixels change.
- `99%` is one character shorter than `100%`. With `100%0 0`, 507 pixels change, and it is 122 characters.
- The `0` of the blur is needed. Without it (119 characters), `90Q` becomes the blur, and 18,617 pixels change.
- `7lh` is 2 characters shorter than `126px`, and `90Q` is one shorter than `85px`. Each of these two gives the same picture.
- The nested `*` is 3 characters shorter than `body`. With `body{`, the same picture takes 124 characters.
- A `%` or a unit before a `#` needs no space. With `99% 0 0`, or with `90Q #11092d`, it is 122 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 131 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the two notches are too small. On the left edge, the notch starts at y = 162, and it starts at y = 150 on the target. In all, 1,017 pixels differ from the target by more than 8 in one channel, and 749 of them by more than 60.

It comes from the corner of the hole. My Chrome keeps its 311 × 212px radii, even though the hole is smaller. I rebuilt the two boxes with a corner of 190.6 × 130px instead. Then 431 pixels differ, all of them within one pixel of an edge. The CSS Battle judge gives the official code a 100% match.

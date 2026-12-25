---
title: "A dashed border, zoomed solid: two toy bricks in 92 characters"
ref: 2025-02-14
permalink: /2025/02/14/a-dashed-border-zoomed-solid/
description: "How one dashed border on html and body, and a zoom on body, draw the studs and the bars of the February 14, 2025 CSS Battle target."
target: /assets/targets/2025-02-14.png
target_url: https://cssbattle.dev/play/gZFQG5LS2PukCCEkUBFq
colors: ["#75cf34", "#963032"]
player: levito
chars: 92
score: 766.44
match: 100
code: |
  <style>*{margin:80 150;border-block:5vw dashed#963032;*{zoom:2;margin:0-5;background:#75CF34
---

The February 14 target shows two brick red blocks on a bright green background. They look like toy bricks: the top one has two studs on top, and the bottom one is its mirror image. Veit Lehmann writes a single dashed border for html and for body. On html, its dashes make the four studs. On body, `zoom:2` makes it so thick that there is no room for a gap: it turns into two solid bars.

Use **Teaching colors** to tell the border of html from the border of body.

{% include animations/2025-02-14.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                   /* html and body */
  margin: 80 150;                     /* html: 100 × 140px */
  border-block: 5vw dashed#963032;    /* 20px, top and bottom only */
  * {                                 /* body only */
    zoom: 2;                          /* border: 40px */
    margin: 0-5;                      /* 0 -10px once zoomed: 120px wide */
    background: #75CF34               /* goes to the whole canvas */
```

## How it works

### 1. Two boxes, two rules

The browser adds html, head and body. head and style are not displayed, so two boxes are left: html, and body inside it.

The first `*` matches both. The second one is nested in the first, so it only matches what is inside another element: here, body. body gets the declarations of both rules. The two margins clash, and the nested one wins because it comes later. The border is only written in the first rule, so body keeps it.

| | x | y | size |
| --- | --- | --- | --- |
| html | 150 to 250 | 80 to 220 | 100 × 140px |
| body | 140 to 260 | 100 to 200 | 120 × 100px |

### 2. html makes the studs

`margin:80 150` leaves 400 − 2 × 150 = 100px for the width. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 80 = 140px, borders included.

`border-block` draws the top and the bottom borders, and leaves the sides alone. `5vw` is 5% of the 400px of the canvas: 20px.

In my Chrome, a dash is twice as long as the border is thick: 40px here. The border always starts and ends with a full dash. On 100px, that gives a dash of 40px, a gap of 20px, and a dash of 40px. Those are the two studs, at the top and at the bottom.

### 3. The zoom turns the dashes into a bar

body has the same border, but `zoom:2` doubles it. The zoom applies to `vw` too: I measure 40px.

A dash should then be 80px long. Two of them would take 160px, and body is only 120px wide. In that case, Chrome draws no gap at all. I checked with a 40px border on boxes of several widths:

| width | what Chrome draws |
| --- | --- |
| 120px | a solid bar |
| 160px | a solid bar |
| 161px | two dashes of 64.5px, a gap of 32px |
| 200px | two dashes of 80px, a gap of 40px |

So the border of body is still dashed in the code, but it looks solid: two bars of 120 × 40px.

### 4. body sticks out, and leaves a gap

The zoom doubles the margin as well. `margin:0-5` becomes 0 at the top and at the bottom, and -10px on the sides. body is 100 + 2 × 10 = 120px wide, and the bars stick out by 10px on each side of the studs.

For the height, quirks mode helps again: body fills the inside of html, between its two borders. That is 140 − 2 × 20 = 100px. The bars take 2 × 40px. The 20px left are the space between the two bricks.

The studs touch the bars, because body starts right where the border of html ends.

### 5. One background for the canvas

Only body has a background. When html has none, the browser paints the background of body on the whole canvas. That is the green around the bricks, between them, and between the studs.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top studs | 150 to 190, 210 to 250 | 80 to 100 | 40 × 20px each |
| top bar | 140 to 260 | 100 to 140 | 120 × 40px |
| bottom bar | 140 to 260 | 160 to 200 | 120 × 40px |
| bottom studs | 150 to 190, 210 to 250 | 200 to 220 | 40 × 20px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border does two jobs. With a second border for body, `border-block:10vw solid#963032`, and `margin:0-10` in place of the zoom, the same picture takes 117 characters.
- `zoom:2` is shorter than a second thickness. With `border-width:10vw;margin:0-10` on body, the same picture takes 104 characters.
- Without `zoom:2` (85 characters), the border of body is 20px thick, and its gaps are back. 6,400 pixels change.
- `dashed` is only there for the studs. With `solid` (91 characters), the four studs become two bars of 100px, and 800 pixels change.
- `border-block` avoids the sides. With `border` (86 characters), both boxes get sides, the two bricks merge, and 4,000 pixels change. With `border-inline:0` added after it, the same picture takes 102 characters.
- With `margin:0` for body (90 characters), the bars are only 100px wide, and 1,600 pixels change. With no margin at all in the nested rule (81 characters), body takes the one of html. Its width falls to 0, only the two top studs are left, and 11,200 pixels change.
- The nested rule comes after the shared margin. Placed at the very start of the first rule (92 characters too), it loses: the margin of html wins on body, and the same 11,200 pixels change.
- The rules are nested. Written side by side, `*{` then `* *{`, they give the same picture in 94 characters. With `body{` for the nested rule, it takes 95.
- `5vw` is one character shorter than `20px`.
- `0-5` and `dashed#963032` need no space. With both spaces, the same picture takes 94 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 98 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 102 characters.

## If you try it at home

In my Chrome (version 159 when this was written), every edge falls on the same pixel as on the target. The target is a JPEG image, so its colors vary a little around those of the code.

The page must have no doctype. With one, the margins without a unit are ignored, and 41,792 pixels change. Adding `px` is not enough: html and body no longer fill the height, the space between the bricks disappears, and 4,800 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "Dashes eight times longer: two bars over three blocks in 94 characters"
ref: 2026-02-05
permalink: /2026/02/05/dashes-eight-times-longer/
description: "How one dashed border on html and body, stretched 8 times on body, draws the blocks and bars of the February 5, 2026 CSS Battle target."
target: /assets/targets/2026-02-05.png
target_url: https://cssbattle.dev/play/gyCD4AiJr7sBs8OWsvhR
colors: ["#e25c57", "#3f4869"]
player: levito
chars: 94
score: 763.29
match: 100
code: |
  <style>*{margin:55%45;border:5ch dashed#E25C57;*{margin:9%30-221;scale:88%8;background:#3F4869
---

The February 5 target shows three salmon red blocks in a row at the bottom, on a slate blue background. Two vertical bars come down from the top edge. They stop where the blocks start, right above the two gaps between them. Veit Lehmann draws all of it with one dashed border, on html and on body. The dashes of html are the blocks. The dashes of body, stretched to 8 times their length, are the bars.

**Wide view** shows how far body goes above and below the canvas. With **Teaching colors**, html and body have different colors.

{% include animations/2026-02-05.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 55% 45;               /* for html: 220px and 45px */
  border: 5ch dashed #E25C57;   /* 40px */
  * {                           /* body, not html */
    margin: 9% 30 -221;         /* 20.7px, 30px, -221px */
    scale: 88% 8;               /* narrower, and 8 times taller */
    background: #3F4869         /* ends up on the canvas */
```

## How it works

### 1. Two boxes, two rules

The code has no element of its own. The browser creates html, head and body, and puts the `<style>` in head. head and style are not displayed, so two boxes are left: html, and body inside it.

- `*` matches everything: html and body get the dashed border.
- The `*` inside it means `* *`, an element inside another one. html is left out. body gets its own margin, the `scale` and the background.

### 2. html: a box made of two borders

A margin in % counts from the width of the container, even for the top margin. For html, 55% of 400px is 220px. The `45` has no unit: the page has no doctype, so it is in quirks mode, and a margin without a unit is in px.

- Across, 400 - 45 - 45 = 310px are left for html.
- Down, html starts at y = 220. Its inside is 0px tall (section 4 comes back to it), so only its borders are left: 40 + 40 = 80px.

In my Chrome, `5ch` is 40px. The box goes from y = 220 to y = 300, exactly the bottom of the canvas.

### 3. Three dashes, three blocks

On my render, a dash of the top border is 80px long, twice the thickness of the border. Three dashes fit in the 310px, with two gaps of 35px: 80 + 35 + 80 + 35 + 80 = 310.

The bottom border has the same dashes, right under those of the top one. Two dashes of 40px on top of each other make a block of 80 × 80px. The left and right borders of html are only 80px long, and one dash fills each of them. They are inside the outer two blocks and change nothing.

The three blocks go from x = 45 to 125, from 160 to 240 and from 275 to 355. I measure the same edges on the target.

### 4. body: a margin that makes it taller

The inside of html is 310 - 40 - 40 = 230px wide. For body, 9% is therefore 20.7px at the top. With 30px on each side, body is 170px wide.

The bottom margin is -221px, and it makes body taller. In quirks mode, body stretches so that its height and its margins together fill the inside of html. That inside is 0px tall, so body is 221 - 20.7 = 200.3px tall. With a doctype and the units it then needs, I measure 80px for body: only its two borders.

body gets the same dashed border. Its left and right sides are 200.3px long: one dash of 80px at the top, a gap of 40.3px, one dash of 80px at the bottom.

### 5. 88% across: the bars get their width

`scale:88%8` takes two values: 0.88 across, and 8 down. body keeps its center, at (200, 380.8), 80.8px below the canvas.

Across, body goes from 170 to 149.6px, from x = 125.2 to x = 274.8. Its left and right borders go from 40 to 35.2px. They are now almost as wide as the gaps of html, and right above them.

### 6. 8 times taller: a dash, then a gap

Down, body goes from 200.3 to 1602.5px, from y = -420.4 to y = 1182.1. Its dashes and gaps are 8 times longer too. On each side:

- The first dash is 640px long and stops at y = 220 on my render. Its last 220px are in the canvas: that is a bar.
- The gap that follows is 322px long, down to y = 542. It covers the whole bottom of the canvas, so body paints nothing on the row of blocks.

The top border of body is 8 times thicker, 320px, and ends at y = -100. The bottom border starts at y = 862. Both are outside the canvas.

### 7. A background that leaves body

html has no background, so the browser takes the one of body and paints the whole canvas with it. body itself does not paint it anymore. This matters: body is in front of html and covers the middle block. If I give html a background of its own, body paints its own again, and the middle block disappears.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One border draws the five shapes. No width and no height is written.
- `scale` does two jobs. With `1 8` instead of `88%8` (93 characters), the bars are 40px wide and too far apart, and 7,480 pixels change. Without `scale` at all (83 characters), there are no bars above the blocks, and 17,170 pixels change.
- The gaps matter as much as the dashes. With `solid` (93 characters), the two gaps between the blocks fill up, and 5,600 pixels change.
- The background is in the second rule for a reason. In the first one, the code is also 94 characters long, but the middle block is hidden, and 6,400 pixels change.
- -221 sets where the bars stop. With `-222`, they stop at y = 216, and 288 pixels change. With `-220`, they go one row too far down, and 70 pixels change.
- `9%` lands on 20.7px, and a `%` needs no space after it. With `21` instead (95 characters), 70 pixels change. With `8%` (94 characters), the bars stop at y = 208, and 864 pixels change.
- The nested `*` is a short way to say body. With `body{`, the same picture takes 97 characters. With `&{` (94 characters), html is matched too, and 34,202 pixels change.
- `5ch` is one character shorter than `40px`, `55%` needs no space after it, and `88%` is as short as `.88` but needs no space either. With `40px`, `55% 45` or `.88 8`, the same picture takes 95 characters.
- The minus sign and the `#` need no space before them. With `30 -221` or `dashed #E25C57`, the same picture takes 95 characters.
- In quirks mode, margins need no unit. With `45px` and `30px -221px`, the same picture takes 101 characters. The space is needed there: `30px-221px` is not valid.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 104 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 880 pixels differ from the target, with the same rule as in the golf notes. They are four columns of 220 pixels, one along each edge of the two bars. The target has whole pixels there: the bars go from x = 125 to 160 and from 240 to 275. Those of the code go from 125.2 to 160.4 and from 239.6 to 274.8, so the edge pixels are a mix of the two colors. Everything else is identical, colors included.

The page is 1,182px tall, much more than the canvas. If your browser shows scroll bars that take some room, the picture moves: with bars of 15px, the right block stops at x = 340 instead of 355, and the bars stop above the blocks, without touching their corners. The CSS Battle judge gives the official code a 100% match.

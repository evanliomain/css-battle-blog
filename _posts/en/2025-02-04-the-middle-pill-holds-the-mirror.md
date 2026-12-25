---
title: "The middle pill holds the mirror: six pills in 156 characters"
ref: 2025-02-04
permalink: /2025/02/04/the-middle-pill-holds-the-mirror/
description: "How four empty boxes with one border, and a mirror image centered on body, draw the six indigo pills of the February 4, 2025 CSS Battle target."
target: /assets/targets/2025-02-04.png
target_url: https://cssbattle.dev/play/t70r2jxadGWiytMPzJxz
colors: ["#4b4d88"]
player: selenit
chars: 156
score: 690.43
match: 100
code: |
  <p><p><style>*{border:solid 5vh#4B4D88;border-radius:1in;margin:230 74;*{margin:-125 96 65;-webkit-box-reflect:left -100%;*{margin:32 38-162-98;rotate:45deg
---

The February 4 target shows six indigo pills on a white background, all 30px thick: a long bar at the bottom, a short vertical pill in the middle, and four slanted ones around it, two on each side. Ilya Streltsyn draws four of them with four empty boxes: html, body and two p. body is the middle pill, and it also carries the mirror: its reflection falls exactly on itself, and gives the two p their twins on the right.

Use **Teaching colors** to tell the four boxes and the mirror image apart.

{% include animations/2025-02-04.html lang=page.lang %}

## The code, spaced out

```css
<p><p>
<style>
* {                                    /* html, body and the two p */
  border: solid 5vh#4B4D88;            /* 15px */
  border-radius: 1in;                  /* 96px asked, 15px given */
  margin: 230 74;                      /* html: 252 × 30px */
  * {                                  /* body and the two p */
    margin: -125 96 65;                /* body: 30 × 60px */
    -webkit-box-reflect: left -100%;   /* a mirror image, on the box itself */
    * {                                /* the two p */
      margin: 32 38-162-98;            /* top, right, bottom, left */
      rotate: 45deg
```

## How it works

### 1. Four boxes, three levels

A `<p>` can't hold another one, so the second `<p>` closes the first. body gets two empty p, one after the other. The `<style>` ends up inside the second one, and it is not displayed. That leaves four boxes: html, body and two p.

Each nested `*` starts one level lower:

- the first `*` matches everything: html, body, the two p;
- the second one matches what is inside html: body and the two p;
- the third one matches what is inside body: the two p.

`*` weighs nothing, so the three rules have the same weight, and the last one wins. The border and the radius are written once, and all four boxes keep them. The margin is written three times: html, body and the p each get their own.

This is what I measure in my Chrome, before the rotation of the p and without the mirror:

| | x | y | size |
| --- | --- | --- | --- |
| html | 74 to 326 | 230 to 260 | 252 × 30px |
| body | 185 to 215 | 120 to 180 | 30 × 60px |
| first p | 102 to 162 | 167 to 197 | 60 × 30px |
| second p | 102 to 162 | 67 to 97 | 60 × 30px |

### 2. A pill made of borders only

`5vh` is 5% of the 300px of the canvas: 15px. When a box has a height of 0, its top border and its bottom border touch. They make a solid band of 30px.

`1in` is 96px. That is too much for boxes 30px thick, so the browser shrinks all the radii to 15px, half the thickness. The ends are half circles.

There is no background anywhere. The canvas stays white, and the border of html stays around html.

### 3. html is the bar

74px on each side leave 400 − 2 × 74 = 252px. The page has no doctype, so it is in quirks mode: html fills the height of the window, minus its margins. But `230` at the top and `230` at the bottom are more than the 300px of the canvas. Nothing is left for the height, only the two borders.

### 4. body is the middle pill

The content of html is 0px high, at y = 230 + 15 = 245, and 222px wide.

- 96px on each side leave 222 − 2 × 96 = 30px. That is just enough for the two side borders, and the content is 0px wide.
- In quirks mode, body fills the height of html, minus its own margins: 0 + 125 − 65 = 60px. This height does not come from the p: without them, body is just as high.

The top is at 245 − 125 = 120, and the bottom 65px above the middle of the bar, at 180.

### 5. Two p, 100px apart

The content of body starts at (200, 135). It is 0px wide, but the left margin of -98px makes a p wider, and the 38px on the right take a part of it back: 0 + 98 − 38 = 60px. The p goes from x = 102 to x = 162.

The first p is 32px lower than the content of body: 135 + 32 = 167. It is 30px high, so it stops at 197.

Between the two p, the bottom margin of the first and the top margin of the second merge. One is negative, so they add up: 32 − 162 = -130px. The second p starts at 197 − 130 = 67, exactly 100px above the first one.

Then `rotate:45deg` turns each p around its center, (132, 182) and (132, 82).

### 6. The mirror in the middle

`-webkit-box-reflect:left` draws a flipped image of body, with its two p, against its left side. The mirror is then at x = 185: the image of body goes from 155 to 185, and those of the p are centered at x = 2 × 185 − 132 = 238.

The second value is the gap between the box and its image. The percentage counts on the width of the box, 30px for body. With `-100%`, the image comes back by 30px to the right, and this moves the mirror to x = 200, the middle of the canvas:

- body is centered there, so its image falls exactly on it;
- the images of the p are centered at x = 2 × 200 − 132 = 268, where the target has its two right pills.

The image is only paint. The page has the same size with it or without it, and `elementFromPoint` finds html, not a p, in the middle of the pills on the right.

### 7. Each p has a mirror too

The second `*` also matches the p, so they get the same reflection. The percentage now counts on their own width, 60px, and the mirror turns with them. Each p is symmetrical, so its image falls exactly on it.

It leaves a small trace. With `-webkit-box-reflect:unset` on the p, 620 pixels change, all on the edges of the four slanted pills, by 56 levels out of 255 at most. They are darker in the official code: the soft pixels of the edges are painted twice.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The mirror draws two pills out of six. Without `-webkit-box-reflect:left -100%;` (125 characters), the right pills are gone, and 3,828 pixels change.
- I tried without the mirror, with four p. The last two get `+*+*{margin:132-98-62 38;rotate:-45deg`, and the code takes 170 characters. 720 pixels change, all on the edges of the slanted pills.
- `-100%` fits both body and the p: it is 30px for one and 60px for the others. With `-30px` (156 characters too), the images of the p stick out by 30px, the slanted pills get longer, and 4,676 pixels change.
- The space in `left -100%` is needed. `left-100%` is read as a word, `left-100`, followed by a `%`: the mirror is lost, and 3,828 pixels change.
- The `-webkit-` prefix is needed too. With `box-reflect` (148 characters), the mirror is lost in the same way.
- `left` is one character shorter than `right`, which gives the same picture in 157 characters: the mirror ends up in the same place.
- The rules are nested. Side by side, with `*{`, `* *{` and `p{`, the same picture takes 158 characters.
- The bottom margin of -162px does two jobs. With `margin:32 38 0-98` (154 characters), the second p lands below the first one, html grows to 124px high, body to 154px, and 10,253 pixels change.
- The margins of 38 and -98 avoid a width. With `margin:32-98-162;width:30`, the same picture takes 162 characters.
- body needs its third value. With `margin:-125 96` (153 characters), the bottom margin is -125px too, body is 250px high, and 2,829 pixels change.
- With a single `<p>` (153 characters), the two top pills are gone, and 3,416 pixels change.
- Without `border-radius:1in;` (138 characters), the ends are square, and 2,162 pixels change. `1in` is one character shorter than `15px`, which gives the same picture in 157 characters. With `50%` (156 characters), the pills become ellipses, and 3,595 pixels change.
- `5vh` is one character shorter than `15px`, which gives the same picture in 157 characters.
- `5vh#4B4D88` needs no space, and neither does `38-162-98`: a minus sign is enough to start a new number. With a space before the `#`, the same picture takes 157 characters. With the two spaces of the margin, it takes 158.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 176 characters. `px-162px` would be read as one long unit, so two spaces have to come back.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 167 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 923 pixels differ from the target. All of them are on the round ends and on the slanted sides, less than 1px away from the outline. The straight edges of the bar and of the middle pill are identical.

There is no text, and nothing depends on the font: Arial gives the same picture.

The page is 490px high, because of the margins of html, so it scrolls. If the scroll bar takes some room, 15px in my test, the bar stops at x = 311 instead of 326. The five other pills don't move.

The page must have no doctype. With one, the margins without a unit are ignored, and 56,245 pixels change. Adding `px` is not enough: body no longer fills the height, the middle pill becomes a disc of 30px, and 953 pixels change. The CSS Battle judge gives the official code a 100% match.

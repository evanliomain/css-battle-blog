---
title: "Three dashed borders, orange in the gaps: a barbell in 110 characters"
ref: 2026-04-01
permalink: /2026/04/01/three-dashed-borders-orange-in-the-gaps/
description: "How one huge dashed border, shared by html, body and h2, leaves a barbell and two bars in its gaps, in the April 1, 2026 CSS Battle target."
target: /assets/targets/2026-04-01.png
target_url: https://cssbattle.dev/play/ajFl6HBlMqRKn9dX1JAg
colors: ["#2f5872", "#f3ac3c"]
player: selenit
chars: 110
score: 740.2
match: 100
code: |
  <h2><style>*{border:dashed 50vw#2F5872;margin:-180;+*{zoom:.5;background:#F3AC3C}*{margin:-80-15em;*{height:40
---

The April 1 target is an orange barbell between two thin orange bars, on a slate blue background. Ilya Streltsyn draws none of the orange shapes. The canvas is orange, and html, body and an h2 cover it with the same huge dashed border. The orange shapes are what the three borders leave uncovered.

Use **Wide view** to see the three boxes, which are all wider than the canvas, and **Teaching colors** to see which border covers what.

{% include animations/2026-04-01.html lang=page.lang %}

## The code, spaced out

```css
<h2>                               /* a box inside body, with a 24px font */
<style>
* {                                /* html, body, h2 */
  border: dashed 50vw #2F5872;     /* 200px */
  margin: -180;                    /* only html keeps it */
  + * {                            /* body, which comes after head */
    zoom: .5;                      /* body and h2 at half size */
    background: #F3AC3C            /* goes to the whole canvas */
  }
  * {                              /* body and h2 */
    margin: -80 -15em;             /* a different em for each */
    * {                            /* h2 */
      height: 40
      /* the end of the code closes the rest */
```

## How it works

### 1. Four selectors made of `*`

Nesting builds longer selectors from `*`. `<head>` and `<style>` match some of them too, but they are not displayed.

- `*` matches html, body and h2. All three get the border.
- `+*`, inside it, is `* + *`: an element right after a sibling. body comes after `<head>`, so it matches. h2 is the first child of body, so it doesn't.
- `*{*{` is `* *`: an element inside another one. That is body and h2.
- `*{*{*{` is `* * *`: an element with two ancestors. That is h2.

### 2. The orange is the canvas

html has no background, so the one of body is painted on the whole canvas, behind everything. The border of html is painted over it.

It matters. When I add `html{background:#fff}`, the background of body stays in its own box, which covers the whole canvas. It hides the border of html, and 8,800 pixels change.

### 3. html: a solid frame

`50vw` is half the width of the page: 200px.

CSS Battle pages have no doctype, so they are in quirks mode, where a plain number counts as px in `margin` and `height`. html also fills the height of the page. With margins of −180px, it is 400 + 2 × 180 = 760px wide and 300 + 2 × 180 = 660px high.

In Chrome, a dash this thick is twice as long as the border is thick: here, 400px. Two of them don't fit on a side of 760px or 660px, and all four sides are solid. The border leaves a window of 360 × 260, from x = 20 to 380 and from y = 20 to 280.

### 4. body: half of everything

`zoom:.5` halves every length of body, even the ones in vw. Its border is 100px thick.

`-80-15em` is two values: −80 and −15em. A new number starts at the second minus sign, so no space is needed. The font of body is 16px, so `-15em` is −240px. After the zoom, the margins are −40px and −120px.

body starts from the window of html. It becomes 360 + 2 × 120 = 600px wide and 260 + 2 × 40 = 340px high, from x = −100 to 500 and from y = −20 to 320.

### 5. body: four corners

Its dashes are 200px long. On 600px, there is a dash, a gap of 200px, and a dash. The sides, 340px high, are too short for two dashes: they are solid, and they are off the canvas.

So body only shows its four corners: 100px wide each, down to y = 80 and from y = 220.

### 6. h2: the same em, but bigger

h2 is inside body, so it is halved too. The zoom applies only once, because `+*` doesn't match h2.

By default, the font of h2 is 1.5 times the one of its parent: 24px. Here `-15em` is −360px, and −180px after the zoom. The content of body is 400px wide, so h2 is 400 + 2 × 180 = 760px wide, from x = −180 to 580.

`height:40` becomes 20px. With a border of 100px above and below, h2 is 220px high, from y = 40 to 260.

### 7. h2: three dashes per row

On 760px, there is room for three dashes of 200px. The 160px left are shared between two gaps of 80px, from x = 20 to 100 and from x = 300 to 380. The left and right sides are solid, and off the canvas.

### 8. What stays orange

- The two blocks, 80 × 140, are the gaps of h2. The corners of body stop them at y = 80 and y = 220.
- The middle bar is the content of h2, 20px high. The border of html stops it at x = 20 and x = 380.
- The two thin bars are in the gaps of body, x = 100 to 300. The border of html stops at y = 20, and h2 starts at y = 40. The same goes for the bottom, from y = 260 to 280.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- `zoom:.5` halves the border, the margins and the height at once. Without it (102 characters), 65,440 pixels change. To get the same picture without it, `* *` needs `border-width:25vw`, with `margin:-40-7.5em` and `height:20`: 121 characters.
- `-15em` gives two margins in one declaration. With pixels, body needs `margin:-80-240` and h2 needs its own `margin:-80-360`: the same picture takes 124 characters.
- `<h2>` brings the 24px font. With `<p>` (109 characters), the font stays at 16px, the box is only 640px wide, the gaps shrink to 20px, and 14,400 pixels change.
- `+*{` is two characters shorter than `body{`, which gives the same picture in 112 characters. The `+` is needed: with the two inner rules merged into one, `*{zoom:.5;background:#F3AC3C;margin:-80-15em;` (107 characters), h2 is halved twice and gets a background, and 40,800 pixels change.
- The background has to be on body and not on html. Moved to the first rule (110 characters), it goes to all three boxes. The canvas takes the one of html, body paints its own over the border of html, and 21,600 pixels change.
- `height:40` needs its own level. One level up, in `*{margin:-80-15em;height:40` (108 characters), body gets it too and is only 220px high, and 25,600 pixels change. Without it (98 characters), h2 has no content: the middle bar disappears, the bottom one is 40px high, and 8,000 pixels change.
- `50vw` is one character shorter than `200px`, which gives the same picture in 111 characters. With a plain `200` (109 characters), the border is invalid, the canvas is all orange, and 85,600 pixels change.
- The dashes are the whole picture. With `solid` (109 characters), only a middle bar is left, from x = 20 to 380, and 27,200 pixels change.
- `margin` and `height` need no unit. With `-180px`, `-80px -15em` and `40px`, the same picture takes 117 characters. The space comes back in the second one, because `-80px-15em` is read as a single value: without that space, the margin is invalid.
- No space is needed between `50vw` and `#2F5872`, or between `-80` and `-15em`. With both spaces, the same picture takes 112 characters.
- The end of the code closes everything. With `}}}</style>` (121 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives exactly the target: no pixel differs. The CSS Battle judge gives it a 100% match too.

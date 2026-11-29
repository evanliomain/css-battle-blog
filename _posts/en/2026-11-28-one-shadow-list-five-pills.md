---
title: "One shadow list, two boxes: five pills in 134 characters"
lang: en
ref: 2026-11-28
permalink: /2026/11/28/one-shadow-list-five-pills/
description: "How one box-shadow list, shared by html and a body zoomed 3 times, draws the November 28, 2026 CSS Battle target: four standing pills around a lying one, on blue."
target: /assets/targets/2026-11-28.png
target_url: https://cssbattle.dev/play/6Ot7LXO7WLrMkdiaDPWx
colors: ["#323b", "#479abf"]
player: benjamintordjman
chars: 134
score: 711.53
match: 100
code: |
  <style>*{border-radius:1in;color:#323b;box-shadow:0 60px,0-63q,63q 0,-63q 0;background:#479abf;margin:125 190;*{zoom:3;margin:-55-5 65
---

The November 28 target is blue, with five slate gray pills: four standing ones around the center, and a lying one in the middle. Benjamin Tordjman draws all five with one shadow list. `html` is a 20 × 50 box that is never painted, and its four shadows are the standing pills. The `body` gets the same list, but under `zoom:3`: it sits off the canvas, and only one of its shadows falls back in, at the center.

Use **Wide view** to see the `body` and its three other shadows above the canvas.

{% include animations/2026-11-28.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                /* html and body */
  border-radius: 1in;              /* 96px: scaled down to a pill */
  color: #323b;                    /* the shadows' color */
  box-shadow:
    0 60px,                        /* down 60 (body: 180) */
    0 -63Q,                        /* up 59.53 (body: 178.58) */
    63Q 0,                         /* right */
    -63Q 0;                        /* left */
  background: #479abf;             /* goes to the canvas */
  margin: 125 190;                 /* html: a 20 × 50 box */
  * {                              /* inside html: the body */
    zoom: 3;                       /* every length × 3 */
    margin: -55 -5 65;             /* -165 -15 195 */
  }
}
```

## How it works

### 1. html: a 20 × 50 box

The page has no doctype, so it runs in quirks mode, where `125` means 125px. `margin:125 190` leaves 400 − 2 × 190 = 20 in width. Quirks mode stretches `html` to the height of the canvas, minus its margins: 300 − 2 × 125 = 50. I measured `html` at (190, 125), 20 × 50.

`html`'s background, #479abf, is used for the whole canvas. The box itself is not painted again: it stays invisible, but its shadows show.

### 2. A pill

`1in` is 96px. When the radii are too large for a box, the browser scales them all down until they fit: on a 20 × 50 box, each corner keeps 10. The box is a pill, and so are its shadows, which take its shape.

A shadow with no color uses `color`. `#323b` is the four-digit form of `#332233bb`.

### 3. Four shadows: the standing pills

`0 60px` moves a copy 60px down: from 185 to 235. `63q` is 59.53px, since 1Q is a quarter millimeter, 0.945px. The other three copies land 59.53px up (65.47 to 115.47), left (130.47 to 150.47) and right (249.53 to 269.53). These are the four standing pills.

### 4. body: the nested *

The `*{…}` inside the rule matches the elements inside another element. Here, that is only the `body`. The `body` also gets everything from the outer `*`: the radius, the color, the shadow list and the background. The nested rule only replaces its margin, and adds `zoom:3`.

`zoom:3` multiplies the `body`'s lengths by 3. Its margins are −165 at the top, −15 on the sides and 195 at the bottom. Its width is 20 + 2 × 15 = 50. Quirks mode also stretches the `body` to its parent's height minus its margins: 50 − (195 − 165) = 20. I measured the `body` at (175, −40), 50 × 20: above the canvas.

Its radius is zoomed too (288px), and scaled down to 10 again: the `body` is a lying pill. Its own background is the canvas color, and it is off the canvas anyway.

### 5. The same shadows, times 3

The `body`'s shadow list is the same text, but `zoom:3` multiplies the offsets. `0 60px` becomes 0 180: the copy goes from y = −40 to y = 140, at (175, 140). That is the lying pill at the center. When I removed `html`'s shadows, it was the only shape left on the canvas.

`63q` becomes 178.58. The other three copies go to y = −218.58, and to x = −3.58 and x = 353.58, still between y = −40 and −20. I moved the page down to see them: they are where the numbers say, and all three stay off the canvas.

### 6. The color

`#332233` at bb (187/255, 73%) opacity, over #479abf, gives #384258. The target is #394257: one unit away on two channels.

## Golf notes

- One shadow list for two boxes. The nested `*` targets the `body` alone, and `zoom:3` turns the same offsets into 180 and 178.58: one copy lands at the center, three leave the canvas. No `box-shadow` to reset.
- `0 60px` does two jobs: the bottom pill of `html`, and, times 3, the lying pill of the `body`. It has to be exact, because 180 places the center pill.
- The other three offsets are `63q`, one character shorter than `60px`. They are 59.53px, so their edges sit 0.47px off the pixel grid. My local render shows those soft edges, and the site still gives 100%.
- The `body` needs no `width` or `height`: −15 on each side gives the width, and quirks mode gives the height from the top and bottom margins.
- `html`'s box is never painted: its background goes to the canvas, so it needs no color of its own.
- `0-63q`, `-55-5` and `125 190` need few spaces, `#323b` is a four-digit color, and the rule is not closed.

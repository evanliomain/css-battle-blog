---
title: "A circle on html, a flat ellipse on body: a split ring in 113 characters"
lang: en
ref: 2026-12-04
permalink: /2026/12/04/a-circle-and-a-flat-ellipse/
description: "How one background declaration, read on two boxes, draws the December 4, 2026 CSS Battle target: a dark ring split by a slit, with a red disc and bar inside."
target: /assets/targets/2026-12-04.png
target_url: https://cssbattle.dev/play/exF290cSoUPfl49RUDPM
colors: ["#dfdca3", "#474141", "#c46161"]
player: benjamintordjman
chars: 113
score: 736.25
match: 100
code: |
  <style>*{*{margin:-33%37;zoom:5}background:#658 radial-gradient(6vh 6%,#c46161 5ch,#ffac 0 90q,#3319 0 639%,#ffac
---

The December 4 target looks like a power button: a thick dark ring on a pale yellow canvas, split at the top and the bottom by a vertical slit, with a red disc in the middle and a red bar along the slit. Benjamin Tordjman's solution writes one background, a radial gradient, and lets two boxes read it. On `html` it is a circle: the disc and the whole ring. On `body`, a thin zoomed strip, the same gradient is a flat ellipse: it paints the bar and the slit. Under the gradient, a third color, `#658`, is never seen alone: it makes the other colors shorter.

Use **Wide view** to see the whole `body` strip, which goes far above and below the canvas.

{% include animations/2026-12-04.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                        /* html, and every other element */
  * {                      /* elements inside another one: body */
    margin: -33% 37;       /* -132px top and bottom, 37 × 5 = 185px left and right */
    zoom: 5;
  }
  background: #658         /* the pivot color, under the gradient */
    radial-gradient(
      6vh 6%,              /* 18 × 18 on html, 90 × 33.84 on body */
      #c46161 5ch,         /* red: 40px on html */
      #ffac 0 90q,         /* see-through pale yellow, up to 85px */
      #3319 0 639%,        /* see-through dark gray, up to 6.39 × 18 = 115px */
      #ffac                /* pale yellow again */
    );
}
```

## How it works

### 1. Two rules, two boxes

`*` targets every element, `html` included. The rule nested inside it, `*{…}`, means `* *`: every element that is inside another one. `html` is inside nothing, so it gets only the background. `body` (and `head`, which is not displayed) gets the background, the margins and the zoom.

There is no doctype, so the page is in quirks mode: `37` with no unit is read as 37px.

### 2. On html, a circle

The background of `html` is painted on the whole canvas, 400 × 300. `6vh 6%` gives the size of the gradient's ellipse: 6vh = 18px (1vh is 3px on a 300px canvas), and 6% of the height of `html` = 18px. The ellipse is an 18 × 18 circle, at the center (200, 150).

The color stops are measured along the horizontal radius:

- red `#c46161` up to `5ch` = 40px (1ch is 8px in the default font): the disc;
- pale yellow from 40 to `90q` = 85px (1q = 0.945px);
- dark gray from 85 to `639%` of the 18px radius = 115px: the ring;
- pale yellow after that.

I rendered this background on `html` alone: a full ring from 85 to 115 around a disc of radius 40.

### 3. The pivot color

`#ffac` and `#3319` have four digits: the last one is the alpha. `#ffac` is `#ffffaa` at 0.8, and `#3319` is `#333311` at 0.6. On a white canvas, they give the wrong colors: I measured (255, 255, 187) and (132, 132, 112).

`#658`, written before the gradient, is the background color: it is painted under the gradient. Each see-through color is mixed with it:

- `#ffac` on `#658`: 0.8 × (255, 255, 170) + 0.2 × (102, 85, 136) = (224, 221, 163), for the target `#dfdca3` = (223, 220, 163);
- `#3319` on `#658`: 0.6 × (51, 51, 17) + 0.4 × (102, 85, 136), which renders as (71, 64, 64), for the target `#474141` = (71, 65, 65).

Each channel is at most 1 off, and the site gives a 100% match. Written in full, the three pale and dark colors would take 21 characters. Here they take 15, plus 5 for `#658 `.

### 4. body, a 30 × 564 strip

`zoom:5` multiplies every length of `body` by 5. `37` becomes 185px on each side: 400 − 2 × 185 = 30px of width, from x = 185 to 215.

A margin in `%` is a share of the parent's width, and it is not zoomed: −33% of 400 = −132px at the top and at the bottom. In quirks mode, `body` takes the height of `html` minus its margins: 300 + 132 + 132 = 564px. I measured the box: 30 × 564, from (185, −132) to (215, 432). Its center is (200, 150), the center of the canvas.

### 5. The same gradient, flattened

`body` reads the same background, and it is opaque: `#658` is under the gradient there too. But the numbers change:

- `6vh` is zoomed: 90px. So are the stops: `5ch` = 200px, `90q` = 425px, and `639%` of 90 = 575px.
- `6%` is a share of the box height, which is already on screen: 6% of 564 = 33.84px.

The ellipse is 90 wide and 33.84 tall: it is flattened by 33.84 / 90 = 0.376. Every stop is flattened the same way. The red stops at 200px sideways, but at 200 × 0.376 = 75.2px above and below the center.

The strip is only 30px wide, far less than 200. So in the strip, the red goes from y = 75 to 225, on the whole width. Above and below, it is pale yellow: the dark band of the ellipse starts at 425 × 0.376 = 160px from the center, out of the canvas.

### 6. The slit and the bar

`body` is painted over the canvas. In the strip, its pale yellow covers the top and the bottom of the ring: that is the slit. Its red covers the middle: it stretches the disc into a bar, from y = 75 to 225.

The end of the bar is a piece of the ellipse, not a straight line. On 30px of width, it bulges by only 0.2px: in my render, the bar starts at y = 75 at the center and at the edges.

## Golf notes

- One background for two boxes. The parts that change, the zoomed `vh`, `ch` and `q`, and the `%` taken from the height, turn a circle into a flat ellipse.
- `6vh 6%` is a circle on `html` only because 6% of 300 = 6vh. On `body`, the same text gives the ratio that puts the end of the bar at y = 75.
- `639%` of 18 is 115.02px, 1 character less than `115px`.
- The pivot color `#658` costs 5 characters and saves 6: three 4-digit colors instead of three 6-digit ones.
- `-33%37` needs no space: the number starts right after the `%`.
- `*{*{…}…}` nests the `body` rule inside the `html` rule: no `body` or `html` selector to write.
- The style tag, the gradient and the rules are never closed. The browser closes them at the end of the page.

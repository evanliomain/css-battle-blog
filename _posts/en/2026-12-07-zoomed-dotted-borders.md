---
title: "Dotted borders at zoom 20: four half-discs in 102 characters"
lang: en
ref: 2026-12-07
permalink: /2026/12/07/zoomed-dotted-borders/
description: "How two empty paragraphs with a zoomed dotted border and percentage margins draw the December 7, 2026 CSS Battle target: four purple half-discs on pink."
target: /assets/targets/2026-12-07.png
target_url: https://cssbattle.dev/play/q9ODXiCy42h07HPpCeqO
colors: ["#ed6a9d", "#605ba5"]
player: emohdaziz
chars: 102
score: 751.31
match: 100
code: |
  <p> <p> <style>*{background:#ed6a9d;margin:-51%15%5.9;p{border:dotted;border-color:605ba5#0000;zoom:20
---

The December 7 target is pink, with four purple half-discs in the middle, two above and two below, like the petals of a flower. Mohamed Ali draws them with two empty paragraphs. Each one has a 60px dotted border, purple at the top and bottom and transparent on the sides: the dots in the corners are cut in half. The margins are in percent, and `zoom:20` makes the border big without a single unit.

Use **Teaching colors** to tell `html`, the `body` and the paragraphs apart. The **Wide view** shows where my Chrome puts them.

{% include animations/2026-12-07.html lang=page.lang %}

## The code, spaced out

```css
<p> <p>                       /* two empty paragraphs */
<style>
* {                           /* html, body and the paragraphs */
  background: #ed6a9d;
  margin: -51% 15% 5.9;       /* top −51%, sides 15%, bottom 5.9 */
  p {                         /* the paragraphs */
    border: dotted;           /* width: medium, 3px */
    border-color: 605ba5 #0000;  /* purple top and bottom, transparent sides */
    zoom: 20;                 /* 3px becomes 60px */
  }
}
```

## How it works

### 1. One rule for three kinds of boxes

The page has no doctype, so it runs in quirks mode: a length can be a plain number, and a color can lack its `#`. The first `*` matches `html`, the `body` and both paragraphs. They all get the pink background and the same margin. The nested `p` matches only the paragraphs.

### 2. Margins in percent

A margin in `%` is computed on the width of the parent box. I measured it in my Chrome: `html` has a top margin of −204 (−51% of 400) and sides of 60 (15% of 400). The `body` is 280 wide, so its top margin is −143 and its sides are 42. Each paragraph is 196 wide inside the `body`, so its sides are 29.4. A paragraph is 137.22 wide and starts at x = 131.39.

### 3. zoom:20 and the default border

`border:dotted` gives no width, so it is `medium`: 3px. `zoom:20` multiplies every length of the paragraph by 20, borders included: 60px. The paragraph is empty, so its height is its two borders: 120. The nested rule sets `zoom` on the paragraphs only, not on `html` or the `body`.

### 4. Dots, and a join at 45°

`dotted` draws round dots as wide as the border. `border-color:605ba5#0000` gives two colors: the first one to the top and bottom, the second to the left and right. A side that is transparent draws nothing. Where a purple side meets a transparent one, the corner is cut along a 45° line: the dot there becomes a half-disc. In my Chrome, each paragraph draws four of them, two at the top and two at the bottom.

## If you try it at home

In my local Chrome (158), this code does not draw the target. I measured the two paragraphs at y = −347 and y = −209, above the canvas, so the canvas stays pink. The numbers in the animation are measured, and the half-discs are drawn by the real dotted border. I have not found why the site puts the paragraphs in the right place: it reports a 100% match. The last step of the animation shows the target, not my render.

## Golf notes

- `zoom:20` turns the default 3px border into 60px: no `border-width`, no unit.
- `border-color:605ba5#0000`: no `#` on the first color (quirks mode), `#0000` is shorter than `transparent`, and there is no space between the two.
- One `*` rule gives the background and the margin to every box, and the rule for the paragraphs is nested inside it.
- The rules are not closed.

---
title: "One gradient for the sun and its reflections: a sunset in 134 characters"
lang: en
ref: 2026-12-21
permalink: /2026/12/21/one-gradient-sun-and-reflections/
description: "How one radial gradient shared by every element, a 177px margin and one box-shadow draw the December 21, 2026 CSS Battle target: a sunset on the sea."
target: /assets/targets/2026-12-21.png
target_url: https://cssbattle.dev/play/qZiq7Rb7W0KAGQbZ2llA
colors: ["#eaac8b", "#355070", "#6d597a"]
player: dawitt
chars: 134
score: 711.53
match: 100
code: |
  <p><style>*{margin:-24;padding:4;background:radial-gradient(#eaac8b 5pc,#355070 0);+*{margin:58%41%177;box-shadow:0 55vh 0 50vw#6d597a
---

The December 21 target is a sunset: a blue sky, a purple sea on the lower third, a salmon half disc on the horizon and two short salmon lines below it. Dawit Tefera draws the sun and both lines with the same radial gradient, given to every element, and the sea with a single shadow.

**Teaching colors** tell `html`, the `body` and the `p` apart.

{% include animations/2026-12-21.html lang=page.lang %}

## The code, spaced out

```css
<p>                                   /* an empty paragraph: the upper line */
<style>
* {                                   /* html, the body and the p */
  margin: -24;
  padding: 4;                         /* 8px of height for the empty boxes */
  background: radial-gradient(
    #eaac8b 5pc,                      /* salmon up to 80px */
    #355070 0                         /* blue beyond */
  );
  + * {                               /* the body only */
    margin: 58% 41% 177;
    box-shadow: 0 55vh 0 50vw #6d597a; /* the sea */
  }
}
```

## How it works

### 1. One gradient for everything

`*` gives the same `radial-gradient` to every element: salmon up to `5pc` (80px), then blue, because `#355070 0` starts before the previous stop and makes a sharp edge. Each box centers its own gradient. On `html`, the background goes to the canvas: it paints the blue sky and the sun.

### 2. The two lines are just small boxes

`padding:4` makes an empty box 8px high. The `body` is 79 × 8 and the `p` 119 × 8. Both fit inside a radius of 80px around their own center, so they only show the first color: two solid salmon bars.

### 3. `+*` moves the body, and 177 shapes html

`+*` means "an element that follows a sibling": here the `body`, which follows the `head`. Its margin is `58% 41% 177`. The percentages are taken from the 440px of the content of `html`: 255px at the top, 180px on each side. The `body` is 79px wide at y 235.

The bottom margin, `177`, does two things. The page has no doctype, so with a bottom margin of 0 quirks mode stretches the `body` down to 85px of height. With 177 it stays 8px high. And `html` grows from 348 to 448px: it becomes a square, so the circle of its gradient is round and centered on (200, 200), on the horizon. I checked it with a margin of 0: the sun is then a flat ellipse centered on y 150.

### 4. The paragraph is the upper line

The `p` is inside the `body` and keeps `margin:-24`. It sticks out 24px on each side (119px wide) and climbs 20px above the `body` box, to y 215.

### 5. The shadow is the sea

`box-shadow:0 55vh 0 50vw` copies the `body` box 165px lower and spreads it by 200px. Its top edge is at y 200, and it is wider than the canvas. It covers the lower half of the sun. A shadow is not painted under its own box, and the `p` is painted after it, so both lines stay visible.

## Golf notes

- One `background` for the sky, the sun and both lines.
- `margin:-24` is written once: it makes `html` 448px wide and stretches the `p` out of the `body`.
- `+*` inside `*{…}` reaches the `body` without writing `body`.
- `177` sets the height of two boxes at once.
- No space before `#6d597a`, no `</style>` and no closing braces.

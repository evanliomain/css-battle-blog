---
title: "An L that is never painted: three chevrons in 131 characters"
lang: en
ref: 2026-12-24
permalink: /2026/12/24/an-l-that-is-never-painted/
description: "How html and the body become two invisible bars, and how three shared shadows and one rotation turn them into three chevrons, in the December 24, 2026 CSS Battle target."
target: /assets/targets/2026-12-24.png
target_url: https://cssbattle.dev/play/FgOn6qX9z79aYG9yOBTI
colors: ["#e9c46a", "#2a9d8f", "#264653", "#f3e8d6"]
player: evanliomain
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:0-5-90 90;box-shadow:9ch 84q#e9c46a,7pc 42q#2a9d8f,4cm 0#264653}&{rotate:135deg;margin:82 2 47%283;background:#db85
---

The December 24 target shows three identical chevrons, yellow, teal and navy, stacked on a cream background. I draw them with no added tag. The margins turn `html` and the `body` into two bars that make an L. This L is never painted: three shadows copy it, one per color, and a rotation of 135° turns each copy into a V.

In **Wide view**, you can see the shadows before the rotation: most of them are outside the canvas.

{% include animations/2026-12-24.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and the body */
  margin: 0 -5 -90 90;       /* only the body keeps it: a bar of 30 × 120 */
  box-shadow:
    9ch 84q #e9c46a,         /* yellow, 72px and 79.37px */
    7pc 42q #2a9d8f,         /* teal, 112px and 39.69px */
    4cm 0 #264653;           /* navy, 151.18px and 0 */
}
& {                          /* html */
  rotate: 135deg;            /* turns the L into a V, shadows included */
  margin: 82 2 47% 283;      /* a bar of 115 × 30 */
  background: #db85;         /* brown at 33%: cream over white */
}
```

## How it works

### 1. html, a bar of 115 × 30

`&` outside any other rule targets `html`. It comes after `*` with the same weight, so its margin wins.

The canvas is 400 × 300. The page has no doctype, so it runs in quirks mode: `html` fills the height that its margins leave. A margin in % is always taken from the width, so `47%` is 188px. That leaves 400 − 283 − 2 = 115 wide and 300 − 82 − 188 = 30 high.

### 2. The body, a bar of 30 × 120

The `body` sits inside `html` and keeps the margin of `*`. With 90 on the left and −5 on the right, it is 115 − 90 + 5 = 30 wide. In quirks mode it also fills the height of `html`, and the −90 at the bottom makes it longer: 30 + 90 = 120.

The `body` goes 5px past the right side of `html`. So together, the two bars make an L with both arms 120 long and 30 thick.

Neither box has a color of its own, so nothing shows yet.

### 3. One list of shadows, three copies

The shadows are in the `*` rule: `html` and the `body` both cast them, with the same offsets. Each color draws two bars, and gives back the whole L.

A shadow is never painted under its own box. Here, each copy lands clear of the box that casts it, so nothing is cut.

I rendered each half alone: once rotated, `html` gives the right arms and the `body` gives the left arms.

### 4. rotate:135deg

`html` turns around its center, (340.5, 97). The `body` and all the shadows turn with it. The corner of the L, at the top right, goes to the bottom and becomes the tip of the V.

### 5. Three offsets, one column

Shadow offsets are counted before the rotation. After a turn of 135°, an offset (x, y) moves the copy by (x + y) × 0.707 to the left and (x − y) × 0.707 down.

| Shadow | x + y | x − y | Move left | Move down |
| --- | --- | --- | --- | --- |
| `9ch 84q` | 151.4 | −7.4 | 107.0 | −5.2 |
| `7pc 42q` | 151.7 | 72.3 | 107.3 | 51.1 |
| `4cm 0` | 151.2 | 151.2 | 106.9 | 106.9 |

The sums are nearly equal, so the three tips are within half a pixel of x = 200. The moves down are 56px apart, which is the step of the target.

### 6. The cream

`#db85` is short for `#ddbb8855`: a brown at 33% opacity. The background of `html` paints the whole canvas, and the rotation does not affect it. Over the white page, I measured `#f4e8d7`. The target is `#f3e8d6`: one level off in red and in blue, and the site scores it 100%.

## Golf notes

- No tag added: `html` and the `body` are the two bars.
- Each color is written once, for two shadows.
- `0-5-90 90`: a minus sign separates two values, no space needed.
- `47%283`: a `%` also ends a value, so 283 can touch it.
- `9ch`, `7pc` and `4cm` are each shorter than the same length in `px`.
- `#db85` is 5 characters, `#f3e8d6` is 7.
- The last rule is not closed.

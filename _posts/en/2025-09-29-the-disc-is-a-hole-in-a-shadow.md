---
title: "The disc is a hole in a shadow: a profile icon in 146 characters"
ref: 2025-09-29
permalink: /2025/09/29/the-disc-is-a-hole-in-a-shadow/
description: "How a var() fallback gives html three shadows and body only one, and how the hole in the shadow of body makes the disc of the September 29, 2025 CSS Battle target."
target: /assets/targets/2025-09-29.png
target_url: https://cssbattle.dev/play/H0AoZgbNjtdO6czvvcPU
colors: ["#f9fafd", "#a7c2f8", "#4f73d9"]
player: h_blierzt
chars: 146
score: 699.48
match: 100
code: |
  <stylE>*{border-radius:2in;margin:66%182 0;color:4F73D9;box-shadow:var(--s,0-62q 0 45q,0-9lh 0 3vw,#26E6)0 0 0 9in;*{margin:-194-62 70;--s:#F9FAFD
---

The September 29 target is a profile icon: a light blue disc on an off-white background, with a round blue head and blue shoulders cut by the edge of the disc. H_Bliertz draws it with shadows only, on two empty circles, html and body. The three shadows of html make the light blue, the head and the shoulders. The single shadow of body covers all the rest, and the disc is the hole it leaves.

Use **Teaching colors** to tell the four shadows apart.

{% include animations/2025-09-29.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                         /* html, head, style, body */
  border-radius: 2in;       /* 192px: html and body are circles */
  margin: 66%182 0;         /* html: 36 × 36px, at the bottom */
  color: 4F73D9;            /* no #: read as #4F73D9 */
  box-shadow:
    var(--s,                /* no --s on html: it gets all that follows */
      0-62q 0 45q,          /* the shoulders, in the text color */
      0-9lh 0 3vw,          /* the head, in the text color */
      #26E6)                /* blue, 40% opaque */
    0 0 0 9in;              /* 864px on each side: covers everything */
  * {                       /* head, style, body */
    margin: -194-62 70;     /* body: 160 × 160px, in the center */
    --s: #F9FAFD            /* body: one shadow, off-white */
```

## How it works

### 1. Two empty circles

The browser adds html, head and body. head and style are not displayed. `*` matches html and body, and the nested `*` only matches what is inside html, so body.

The page has no doctype, so it is in quirks mode: a margin without a unit is read in px, and html and body stretch to fill the height.

- html: a margin in % is a share of the width, even at the top. 66% of 400 is 264px. The width left is 400 − 2 × 182 = 36px, and the height left is 300 − 264 = 36px.
- body: its negative margins make it stick out of html. It is 36 + 2 × 62 = 160px wide and 36 + 194 − 70 = 160px high. Its top is at 264 − 194 = 70px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 182 to 218 | 264 to 300 | 36 × 36px |
| body | 120 to 280 | 70 to 230 | 160 × 160px |

`2in` is 192px, more than half of each box: both are circles. body has a radius of 80px, around the center of the canvas. Neither has a background.

### 2. One declaration, two shadow lists

html and body get the same `box-shadow`. It starts with `var(--s,…)`. The fallback of a `var()` is everything after its first comma, the other commas included.

html has no `--s`, so it gets the fallback: two full shadows, then the start of a third one, `#26E6`. The `0 0 0 9in` written after the parenthesis finishes it. body has `--s:#F9FAFD`, a color and nothing else. The same `0 0 0 9in` finishes its only shadow.

| | html | body |
| --- | --- | --- |
| 1 | `0 -58.58px 0 42.52px`, blue | `0 0 0 864px #F9FAFD` |
| 2 | `0 -162px 0 12px`, blue | |
| 3 | `0 0 0 864px #26E6` | |

The first shadow of a list is on top. The first two of html have no color, so they take the text color, `#4F73D9`.

### 3. The three shadows of html

- The light blue: `#26E6` is short for `#2266EE66`, a blue that is 40% opaque. Its spread of 864px covers the whole canvas. html is transparent and the canvas is white, so the blue mixes with white: it becomes `#a7c2f8`.
- The head: `9lh` is 162px in my Chrome, where a line is 18px high. The circle goes up by 162px, and `3vw` adds 12px on each side: 36 + 2 × 12 = 60px. The head goes from y = 90 to y = 150.
- The shoulders: up by 62Q, 58.58px, with 45Q, 42.52px, added on each side. That makes a shape of 121.04 × 121.04px, from y = 162.9 to y = 283.94.

### 4. The shadow of body cuts the disc

body is painted after html, so its shadow is on top of the three others. It is off-white and opaque, and it goes 864px past body on every side.

But a shadow is never painted under its own box, even when the box is transparent. body is a circle of 160px: its shadow has a round hole of 160px. Through this hole, I see the head, the top of the shoulders and the light blue. That is the disc.

Around the hole, the shadow hides everything: the light blue, the bottom of the shoulders, and the small circle of html, which stays empty for the same reason. With `--s:#0000`, a transparent shadow, 100,227 pixels change: the light blue fills the canvas, and the shoulders show down to y = 283.94, except under html.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The `var()` writes `box-shadow` once for two lists. With `box-shadow:0-62q 0 45q,0-9lh 0 3vw,0 0 0 9in#26E6` in the first rule and `box-shadow:0 0 0 9in#F9FAFD` in the nested one, the same picture takes 153 characters.
- `color:4F73D9` gives the color once for two shadows. With `#4F73D9` in each of them and no `color`, the same picture takes 147 characters.
- In quirks mode, `color` accepts a hex color without its `#`. With it, the same picture takes 147 characters. In `--s`, the `#` has to stay: without it (145 characters), the shadow of body is not valid, and 100,227 pixels change.
- `#26E6` is 5 characters. The opaque color it gives over white, `#A7C2F8`, is 7: the same picture takes 148 characters.
- `66%182` needs no space: after a `%`, a new number can start. With `264 182`, the same picture takes 147 characters.
- `9lh` is two characters shorter than `162px`, and `3vw` one shorter than `12px`. The same picture takes 148 and 147 characters.
- `62q` and `45q` are one character shorter than `59px` and `43px`, the nearest whole pixels. These two do not give quite the same picture: 241 and 258 pixels change, along the edge of the shoulders.
- `9in` is far more than needed, but it has to be big enough. With `2in`, the light blue stops at y = 72, just below the top of the disc, and 110 pixels change.
- `border-radius:2in` makes the head, the shoulders and the disc round. Without it (128 characters), they are squares and 8,489 pixels change.
- No space before a minus sign, after the `%` or after the parenthesis of the `var()`. With the five optional spaces, the same picture takes 151 characters.
- The capital E of `<stylE>` changes nothing: `<style>` has the same length and gives the same picture.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 156 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the disc, the head and the colors land in the right place, but the shoulders do not have quite the shape of the target. In my render, they are the top of a circle. In the target, they are wider at the top, with a short flat edge.

| | shoulders at y = 165 | at y = 180 | at y = 200 |
| --- | --- | --- | --- |
| target | x = 174 to 225 | 152 to 247 | 141 to 257 |
| my render | 182 to 217 | 157 to 242 | 144 to 255 |

The target image is a JPEG, so I only count a pixel as different when one of its channels moves by more than 32. With this rule, 630 pixels differ, and 462 of them are along the shoulders. I tried replacing the first shadow by a box of the same size, with its own corners. Of the radii I tried, 51px is the closest to the target: only 204 pixels are left. The animation draws the shoulders this way.

The page must have no doctype. With one, the margins without a unit are ignored, and 20,343 pixels change: the canvas is off-white everywhere. Adding `px` is not enough: html and body no longer fill the height, and the result is the same. The CSS Battle judge gives the official code a 100% match.

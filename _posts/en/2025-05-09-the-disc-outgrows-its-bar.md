---
title: "The disc outgrows its bar: two bars over a notched disc in 148 characters"
ref: 2025-05-09
permalink: /2025/05/09/the-disc-outgrows-its-bar/
description: "How one radial gradient, shared by html, body and two zoomed p, draws the disc, the stem and the two bars of the May 9, 2025 CSS Battle target."
target: /assets/targets/2025-05-09.png
target_url: https://cssbattle.dev/play/PYZPUGHRANBqQlBIxR26
colors: ["#4f77ff", "#ffffff"]
player: gunnar
chars: 148
score: 697.6
match: 100
code: |
  <p><p><style>&>*{margin:80 45%120;border:11q solid#4F77FF}p{zoom:5;margin:-6-12 8;height:4}*{background:radial-gradient(1q at 50%60%,#FFF 60px,#25fc
---

The May 9 target shows a white symbol on a bright blue background. Two horizontal bars sit at the top. A stem goes down from the second one, like a T. Below, a white disc has a notch in it, and the bottom of the stem stands in that notch without touching the disc. Gunnar Bittersmann gives the same radial gradient to every element. On html, it draws a disc. On body and on two p, the same white disc is larger than the box, so the box is all white.

Use **Teaching colors** to tell the boxes apart, and **Wide view** to see how large the disc of the first p gets.

{% include animations/2025-05-09.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                          /* two empty p: the two bars */
<style>
& > * {                         /* body (and head, not displayed) */
  margin: 80 45% 120;           /* 40 × 100px */
  border: 11q solid#4F77FF      /* 10px in my Chrome, the background color */
}
p {
  zoom: 5;                      /* everything below × 5, the gradient too */
  margin: -6 -12 8;             /* -30px, -60px, 40px */
  height: 4                     /* 20px */
}
* {
  background: radial-gradient(1q at 50% 60%,
    #FFF 60px,                  /* a white disc, radius 60px */
    #25fc                       /* blue, 80% opaque */
```

## How it works

### 1. A gradient that makes a disc

`1q` is the radius of the gradient: a quarter of a millimeter, 0.945px. A single length also makes it a circle.

White goes up to 60px, far past that radius. The blue has no position, so it should come at the end of the radius, at 0.945px. A color can't come before the previous one: the blue is pushed to 60px as well. White and blue meet at the same place, and the edge is sharp.

On html, the center is at 50% of 400px and 60% of 300px, so at (200, 180). The disc goes from x = 140 to x = 260, and from y = 120 to y = 240.

### 2. The blue is see-through

`#25fc` is the short form of `#2255ffcc`: the blue `#2255ff`, 80% opaque. Behind html there is only the white canvas. 80% of this blue and 20% of white give `rgb(78, 119, 255)` in my render. The target has `rgb(79, 119, 255)`.

### 3. body is the stem

Outside any other rule, `&` matches html, so `&>*` matches its children: head, which is not displayed, and body.

Margins of 45% on both sides leave 10% of the 400px: 40px. The page has no doctype, so it is in quirks mode, where body fills the height of the window, minus its margins: 300 − 80 − 120 = 100px.

The border takes 10px on each side. Inside, 20 × 80px are left. There, the center of the gradient is 10px from the sides and 48px from the top. The farthest corner is 49px away, less than 60px: this part is all white.

### 4. Its border is the notch

The border has the color of the background. On the disc, it draws a blue U around the stem: this is the notch, 40px wide, down to y = 180. Higher up, it is blue on blue and nobody sees it.

### 5. Two p, five times bigger

The `<style>` tag ends up in the second p and is not displayed, so both p are empty. `zoom:5` multiplies their lengths by five:

| | written | with the zoom |
| --- | --- | --- |
| height | 4 | 20px |
| top margin | -6 | -30px |
| side margins | -12 | -60px |
| bottom margin | 8 | 40px |

The inside of body is 20px wide. With 60px more on each side, a p is 20 + 2 × 60 = 140px wide.

The first p starts 30px above the inside of body: 90 − 30 = 60. Between the two p, the margins of 40px and -30px collapse. One is positive and the other negative, so they add up: 10px are left.

| | x | y | size |
| --- | --- | --- | --- |
| body | 180 to 220 | 80 to 180 | 40 × 100px |
| inside of body | 190 to 210 | 90 to 170 | 20 × 80px |
| first p | 130 to 270 | 60 to 80 | 140 × 20px |
| second p | 130 to 270 | 90 to 110 | 140 × 20px |

The second p is painted over body. It covers the top of the stem and of its border.

### 6. The zoom also makes the disc bigger

A bar is 140px wide, so its ends are 70px away from the center of the gradient. With a disc of 60px, they would be blue.

But the zoom also applies to the `60px` of the gradient. On a p, the disc has a radius of 5 × 60 = 300px. I checked it on a much taller p: the disc is 600px wide. The bar is far inside it, so it is all white.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient is enough for all the boxes. With the gradient on html only, a `#FFF` background for the others, and `margin:-30-60 40;height:20` in place of the zoom, the same picture takes 162 characters.
- The zoom is there for the gradient. Without it, `margin:-30-60 40;height:20` puts the bars in the same place, in 144 characters. But the ends of the bars turn blue, and 816 pixels change.
- `#25fc` is two characters shorter than `#4F77FF`. With `#4F77FF` in the gradient (150 characters), 81,566 pixels change, by a single level of red out of 255.
- `1q` does two jobs: it makes a circle, and it sets a radius shorter than 60px. With `circle` and a `0` after the blue, the same picture takes 154 characters. With nothing before `at` (145 characters), white fades slowly to blue, and 102,981 pixels change.
- The blue needs no position. With `60px` written after it too, the same picture takes 153 characters.
- `at 50%60%` moves the disc down. Without it (138 characters), the disc is centered at y = 150, and 5,448 pixels change.
- `11q` is one character shorter than `10px`, and `45%` one shorter than ` 180`, with the space it needs. Each of these gives the same picture in 149 characters.
- `&>*` is one character shorter than `body`. With `body`, the same picture takes 149 characters.
- The two `<p>` are never closed. With only one (145 characters), one bar is missing, and 2,400 pixels change.
- The third value of `margin:-6-12 8` makes the gap. Without it (146 characters), the two bars overlap, and 3,800 pixels change.
- No space where CSS can do without: after a `%`, or before a minus sign. With a space in `45% 120`, `50% 60%` and `-6 -12`, the same picture takes 151 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 161 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 158 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 176 pixels on the edge of the disc differ from the target, all less than 1px away from the curve. The blue painted by html is also one level of red away: 78 instead of 79, on 81,501 more pixels. The straight edges are at the same place.

The page must have no doctype. With one, the margins and the height without a unit are ignored, html is only 116px high and its gradient repeats down the canvas: 46,165 pixels change. Adding `px` is not enough: 8,288 pixels still change. The CSS Battle judge gives the official code a 100% match.

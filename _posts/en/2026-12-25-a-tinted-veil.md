---
title: "A tinted veil: a wheel of eight sectors in 136 characters"
lang: en
ref: 2026-12-25
permalink: /2026/12/25/a-tinted-veil/
description: "How two gradients on one background draw the December 25, 2026 CSS Battle target, and how an almost transparent ring makes two color codes shorter."
target: /assets/targets/2026-12-25.png
target_url: https://cssbattle.dev/play/Mfl2Jt5uhqkoqAjhU99x
colors: ["#2b3a67", "#e94f37", "#dce8e4"]
player: beo
chars: 136
score: 709.43
match: 100
code: |
  <style>*{background:radial-gradient(1q,#2B3A67,5vw,#DCE8E4 0 53q,#6602 0 15ex,#DCE8E4),repeating-conic-gradient(#237,45deg,#fd4c3f 0 25%
---

The December 25 target is a wheel: eight sectors, navy and red in turn, around a light hub with a navy disc in the middle. Beo draws it with one `background` and no box to place. A conic gradient makes the sectors, and a radial gradient on top cuts them into a ring. That ring is not fully transparent: it is a light olive veil, and it lets the navy of the sectors be written with a shorter code.

Keep **Teaching colors** on to see where the veil is: in its real color, it hardly shows.

{% include animations/2026-12-25.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and the body */
  background:
    radial-gradient(
      1q,                    /* a tiny size: 0.94px */
      #2B3A67, 5vw,          /* navy disc, up to 20px */
      #DCE8E4 0 53q,         /* light hub, up to 50.1px */
      #6602 0 15ex,          /* the veil, up to about 110px */
      #DCE8E4                /* light again, all around */
    ),
    repeating-conic-gradient(
      #237, 45deg,           /* navy sector */
      #fd4c3f 0 25%          /* red sector, up to 90° */
    );
}
```

## How it works

### 1. Eight sectors from one quarter turn

A conic gradient turns around the center, clockwise from the top. Here `#237` comes first, and `#fd4c3f 0 25%` ends at 25% of a turn, 90°. The gradient is a repeating one, so this quarter is painted four times: eight sectors.

`45deg` stands alone between two commas. It is not a color stop but a color hint: it says where the middle of the blend between its two neighbors is. The next stop asks for position `0`, before the hint, so the browser moves it up to 45°. The hint and the stop are then at the same place, there is no room left for a blend, and the edge is sharp. I checked: with `#237 0 45deg`, the picture is the same.

### 2. A radial gradient cuts the wheel

The first background in the list is painted on top. The radial gradient has four zones, from the center out:

| Color | Ends at | In px |
| --- | --- | --- |
| `#2B3A67` | `5vw` | 20 |
| `#DCE8E4` | `53q` | 50.1 |
| `#6602` | `15ex` | about 110 |
| `#DCE8E4` | no end | all the rest |

`5vw` is a hint too, like `45deg`. The `0` of the other stops means "right where the last one ended".

`1q` is the size of the gradient, 0.94px. A last color without a position goes at 100% of that size, so before all the others. The browser moves it up to `15ex`, and the edge there is sharp too. Without `1q,`, that last color would only be reached at the corners of the canvas, after a long fade.

### 3. The veil

`#6602` is short for `#66660022`: an olive at 13% opacity (34 out of 255). The conic gradient shows through it, but each color moves a little:

| Under the veil | Seen on screen |
| --- | --- |
| `#237`, or `34 51 119` | `#2b3a67`, or `43 58 103` |
| `#fd4c3f`, or `253 76 63` | `#e94f37`, or `233 79 55` |

For the navy red channel: 34 × 87% + 102 × 13% = 43. The two results are the colors of the target. My render is at most one step away from them.

The veil costs nothing: a fully transparent `#0000` is 5 characters as well. The gain is on the navy: `#237` takes 4 characters, `#2B3A67` takes 7.

### 4. Twice the same wheel

`*` targets `html` and the `body`. `html` is 400 × 300. The page has no doctype, so it is in quirks mode, and the `body` fills `html` minus its default margins of 8px: 384 × 284, at (8, 8). Its center is still (200, 150). Both gradients are centered by default, so the `body` paints the same wheel exactly over the first one.

## Golf notes

- No size, no margin, no position: a gradient is centered on its own.
- `#2B3A67,5vw` instead of `#2B3A67 5vw`: same length, same picture. On the conic, `#237,45deg` saves 2 characters over `#237 0 45deg`.
- `#6602` colors the ring for the price of `#0000`, and saves 3 characters on `#237`.
- `53q` is 50.08px in 3 characters.
- `15ex` is one character shorter than `110px`.
- No closing parenthesis, no closing brace, no `</style>`.

## If you try it at home

`ex` depends on the font. In my local Chrome (version 159), the default font is Times, and `15ex` is 107.7px: the wheel comes out 2.3px too small all around. The site gives this code a 100% match, so its `15ex` has to be very close to 110px. With `110px` instead of `15ex` (137 characters), the wheel has the right size in my Chrome. The animation above uses 110px.

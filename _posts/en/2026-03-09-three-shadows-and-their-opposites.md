---
title: "Three shadows and their opposites: six bars in 144 characters"
ref: 2026-03-09
permalink: /2026/03/09/three-shadows-and-their-opposites/
description: "How html and body share one list of three shadows, and how a half turn makes six bars out of it: the March 9, 2026 CSS Battle target."
target: /assets/targets/2026-03-09.png
target_url: https://cssbattle.dev/play/ytYvY6ShJQPaExLAxD9N
colors: ["#ebe77e", "#de817e", "#7e6293"]
player: levito
chars: 144
score: 701.39
match: 100
code: |
  <style>*{margin:50 185;border-radius:0 0 1in 1in;box-shadow:-122q 0,79q 0,164q 0;color:DE817E;*{margin:0;scale:-1;color:#539B;background:#EBE77E
---

The March 9 target shows two groups of three vertical bars on light yellow. The pink ones are round at the bottom, the purple ones are round at the top. Veit Lehmann writes one list of three shadows and gives it to html and to body, which have the same box. A half turn then sends the shadows of body to the other side. The two boxes stay in the middle, and nothing shows there.

Use **Teaching colors** to tell the shadows of html from those of body.

{% include animations/2026-03-09.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                      /* html and body */
  margin: 50 185;                        /* html: a box of 30 × 200px */
  border-radius: 0 0 1in 1in;            /* round at the bottom */
  box-shadow: -122q 0, 79q 0, 164q 0;    /* three copies: one on the left, two on the right */
  color: DE817E;                         /* pink, for the shadows of html */
  * {                                    /* body, but not html */
    margin: 0;                           /* the same box as html */
    scale: -1;                           /* a half turn */
    color: #539B;                        /* a translucent purple, for the shadows of body */
    background: #EBE77E                  /* yellow, for the canvas */
```

## How it works

When I say that a pixel changes, one of its channels moves by more than 8 levels out of 255, compared with my render of the official code.

### 1. The same box twice

CSS Battle pages have no doctype, so they are in quirks mode. There, `margin:50 185` works without a unit, and html fills the height of the page.

- Width: 400 − 2 × 185 = 30px.
- Height: 300 − 2 × 50 = 200px.

The box of html goes from (185, 50) to (215, 250). Its center is the center of the canvas, (200, 150).

body is inside html. The nested `*` sets its margins to 0. In quirks mode, body takes the height of html too, so it has exactly the same box.

### 2. A half circle at the bottom

`border-radius:0 0 1in 1in` goes clockwise from the top left: 0 for the two top corners, `1in` for the two bottom ones. `1in` is 96px, much too large for a box 30px wide. Side by side, the two radii take 192px.

In this case, the browser reduces all the radii by the same factor, here 30/192. They become 96 × 30 ÷ 192 = 15px, half of the width. The bottom of the box is a half circle.

### 3. Three shadows on html

A shadow has the shape of its box, round corners included. With no blur and no spread, it is an exact copy. `1q` is a quarter of a millimeter, 0.945px.

| | In px | On html | On body, after the half turn |
| --- | --- | --- | --- |
| `-122q` | −115.3 | x = 69.7 to 99.7 | x = 300.3 to 330.3 |
| `79q` | 74.6 | x = 259.6 to 289.6 | x = 110.4 to 140.4 |
| `164q` | 155 | x = 340 to 370 | x = 30 to 60 |

The shadows have no color in the code. In this case, a shadow takes the `color` of its element. On html, it is the pink `DE817E`.

### 4. A half turn

body gets the same list, with another `color`. Without the `scale`, its shadows would land exactly on those of html: only three bars would be left, with a mix of the two colors, `#794791`.

`scale:-1` flips body from left to right and from top to bottom. That is a half turn around its center. The shadows turn with the box:

- What was on the right goes to the left, and the other way around. `-122q` acts like `122q`, `79q` like `-79q`, and `164q` like `-164q`.
- The round end goes to the top.

The center of body is the center of the canvas, so the box itself stays in place. The purple bars fall next to the pink ones, about 40px from one bar to the next in each group. No bar touches another one, so the order in which they are painted doesn't matter.

### 5. A purple with some yellow in it

`#539B` has four digits, and the last one is the opacity. It is the short way to write `#553399BB`: a purple at 73.3%. The yellow of the canvas shows through it, and the mix gives `#7d6392`. The purple of the target is `#7e6293`, one level away on each channel.

### 6. Nothing in the middle

Only body has a background. html has none, so the one of body goes to the whole canvas, and body no longer paints it in its own box. The box of html is empty too. In the middle, you only see the canvas.

To check it, I gave a yellow background to html and a red one to body. The canvas is then yellow, and a red bar appears in the middle. It is round at the top: it is the box of body, after its half turn.

## Golf notes

- `box-shadow:-122q 0,79q 0,164q 0` takes 31 characters, and it is written once for six bars. Without the half turn, body needs its own corners and its own shadows: with `border-radius:1in 1in 0 0;box-shadow:122q 0,-79q 0,-164q 0` instead of `scale:-1`, the same picture takes 194 characters.
- The shadows without a color are what makes the sharing possible. body only has to change `color`.
- `scale:-1` is the short way to write a half turn. With `rotate:180deg` or `rotate:.5turn`, the same picture takes 149 characters. Without `scale:-1;` (135 characters), 36,263 pixels change.
- `margin:0;` is needed. Without it (135 characters), body keeps the margins of 185px inside a box of 30px. It is 0px wide, and so are its shadows: the purple bars are gone, and 18,136 pixels change.
- `1in` is a radius that is too large on purpose. With the exact value, `15px 15px`, the same picture takes 146 characters. With a single `1in` for the four corners (136 characters), the bars are round at both ends, and 771 pixels change.
- The shadows are in `q` because it is one character shorter than `px`. With `-115px 0,75px 0,155px 0`, the code takes 147 characters.
- `#539B` replaces an opaque color. With `color:7D6392`, the same picture takes 145 characters.
- `#539B` needs its `#`. Without it (143 characters), Chrome reads the color as `#00539b`: the purple bars are blue, and 18,134 pixels change. `DE817E` has six digits, and quirks mode accepts it without the `#`. With the `#`, the same picture takes 145 characters.
- `background` needs its `#` too. With `background:EBE77E` (143 characters), the declaration is dropped and the canvas is white. `background-color:EBE77E` works, but the code then takes 149 characters.
- `*{` inside `*{` reaches body without its name. With `body{`, the same picture takes 147 characters.
- The end of the code closes everything. With `}}</style>`, the same picture takes 154 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,712 pixels are more than 8 levels away from the target. They are all on the edges of the bars. Some shadows don't fall on whole pixels: 69.7 instead of 70, for example. With `-115px 0,75px 0,155px 0`, 213 of them are left, all on the round ends. The purple bars are also one level away from the target on each channel, too little to see. The CSS Battle judge gives the official code a 100% match.

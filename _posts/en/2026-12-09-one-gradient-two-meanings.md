---
title: "One gradient, two meanings: nine quarter discs in 215 characters"
lang: en
ref: 2026-12-09
permalink: /2026/12/09/one-gradient-two-meanings/
description: "How one radial gradient, written once with an empty variable, draws both the orange disc and the nine quarter discs of the December 9, 2026 CSS Battle target."
target: /assets/targets/2026-12-09.png
target_url: https://cssbattle.dev/play/OqTtnB4HnzJQqI19AMe5
colors: ["#f7ec7d", "#aa445f", "#e38f66", "#62306d"]
player: gabriele19
chars: 215
score: 651.54
match: 100
code: |
  <p><h2><h1><h3><h4><h3><h1><h2><h1><style>h2,h3{--a:at 98%0,#F7EC7D}h3,h4{scale:-1}*{padding:15;*{margin:45 95;*{margin:10;--a:at 2%0,#AA445F;float:left}background:radial-gradient(var(--a,)31q,#E38F66 0 393%,#62306D
---

The December 9 target is a big orange disc on purple. On the disc, a 3 × 3 grid of small quarter discs, pink and yellow, each one turned its own way. Gabriele writes a single `radial-gradient`, once, and uses it on the `body` and on nine empty tags. An empty variable decides what its `31q` means: in the `body` it is the size of a circle, in the tiles it is where the pink ends.

Use **Teaching colors** to see which part of each tile is its own orange background.

{% include animations/2026-12-09.html lang=page.lang %}

## The code, spaced out

```css
<p><h2><h1><h3><h4><h3><h1><h2><h1>  <!-- nine empty siblings in the body -->
<style>
h2, h3 { --a: at 98%0, #F7EC7D }     /* yellow, centered on the top right corner */
h3, h4 { scale: -1 }                 /* half turn: the middle row */
* {
  padding: 15;                       /* everyone: tiles of 30 × 30 */
  * {                                /* elements inside another one: the body, the tiles */
    margin: 45 95;                   /* body: 110..290 × 60..240 */
    * {                              /* the tiles */
      margin: 10;                    /* 50 × 50 with the margins */
      --a: at 2%0, #AA445F;          /* pink, centered on the top left corner */
      float: left;                   /* three per row */
    }
    background: radial-gradient(var(--a,) 31q, #E38F66 0 393%, #62306D
```

## How it works

### 1. Nine empty tags, side by side

The code has no doctype, so the page runs in quirks mode: lengths can be plain numbers. It starts with `<p>`, then eight headings. A heading start tag closes an open `<p>`, and it also closes a heading that is still open. So nothing gets nested: the `body` gets nine children, in this order: `p`, `h2`, `h1`, `h3`, `h4`, `h3`, `h1`, `h2`, `h1`. They are all empty.

### 2. The boxes

The first `*` gives every element a 15 padding. The nested `*` means `* *`: any element inside another one, so the `body` and the tiles. The innermost `*` means `* * *`: only the tiles (the `style` element sits there too, but it is not displayed).

In quirks mode, `html` fills the 400 × 300 frame and the `body` fills `html` minus its margins. I measured it in my Chrome: with the 15 padding of `html` and its own 45 95 margin, the `body` goes from x = 110 to 290 and y = 60 to 240. That is 180 × 180, and its content box, inside its own 15 padding, is 150 × 150, from 125 to 275 and from 75 to 225.

### 3. Three floats per row

The tiles also match `* *`, so they get `margin:45 95` too. But `* * *` comes later in the code, with the same specificity, and its `margin:10` wins. An empty tile with a 15 padding is 30 × 30, and it takes 50 × 50 with its margins. `float:left` lines the tiles up from left to right, and 3 × 50 = 150 is exactly the width of the body's content box. So there are three per row, at x = 135, 185, 235 and y = 85, 135, 185, which is the grid of the target.

### 4. The disc is the body's background

The `background` line comes after the nested rule, so it belongs to `* *`: the `body` and the tiles. The `body` has no `--a`. `var(--a,)` has an empty fallback, so it turns into nothing, and the `body` gets:

`radial-gradient(31q, #E38F66 0 393%, #62306D)`

Here `31q` is the size: a circle with a radius of 31q = 29.29px (1q = 0.945px). The percentages of the color stops are measured on that radius. The orange runs from 0 to 393%, which is 393% × 29.29 = 115.1px. The purple has no position: it would be at 100%, but a stop cannot go back, so it starts right at 115.1px, with a sharp edge.

`html` has no background of its own. So the body's background moves to the whole canvas, and it is placed on the `html` box, not on the `body`. I checked it by moving the `body` off center: the disc stays centered at (200, 150). Its radius of 115.1 gives the 230px wide disc of the target.

### 5. The same gradient in the tiles

In the tiles, `--a` is `at 2%0,#AA445F`. The gradient becomes:

`radial-gradient(at 2%0, #AA445F 31q, #E38F66 0 393%, #62306D)`

Now `31q` follows a color, so it is not a size any more: it is where the pink stops. The center is at 2% of the width, on the top edge: (0.6, 0) in a 30 × 30 tile. With no size given, my Chrome draws a circle around that point. I checked it on a large box: a stop at 100px goes 100px across and 101px down. So each tile shows a pink quarter disc with a 29.29 radius in its top left corner. The orange comes after, with a sharp edge, and fills the rest of the tile, so the tile blends into the big disc behind it.

### 6. Yellow for h2 and h3

`h2,h3{--a:at 98%0,#F7EC7D}` uses tag names, so it is more specific than the `*` rules, and its `--a` wins on those tags. Their center moves to 98% of the width, (29.4, 0), near the top right corner, and the color is yellow. In the first and last rows, that gives pink, yellow, pink, with the round side of each quarter facing the bottom.

### 7. A half turn for the middle row

The middle row is `h3`, `h4`, `h3`. `h3,h4{scale:-1}` flips them both ways, which is the same as a half turn around their center. The yellow quarters of the two `h3` end up at the bottom left, and the pink one of the `h4` at the bottom right. The nine quarters now face the way they do in the target.

## Golf notes

- One gradient for two jobs: `var(--a,)` is empty in the `body` and adds a position and a color in the tiles. That changes `31q` from a size into a color stop.
- `393%` is measured on the 31q radius: 115.1px with 4 characters, one less than `115px`.
- The last stop `#62306D` has no position: it starts where the orange stops.
- Nine different tags, chosen only to be styled in groups: `h2,h3` for the color, `h3,h4` for the turn. Headings close each other and the `<p>`, so nothing is nested.
- `scale:-1` is a half turn in 8 characters.
- `at 2%0` is as long as `at 0 0`, and `at 98%0` is one character shorter than `at 100%0`. No space is needed after `%`.
- The body's padding comes from the same `*` rule as the tiles' padding.
- The rules and the gradient are not closed.

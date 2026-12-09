---
title: "One border-image, two boxes: an equals sign in 113 characters"
lang: en
ref: 2026-12-08
permalink: /2026/12/08/one-border-image-two-boxes/
description: "How one plain border-image on html and the body, plus two box shadows, draws the December 8, 2026 CSS Battle target: two purple blocks around a teal equals sign."
target: /assets/targets/2026-12-08.png
target_url: https://cssbattle.dev/play/lNl7QoH5MMY4Q3hWlOAV
colors: ["#6dbab7", "#6159c6"]
player: emohdaziz
chars: 113
score: 736.25
match: 100
code: |
  <style>*{border-image:image(#6DBAB7)1/34%5ch/5q 0;*{color:6159C6;margin:125 160;box-shadow:116q 0,-116q 0;font:0'
---

The December 8 target is teal, with a white band across the middle. In the band, two purple blocks sit on each side of a teal equals sign. Mohamed Ali draws it with one `border-image` that lands on two boxes: on `html` it paints the teal frame around the band, on the `body` it paints the two bars of the equals sign. Two shadows of the `body` give the purple blocks.

Use **Teaching colors** to tell what `html`, the `body` and the shadows paint.

{% include animations/2026-12-08.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                  /* html, head, style and body */
  border-image: image(#6DBAB7) 1     /* one teal color, slice 1, no fill */
                / 34% 5ch            /* widths: 34% top and bottom, 5ch sides */
                / 5q 0;              /* outset: 4.72px top and bottom */
  * {                                /* every element inside another: the body */
    color: 6159C6;                   /* purple, used by the shadows */
    margin: 125 160;                 /* body: 80 × 50 in the middle */
    box-shadow: 116q 0, -116q 0;     /* two copies, 109.6px left and right */
    font: 0'                         /* ch = 0 on the body */
```

## How it works

### 1. Two boxes

The page has no doctype, so it runs in quirks mode: a length can be a plain number, and a color can lack its `#`. The first `*` matches every element. The nested `*` means `* *`: an element inside another one. That is the `head`, the `style` and the `body`, but not `html`. The `head` is not displayed, so the nested rule only shows on the `body`.

In quirks mode, `html` fills the 400 × 300 frame and the `body` fills `html` minus its margins. I measured it in my Chrome: the `body` is 80 × 50, from x = 160 to 240 and y = 125 to 175.

### 2. A frame with no border

`image(#6DBAB7)` is an image of one color. The slice `1` has no `fill` keyword, so only the edges of the image are painted, and the middle stays empty. There is no `border` in the code, and my Chrome paints the `border-image` anyway: its widths come after the first `/`.

On `html`, `34%` of the height is the top and bottom width, and `5ch` the side width. With the default font (Times 16px), `1ch` is 8px, so the sides are 40. Without the outset, the frame would leave a white window from x = 40 to 360 and y = 102 to 198.

### 3. The same widths on the body

The `body` gets the same `border-image`. Its `34%` is computed on its own height: 17 out of 50, so two bars at the top and bottom of the `body`. Those are the two bars of the equals sign. But `5ch` would give the `body` sides of 40 too, and at 80 wide it would be a solid teal block.

That is what `font:0'` is for. It is in the nested rule, so it only hits the `body`. There, `1ch` is 0, and the sides are gone. `html` keeps its 40.

### 4. One outset for two positions

`/5q 0` is the outset: the `border-image` area grows by 5q = 4.72px at the top and bottom. The `34%` is computed on that bigger area. A top band ends at 0.34 × (H + 2 × 4.72) − 4.72, which is 0.34 × H − 1.51, for both boxes:

- `html`: from 102 to 100.49 (and 198 to 199.51 at the bottom);
- `body`: bars from 125..142 to 120.28..140.49, and from 158..175 to 159.51..179.72.

My Chrome draws these `border-image` edges on whole pixels: the white band is 100 to 200, and the bars are 120..140 and 160..180, as in the target.

### 5. The purple blocks are shadows

`color:6159C6` sets the body's text color. A shadow with no color takes it. `116q` is 109.6px, so the two shadows are copies of the 80 × 50 `body`, from x = 50.4 to 130.4 and from 269.6 to 349.6. A shadow is never painted under its own box, so the bars stay as they are. The vertical edges of the blocks are 0.4px off the pixel grid, and the site reports a 100% match.

## Golf notes

- `image(#6DBAB7)` is the shortest way to get a plain color image for `border-image`.
- One `border-image` on `*` paints two boxes. Widths in `%` scale with each box, and `ch` can be turned off on one box with `font:0`.
- `font:0` alone is not a valid shorthand: the `'` opens a font family string that the end of the code closes.
- `box-shadow` needs a unit, even in quirks mode: `116q` (109.6px) is one character shorter than `110px`.
- `color:6159C6` with no `#` works in quirks mode, and the shadows reuse it.
- The rules are not closed.

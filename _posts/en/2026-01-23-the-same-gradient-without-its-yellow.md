---
title: "The same gradient without its yellow: a bitten disc in 111 characters"
ref: 2026-01-23
permalink: /2026/01/23/the-same-gradient-without-its-yellow/
description: "How one radial gradient, drawn with two fonts, makes a ring and the bite in its yellow center in the January 23, 2026 CSS Battle target."
target: /assets/targets/2026-01-23.png
target_url: https://cssbattle.dev/play/jlB7i2EIFoWvji8scttj
colors: ["#d6adad", "#401c1d", "#f4da64"]
player: emohdaziz
chars: 111
score: 738.87
match: 100
code: |
  <style>*{*{--x:0 60Q;font:0/7Q""}background:radial-gradient(1Q,#f4da64,5ch,#401c1d 0 5.56lh,#0000)var(--x,#9336
---

The January 23 target shows a large, very dark brown disc on a dusty pink background. In its center there is a yellow disc, with a round brown bite at the bottom. Mohamed Ali writes a single radial gradient, and html and body both draw it. On html, it gives the yellow disc and the brown around it. On body, the font has a size of 0: the yellow disappears, the brown disc shrinks, and it makes the bite.

The bite is brown on brown. With **Teaching colors**, the gradient of body is green, so you can see all of it.

{% include animations/2026-01-23.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  * {                        /* body only */
    --x: 0 60Q;              /* a position: 56.7px lower */
    font: 0 / 7Q ""          /* size 0, line height 6.61px */
  }
  background:
    radial-gradient(
      1Q,                    /* a circle */
      #f4da64,               /* yellow */
      5ch,                   /* a hint: yellow up to here */
      #401c1d 0 5.56lh,      /* brown, from 5ch to 5.56lh */
      #0000                  /* then transparent */
    )
    var(--x, #9336           /* body: the position, html: the pink */
```

## How it works

### 1. Two rules for two boxes

The page only holds html, head, body and `<style>`. Head and `<style>` are not displayed, so html and body are the only boxes.

The outer `*` matches both: they get the same `background`. The nested `*` matches everything inside another element, so body but not html. Only body gets `--x` and the `font`.

### 2. One variable, two meanings

The background ends with `var(--x,#9336`: the value of `--x`, or `#9336` if there isn't one.

- On html, `--x` is not set. The fallback is a color, so it becomes the background color.
- On body, `--x` is `0 60Q`. It is a position, so it moves the gradient. There is no color left, and body stays transparent around its disc.

`#9336` has four digits: the last one is the opacity. It is the dark red `#933` at 40%. Over the white page, my Chrome paints `#d6adad`. This is the pink.

### 3. Yellow, then brown, with a sharp edge

`5ch` stands alone between two colors. It is not a color stop but a hint: it says where the middle of the blend should be.

The brown starts at `0`. This is smaller than the 5ch before it, so the browser raises it to 5ch. The hint and the brown are now at the same place, and no room is left for the blend. The yellow stays plain up to 5ch, then the brown starts at once. With `#f4da64 5ch`, a normal color stop, no pixel changes.

The brown stops at 5.56lh. `#0000`, transparent, has no position, so it goes to the end of the gradient. That is 1Q from the center, or 0.945px. It is again too small, and it is raised to 5.56lh: another sharp edge.

### 4. On html, the default font

`ch` and `lh` depend on the font of the element. html has the default one, Times at 16px in my Chrome.

- 1ch is the width of a zero: 8px. The yellow has a radius of 5 × 8 = 40px.
- 1lh is the height of a line: 18px. The brown goes up to 5.56 × 18 = 100.08px.

The background of html covers the whole canvas, and the gradient is in its center, at (200, 150).

### 5. On body, a font of size 0

`font:0/7Q""` sets a size of 0, a line height of 7Q, and a font family with an empty name. Chrome accepts it.

- 1ch is now 0px, and so is 5ch. The yellow has no room left.
- 1lh is 7Q, or 6.61px. The brown goes up to 5.56 × 6.61 = 36.77px.

So the same gradient gives a plain brown disc.

### 6. 60Q lower

body has the default margin of 8px. There is no doctype, so it fills the height of html: its box is 384 × 284px, at (8, 8). Its center is also (200, 150).

The position `0 60Q` moves the gradient down by 60Q, or 56.69px. The disc is now centered on (200, 206.69), and its top is at y = 169.92.

A background repeats, so there is another copy 284px higher. Its disc would be centered on y = -77.31. This is above the box of body, so it is never painted.

### 7. What you see

body is painted over html. Its disc covers the bottom of the yellow one. Everywhere else, it lies on the ring, which has the same brown, so it can't be seen.

| Shape | On the target |
| --- | --- |
| Brown disc | center (200, 150), from x = 100 to 300 and from y = 50 to 250 |
| Yellow disc | center (200, 150), from x = 160 to 240, top at y = 110 |
| Bite | top at y = 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient for two boxes. With a `background` for html and another for body, `radial-gradient(1Q,#401c1d 38.9q,#0000)0 60Q`, the same picture takes 137 characters. With the two gradients in a single `background` on html, it takes 124.
- The nested rule comes first, so nothing has to be closed after the `background`. With `*{--x:0 60Q;font:0/7Q""` at the end, as a rule of its own, the same picture takes 112 characters.
- The fallback of `var()` holds the pink of html. With `#9336` alone in its place (103 characters), body gets the pink too and its disc stays in the middle: 108,526 pixels change.
- The `font` is what makes the two discs different. Without it (99 characters), body draws the yellow disc and its ring a second time, 60Q lower, and 20,312 pixels change.
- The `""` is needed. A `font` without a family is not valid: with `font:0/7Q` (109 characters), I get the same 20,312 pixels.
- `font` sets two things at once. With `line-height:7Q;font-size:0`, the same picture takes 126 characters.
- `5ch` has to drop to zero on body. With `40px` (112 characters), body draws a yellow disc instead of a brown one, and 4,908 pixels change.
- `5.56lh` has to shrink too. With `25vw`, which is 100px for both boxes (109 characters), the large brown disc of body hides all the yellow, and 15,596 pixels change.
- The `0` after the brown makes the sharp edge. Without it (109 characters), the yellow fades into the brown, and 27,088 pixels change.
- `1Q` does two jobs: a single length makes a circle, and it is so small that `#0000` needs no position. Without it, and with `#0000 0` (110 characters), the discs become ovals, and 8,694 pixels change. With `circle` and `#0000 0`, the same picture takes 117 characters.
- `60Q` is one character shorter than `57px`.
- `#9336` is two characters shorter than `#d6adad`, for the same pixels.
- With `body` in place of the nested `*`, the same picture takes 114 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 121 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the pink is `#d6adad` and the one of the target is `#d5acad`: one unit apart in red and in green. You can't see it.

Beyond that, 499 pixels differ from the target by more than 8 in one channel. They are all on the edges of the discs: 344 around the brown one, 89 around the yellow one, and 66 on the bite. The bite is also a little different: on the target, it belongs to a larger circle. With a brown disc of 40px in radius, 60px below the center, only 28 of these 66 pixels are left.

With a doctype, body has a height of 0 and html is only 8px high. The gradient repeats every 8px, and the discs turn into vertical bars. The CSS Battle judge gives the official code a 100% match.

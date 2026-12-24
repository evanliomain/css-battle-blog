---
title: "A hole on html, none on body: an oval ring and two blocks in 125 characters"
ref: 2025-07-18
permalink: /2025/07/18/a-hole-on-html-none-on-body/
description: "How one border-image, shared by html and body, draws the oval ring and the two burgundy blocks of the July 18, 2025 CSS Battle target."
target: /assets/targets/2025-07-18.png
target_url: https://cssbattle.dev/play/yrokcicvRyxbayAtEl7n
colors: ["#f28bbb", "#af3f7e", "#680038"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>*{border-image:radial-gradient(7%40q,#F28BBB 4cm,#E7B8 0 629%,#F28BBB)148 24/117q 27q;background:#680038;padding:9%38%
---

The July 18 target is pink, with a tall purple oval ring. The canvas cuts the ring at the top and at the bottom. Two burgundy rectangles start at its outer edges and stop before the center, with a gap of 80px between them. Ilya Streltsyn gives the same `border-image` to html and to body. On html, it draws the ring and leaves a hole, where the burgundy background shows. On body, it leaves no hole: it is a plain pink block, and it cuts the burgundy bar in two.

Use **Teaching colors** to see body in green, and **Wide view** to see how far the ring goes past the canvas.

{% include animations/2025-07-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  border-image:
    radial-gradient(
      7%40q,                    /* an ellipse: 28 × 37.8px on html */
      #F28BBB 4cm,              /* pink, up to 151.2px sideways */
      #E7B8 0 629%,             /* see-through pink, up to 176.1px on html */
      #F28BBB)                  /* pink again */
    148 24                      /* where the picture is cut */
    /117q 27q;                  /* size of the pieces: 110.6 and 25.5px */
  background: #680038;          /* burgundy: the bar, and under the ring */
  padding: 9%38%                /* on html: 36px and 152px */
```

## How it works

### 1. Two boxes, one rule

`*` matches html and body. The head and the style are not displayed. The page has no doctype, so it is in quirks mode: html fills the window, 400 × 300px, and body fills what html leaves.

The padding of html is 9% and 38% of 400px: 36px at the top and at the bottom, 152px on the sides. body also has its default margin of 8px. That leaves:

- 400 − 2 × 152 − 2 × 8 = 80px in width;
- 300 − 2 × 36 − 2 × 8 = 212px in height.

I measured body at (160, 44), 80 × 212px.

### 2. An ellipse with stops far outside

`7%40q` gives the two radii of the ellipse. On html, 7% of 400px is 28px, and `40q` is 37.8px. The ellipse is small, but the stops go much further than 100%. Sideways, from the center:

| | on html | color |
| --- | --- | --- |
| up to `4cm` | 151.2px | pink |
| up to `629%` | 6.29 × 28 = 176.1px | `#E7B8` |
| after | | pink |

The `0` before `629%` means "start where the last color stops", so the edge is sharp. The last pink has no position. It should be at 100%, but a stop cannot come before the previous one, so it starts at 629%, with a sharp edge too.

The ellipse is 1.35 times taller than wide (37.8 ÷ 28). In height, the ring goes from 204.1px to 237.7px from the center. The picture is only 300px high, so its top and its bottom are cut.

### 3. The cut and the new sizes

`148 24` cuts the picture of html 148px from the top and from the bottom, and 24px from the sides. Between the two large slices, only 300 − 2 × 148 = 4px are left.

The values after the `/` give the size of the pieces on the page. No border is needed.

| | in the picture | on the page |
| --- | --- | --- |
| top and bottom, height | 148px | `117q` = 110.6px |
| sides, width | 24px | `27q` = 25.5px |
| sides, height | 4px | 300 − 2 × 110.55 = 78.9px |

The top and the bottom are squeezed. The sides are stretched from 4px to 78.9px. They are pink, and they make the two pink strips at the ends of the bar.

### 4. The burgundy background, seen twice

The middle piece of a `border-image` is not painted, unless `fill` is written. So html has a hole in its center. Its background shows there: in my render, a burgundy bar from x = 25 to x = 375 and from y = 110 to y = 190. The edges fall on whole pixels.

The background is also behind the ring. `#E7B8` is `#ee77bb` with an opacity of 88 in hexadecimal, or 136 ÷ 255 = 53%. Over the burgundy, it gives the purple `#af3f7e`. Without the background, the ring is light pink and the bar is white.

### 5. The same border-image fills body

body has the same `border-image`, but its box is 80 × 212px. Two things change.

First, the picture is all pink. 7% of 80px is 5.6px, so `629%` is now only 35.2px. But `4cm` is still 151.2px. The see-through color would have to end before it starts, so its band has no width. And the box only goes 40px to each side of the center, well inside the first pink.

Then, there is no hole. The top and bottom pieces ask for 2 × 110.55 = 221.1px, and body is 212px high. Chrome shrinks them to 106px each, and they touch. With a red to blue gradient in place of the picture, I see the two pieces meet at y = 150.

So body is a pink block of 80 × 212px. Around the bar, it is pink on pink. Only the part over the bar matters: 80 × 80px, from x = 160 to x = 240.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left block | 25 to 160 | 110 to 190 |
| right block | 240 to 375 | 110 to 190 |
| ring, just above the blocks | 25 to 50, 350 to 375 | 109 |

## Golf notes

Below, "the same picture" means that no color channel moves by more than 1, out of 255, compared with my render of the official code. The pixels I count are those that move more.

- One rule draws both boxes. With `&{`, for html only, the code has the same length, but the bar is not cut: 6,400 pixels change. With a pink background and a margin for body in a rule of its own, and no more padding, the same picture takes 145 characters.
- `4cm` is what keeps body pink. On html, `540%` is the same distance (151.2px). On body, it is 30.2px: a thin ring shows up there, and 2,204 pixels change. That code takes 126 characters.
- The padding is in percent, and body gets it too: there, 38% is only 36.5px. With `padding:36 152` (126 characters), body gets 152px on each side as well. It becomes 304px wide, hides the right block, and 14,178 pixels change.
- `#E7B8` uses the background a second time. With the opaque `#AF3F7E`, the same picture takes 127 characters.
- The last pink has no position. With ` 0` after it, the same picture takes 127 characters. Without this last color and without `629%` (112 characters), the purple fills everything outside the ring, and 20,492 pixels change.
- `7%` is shorter than `28px`, and it needs no space before `40q`. With `28px 40q`, the same picture takes 128 characters.
- With one radius only, `40q` (123 characters), the ellipse becomes a circle. The ring is much wider and spills into the corners: 27,360 pixels change.
- The slices need two values. With `148` alone (122 characters), body gets a burgundy strip in its center, the ring becomes thin and moves to the sides, and 21,492 pixels change.
- The 4px left between the slices are useful. With `150 24` (125 characters), nothing is left for the sides, the blocks run to the edges of the canvas, and 4,172 pixels change.
- `27q` is one character shorter than `25px`. With `110px 25px`, the same picture takes 127 characters.
- No space after a `%`. With `9% 38%`, or with `7% 40q`, the same picture takes 126 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 134 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 531 pixels clearly differ from the target. All of them are on the edges of the ring, less than 1px from the curve. My Chrome draws these edges with hard steps, and the target has smooth ones. The straight edges are identical. The flat colors are 1 level apart at most: the burgundy is `#680039` on the target, and `#680038` in the code.

The page must have no doctype. With one, html is only as high as its content, 105px, the blocks are lost, and 65,130 pixels change. The CSS Battle judge gives the official code a 100% match.

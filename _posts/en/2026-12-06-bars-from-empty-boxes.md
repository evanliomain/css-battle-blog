---
title: "Bars from empty boxes: five bars in 112 characters"
lang: en
ref: 2026-12-06
permalink: /2026/12/06/bars-from-empty-boxes/
description: "How one margin on html, body and p, a side-only border-image and its outset draw the December 6, 2026 CSS Battle target: five bars standing on one line, green and pink on slate blue."
target: /assets/targets/2026-12-06.png
target_url: https://cssbattle.dev/play/85FudUNXZ1CMStJib2bb
colors: ["#394257", "#668884", "#eed9d9"]
player: benjamintordjman
chars: 112
score: 737.55
match: 100
code: |
  <p><style>*{margin:100 60;--a:#668884;background:#394257;+*{--a:#EED9D9}border-image:1/0 5ch/5ch 0 image(var(--a
---

The December 6 target is slate blue, with five bars 40px wide standing on the same line, 20px apart. The two outer bars are green and tall; the three in the middle are short, pink, green and pink. The solution by Benjamin Tordjman treats them as three pairs: the outer pair, the pink pair, and a middle "pair" squeezed into one bar. Each pair comes from one element, `html`, the `body` and a `<p>`, with the same margin. A `border-image` paints only the left and right sides, and its outset gives the bars a height, even on boxes that have none.

Use **Teaching colors** to see which element draws which bars.

{% include animations/2026-12-06.html lang=page.lang %}

## The code, spaced out

```css
<p>                                  <!-- a third element, inside the body -->
<style>
* {                                  /* html, body and p (and head, style: hidden) */
  margin: 100 60;                    /* 100 at the top and bottom, 60 on the sides */
  --a: #668884;                      /* the green */
  background: #394257;               /* html's background fills the canvas */
  + * {                              /* * + *: only the body */
    --a: #eed9d9;                    /* the pink */
  }
  border-image: 1 / 0 5ch / 5ch 0 image(var(--a));
                                     /* slice 1, widths 0 40px, outset 40px 0 */
}
```

## How it works

### 1. Three boxes, one margin

The page has no doctype, so it runs in quirks mode, where `margin:100 60` means 100px at the top and bottom and 60px on the left and right. The `*` rule gives this margin to every element. The `<p>` opens inside the `body`, and the `<style>` ends up inside the `<p>`.

So the three boxes are nested, and each one loses 60 on each side. I measured them: `html` goes from x = 60 to 340 (280 wide), the `body` from 120 to 280 (160), the `<p>` from 180 to 220 (40). The five bars of the target are at 60, 120, 180, 240 and 300: the left and right edges of these three boxes.

### 2. Empty boxes, collapsed margins

The `<style>` is not displayed, so the `body` and the `<p>` have no content: their height is 0. The top and bottom margins of an empty box collapse into one, and they also collapse with the margins of an empty child. Here, all of them become a single margin of 100.

`html` is the root: its own margin does not collapse. So `html` starts at y = 100, and its content is that one margin of 100: `html` is 100 high, from 100 to 200. The `body` and the `<p>` sit at y = 200, with a height of 0. I measured exactly that.

### 3. border-image: two sides only

`image(var(--a))` is an image of one plain color. `border-image:1/0 5ch/5ch 0 …` has three parts, split by slashes: the slice `1`, the widths `0 5ch`, the outset `5ch 0`.

- The widths `0 5ch` are 0 at the top and bottom, and `5ch` on the left and right. In the default font (Times, 16px), `1ch` is 8px, so `5ch` is 40px. With a top and a bottom of 0, the corners are 0 high too: only the left and right sides are drawn.
- No element has a `border`: the border image is drawn over the box, and nothing moves in the layout.
- The slice cuts 1px from each side of the image. Any slice gives the same color here, and `1` is the shortest. A slice of `0` draws nothing: I checked it.

On `html`, which is 100 high, this gives two bars of 40 × 100. On the `body` and the `<p>`, which are 0 high, the sides are 0 high too: nothing shows.

### 4. The outset

The third part, `5ch 0`, is the outset: the border image area goes 40px past the box at the top and bottom, and 0 on the sides. The bars follow it:

- `html`: from 100 − 40 = 60 to 200 + 40 = 240, at x = 60 and x = 300.
- the `body`: from 200 − 40 = 160 to 240, at x = 120 and x = 240.
- the `<p>`: also from 160 to 240. It is only 40 wide, and its two sides want 40 each. When two opposite sides do not fit, the browser scales them down: here to 20 each. I gave the `<p>` a red and blue gradient to check: red from 180 to 200, blue from 200 to 220. Together, one bar of 40.

All the bars end at y = 240, because the same margin of 100 places the `body` and the `<p>`, and gives `html` its height. Without the outset, I only got `html`'s two bars, from 100 to 200.

### 5. A variable for the color

`--a:#668884` is set on every element by `*`, so every bar is green. The nested rule `+*{--a:#EED9D9}` means `* + *`: an element that comes right after a sibling. The `head` is `html`'s first child, and the `body` comes after it, so the `body` gets the pink. The `<p>` is the `body`'s first child: no match. It also does not inherit the pink, because `*` sets `--a` on it directly. With only the green, I got 6,400 wrong pixels: the two pink bars of 40 × 80.

## Golf notes

- One margin for three boxes: `margin:100 60` gives the widths, the x positions, `html`'s height and the y of the two empty boxes.
- `border-image` needs no `border`, and the outset gives a 0-high box bars of 80. No `height` anywhere.
- The `<p>`'s two sides are too wide for it, and the browser merges them into one bar of 40 for free.
- `+*` reaches only the `body`, and `*` sets the green back on the `<p>`: two colors with one nested rule.
- `image(var(--a` is never closed: the end of the style closes it. `1/0 5ch/5ch 0` needs no spaces around the slashes.

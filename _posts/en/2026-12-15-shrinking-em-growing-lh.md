---
title: "Shrinking em, growing lh: two brackets in 140 characters"
lang: en
ref: 2026-12-15
permalink: /2026/12/15/shrinking-em-growing-lh/
description: "How one * rule with font:8%/4lh makes em shrink and lh grow from html to body, so that the same margin, gradient and border-image draw the arms, the columns and the pierced square of the December 15, 2026 CSS Battle target."
target: /assets/targets/2026-12-15.png
target_url: https://cssbattle.dev/play/zzgLSR0FrFOMci3O2JyT
colors: ["#668984", "#e3d696"]
player: gabriele19
chars: 140
score: 705.33
match: 100
code: |
  <style>*{margin:87em 77;background:radial-gradient(1q,#668984 195em,#E3D696);border-image:image(#E3D696)50%/.7lh 41.2%/76q 37em;font:8%/4lh'
---

The December 15 target shows two cream brackets back to back on a grey-green background. Each one has a 20-wide column and two 140 × 50 arms pointing outward. A 60 × 60 square joins the two columns in the middle, with a round hole of radius 20. Gabriele draws it with a single `*` rule, so `html` and the `body` get the very same four declarations. The trick is `font:8%/4lh'`: from one level to the next, `em` gets 12.5 times smaller while `lh` gets 4 times bigger. One `border-image` then draws the arms on `html` and the columns on the `body`.

**Teaching colors** show which element paints what: in real colors, all the cream parts merge.

{% include animations/2026-12-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                  /* html and body (and the hidden head) */
  margin: 87em 77;                   /* 111.4 then 8.9 down, 77 across */
  background: radial-gradient(1q,
    #668984 195em,                   /* 249.6 on html, 20 on body */
    #E3D696);                        /* cream beyond */
  border-image: image(#E3D696)       /* a plain cream image */
    50%                              /* slice: only the 4 corners */
    / .7lh 41.2%                     /* widths: 50.4 then 201.6 tall */
    / 76q 37em;                      /* outset: 71.8 down, 47.4 then 3.8 across */
  font: 8% / 4lh '                   /* em × 0.08, lh × 4 per level */
```

## How it works

### 1. One rule, two scales

The page has no doctype, so it runs in quirks mode, where `77` means 77px. `*` matches every element: `html`, the `body` and the hidden `head`. So both visible boxes get the same margin, background, `border-image` and font.

`font:8%/4lh'` sets two things. The font size is 8% of the parent's: 8% of 16 = 1.28px on `html`, and 8% of 1.28 = 0.1024px on the `body`. The line height is `4lh`, and in `line-height`, `lh` means the parent's line height. Here it is 18px above `html`, so `html` gets 4 × 18 = 72px and the `body` 4 × 72 = 288px. I read both values in Chrome.

So `em` is divided by 12.5 at each level, and `lh` is multiplied by 4. The `'` at the end is an unclosed string: it is the font family, and the shorthand needs one. Without it, the whole `font` declaration is dropped, and I counted 34,360 wrong pixels.

### 2. Two boxes from one margin

`margin:87em 77` is 87 × 1.28 = 111.4 down on `html`, and 87 × 0.1024 = 8.9 on the `body`. Across, it is 77 for both. In quirks mode, `html` fills the 300px height minus its margins, and the `body` fills `html` minus its own. I measured `html` at (77, 111.4), 246 × 77.3, and the `body` at (154, 120.3), 92 × 59.5.

### 3. One gradient, two sizes

`radial-gradient(1q, …)` has a single size, so it is a circle. Its stops are in `em`, a distance from the center: green up to `195em`, cream beyond.

On `html`, `195em` is 249.6px. The circle is centered in `html`'s 246 × 77 box and covers all of it. `html`'s background is the canvas: it repeats this box in every direction, and each copy is all green. So the whole canvas is green. The code's `#668984` is one step from the target's `#668884` on the green channel, and the match is still 100%.

On the `body`, `195em` is 19.97px: a green hole of radius 20 at (200, 150), in a cream 92 × 59.5 box. That box is the middle square. It is wider than 60, but its extra parts fall on the columns, which are cream too.

### 4. The arms: html's four corners

`border-image` draws an image around a box. Here the image is `image(#E3D696)`, plain cream. The slice `50%` cuts it in four quarters and leaves nothing for the edges, so only the four corners are drawn. No `border` is needed: the widths `.7lh 41.2%` are given directly.

The outset `76q 37em` pushes the area out: 76Q = 71.8 down, and 37em = 47.4 across on `html`. The area becomes 340.7 × 220.9, from (29.6, 39.6). A percentage width is a share of that area: 41.2% of 340.7 = 140.4. The height is `.7lh` = 0.7 × 72 = 50.4. So the four corners are 140.4 × 50.4, at the four corners of the area: the four arms, from x 30 to 170 and 230 to 370, y 40 to 90 and 210 to 260.

### 5. The columns: squeezed corners

The `body` gets the same `border-image`. Its outset is 71.8 down, but only 37 × 0.1024 = 3.8 across. Its area is 99.6 × 203.1, from (150.2, 48.5).

Now `.7lh` is 0.7 × 288 = 201.6. The top and bottom corners together would be 403.2 tall, in an area of 203.1. When the widths overflow like this, Chrome shrinks all four of them by the same factor, here 203.1 / 403.2, about 0.5. The corners become 101.5 tall, so the top and bottom ones meet in the middle. Across, 41.2% of 99.6 = 41 is halved too. I measured the result: two columns, from x 150 to 170 and 230 to 250, from y 48 to 252. `html`'s arms cover the rest of the columns, up to 40 and down to 260.

The gaps between the columns, above and below the square, stay green: they are the canvas.

## Golf notes

- One `*` rule and no nesting. The two elements differ only by their font, and `font:8%/4lh'` gives them two scales at once, one going down (`em`) and one going up (`lh`).
- Each length is chosen in the unit that suits both elements: `87em` and `37em` are big on `html` and small on the `body`; `.7lh` is small on `html` and too big on the `body`, which squeezes its corners into columns; `76q` and `77` stay the same.
- `195em` gives a solid canvas on `html` and a small hole on the `body`, from one gradient.
- The slice `50%` keeps only the corners, so `border-image` draws four rectangles with no `border`.
- The code ends inside the font value: no closing brace, and the unclosed `'` is the font family.

---
title: "Each half gives up 20px: a pill between two blocks in 120 characters"
ref: 2024-10-20
permalink: /2024/10/20/each-half-gives-up-20px/
description: "How border-image pulls the two halves of a wide ellipse apart, and turns it into the pill of the October 20, 2024 CSS Battle target."
target: /assets/targets/2024-10-20.png
target_url: https://cssbattle.dev/play/CoraZAsMprWIokapgb8m
colors: ["#998235", "#f3ac3c", "#0b2429"]
player: selenit
chars: 120
score: 727.45
match: 100
code: |
  <style>&{*{border-block:solid 90q#998235;margin:0 155}border-image:49.99%/61%55%radial-gradient(5%6%,#F3AC3C,53q,#0B2429
---

The October 20 target shows an orange-yellow pill lying in the center, on a very dark blue-green background. An olive block comes down from the top edge, and another one comes up from the bottom edge. Ilya Streltsyn starts with an ellipse that is a little too wide. The `border-image` of html cuts it in the middle and pulls the two halves apart. The canvas does not get wider, so each half has to give up 20px. This is what makes it round.

Use **Teaching colors** to tell the corners of the image from the strip that joins them.

{% include animations/2024-10-20.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                              /* html, 400 × 300px, with no border */
  * {                            /* body */
    border-block:
      solid 90q#998235;          /* two blocks, 85px high */
    margin: 0 155                /* 90px wide */
  }
  border-image:
    49.99% /                     /* cuts: almost in the middle */
    61% 55%                      /* widths: too big on purpose */
    radial-gradient(
      5% 6%,                     /* an ellipse: radii of 20 and 18px */
      #F3AC3C,                   /* yellow from the center… */
      53q,                       /* …up to 50.1px */
      #0B2429                    /* dark right after */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. head and style are not displayed, so two boxes are left. Outside any other rule, `&` matches html. The `*` inside it matches everything in html, so body.

The page has no doctype, so it is in quirks mode, where html and body fill the height of the window. A margin can also do without its unit.

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 155 to 245 | 0 to 300 | 90 × 300px |

html has no border: in my Chrome, its border style is `none` and its border width is 0. The border image is painted all the same, because the code gives it its own widths, after the `/`.

### 2. An ellipse that is too wide

The gradient has the size of html. `5%6%` gives the two radii of an ellipse: 5% of 400 is 20px, and 6% of 300 is 18px. Only the proportion matters here, 10 to 9.

The size comes from `53q`, which stands alone between the two colors. A length without a color says where the blend is halfway. A `q` is a quarter of a millimeter, so 53q is 50.1px, far outside the ellipse. The dark color has no position. It would be at the end of the ellipse, at 20px, but it can't come before `53q`: the browser moves it there too. No room is left for a blend, and the edge is sharp.

These 50.1px count across. Down, the ellipse is shorter: 50.1 × 18 ÷ 20 = 45.1px. That is the height of the pill, but the ellipse is 5px too wide on each side.

### 3. Cut almost in the middle

`49.99%` cuts the image at 49.99% from each side. Each corner takes almost a quarter of it: 199.96 × 149.97px. Between the left corners and the right corners, 0.02% of the width is left. That is a strip of 0.08px.

### 4. Places that are too big

`61%55%` gives the size of the corners on the page: 61% of the height is 183px, and 55% of the width is 220px. Twice 183 is 366px, and html is only 300px high. Twice 220 is 440px, and html is only 400px wide.

When the widths don't fit, the browser shrinks all of them by the same ratio. The direction that lacks the most room sets it. Here it is the height: 300 ÷ 366 = 0.82.

| | written | in px | shrunk |
| --- | --- | --- | --- |
| height of a corner | 61% | 183px | 150px |
| width of a corner | 55% | 220px | 180.3px |

The height is full. In width, 400 − 2 × 180.3 = 39.3px are left in the middle. My Chrome rounds the pieces to whole pixels: the corners are painted 180px wide, and the gap is 40px wide.

### 5. Each half gives up 20px

Each corner holds 200px of the image, and it has 180px on the page. So it is squeezed to 0.9 of its width. Its height does not change.

| | in the image | on the page |
| --- | --- | --- |
| across | 50.1px | 50.1 × 0.9 = 45.1px |
| down | 45.1px | 45.1px |

Both radii are now the same. The two halves of the ellipse have become two half discs, 40px apart. The ellipse was 10 wide for 9 high, and the squeeze is 9 for 10: they cancel out.

### 6. The strip fills the gap

At the top and at the bottom, one piece is left between the corners. Its picture is the strip of 0.08px, stretched over 40px, so 500 times.

The strip goes through the center of the ellipse. From top to bottom, it is dark, then yellow over 90px, then dark. On such a short piece, the curve has no time to go down. Once stretched, it is a flat band, and it joins the two half discs.

With `50%` in place of `49.99%`, there is no strip. The gap stays empty: between the two blocks, I see a white column of 40 × 130px, the color of the page.

The four corners and the strip cover the whole canvas. This is where the dark background comes from: there is no `background` in the code.

### 7. Two borders on body

`border-block` sets the top and bottom borders only. `90q` is 85.04px, and it is 85px in my Chrome. These are the two olive blocks. The margins leave 400 − 2 × 155 = 90px for their width.

body is painted over html, and it covers the pill between x = 155 and x = 245. But it has no background, so the pill shows through. To check it, I gave a background to html, then another one to body: the middle of the pill disappears, behind a rectangle of 90 × 130px.

### 8. Against the target

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| pill | 135 to 265 | 105 to 195 | 130 × 90px |
| top block | 155 to 245 | 0 to 85 | 90 × 85px |
| bottom block | 155 to 245 | 215 to 300 | 90 × 85px |

In a render eight times bigger, the pill of the official code goes from x = 135.1 to x = 264.9, and from y = 105 to y = 195.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The dark color of the gradient is also the background. One `border-image` paints the pill and the whole canvas.
- `49.99%` leaves the strip that joins the two halves. With `50%` (117 characters), the white column shows, and 5,208 pixels change.
- The strip has to be thin. With `49%` (117 characters), it is 8px wide, and the corners stop 4px before the center of the ellipse. The pill is only 124 × 86px, and 1,076 pixels change.
- Two widths are needed to open the gap. With `61%` or `50%` alone (117 characters each), the corners meet in the middle, nothing is squeezed, and I see the ellipse, 100px wide. 2,884 pixels change.
- What counts is the ratio of the two widths. With `50%45%`, which fits without any shrinking, I get the same picture in 120 characters too.
- `5%6%` makes the ellipse. With `1q`, which makes a circle (118 characters), the pill is 100px high, and 1,116 pixels change.
- `53q` alone puts the edge at 50.1px. Without it (116 characters), the yellow fades to dark inside the small ellipse, and 9,976 pixels change.
- `90q` is one character shorter than `85px`. With `85px`, the same picture takes 121 characters.
- `border-block` keeps the sides of body empty. With `border` (114 characters), body has four borders and gets 170px wide, all olive. 35,700 pixels change.
- The first selector is `&`, so that body has no border image. With `*` in its place (120 characters too), body gets the image as well, in place of its olive borders, and 19,136 pixels change.
- The rule of body is nested. With `&>*{…}&{…}`, side by side, the same picture takes 122 characters.
- The rule of body comes first, so the parenthesis of the gradient stays open at the end. With the `border-image` first, it has to be closed with `);`, and the same picture takes 121 characters.
- No space after a `%`. With a space in `61% 55% radial-gradient` and in `5% 6%`, the same picture takes 123 characters.
- No space before the `#` of the border. With it, the same picture takes 121 characters.
- The margin has no unit: quirks mode reads it as pixels. With `0 155px`, the same picture takes 122 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 130 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 140 pixels differ from the target. All of them are on the edge of the two round ends of the pill, less than 1px away from the curve. The flat parts and the two blocks are identical.

The page must have no doctype. With one, the margin without a unit is ignored, html is only 186px high, and 105,494 pixels change. With `px` added, html and body are 170px high, the two blocks touch each other, and 62,644 pixels change. The CSS Battle judge gives the official code a 100% match.

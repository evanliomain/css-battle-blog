---
title: "Three borders that only hide: a slit disc in 121 characters"
ref: 2025-06-08
permalink: /2025/06/08/three-borders-that-only-hide/
description: "How one gradient and one border, shared by body, h1 and p, draw the slit disc of the June 8, 2025 CSS Battle target."
target: /assets/targets/2025-06-08.png
target_url: https://cssbattle.dev/play/gjq9xO63UbMIoIpic7Fg
colors: ["#f2eaa8", "#e76"]
player: jrojko
chars: 121
score: 726.24
match: 100
code: |
  <h1><p><style>&{*{margin:7.2lh 0;h1{margin:-78%160}border:solid.63em#F2EAA8}background:radial-gradient(1q,#e76 25vw,#DC26
---

The June 8 target shows a coral disc on a pale yellow background. Two thin horizontal slits and two wider vertical slits cut it. Four corner pieces and four straight bands are left, and the center is empty. Juraj Rojko draws the whole disc with one gradient on html. Then body, h1 and p get the same border, in the color of the background. These borders draw nothing: they only hide parts of the disc.

Use **Teaching colors** to see the three borders, and **Wide view** to see how far h1 goes past the canvas.

{% include animations/2025-06-08.html lang=page.lang %}

## The code, spaced out

```css
<h1><p>                         /* body > h1 > p, no text */
<style>
& {                             /* html */
  * {                           /* everything inside html */
    margin: 7.2lh 0;            /* 129.6px on body, 266.4px on p */
    h1 {
      margin: -78%160           /* -296.4px top and bottom, 160px on the sides */
    }
    border: solid.63em#F2EAA8   /* 10px on body, 20px on h1 and p */
  }
  background: radial-gradient(1q, #e76 25vw, #DC26   /* the disc and the page */
```

## How it works

### 1. The disc and the page, in one gradient

`1q` is a quarter of a millimeter, 0.945px. It is the radius of the gradient. The first color has a position of `25vw`: a quarter of the 400px, so 100px. The last color has no position, so it sits at the end of the radius, 0.945px. That is before 100px, and a stop cannot come before the previous one. So it moves to 100px too. The coral stops there, with a sharp edge, and the last color fills the rest.

`#DC26` has four digits: `#DC2`, a yellow, and `6` for the opacity, 6/15 = 40%. Nothing is painted behind it but the white of the page. The mix is a pale yellow: in my Chrome, each channel is at most 2 levels (out of 255) away from `#F2EAA8`. With a black layer added under it, the page turns dark olive, so what is behind does show through.

### 2. Three boxes, one rule

Outside any other rule, `&` matches html. `*` inside `&{…}` matches everything in html, but not html itself. head and style are not displayed. Three boxes are left, one inside the other: body, h1 and p. All three get the margin and the border. h1 then gets its own margin.

The `background` comes after the nested rule. It still belongs to `&`, so to html.

`em` and `lh` depend on the font. h1 has a font size of 32px, twice the 16px of body, and p inherits it. In my Chrome:

| | font | `.63em` | painted border | `7.2lh` |
| --- | --- | --- | --- | --- |
| body | 16px | 10.08px | 10px | 129.6px |
| h1 | 32px | 20.16px | 20px | not used |
| p | 32px | 20.16px | 20px | 266.4px |

### 3. body makes the thin slits

The page has no doctype, so it is in quirks mode. There, body fills the height of the window, minus its margins: 300 − 2 × 129.6 = 40.8px. Its border hides 10px of the disc at the top and 10px at the bottom. The coral still shows in between.

body is as wide as the canvas. Its left and right borders are at the two edges, over the page color, so nobody sees them.

### 4. p makes h1 tall

h1 is as wide as the inside of body, 380px, minus 160px on each side: 60px. Its border leaves 20px in the middle.

p has no content, so only its two borders are left: 40px. Its margins stay inside the border of h1. So h1 is 2 × 266.4 + 40 + 40 = 612.8px high, more than twice the canvas. That is what makes the vertical slits cross the whole disc.

### 5. -78% brings everything back

A percentage in a margin is a part of the width, even at the top and at the bottom. Here, 78% of 380px is 296.4px.

At the top, the negative margin pulls h1 up. It goes from y = -156.8 to y = 456, and p lands at y = 129.6, exactly on the top of body.

At the bottom, the margin takes 296.4px off the room h1 needs. 612.8 − 2 × 296.4 = 20px: that fits inside body, which keeps its 40.8px. This matters for the disc too, because the gradient is centered on html. With `0 160`, html is 892px high and the center of the disc goes down to y = 446, below the canvas.

### 6. p closes the center

The inside of h1 and the inside of body cross in the middle, over 20 × 20px. The disc would show there. p is 20px wide in theory, but its two side borders need 40px, so it sticks out to the right, over the border of h1. Those borders cover the square: with a see-through border on p, exactly 400 pixels turn coral.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| disc | 100 to 300 | 50 to 250 |
| horizontal slits | whole disc | 130 to 140, 160 to 170 |
| vertical slits | 170 to 190, 210 to 230 | whole disc |
| empty center | 170 to 230 | 130 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. For the other variants, I count the pixels that change by more than 2 levels on a channel. Smaller changes come from the page color, which my Chrome paints with a fine pattern of close tones.

- `#DC26` is two characters shorter than `#F2EAA8`. With the long color, the code takes 123 characters, and no pixel changes by more than 2 levels.
- The border needs the opaque color. With `#DC26` there too (119 characters), the disc shows through the slits, and 20,000 pixels change.
- `1q` is there to be shorter than `25vw`. Without it (118 characters), the coral fades out slowly and 84,501 pixels change. With `0` (120 characters), my Chrome paints no disc at all: 20,060 pixels change. With `circle` instead, the last color needs a `0`, and the same picture takes 127 characters.
- `.63em` gives two thicknesses with one value. With ` 10px` (121 characters too), h1 and p get 10px borders as well, and 3,948 pixels change. With `.6em` (120 characters), the borders are 9px and 19px, and 1,308 pixels change. With `.625em`, the same picture takes 122 characters.
- `-78%160` needs no space after the `%`. With one, the same picture takes 122 characters.
- `7.2lh` places body. With `7lh` (119 characters), body starts at y = 126 and p moves as well: 2,584 pixels change.
- p is worth three characters. Without it (118 characters), h1 is only 40px high and sits above the canvas: 7,420 pixels change.
- The rule of h1 is nested before the border, so its `}` also does the job of a `;`. With the border first, the same picture takes 122 characters.
- `*` sits inside `&{…}` to leave html out. With `*{…}&{…}` side by side (121 characters too), html gets the margin and the border, and 33,734 pixels change. With `& *{…}h1{…}&{…}`, the same picture takes 123 characters.
- The background comes last, so its parenthesis stays open. Placed first, it needs `);`, and the same picture takes 122 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 131 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the straight edges fall on the same pixels as the target. The page color is at most 2 levels away from it. Beyond that, 241 pixels differ, all on the edge of the disc, less than 1px away from the circle: the gradient cuts it without smoothing.

The page must have no doctype. With one, the `160` without a unit makes the margin of h1 invalid, and the disc leaves the canvas: 20,060 pixels change. With `160px`, 158 pixels still change: body no longer fills the window, html is 299.2px high instead of 300, and the disc moves up a little. The CSS Battle judge gives the official code a 100% match.

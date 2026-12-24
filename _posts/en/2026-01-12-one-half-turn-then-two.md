---
title: "One half turn, then two: an arch behind a U in 128 characters"
ref: 2026-01-12
permalink: /2026/01/12/one-half-turn-then-two/
description: "How one border rule and two nested half turns draw the January 12, 2026 CSS Battle target."
target: /assets/targets/2026-01-12.png
target_url: https://cssbattle.dev/play/Bf06jT3koVDIaafany6b
colors: ["#fade8b", "#222222"]
player: levito
chars: 128
score: 718.1
match: 100
code: |
  <style>*{scale:-1;margin:-60 60;border:64q solid#222;border-top:0;background:#FADE8B}&{margin:60 0 120;border-radius:0 0 9in 9in
---

The January 12 target shows a black U with square corners in the middle of a light yellow background. On each side, a black quarter ring goes from the top of the U down to the side of the canvas. Veit Lehmann draws an arch with the border of html, and the U with the border of body. Both borders come from the same rule, with no top side. A half turn puts html upside down. body gets two of them, so it ends up the right way up.

**Wide view** shows html leaving the canvas while it turns. **Teaching colors** separate the two borders and the background of body.

{% include animations/2026-01-12.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  scale: -1;                 /* flips both axes: the picture of a half turn */
  margin: -60 60;            /* body only, html has its own margins */
  border: 64q solid #222;    /* 60px thick */
  border-top: 0;             /* no border at the top */
  background: #FADE8B;       /* light yellow */
}
& {                          /* html */
  margin: 60 0 120;          /* 400 × 120px, from (0, 60) */
  border-radius: 0 0 9in 9in /* the two bottom corners, reduced to 120px */
```

## How it works

### 1. Two rules, two elements

`*` matches every element. Only html and body are displayed: head and style are not. At the top level of the style sheet, `&` matches the root element, html.

So body only gets the first rule, and html gets both. Both rules set a margin for html. In my render, the two selectors have the same weight, so the last rule wins: html takes `60 0 120`. If I put the `&` rule first, html takes `-60 60`, and the picture is lost.

### 2. The two boxes

The page has no doctype, so it is in quirks mode. There, the margins need no unit, and html fills the height of the window minus its margins: 300 − 60 − 120 = 120px. body fills html in the same way.

`64q` is 60.47px, and Chrome rounds this border down to 60px. It is on the left, on the right and at the bottom. The inside of html is therefore 280 × 60px, from (60, 60). body has margins of 60 on the sides, which leave 280 − 120 = 160px. Its margins of −60 at the top and bottom give it 60 + 120 = 180px.

Before any half turn, I measure:

| | x | y | width | height |
| --- | --- | --- | --- | --- |
| html | 0 | 60 | 400px | 120px |
| body | 120 | 0 | 160px | 180px |

Each box is a U, open at the top.

### 3. Radii that are far too big

`0 0 9in 9in` rounds the two bottom corners. 9in is 864px, but html is only 120px high. When the radii don't fit, the browser multiplies them all by the same factor. The height is the tightest side here: 120 / 864. Each radius becomes 120px.

The inside of the border has a radius of 120 − 60 = 60px. The bottom of html is now made of two quarter rings, 60px thick, joined by a straight bar of 160px.

### 4. html turns

`scale:-1` flips the box from left to right and from top to bottom. This gives the same picture as a half turn, around the center of the box.

The center of html is at (200, 120). It isn't the center of the canvas, but the box turns in place: it still goes from y = 60 to 180. Its round corners are now at the top, and its open side is at the bottom. The U has become an arch.

body is inside html, so it turns with it, around the same point. It went from y = 0 to 180, and it now goes from y = 60 to 240. Its U is upside down.

### 5. body turns once more

body matches `*` too, so it has its own half turn, around its own center. This center is now at (200, 150). The box stays from y = 60 to 240, and the U is open at the top again.

So one declaration gives two directions: html has one half turn, and body has two.

### 6. The background of body cuts the arch

The background of html covers the whole canvas. In my render, the scale doesn't change it: with a gradient instead of the flat color, it stays in place when html turns.

The background of body only fills its own box. body is painted over html, so it hides the straight bar of the arch, from x = 120 to 280. Without this background, the bar would close the U at the top.

On the target, this leaves:

- the U, 160 × 180px, from (120, 60). Its hole is 40 × 120px, from (180, 60);
- a quarter ring on each side, with radii of 120 and 60px, centered at (120, 180) and (280, 180). They end at y = 180, against the left and right edges of the canvas.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One border rule for two shapes that face opposite ways. Without any scale, each box needs its own border widths: `border:solid#222;border-width:0 64q 64q` for both, then `border-radius:9in 9in 0 0;border-width:64q 64q 0` for html. The same picture takes 148 characters.
- `scale:-1` is in the `*` rule, not in the `&` rule, where it would take as many characters. With it on html only, the U stays upside down, and 4,800 pixels change.
- `scale:-1` is shorter than `rotate:180deg`, with which the same picture takes 133 characters.
- The background is also in the `*` rule. In the `&` rule, it would take as many characters, but body would be transparent: the bar of the arch shows in the U, and 2,400 pixels change.
- `border-top:0` comes after `border`, which sets the four sides again. In the other order, the top borders are back, and 20,300 pixels change. The two declarations are shorter than `border:solid#222;border-width:0 64q 64q`, with which the same picture takes 134 characters.
- `9in` is one of the short ways to write "more than 120px". With `120px 120px`, the same picture takes 132 characters.
- The two zeros are needed. With `border-radius:9in` (120 characters), the four corners are rounded, each radius is reduced to 60px, and 7,874 pixels change.
- The `&` rule comes last, and this makes it win. With the two rules the other way round (128 characters), html takes the margins of `*`, and 64,812 pixels change. `html` works in both orders, but takes 131 characters.
- The `-60` in the margin makes body taller than the inside of html. With `margin:0 60` (126 characters), body is only 60px high. All that is left of the U is its bottom bar, and 14,400 pixels change.
- `64q` relies on the rounding of borders. With `60px`, the same picture takes 129 characters.
- No unit in the margins. With `-60px 60px` and `60px 0 120px`, the same picture takes 136 characters.
- No space before the `#` of the border color. With one, the same picture takes 129 characters.
- Nothing is closed at the end. With `}</style>`, the same picture takes 137 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 555 pixels differ from the target by more than 8 levels on a channel. All of them are on the outlines of the two quarter rings. The straight edges and the two colors are exactly the ones of the target.

The page must have no doctype. With one, and with units in the margins, html and body are only 60px high, and the picture is lost. The CSS Battle judge gives the official code a 100% match.

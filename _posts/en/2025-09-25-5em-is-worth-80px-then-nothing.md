---
title: "5em is worth 80px, then nothing: a notched disc in 182 characters"
ref: 2025-09-25
permalink: /2025/09/25/5em-is-worth-80px-then-nothing/
description: "How one radial gradient, read with two font sizes, and a five-point clip-path draw the notched disc of the September 25, 2025 CSS Battle target."
target: /assets/targets/2025-09-25.png
target_url: https://cssbattle.dev/play/5kZ868tNphYkHSBsWH9q
colors: ["#b0c0ef", "#3e5aa9", "#fae29e"]
player: gunnar
chars: 182
score: 670.59
match: 100
code: |
  <p><p><style>&{background:#abee;margin:42 92;*{background:radial-gradient(#3E5AA9 5em,#FAE29E 0)}p{+p{scale:-1}height:100;font:0'';clip-path:polygon(0 38q,30%1in,30%63q,132q 64q,63%0
---

The September 25 target shows a pale yellow square on a lavender blue background. Inside it, a dark blue disc has two notches, one at the top left and one at the bottom right. They look like two halves that have slipped. Gunnar Bittersmann gives the same gradient to body and to two p. On body, it paints the disc and the square. On the p, the font size is 0, so the disc of the gradient disappears and only the yellow is left. Cut with a clip-path, these two yellow boxes make the notches.

Use **Teaching colors** to tell the two p from body: in the real colors, they are yellow on yellow.

{% include animations/2025-09-25.html lang=page.lang %}

## The code, spaced out

```css
<p><p>                    /* two boxes, one above the other */
<style>
& {                       /* html */
  background: #abee;      /* slightly see-through, fills the canvas */
  margin: 42 92;          /* html: 216 × 216px */
  * {                     /* body and the two p */
    background: radial-gradient(#3E5AA9 5em, #FAE29E 0)
  }
  p {
    + p { scale: -1 }     /* the second p: a half turn */
    height: 100;
    font: 0'';            /* 5em is now 0, and so are the margins */
    clip-path: polygon(
      0 38q,
      30% 1in,
      30% 63q,
      132q 64q,
      63% 0
```

## How it works

### 1. The square is body

The page has no doctype, so it is in quirks mode. There, numbers without a unit are pixels, and html fills the height of the window, minus its margins. `&` matches html:

- width: 400 − 2 × 92 = 216px;
- height: 300 − 2 × 42 = 216px.

The code says nothing about the margin of body, so body keeps the 8px that the browser gives it. In quirks mode, it fills html too: 216 − 2 × 8 = 200px. body is a square of 200 × 200px, from (100, 50) to (300, 250). That is the yellow square of the target.

### 2. One gradient, a disc and its background

`*` inside `&` gives a gradient to body and to the two p. It is blue from the center up to `5em`, then yellow. The yellow stop is at 0, which is before the blue one, so the browser moves it to `5em` as well: the change is sharp.

The font size of body is 16px, the default one. `5em` is 5 × 16 = 80px. body gets a blue disc with a radius of 80px, on yellow.

### 3. On the p, the disc disappears

The two p are 200px wide and 100px high, one above the other. Together, they cover all of body. The `<style>` tag ends up in the second one, and it is not displayed.

`font:0''` sets their font size to 0. That changes two things:

- `5em` is 5 × 0 = 0px. The blue has no room left, and both p are all yellow;
- the default top and bottom margins of a p follow its font size. They drop to 0, so the two p touch.

Without this declaration, the two p have a gap of 16px between them, body is 216px high, and each p paints its own blue ellipse, 160 × 80px before the clip-path.

### 4. Five points cut the first p

At this point, the disc is hidden. `clip-path` only keeps a polygon of each p, and the disc is back around it. In a p of 200 × 100px, the five points are:

| | in the p | on the canvas |
| --- | --- | --- |
| `0 38q` | 0, 35.9px | 100, 85.9 |
| `30%1in` | 60px, 96px | 160, 146 |
| `30%63q` | 60px, 59.5px | 160, 109.5 |
| `132q 64q` | 124.7px, 60.5px | 224.7, 110.5 |
| `63%0` | 126px, 0 | 226, 50 |

A q is a quarter of a millimeter, 0.945px, and 1in is 96px.

The first four sides draw the notch: a diagonal, a side that goes up, one that is almost horizontal, and one that is almost vertical. The browser closes the polygon with a fifth side, from the last point to the first one. It passes 89px from the center of the disc, whose radius is 80px. It only separates yellow from yellow, so it doesn't show.

### 5. A half turn for the second notch

`+p` inside `p` means "a p that follows a p": the second one. `scale:-1` flips it from left to right and from top to bottom. That is the same as a half turn around its center, (200, 200). The notch of the top left is now also at the bottom right.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| square | 100 to 300 | 50 to 250 |
| disc, on the row y = 150 | 120 to 280 | |
| top left notch | sides at 160 and 225 | side at 110 |
| bottom right notch | sides at 175 and 240 | side at 190 |

Between the two notches, a blue square of 80 × 80px is left whole, from (160, 110) to (240, 190).

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gradient is written once for three boxes. With `background:#FAE29E;margin:0` on the p in place of `font:0''`, the code takes 201 characters, and 383 pixels change, by 2 levels out of 255 at most.
- It only works because the radius is in em. With `80px` (183 characters), the p keep their blue ellipses, and 10,138 pixels change.
- Without `font:0''` (173 characters), the ellipses and the margins are back, and 15,646 pixels change.
- `font` needs the name of a font after the size, and an empty one, `''`, is enough. With `font-size:0`, the same picture takes 185 characters.
- Both quotes are needed in the middle of the rule. With only one (181 characters), the text up to the end of the code becomes the name of the font. There is no clip-path any more, the p hide the whole disc, and 13,090 pixels change. With the font at the very end, `font:0'` is enough, but the clip-path has to be closed with a `)`: the same picture takes 182 characters too.
- `margin:42 92` counts on the 8px of body. With `margin:50 100` and a `margin:0` in the rule of `*`, the same picture takes 192 characters.
- `scale:-1` is shorter than `rotate:180deg`: with the latter, the same picture takes 187 characters. Without the rule of the second p (170 characters), both notches point the same way, and 6,062 pixels change.
- `+p{scale:-1}` sits inside the rule of p. As a rule of its own at the end, `)}p+p{scale:-1`, the same picture takes 184 characters.
- `#abee` has a fourth digit for the opacity: 93%. On the white of the page, I measure `#b0c0ef`. Written that way, the same picture takes 184 characters. Without the last digit, `#abe` (181 characters), the 80,000 pixels of the background change.
- Each point has the shortest unit that suits it. With `36px` in place of `38q`, or `96px` in place of `1in`, the same picture takes 183 characters. With `126px 0` in place of `63%0`, it takes 185.
- No space after a `%`. With the three spaces, the same picture takes 185 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 193 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 80,455 pixels differ from the target. 80,000 of them are the background: `#b0c0ef` in my render, `#b0c1f0` in the target, one level apart in green and in blue. With `#B0C1F0` in the code (184 characters), they are all identical.

The 455 others are on the edges of the blue shape. For example, the target has a straight edge at y = 110, and the clip-path goes from 109.5 to 110.5 there. Chrome mixes the two colors along that edge.

The page must have no doctype. With one, the margins and the height without a unit are ignored, body is 0px high, and only the background is left: 40,000 pixels change. With a doctype and `px` on these three numbers, I get the same picture. The CSS Battle judge gives the official code a 100% match.

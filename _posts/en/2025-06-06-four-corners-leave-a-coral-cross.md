---
title: "Four corners leave a coral cross: five discs and a cut band in 169 characters"
ref: 2025-06-06
permalink: /2025/06/06/four-corners-leave-a-coral-cross/
description: "How one radial gradient, cut in three ways by a border-image on html, body and p, leaves the coral band and squares of the June 6, 2025 CSS Battle target uncovered."
target: /assets/targets/2025-06-06.png
target_url: https://cssbattle.dev/play/YIf3c1ujLXToXVns07TQ
colors: ["#2d3464", "#d95362", "#c0d6e7"]
player: selenit
chars: 169
score: 679.9
match: 100
code: |
  <p><style>&{padding:142}*{*{--s:66.7%/44%/217q 164q;*{--s:50%/50%/72q 19q;scale:.66}background:#D95362}border-image:radial-gradient(#C0D6E7 40q,#2D3464 0)var(--s,5/59q 0
---

The June 6 target has a midnight blue background, with a coral red band across the middle, cut in the center. A pale blue disc sits in the cut. Around it there are four more discs, and two coral red squares, above and below. Ilya Streltsyn makes the whole canvas coral red, then covers most of it with the same radial gradient, used as a `border-image` on html, body and p. A variable changes how each box cuts the image. The band and the squares are what stays uncovered.

Use **Teaching colors** to see which box paints what, and **Wide view** to see the image of body go past the canvas.

{% include animations/2025-06-06.html lang=page.lang %}

## The code, spaced out

```css
<p>                                   /* body > p, empty */
<style>
& { padding: 142 }                    /* html: leaves 100 × 0px for body */
* {                                   /* html, body, p */
  * {                                 /* body, p */
    --s: 66.7% / 44% / 217q 164q;     /* body: slice / width / outset */
    * {                               /* p */
      --s: 50% / 50% / 72q 19q;       /* its own slice / width / outset */
      scale: .66
    }
    background: #D95362               /* goes to the whole canvas */
  }
  border-image:
    radial-gradient(#C0D6E7 40q, #2D3464 0)   /* a disc on midnight blue */
    var(--s, 5 / 59q 0                /* fallback, for html only */
```

## How it works

### 1. Three boxes, one image

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left: html, body and p. All three match the first `*`, so all three get the `border-image`.

The rest of the declaration comes from `var(--s,…)`. Each box has its own value:

| | slice | width | outset |
| --- | --- | --- | --- |
| html (fallback) | 5px | 55.75px top and bottom, 0 on the sides | 0 |
| body | 66.7% | 44% | 205.04px top and bottom, 154.96px on the sides |
| p | 50% | 50% | 68.03px top and bottom, 17.95px on the sides |

The slice says where the image is cut. The width says how much room each piece gets. The outset pushes the image out of the box. 1q is a quarter of a millimeter, 0.945px.

The declaration comes after the nested rules, but this changes nothing for the variable: each box reads its own `--s`.

### 2. The canvas is coral red

`background:#D95362` is on body and p. html has no background, so the one of body goes to the whole canvas.

The boxes themselves are tiny. The page has no doctype, so it is in quirks mode, where html and body fill the height. With a padding of 142px and the browser's 8px margin around body, 400 − 2 × 150 = 100px are left for the width, and 300 − 2 × 150 = 0px for the height. body and p are both 100 × 0px, in the center of the canvas. Everything they show is in their border image.

### 3. html: two strips

`--s` is set on body and p, not on html. There, `var()` uses its fallback, `5/59q 0`. The image has the size of html, 400 × 300px, with the disc in the middle. It is cut 5px from each edge, where there is only midnight blue. The top and bottom pieces are stretched to 59q, 55.75px. In my Chrome, they are painted 55px high.

The sides have a width of 0. The middle of a border image is not painted without the word `fill`. So html only gives a midnight blue strip at the top and another at the bottom.

### 4. body: four corners, four discs

The outset makes the image area much bigger than the box: 100 + 2 × 154.96 = 409.92px by 0 + 2 × 205.04 = 410.08px. It covers the whole canvas. At this size, the gradient has a single disc in the center, with a radius of 40q, or 75.6px across.

`66.7%` is more than half of the image. The four corners overlap, and each one holds the whole disc. As the cuts cross each other, nothing is left for the sides.

Each corner is then squeezed into 44% of the area, about 180.4px. The scale is 44 ÷ 66.7 = 0.66, and the disc becomes 75.6 × 0.66 = 49.9px wide.

Two corners take 88% of the area. The 12% left, about 49.2px, stay empty both ways: the coral red shows through as a cross. In my Chrome, its arms are painted 50px wide. The two strips of html are under body. They only show between the corners, where they cut the vertical arm at the top and at the bottom.

### 5. p: the whole image, smaller

p has the same 100 × 0px box, but its outset is smaller: its area is 135.91 × 136.06px. With `50%/50%`, each corner takes a quarter of the image and puts it back at its place, at full size. This is the whole image: a midnight blue square with a 75.6px disc.

`scale:.66` shrinks everything around the center. The square is now about 90px wide, and the disc 49.9px, the same as the four others.

This square hides the middle of the cross. The horizontal arm becomes a band cut in the center. What is left of the vertical arm is two squares.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| band | 0 to 155, 245 to 400 | 125 to 175 | 155 × 50px each |
| squares | 175 to 225 | 55 to 105, 195 to 245 | 50 × 50px |
| outer discs | 105 to 155, 245 to 295 | 55 to 105, 195 to 245 | 50px |
| middle disc | 175 to 225 | 125 to 175 | 50px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gradient is written once for three boxes. With a full `border-image` on each box and no variable, the same picture takes 255 characters.
- The value of html is a fallback. With `--s:5/59q 0;` set on html instead, the same picture takes 173 characters.
- Without the fallback, `var(--s` (161 characters), html has no border image. The squares go on to the edges of the canvas, and 5,500 pixels change.
- The `border-image` comes last, so its `)` is never written. Placed before the nested rules, the same picture takes 170 characters.
- body and p share the background, the gradient and the size. Without the rule of p (137 characters), p paints the same image as body, the cross stays whole, and 6,578 pixels change.
- `scale:.66` is needed because the disc has the same size in both images. Without it (159 characters), the middle disc is 75.6px wide, its square cuts into the four others, and 8,962 pixels change.
- With `50%` in place of `66.7%` (167 characters), each corner of body only holds a quarter of the disc, and 9,808 pixels change.
- With `50%` in place of `44%` (169 characters too), the corners touch and no coral red is left. 30,328 pixels change.
- The second value of the outset makes the area almost square. With `217q` alone (164 characters), the area is 510px wide, the outer discs become ovals, and 7,460 pixels change.
- The lengths in `q` are short: `59q`, `217q` and `164q` each take one character less than `55px`, `205px` and `155px`. Each of these gives the same picture in 170 characters.
- The padding has no unit: quirks mode reads it as pixels. With `px`, the same picture takes 171 characters.
- `&` matches html. With `html{`, the same picture takes 172 characters.
- No space after the `)` of the gradient. With it, the same picture takes 170 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 179 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 709 pixels differ from the target. 431 of them are on the edges of the five discs, less than 1px away from the circle. The 278 others are on the four sides of the square of p, a little smaller than 90px, and they differ by 21 levels at most. All the other straight edges are identical.

The page must have no doctype. With one, the padding without a unit is ignored, and 68,388 pixels change. Adding `px` is not enough: body and p end up 8px lower, and 9,992 pixels change. The CSS Battle judge gives the official code a 100% match.

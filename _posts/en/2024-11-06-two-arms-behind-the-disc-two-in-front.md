---
title: "Two arms behind the disc, two in front: an orange cross in 161 characters"
ref: 2024-11-06
permalink: /2024/11/06/two-arms-behind-the-disc-two-in-front/
description: "How one list of two shadows, given to html and p, and a border of one dot on body draw the orange cross and its disc in the November 6, 2024 CSS Battle target."
target: /assets/targets/2024-11-06.png
target_url: https://cssbattle.dev/play/t1mlQLfpRbbX36577CdY
colors: ["#0b2429", "#998235", "#f3ac3c"]
player: h_blierzt
chars: 161
score: 686.23
match: 100
code: |
  <p><stylE>*{width:100;height:70}&,p{color:F3AC3C;box-shadow:50vh 53q,74q 122q;>*{background:#0B2429;border-top:dotted 70px#998235;margin:115 165;p{margin:-120-85
---

The November 6 target shows an orange cross on a very dark blue background, with an olive disc in a square hole at its center. The disc goes over the top arm and the left arm, but under the right one and the bottom one. H_Bliertz draws the four arms with one list of two shadows, given to html and to p. The disc is the border of body, which comes between the two: it is painted after the shadows of html, and before those of p.

Use **Teaching colors** to tell the shadows of html from those of p. In the real colors, they are the same orange.

{% include animations/2024-11-06.html lang=page.lang %}

## The code, spaced out

```css
<p>                                 /* body > p, empty */
<stylE>
* {
  width: 100;                       /* the size of an arm */
  height: 70
}
&, p {                              /* html and p */
  color: F3AC3C;                    /* the orange of the shadows */
  box-shadow:
    50vh 53q,                       /* 150px right, 50.08px down */
    74q 122q;                       /* 69.92px right, 115.28px down */
  > * {                             /* body */
    background: #0B2429;            /* goes to the whole canvas */
    border-top: dotted 70px#998235; /* one dot: the disc */
    margin: 115 165;                /* the disc at the center */
    p {
      margin: -120-85               /* 120px up, 85px to the left */
```

## How it works

### 1. Four arms and a disc

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top arm | 150 to 250 | 50 to 120 | 100 × 70px |
| left arm | 70 to 170 | 115 to 185 | 100 × 70px |
| right arm | 230 to 330 | 115 to 185 | 100 × 70px |
| bottom arm | 150 to 250 | 180 to 250 | 100 × 70px |
| disc | 165 to 235 | 115 to 185 | 70 × 70px |

All four arms have the same size. Each one overlaps its two neighbors by 20 × 5px, and they leave a hole of 60 × 60px in the middle. The disc is 70px wide, so it is 5px too big for the hole on each side. The two arms painted before it are covered by these 5px. The two painted after it cut the disc.

### 2. Three boxes of the same size

The browser adds html, head and body. The `<style>` tag ends up inside p, and tag names ignore case, so `<stylE>` works too. head and style are not displayed. Three boxes are left, one inside the other: html, body and p.

`*` gives them all a width of 100px and a height of 70px. The page has no doctype, so it is in quirks mode, where these numbers don't need a unit.

I measure:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 100 | 0 to 70 | 100 × 70px |
| body | 165 to 265 | 115 to 255 | 100 × 140px, border included |
| p | 80 to 180 | 65 to 135 | 100 × 70px |

html and p have no background, so their boxes can't be seen.

### 3. html makes the first two arms

Outside any other rule, `&` matches html. So `&,p` gives the same color and the same two shadows to html and to p.

A shadow with no blur is a copy of its box. `50vh` is half of 300: 150px. `q` is a quarter of a millimeter, 0.945px. From html, in the top left corner:

- `50vh 53q` puts a copy at (150, 50.08): the top arm;
- `74q 122q` puts a copy at (69.92, 115.28): the left arm.

The shadows have no color of their own, so they take the one of the text, `F3AC3C`.

### 4. A border of one dot

`>*`, inside `&,p`, matches the children of html and of p. body is the only one that is displayed. Its margins put it at (165, 115).

Its top border is 70px thick and 100px long. A dot is as wide as the border is thick, so 70px. After it, 30px are left, which is not enough for another one. In my Chrome, a border of 139px still has one dot, and the second one comes at 140px. The only dot sits at the left end of the border: from x = 165 to x = 235, right at the center of the canvas.

html has no background, so the one of body goes to the whole canvas, behind everything. It is no longer painted in the box of body. That matters here: if I give html the same background, body keeps its own, covers a bit of the first two arms, and 486 pixels change.

### 5. p makes the last two arms

p is inside body, below the border. Without margins, it would be at (165, 185). `-120-85` moves it 120px up and 85px to the left, to (80, 65).

It has the same shadows as html, so all it takes is to add this offset to the first two arms:

| shadow | of html | of p |
| --- | --- | --- |
| `50vh 53q` | (150, 50.08): top | (230, 115.08): right |
| `74q 122q` | (69.92, 115.28): left | (149.92, 180.28): bottom |

This works because the cross is symmetrical. To go from the top arm to the right one, or from the left arm to the bottom one, the way is the same: 80px to the right and 65px down.

### 6. The disc comes between them

An element is painted before what is inside it. html comes first, then body, then p:

1. the shadows of html: top and left;
2. the border of body: the disc, over them;
3. the shadows of p: right and bottom, over the disc.

To check it, I sent p behind body, with `position:relative` and `z-index:-1`. The disc is then whole, over the four arms, and 270 pixels change.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadows are written once for two boxes. Written a second time in the rule of p, the same picture takes 188 characters.
- Without `,p` (159 characters), the right and bottom arms are missing, and 13,995 pixels change.
- Without the margin of p (144 characters), its two shadows land too far to the right and too low, and 19,520 pixels change.
- `color` is written once for the two shadows. With the color on each of them instead, the same picture takes 162 characters.
- `color` does without its `#`: quirks mode accepts that. With it, the same picture takes 162 characters. It doesn't work for `background`: without its `#` (160 characters), the canvas is white, and 89,474 pixels change. Nor for the border: with a space in place of the `#` (161 characters too), there is no border left, p goes up with its shadows, and 22,641 pixels change.
- `dotted` makes the disc. With `solid` (160 characters), it is a bar of 100 × 70px, partly hidden by the last two arms, and 795 pixels change.
- The background has to be on body only. In the `*` rule (161 characters too), the boxes of body and p are painted as well. They cover a part of the first two arms, the one of p also a bit of the disc, and 3,786 pixels change.
- `50vh` is one character shorter than `150px`, for the same picture. The three lengths in `q` also save one each. In px, `150px 50px,70px 115px`, the code takes 165 characters.
- The rule of body is nested in `&,p`, so `>*` is enough. After it, with `}&>*{`, the same picture takes 162 characters. With `}body{`, it takes 163.
- `-120-85` needs no space: a minus sign starts a new number. With a space, the same picture takes 162 characters.
- No space before the `#` of the border. With it, the same picture takes 162 characters.
- The sizes and the margins have no unit. With `px`, the space of `-120px -85px` has to come back, and the same picture takes 174 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 172 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,084 pixels differ from the target. All of them are on the edges of the shapes. The lengths in `q` are not whole pixels, so the arms are up to 0.28px away from their place on the target. With the whole pixels, `150px 50px,70px 115px`, the four arms are identical. 176 pixels are left, all on the edge of the disc, less than 0.8px away from the circle.

The page must have no doctype. With one, the sizes, the margins and the color of the text are ignored, the shadows are black, and 55,571 pixels change. With `px`, the space and the `#` of the color as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

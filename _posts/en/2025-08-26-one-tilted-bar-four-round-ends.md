---
title: "One tilted bar, four round ends: a bone inside a bone in 192 characters"
ref: 2025-08-26
permalink: /2025/08/26/one-tilted-bar-four-round-ends/
description: "How a box, one tilted bar and a mirror image laid over them draw the two bones of the August 26, 2025 CSS Battle target."
target: /assets/targets/2025-08-26.png
target_url: https://cssbattle.dev/play/gxtEvJvbsCzxQk3cVeW0
colors: ["#243d83", "#6592cf", "#f0cd48"]
player: levito
chars: 192
score: 664.17
match: 100
code: |
  <dt><p><dt><p><style>dt{--b:#243D83;+*{--b:#6592CF;scale:.5}margin:22 32-142;-webkit-box-reflect:left -100%}p{margin:0-50;rotate:30deg;border-radius:5vw}*{padding:30;background:var(--b,#F0CD48
---

The August 26 target shows a navy blue bone on a bright yellow background. A light blue bone, half the size, sits in its center. Each one is a rectangle with a round end at each corner. Veit Lehmann draws a bone with a dt and a p: a box, and a bar tilted by 30°. That only makes two of the four ends. A mirror image, laid over the box itself, makes the other two.

Use **Teaching colors** to tell the box, the bar and the mirror image apart, and **Wide view** to see where the mirror image and the second dt would be without the negative values.

{% include animations/2025-08-26.html lang=page.lang %}

## The code, spaced out

```css
<dt><p>                              /* the navy blue bone */
<dt><p>                              /* the light blue one */
<style>
dt {
  --b: #243D83;                      /* a color for dt and for its p */
  + * {                              /* what follows a dt: the second dt */
    --b: #6592CF;
    scale: .5
  }
  margin: 22 32 -142;                /* -142: the second dt climbs */
  -webkit-box-reflect: left -100%    /* a mirror image, on the box itself */
}
p {
  margin: 0 -50;                     /* 50px more on each side */
  rotate: 30deg;
  border-radius: 5vw                 /* 20px */
}
* {
  padding: 30;                       /* the height of the bars */
  background: var(--b, #F0CD48       /* yellow when there is no --b */
```

## How it works

### 1. Two dt, side by side in the tree

No tag is closed, but the second `<dt>` closes the first p and the first dt. So body has two children, two dt, and each dt has a p. The `<style>` tag ends up inside the second p, and it is not displayed.

In my Chrome, before any rotation or scale, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| each dt | 100 to 300 | 90 to 210 | 200 × 120px |
| each p | 80 to 320 | 120 to 180 | 240 × 60px |

The two copies have the same size and the same place. Only the color and the scale set them apart.

### 2. One background rule for three colors

`*` gives everyone the background `var(--b,#F0CD48`. The color after the comma is used when `--b` does not exist.

- html and body have no `--b`: they are yellow.
- The first dt sets `--b` to navy blue. p has no `--b` of its own, but custom properties are inherited, so it takes the one of its dt.
- `+*`, nested in `dt`, means `dt+*`: the element right after a dt. Only the second dt fits. Its `--b` is light blue, and its p follows.

`dt` and `dt+*` have the same specificity, so the last one wins. `+*` comes after the `--b` of dt, and the light blue stays. The margin and the mirror image are written after the nested rule. They still go to both dt.

### 3. The box

Everything has 30px of padding. For html and body, it adds up with the default margin of body: 30 + 8 + 30 = 68px. The dt starts from there, plus its own margins:

- left: 68 + 32 = 100;
- top: 68 + 22 = 90.

It has the same margin on the right, so its width is 400 − 2 × 100 = 200px. For the height, p is empty: it is only its padding, 60px. The dt adds its own padding around it: 60 + 60 = 120px.

### 4. The tilted bar

Inside the dt, there are 200 − 60 = 140px. The -50px margins push p out on both sides: 140 + 2 × 50 = 240px. It is 60px high, and `5vw`, 5% of 400px, rounds its corners by 20px.

`rotate:30deg` turns it around its center, (200, 150). That is the center of the dt too. The bar now sticks out at the top left and at the bottom right.

### 5. The mirror image, on the box itself

`-webkit-box-reflect:left` draws a flipped image of the dt, with its p, on its left side. The image of the dt would go from x = -100 to x = 100.

The second value is the gap between the box and its image. The percentage counts from the width of the dt: -100% is -200px. The image comes back to the right by its whole width, from x = 100 to x = 300. It is exactly on the dt.

The box is symmetrical, so its image changes nothing. The bar is not: its image leans the other way. The two bars make a cross, and the four round ends are there. The box fills the space between them, at the top, at the bottom and on the sides.

In my Chrome, the image is painted under the original. It makes no difference here, since both have the same color.

### 6. The second dt climbs, then shrinks

The second dt should start below the first one. Their two margins meet, and they collapse: -142 from the first one, 22 from the second one. With a negative and a positive margin, the result is the sum: 22 − 142 = -120px. That is minus the height of a dt, so the second one lands right on the first.

`scale:.5` then shrinks it around its center, with its p and its mirror image. The box is 100 × 60px, the bars are 120 × 30px, and the corners have a radius of 10px.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| navy blue bone, with the ends | 88 to 312 | 71 to 229 | 224 × 158px |
| its straight sides | 100 to 300 | 90 to 210 | 200 × 120px |
| straight sides of the light blue bone | 150 to 250 | 120 to 180 | 100 × 60px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The mirror image takes 31 characters. Without it (161 characters), each bone loses two ends, and 2,881 pixels change.
- The other way is a second p in each dt, turned by -30° and brought back over the first one with a -60px margin. The dt then needs a `height:60`. That takes 197 characters, and 950 pixels change, by 9 levels out of 255 at most.
- `-100%` is one character shorter than `-200px`, which gives the same picture. Without that gap, `left` alone (186 characters), the images stay on the left, and 17,514 pixels change.
- The variable gives one color to two elements. With `color` in its place, `background:currentcolor` on `*` and `&{color:F0CD48` for the yellow, the same picture takes 206 characters.
- The yellow is the fallback of `var()`. With a `--b` for html in its own rule, `&{--b:#F0CD48}`, the same picture takes 198 characters.
- `+*` is nested in the middle of the rule, where its `}` also separates two declarations. At the end of the rule, it needs one more `;`, and the same picture takes 193 characters. Outside, as `dt+*{…}`, it takes 194.
- The nested rule has to come after `--b:#243D83`. Before it (192 characters too), the navy blue wins, the small bone disappears, and 7,130 pixels change.
- A dt closes the previous one. With two div, the first one needs its `</div>`, and the same picture takes 201 characters.
- `margin:0-50` also removes the default margins of p. Without this declaration (180 characters), the dt is 152px high, p is only 140px wide, and 15,742 pixels change.
- `5vw` is one character shorter than `20px`. Without the round corners (174 characters), 1,927 pixels change.
- No space before the minus signs in `32-142` and `0-50`. With them, the same picture takes 194 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 204 characters.
- The two `#` of `--b` have to stay: `background` does not accept a color without it. Without the first one (191 characters), the navy blue is gone, and 21,410 pixels change.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 202 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,163 pixels differ from the target. 804 of them are on the edges of the two bones. The 359 others are inside the shapes, and they are off by a single level out of 255. The horizontal and vertical sides are at the same place.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and both bones disappear: 28,282 pixels change. With a doctype and `px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

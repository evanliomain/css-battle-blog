---
title: "The variable finishes the corners: a giant 2 in 126 characters"
ref: 2024-12-06
permalink: /2024/12/06/the-variable-finishes-the-corners/
description: "How three empty p, stacked by a negative margin, and one border-radius with a variable at the end, draw the giant 2 of the December 6, 2024 CSS Battle target."
target: /assets/targets/2024-12-06.png
target_url: https://cssbattle.dev/play/l4Mx1tHWDAlWYJdaXCR4
colors: ["#f3ac3c", "#0b2429"]
player: levito
chars: 126
score: 720.37
match: 100
code: |
  <p><p><p><style>p{margin:180 102-300;border:32q solid#F3AC3C}*+*{+p{--r:1in 0 0}background:#0B2429;border-radius:1in var(--r,0
---

The December 6 target shows a giant orange 2 on a very dark blue background. Its right side is a half circle, its base is square, and two thin dark points cut into it, one from the left and one from the right. Veit Lehmann cuts the 2 into three bands of the same size, one on top of the other. Each band is an empty p, made of nothing but its border. A single `border-radius` rounds the corners: it writes the first value, and a variable writes the rest.

Use **Teaching colors** to tell the three bands apart, and **Wide view** to see where they start without the negative margin.

{% include animations/2024-12-06.html lang=page.lang %}

## The code, spaced out

```css
<p><p><p>                       /* three empty bands */
<style>
p {
  margin: 180 102 -300;         /* sides at x = 110 and x = 290, each p above the last */
  border: 32q solid#F3AC3C      /* 30px, so 60px high */
}
* + * {                         /* body, second p, third p */
  + p {                         /* third p only */
    --r: 1in 0 0                /* the end of its radius */
  }
  background: #0B2429;          /* the canvas, thanks to body */
  border-radius: 1in var(--r,0  /* 1in 0, or 1in 1in 0 0 */
```

## How it works

### 1. Three borders with nothing inside

The browser adds html, head and body. A new `<p>` closes the one before, so the three p come one after the other in body. The `<style>` tag ends up inside the last one, and it is not displayed. The three p are empty.

`32q` is 30.24px, because a `q` is a quarter of a millimeter. My Chrome rounds a border down to a whole number of pixels: 30px. An empty p has no height of its own, so its top border and its bottom border touch: 30 + 30 = 60px. Each p is a solid band.

The page has no doctype, so it is in quirks mode, where a margin without a unit is read in pixels. body keeps its default margin of 8px, and each p adds 102px. The band is 400 − 2 × (8 + 102) = 180px wide, from x = 110 to x = 290.

### 2. Stacked from the bottom up

The first p starts at y = 180: its top margin and the one of body merge, and the larger one wins.

Between two p, the bottom margin of one meets the top margin of the next. When one is negative, the browser adds them: 180 − 300 = -120px. A band is 60px high, so the next one starts 60 − 120 = -60px from the top of the one before, which means 60px above it. It is exactly the height of a band.

| | with `180 102 0` | with `180 102-300` |
| --- | --- | --- |
| first p, y | 180 to 240 | 180 to 240 |
| second p, y | 420 to 480 | 120 to 180 |
| third p, y | 660 to 720 | 60 to 120 |

So the first p in the code is the bottom of the 2, and the last one is the top.

### 3. The first p is left out

`*+*` matches an element that comes right after another one, with the same parent. Here:

- body comes after head;
- the second p comes after the first;
- the third p comes after the second.

The first p comes after nothing. It gets no radius, and the base of the 2 needs none.

Inside this rule, `+p` means `*+*+p`: a p that comes after an element that comes after another one. It takes two elements before it, so only the third p matches.

### 4. The variable writes the end of the radius

`border-radius` always starts with `1in`. Then comes `var(--r,0`: the value of `--r`, or `0` if there is no `--r`. The browser closes the parenthesis by itself at the end of the code.

- **On the second p**, there is no `--r`: the radius is `1in 0`. With two values, the first one is for the top left and bottom right corners, the second one for the two others.
- **On the third p**, `--r` is `1in 0 0`: the radius is `1in 1in 0 0`. With four values, the corners are read clockwise from the top left. The two top corners are round, the two others are square.

The top left corner is round on both. The variable only decides where the other one goes.

| | `--r` | radius | round corners |
| --- | --- | --- | --- |
| first p | not set | `0` | none |
| second p | not set | `1in 0` | top left, bottom right |
| third p | `1in 0 0` | `1in 1in 0 0` | top left, top right |

### 5. 96px that become 60px

`1in` is 96px, but a band is only 60px high. When the corners of a side do not fit, the browser reduces them all in the same proportion: 96 × 60 ÷ 96 = 60px. Each round corner is a quarter circle as high as the band.

On the right, the top corner of the third p and the bottom corner of the second p have the same center, at (230, 120). Together they make a half circle, 120px high.

On the left, both round corners are at the top. The curve of the second p starts at (170, 120), right under the flat bottom of the third p. It leaves a thin dark point between the two bands. On the right, the curve of the second p ends at (230, 180), on top of the first p, and makes the other point.

### 6. The background comes from body

The `background` is in the `*+*` rule, so body gets it, and so do two of the p. html has no background, so the one of body goes to the whole canvas. body gets a radius too, but it does not show. On the p, the background does not show either: the border covers it all. Painted red on these two p, it does not change a single pixel.

### 7. Against the target

| | render | target |
| --- | --- | --- |
| the 2, x | 110 to 290 | 110 to 290 |
| the 2, y | 60 to 240 | 60 to 240 |
| point on the left, under | y = 120 | y = 120 |
| point on the right, above | y = 180 | y = 180 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable saves a second `border-radius`. With `border-radius:1in 0`, then `border-radius:1in 1in 0 0` for the third p, the same picture takes 132 characters.
- Without the rule of `--r` (111 characters), the third p gets the same diagonal as the second, and 1,384 pixels change.
- The fallback counts. With `var(--r,` and nothing after the comma (125 characters), the four corners of the second p are round, and 1,646 pixels change. With `var(--r` (124 characters), the second p has no radius at all, and 1,663 pixels change.
- `*+*` spares the first p. With `*` (124 characters), the rule reaches it too, and `+p` matches the second p as well: 3,229 pixels change.
- `*+*` also reaches body, for the background. With `body,p+p`, the same picture takes 131 characters. With the background in its own rule, `&{background:#0B2429}`, it takes 128.
- In the rule of the p (126 characters too), the background does not reach body. The canvas stays white, and 90,922 pixels change.
- The nested rule comes first. At the end of the `*+*` rule, it saves its own `}`, but `var(` has to be closed and a `;` is needed: 127 characters for the same picture. As a separate rule, `*+*+p{` before `*+*{`, it takes 129.
- One margin places the three bands. With `-240` (126 characters too), the three p land on the same spot, from y = 180 to y = 240, and 18,932 pixels change.
- Each `<p>` is a band. With two of them (123 characters), the top of the 2 is missing, and 9,353 pixels change.
- `32q` is one character shorter than `30px`, which gives the same picture in 127 characters. With `31q`, the border is 29px, and 3,228 pixels change.
- `1in` only has to be big enough. With `60px`, the real radius, twice, the same picture takes 128 characters. Quirks mode does not help here: with `60`, without a unit, the radius is ignored, and 3,330 pixels change.
- `102-300` needs no space: a minus sign starts a new number. With a space, the same picture takes 127 characters.
- The margins have no unit. With `px`, the space before `-300px` has to come back, and the same picture takes 133 characters.
- No space before the `#` of the border. With it, the same picture takes 127 characters.
- Nothing is closed at the end, not even `var(`. With `)}</style>` added, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 448 pixels differ from the target. All of them are on the edges of the four quarter circles, less than 1px away from the curve. The straight edges are identical.

The page is 592px high, so it scrolls. My renders hide the scroll bar. When it shows, it takes 15px in my Chrome, and the 2 is only 165px wide.

The page must have no doctype. With one, the margins without a unit are ignored, and 51,588 pixels change. Here, adding `px` is enough: I get the same picture again. The CSS Battle judge gives the official code a 100% match.

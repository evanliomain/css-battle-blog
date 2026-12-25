---
title: "The roof is a border with nothing inside: a temple in 142 characters"
ref: 2025-03-21
permalink: /2025/03/21/the-roof-is-a-border-with-nothing-inside/
description: "How one border rule at three zoom levels, on html, body and an empty p, draws the temple of the March 21, 2025 CSS Battle target."
target: /assets/targets/2025-03-21.png
target_url: https://cssbattle.dev/play/qEsgGoVQNULYpu0gGpuY
colors: ["#a9fffc", "#1a353c", "#31798f"]
player: selenit
chars: 142
score: 703.34
match: 100
code: |
  <p><style>*{border:solid 5em#A9FFFC;border-bottom:solid 4em#1A353C;background:#31798F;margin:-68%0;*{zoom:75%;margin:53;*{zoom:2.5;margin:1-69
---

The March 21 target looks like a Greek temple. On a pale turquoise background, a wide dark triangle stands on three teal columns that go down to the bottom of the canvas. Ilya Streltsyn gives the same borders to html, body and an empty p: three pale ones, and a dark one at the bottom. `zoom` then changes their size. html and body make the columns. p, which only has borders, makes the roof.

Use **Teaching colors** to tell the boxes apart: each one has its own color, light for its pale borders and dark for its bottom border. **Wide view** shows how far html and body go past the canvas.

{% include animations/2025-03-21.html lang=page.lang %}

## The code, spaced out

```css
<p>                               /* empty: the roof */
<style>
* {                               /* html, body and p */
  border: solid 5em#A9FFFC;       /* pale, 80px before the zooms */
  border-bottom: solid 4em#1A353C;  /* dark, 64px before the zooms */
  background: #31798F;            /* teal: the columns */
  margin: -68%0;                  /* html only, in the end: -272px */
  * {                             /* body and p */
    zoom: 75%;                    /* body only, in the end */
    margin: 53;                   /* 39.75px once zoomed */
    * {                           /* p */
      zoom: 2.5;                  /* 0.75 × 2.5 = 1.875 */
      margin: 1-69                /* 1.875px and -129.375px */
```

## How it works

### 1. Three boxes, three levels of `*`

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The rules are nested. The first `*` matches all three. The second one is `* *`: an element inside another one, so body and p. The third one is `* * *`, so p. When several rules set the same property, the last one wins. Each box ends up with its own margin, and all three share the borders and the background.

### 2. One border, three sizes

`5em` is 80px and `4em` is 64px. `zoom` then multiplies the size of the box, with its borders and its margins. It also applies to what is inside: the 2.5 of p is multiplied by the 0.75 of body.

| | total zoom | pale borders | bottom border |
| --- | --- | --- | --- |
| html | 1 | 80px | 64px |
| body | 0.75 | 60px | 48px |
| p | 1.875 | 150px | 120px |

And this is where I measure the boxes:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | -272 to 572 | 400 × 844px |
| body | 119.75 to 280.25 | -152.25 to 468.25 | 160.5 × 620.5px |
| p | 50.375 to 350.375 | -90.375 to 179.625 | 300 × 270px |

In my Chrome, the edges are painted on whole pixels: x = 120 and 280 for body, x = 50 and 350 and y = 180 for p.

### 3. Two boxes much higher than the canvas

A margin in percent is measured on the width, even at the top and at the bottom: 68% of 400 is 272px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins. They are negative, so they add up: 300 + 2 × 272 = 844px.

body fills html the same way. Between the top and bottom borders of html, there are 844 − 80 − 64 = 700px. body takes off its two margins: 700 − 2 × 39.75 = 620.5px.

So the dark borders of html and body are below the canvas. The one of body starts at y = 420.25, the one of html at y = 508.

### 4. Three columns

On the canvas, only the sides of html and body are left. From left to right:

| x | what shows |
| --- | --- |
| 0 to 80 | left border of html |
| 80 to 120 | background of html: first column |
| 120 to 180 | left border of body |
| 180 to 220 | inside of body: second column |
| 220 to 280 | right border of body |
| 280 to 320 | background of html: third column |
| 320 to 400 | right border of html |

In the middle, body paints its own background. It has the same color as the one of html behind it: with a see-through body, no pixel changes.

### 5. A roof made of borders

Between the borders of body, 40.5px are left. The margin of p, -69, is -129.375px once zoomed. It widens p to 40.5 + 2 × 129.375 = 299.25px. But its two side borders already take 300px. So nothing is left for the content: its width is 0. p is empty, so its height is 0 too.

Where two borders meet, the corner is cut along a slanted line. Here, there is nothing between the borders, so the four lines meet at one point, and each border becomes a triangle. The bottom one is 300px wide and 120px high. This is the roof.

Its tip is 150px below the top of p, at y = 60. Its base is at y = 180.

### 6. A sky made of borders too

The columns don't stop at the roof. The ones of html start at y = -192, the one of body at y = -92.25.

p is painted after html and body. Its three other borders are pale, like the background. They hide the columns above the roof and on both sides of it. Without the p, the three columns go up to the top of the canvas.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| roof | 200 at the tip, 50 to 350 at the base | 60 to 180 |
| columns | 80 to 120, 180 to 220, 280 to 320 | 180 to 300 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One rule gives its borders and its background to three boxes. `zoom` then changes the size of each one. With two font sizes instead of the zooms, `font:9pt a` and `font:5ch a`, the shortest version I wrote takes 147 characters for the same picture.
- `border` first, `border-bottom` next: the second one only replaces the bottom. In the other order (142 characters too), `border` replaces everything, the roof becomes pale, and 21,840 pixels change.
- The bottom border has its own thickness. With `border-bottom-color:#1A353C` (139 characters), the roof is 150px high in place of 120px, and 12,090 pixels change.
- `5em` is one character shorter than `80px`, and `4em` one shorter than `64px`. Each of these gives the same picture in 143 characters.
- `-68%` is as long as `-272`, but `-272` needs a space before the `0`: the same picture then takes 143 characters.
- Without `margin:-68%0` (129 characters), html starts at the top of the canvas, the roof goes out at the bottom, and 39,456 pixels change. With the margin at the top only, `-68%0 0` (144 characters), the dark borders of html and body come back on the canvas, and 18,475 pixels change.
- The `0` keeps html at the width of the canvas. Without it (141 characters), html also grows by 272px on each side, and 63,840 pixels change.
- Without `zoom:2.5` (133 characters), p takes the 75% of `* *`. It is too small and sits above the canvas. The columns go up to the top, and 32,064 pixels change.
- Without `zoom:75%` (133 characters), body and p are both too big, and 48,750 pixels change.
- With one value, `margin:-69` (141 characters), p moves up by 131.25px, and 37,920 pixels change.
- The rules are nested. Written side by side, with `* *{` and `p{`, they take 144 characters for the same picture.
- No space after `%`, before `#` or before a minus sign. Each of them would cost one character.
- The margins have no unit: quirks mode reads them as pixels. With `px`, `1-69` also needs a space, and the same picture takes 149 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 153 characters.

## If you try it at home

In my Chrome (version 159, on macOS, when this was written), 480 pixels differ from the target. All of them are on the two slanted edges of the roof, which are less than 0.7px away from the target, measured along a row. The base of the roof and the columns are identical. A headless Chrome 134, from March 2025, also gives me 480 different pixels, on the same edges.

On a high-density screen, half pixels show. At twice the size, the middle column ends at x = 220.5 and the third one starts at x = 280.5.

The page must have no doctype. With one, the margins without a unit are ignored and html no longer fills the height: the three boxes end up above the canvas. Everything is teal, and 105,600 pixels change. Adding `px` is not enough: html and body are too short, their dark borders show, and 18,475 pixels change. The CSS Battle judge gives the official code a 100% match.

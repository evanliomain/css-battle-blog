---
title: "The nose is a corner of body: 3D glasses in 174 characters"
ref: 2025-08-05
permalink: /2025/08/05/the-nose-is-a-corner-of-body/
description: "How three shadows of html, and body turned by 45 degrees with a tiny font, draw the 3D glasses of the August 5, 2025 CSS Battle target."
target: /assets/targets/2025-08-05.png
target_url: https://cssbattle.dev/play/7dleRRSShJjeUasHRb1o
colors: ["#423f36", "#feff58", "#d94e4e", "#3e5aa9"]
player: selenit
chars: 174
score: 676.18
match: 100
code: |
  .<style>*{border-radius:14em/3lh;background:#423F36}&{margin:12-109 228;box-shadow:-4in 6lh#D94E4E,4in 6lh#3E5AA9,0 6lh 0 5vw#FEFF58;*{margin:31%178-393;rotate:45deg;font:9%a
---

The August 5 target looks like a close-up of paper 3D glasses. A bright yellow band crosses a dark gray-brown background from side to side. It has a red lens on the left, a blue lens on the right, and a dark bump in the middle, where the nose goes. Ilya Streltsyn draws the band and the lenses with three shadows of html. The nose is one corner of body, turned by 45 degrees. A tiny font gives body smaller round corners than html, with the same `border-radius`.

Use **Wide view** to see the whole shape of the band and of body, and **Teaching colors** to see html and body, which have the color of the background.

{% include animations/2025-08-05.html lang=page.lang %}

## The code, spaced out

```css
.                               /* a bit of text for body */
<style>
* {                             /* html and body */
  border-radius: 14em/3lh;      /* follows the font of each box */
  background: #423F36           /* the canvas, and the nose */
}
& {                             /* html */
  margin: 12-109 228;           /* 618 × 60px, wider than the canvas */
  box-shadow:
    -4in 6lh#D94E4E,            /* red lens */
    4in 6lh#3E5AA9,             /* blue lens */
    0 6lh 0 5vw#FEFF58;         /* yellow band, 20px bigger on each side */
  * {                           /* body */
    margin: 31%178-393;         /* 262 × 261.42px, below the band */
    rotate: 45deg;              /* one corner goes up */
    font: 9%a                   /* 1.44px: small corners */
```

## How it works

### 1. A bar wider than the canvas

`&` matches html. Its margins are 12px at the top, -109px on the sides and 228px at the bottom.

- Width: 400 + 2 × 109 = 618px, from x = -109 to x = 509.
- Height: the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 12 − 228 = 60px.

html goes from y = 12 to y = 72. It has the color of the canvas, so only its shadows show.

The code starts with a period. It is text, and it ends up in body. In my Chrome, without it, body is empty and html is 251.58px high: its 60px, plus the 191.58px of the top margin of body.

### 2. Half-ellipse ends

In `14em/3lh`, the value before the slash is the horizontal radius, and the one after it is the vertical radius. `em` is the size of the font, and `lh` is the height of a line. For html, they are 16px and 18px in my Chrome, so the radius is 224px by 54px.

Two corners share each side, and 2 × 54 = 108px is more than the 60px of html. The browser scales all the radii down by the same factor, 60 / 108. They become 124.44px by 30px. The two corners of a side then meet halfway, and each end of html is half an ellipse.

### 3. Three shadows, two lenses and a band

`4in` is 4 × 96 = 384px, and `6lh` is 6 × 18 = 108px. The three shadows go down by 108px:

| shadow | moves by | x | y |
| --- | --- | --- | --- |
| red | -384px, 108px | -493 to 125 | 120 to 180 |
| blue | 384px, 108px | 275 to 893 | 120 to 180 |
| yellow | 0, 108px | -129 to 529 | 100 to 200 |

The red shadow only shows its right end, and the blue one its left end. Those are the two lenses.

The yellow shadow has a blur of 0 and a spread of `5vw`, 5% of 400px: it is 20px bigger on each side. The first shadow of a list goes on top. The yellow one is the last, so it is under the two lenses.

### 4. body, below the band

The nested `*` matches body. A margin in % is a part of the width of the parent, even at the top: 31% of 618px is 191.58px.

- Width: 618 − 2 × 178 = 262px.
- Height: in quirks mode, body fills html too, minus its own margins. That is 60 − 191.58 + 393 = 261.42px.

Without the rotation, body goes from x = 69 to x = 331, and from y = 203.58 to y = 465. It is almost a square, and it starts just below the band.

### 5. The same radius, a tiny font

body gets `border-radius:14em/3lh` too, from the first rule. With the font of html, its corners would be 131px by 31.58px once scaled down. They would be too flat for the nose.

`font:9%a` sets a font size of 9% of 16px, so 1.44px. The `a` is the name of a font that does not exist: `font` needs a name to be valid. The radius follows:

- 14em is 14 × 1.44 = 20.16px;
- 3lh is 24px in my Chrome, where a line of body is now 8px high.

The four corners are now small and almost round.

### 6. An eighth of a turn

`rotate:45deg` turns body around its center, at x = 200, y = 334.29. Its top left corner goes straight up into the yellow band. body is painted after the shadows of html, so it hides them. It has the color of the canvas: below the band, nothing shows.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| yellow band | 0 to 400 | 100 to 200 |
| red lens | 0 to 125 | 120 to 180 |
| blue lens | 275 to 400 | 120 to 180 |
| bump | 149 to 250 at its base | 157 to 200 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. The counts of changed pixels include the edges of body on the dark background, which change by one level of color at most.

- One radius does two jobs, thanks to the font. With no `font` and a second radius on body, `border-radius:20.16px/24px`, the code takes 192 characters. 8 pixels change, because the period gets bigger.
- Without `font:9%a` (165 characters), the bump is lower and lopsided, and 1,310 pixels change. With `font:9%` (173 characters), the declaration is not valid, and the picture is the same as without it.
- `font-size:9%` gives the same picture in 178 characters.
- The radius has to be in `em` and `lh`. With `224px/54px` (176 characters), html does not change, but body gets the large corners, and 1,308 pixels change.
- With one radius, `14em` (170 characters), the ends of the lenses are half circles, and 3,088 pixels change.
- The period takes one character. Without it (173 characters), html is too high, its shadows only show at the bottom of the canvas, and 43,219 pixels change.
- `6lh` is there three times. With `108px`, the same picture takes 180 characters. `4in` is there twice: with `24pc`, the same picture takes 176 characters. With `20px` in place of `5vw`, 175 characters.
- The order of the shadows matters. With the yellow one first (174 characters too), the lenses disappear, and 12,061 pixels change.
- The background is on `*`, so body has it too. Written in the rule of html (174 characters too), body is see-through, the bump disappears, and 2,908 pixels change.
- `31%178` needs no space after the `%`. With `192 178` (175 characters), body starts 0.42px lower, and 503 pixels change.
- A minus sign, a `#` or a name after a `%` can start a new value without a space. With all the spaces, the same picture takes 181 characters.
- The rule of body is nested. Written after the one of html, `}* *{`, the same picture takes 176 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 186 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 184 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,219 pixels differ from the target:

- 574 are on the edges of the two lenses;
- 208 are on the edge of the bump. Its round tip is up to 1.8px lower than on the target, and its straight slopes are less than 1px away;
- 49 are at the four ends of the yellow band, on its first and last rows: its round corners start just inside the canvas;
- 387 are below the band, on the edges of body, one level of color away from the background;
- the last one is the period of the code. It leaves a dot of one pixel above the bump.

The page must have no doctype. With one, the margins without a unit are ignored, and 28,684 pixels change. Adding `px` is not enough: html has no height, body is only 8px high, and 25,954 pixels change. The CSS Battle judge gives the official code a 100% match.

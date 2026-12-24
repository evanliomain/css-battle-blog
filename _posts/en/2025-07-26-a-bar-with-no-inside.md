---
title: "A bar with no inside: three purple steps in 119 characters"
ref: 2025-07-26
permalink: /2025/07/26/a-bar-with-no-inside/
description: "How one 55px border on html, body and an empty p, and one text color per level, draw the three purple bars of the July 26, 2025 CSS Battle target."
target: /assets/targets/2025-07-26.png
target_url: https://cssbattle.dev/play/zZdnFSfyVpjtoIL6xahW
colors: ["#5528a5", "#6855bf", "#9d8dec"]
player: jrojko
chars: 119
score: 728.67
match: 100
code: |
  <p><style>*{margin:70 100;border-radius:9q;border:solid 59q;color:5528A5;*{margin:-15-75-60;color:6855BF;*{color:9D8DEC
---

The July 26 target shows three stacked bars on a white background. Their corners are round. From top to bottom, each bar is lighter and wider than the one above. Juraj Rojko uses no background at all. html, body and an empty p get the same thick border, and the border takes the color of the text. The boxes overlap, and each one covers the hollow middle of the one behind it.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see html go past the bottom of the canvas in the first steps.

{% include animations/2025-07-26.html lang=page.lang %}

## The code, spaced out

```css
<p>                          /* body > p, empty */
<style>
* {                          /* html, body and p */
  margin: 70 100;            /* html: 200px wide, from y = 70 */
  border-radius: 9q;         /* 8.5px */
  border: solid 59q;         /* 55px in my Chrome, in the text color */
  color: 5528A5;             /* dark, for html */
  * {                        /* body and p */
    margin: -15 -75 -60;     /* top, sides, bottom */
    color: 6855BF;           /* medium, for body */
    * {                      /* p */
      color: 9D8DEC          /* light, for p */
```

## How it works

### 1. Three boxes, one inside the other

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left: html, body and p.

`*` matches all of them. The `*` nested inside it matches everything that is inside another element, so body and p, but not html. The third one matches p, which is two levels down. Each level only changes what it needs: the margins and the color for body, the color alone for p.

| | x | y | size |
| --- | --- | --- | --- |
| html | 100 to 300 | 70 to 250 | 200 × 180px |
| body | 80 to 320 | 110 to 255 | 240 × 145px |
| p | 60 to 340 | 150 to 260 | 280 × 110px |

### 2. A border in the color of the text

`border:solid 59q` gives a style and a thickness, but no color. The border then takes the color of the text of its own box. Changing `color` is enough to change the bar, even though the page has no text.

1q is a quarter of a millimeter, 0.945px. `59q` is 55.75px, and Chrome rounds a border down to a whole number of pixels: 55px.

### 3. Each box is 40px wider

The -75px on the sides make each box wider than the space it is given:

- html: 400 − 2 × 100 = 200px. Between its borders, 200 − 2 × 55 = 90px are left;
- body: 90 + 2 × 75 = 240px. Between its borders, 130px are left;
- p: 130 + 2 × 75 = 280px.

At each level, the borders take 110px and the margins give 150px back. The difference is 40px, 20px on each side.

The top works the same way. Each box starts 55px lower because of the border of its parent, and goes back up by 15px. It starts 40px below its parent, and those 40px are the visible part of the bar above.

### 4. p is only a border

p is empty, so its height is 0. Its top border and its bottom border touch: 2 × 55 = 110px. This is exactly the height of the light bar.

### 5. The holes are hidden

html and body are not solid. They are frames, with a see-through middle:

| | x | y | size |
| --- | --- | --- | --- |
| hole of html | 155 to 245 | 125 to 195 | 90 × 70px |
| hole of body | 135 to 265 | 165 to 200 | 130 × 35px |

body is painted over html, and p over body. The hole of html starts at y = 125, below the top of body (110). The hole of body starts at y = 165, below the top of p (150). The border of body and p cover everything, and no hole can be seen.

### 6. The bottom goes up behind p

The heights are built from the inside. body holds the 110px of p, minus its margins: 110 − 15 − 60 = 35px, plus its two borders, 145px. html holds the 145px of body, minus the same margins: 70px, plus its two borders, 180px.

So html stops at y = 250, body at y = 255, and p at y = 260. The two darker bars end behind the light one. With the same -15px at the bottom as at the top, body would go down to y = 300 and html to y = 340.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| dark bar | 100 to 300 | 70 to 110 | 200 × 40px |
| medium bar | 80 to 320 | 110 to 150 | 240 × 40px |
| light bar | 60 to 340 | 150 to 260 | 280 × 110px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The text color is shorter than a border color. With `border:solid 59q#5528A5`, then `border-color` on body and p, the same picture takes 127 characters.
- The colors have no `#`: quirks mode accepts them for `color`. With the three `#`, the same picture takes 122 characters.
- The light bar of the target is `#9e8dec`, and the code writes `9D8DEC`, one level of red below. `9E8DEC` starts like a number in scientific notation, 9E8. My Chrome refuses it as a color: p keeps the color of body, and 30,762 pixels change. `#9E8DEC` works, in 120 characters.
- `59q` is one character shorter than `55px`, which gives the same picture in 120 characters. It is the only whole number of q that works: `58q` gives a 54px border and 2,478 pixels change, `60q` gives 56px and 2,462 pixels change.
- The third margin value costs three characters. Without the `-60` (116 characters), body and html go past the bottom of the light bar, and 9,578 pixels change. `-55` gives the same picture too, but with `-54` html ends at y = 262, and 420 pixels change.
- No space between the margins: a minus sign is enough to start a new value. With the two spaces, the same picture takes 121 characters.
- The rules are nested. With `* *{` and `* * *{` written after the first rule, the same picture takes 125 characters.
- `<p>` is three characters for one more box. Without it (116 characters), there is no light bar, and 30,771 pixels change.
- The margins have no unit. With `px`, the same picture takes 131 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 130 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 30,822 pixels differ from the target. For 30,698 of them, the difference is a single level at most in each color channel. Almost all of these are the light bar, `#9d8dec` in place of `#9e8dec`. The 124 others are on the edges of the round corners. The straight edges are in the right place.

The page must have no doctype. With one, the margins without a unit and the colors without a `#` are ignored, and 114,476 pixels change. With `px` on the margins and a `#` on the colors, the picture is the same with a doctype. The CSS Battle judge gives the official code a 100% match.

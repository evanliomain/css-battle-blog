---
title: "Two no-break spaces, two 80px lines: a padlock in 152 characters"
ref: 2025-08-13
permalink: /2025/08/13/two-no-break-spaces-two-80px-lines/
description: "How html, body and p share one border, and how two no-break spaces place the opening of the padlock of the August 13, 2025 CSS Battle target."
target: /assets/targets/2025-08-13.png
target_url: https://cssbattle.dev/play/Wb6m4MiVqnfsc2APUzE6
colors: ["#5a9f48", "#23384b"]
player: eguiluz
chars: 152
score: 693.95
match: 100
code: |
   <p> <style>*{background:#5a9f48;border:5vw solid#23384b;margin:30 30%;border-radius:94em;*{margin:60-50-20;*{border-bottom:0;margin:-40 50}font:2%/5pc"
---

The August 13 target shows a padlock outlined in navy blue on a green background. It has an arched shackle at the top, a wide body with round corners, and an opening at the bottom in the middle. David Eguiluz draws one part with each box of the page: the shackle with html, the case with body, the opening with p. All three have the same border. Two no-break spaces, which nobody sees, set the position and the height of p.

Use **Teaching colors** to tell the three boxes and the lines of text apart.

{% include animations/2025-08-13.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                        /* a line of text in body, above p */
<p>&nbsp;                     /* a line of text in p */
<style>
* {                           /* html, body and p */
  background: #5a9f48;
  border: 5vw solid#23384b;   /* 20px */
  margin: 30 30%;             /* html: 160 × 240px */
  border-radius: 94em;        /* depends on the font size of each box */
  * {                         /* body, and p */
    margin: 60-50-20;         /* body: 220 × 160px */
    * {                       /* p */
      border-bottom: 0;       /* open at the bottom */
      margin: -40 50          /* 80px wide, moved up by 40px */
    }
    font: 2%/5pc"             /* tiny font, lines of 80px */
```

## How it works

### 1. Three boxes, three levels of `*`

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The rules are nested the same way. The first `*` matches every element. The second one matches what is inside another element, so body and p. The third one goes one level deeper: of the three boxes, it only matches p. Each level only changes what it needs. The border and the background come from the first one, for all three.

| | x | y | size | radius |
| --- | --- | --- | --- | --- |
| html | 120 to 280 | 30 to 270 | 160 × 240px | 80px |
| body | 90 to 310 | 110 to 270 | 220 × 160px | 30.08px |
| p | 160 to 240 | 170 to 270 | 80 × 100px | 0.6px |

### 2. html makes the shackle

30% of the 400px of the canvas is 120px on each side. That leaves 160px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 30 = 240px.

`94em` is 94 × 16 = 1,504px here. That is far too much for the box, so the browser reduces it to 80px, half the width. The top of html becomes a half circle. The bottom does too, but body will hide it.

### 3. body makes the case

Inside the borders of html, there is a space of 120 × 200px. The margins of body are 60px at the top, -50px on the sides and -20px at the bottom:

- width: 120 + 2 × 50 = 220px, 30px more than html on each side;
- height: 200 − 60 + 20 = 160px. body fills html too in quirks mode, and the -20px take it over the bottom border of html. Both boxes stop at y = 270.

### 4. One radius, three sizes

`font:2%/5pc"` applies to body and p. The size is a percentage of the font of the parent, so it shrinks at each level:

- html: 16px, and `94em` is 1,504px;
- body: 2% of 16px, 0.32px, and `94em` is 30.08px;
- p: 2% of 0.32px, 0.0064px, and `94em` is 0.6px.

A single `border-radius` gives an arch, round corners, and corners that look square. My Chrome reports a font size of 6px on body and p, but the radii it computes do follow the values above.

### 5. The first space moves p down

The code starts with a no-break space, U+00A0. It looks like an ordinary space, but HTML treats it as a character like any other. So it opens body, and takes a line of text there. `5pc` is 5 × 16 = 80px: that is the height of the line, however small the font is.

The inside of body starts at y = 130. The line goes down to y = 210, and p comes after it. Its margin of -40px moves it up to y = 170.

### 6. The second space gives p its height

Another no-break space follows `<p>`. It makes a second line of 80px, this time in p. With the top border, p is 20 + 80 = 100px high, and stops at y = 270, exactly like body.

`border-bottom:0` leaves p open at the bottom. On the sides, the inside of body is 180px wide, so p is 180 − 2 × 50 = 80px wide.

### 7. The green hides the rest

Each box paints its own green background over the previous one:

- the one of body hides the bottom of html. With a see-through body, 5,087 pixels change;
- the one of p hides the middle of the bottom border of body. With a see-through p, a 40 × 20px piece comes back, 800 pixels, and closes the opening.

On the target, I find the same positions: the shackle starts at y = 30, the case goes from x = 90 to x = 310 and from y = 110 to y = 270, and the opening is 40px wide, from x = 180 to x = 220.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The no-break spaces are characters, not entities. With `&nbsp;` twice, the same picture takes 162 characters.
- They cannot be ordinary spaces. With one at the start (152 characters too), the line of body is gone, p moves up by 80px, and 8,002 pixels change. With one after `<p>` (152 characters too), p has only its 20px top border left, and 3,200 pixels change.
- Without the two spaces, p needs `height:80` and `margin:40 50-20`. With `font:2%a` at the end, the same picture takes 158 characters.
- `font` sets the size and the line height together. With `font-size:2%;line-height:5pc`, the same picture takes 168 characters.
- The `"` at the end opens a string that is never closed. It stands for the name of the font, which `font` requires. Without it (151 characters), the whole declaration is ignored, and 13,416 pixels change.
- This is why `font` comes last, after the rule of p. Placed before it, the string has to be closed, and the same picture takes 153 characters.
- `2%` lets `94em` do three jobs. `border-radius:9em` with `21%` has the same length, but the corners of p get a radius of 6.35px, and 335 pixels change.
- Without `border-bottom:0` (136 characters), p closes 20px below the case, and 1,602 pixels change.
- Without the `-20` of body (149 characters), html grows to 300px, body is only 140px high, and 5,924 pixels change.
- The rules are nested. Written side by side, with `p{` and `* *{` after the first one, the same picture takes 154 characters.
- The margins have no unit: quirks mode reads them as pixels. This also makes it possible to write `60-50-20` without spaces. With `px`, the spaces have to come back, and the same picture takes 166 characters. With only the two spaces, it takes 154.
- `5vw` is one character shorter than `20px`, and `5pc` one shorter than `80px`. Each of these gives the same picture in 153 characters.
- No space before the `#` of the border. With it, the same picture takes 153 characters.
- Nothing is closed at the end. With `"}}</style>` added, the same picture takes 163 characters.

## If you try it at home

Copy the code with its no-break spaces: some editors replace them with ordinary spaces.

In my Chrome (version 159 when this was written), 791 pixels differ from the target. 503 are on the edges of the shackle and 286 on the round corners of the case, all less than 1px away from the curve. The last two are the top corners of p, where the color is almost the same. The straight edges are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 53,862 pixels change. Adding `px` is not enough: html is only 220px high, body 140px, and 4,932 pixels change. The CSS Battle judge gives the official code a 100% match.

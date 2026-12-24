---
title: "The same dots, two text colors: a pierced square and two discs in 161 characters"
ref: 2026-01-15
permalink: /2026/01/15/the-same-dots-two-text-colors/
description: "How one dotted border, shared by html and body, draws the January 15, 2026 CSS Battle target."
target: /assets/targets/2026-01-15.png
target_url: https://cssbattle.dev/play/43bs10FqWbsJuzqotnbQ
colors: ["#5aa4b7", "#2b2a4a"]
player: h_blierzt
chars: 161
score: 686.23
match: 100
code: |
  <style>&{box-shadow:0 0 0 11q#2B2A4A,0 0 0 9in}*{border-inline:dotted 53q;color:5AA4B7;margin:85 135;*{background:#2B2A4A;color:2B2A4A;margin:40-127;rotate:20deg
---

The January 15 target shows a dark purple square with four round holes, on a teal background. A purple disc sits at the top left of the square, and another one at the bottom right. H_Bliertz writes one dotted border for html and body. On html, it makes four teal dots: the holes. On body, it makes two purple dots, and a rotation puts them in place.

In the real colors, the holes look like holes. **Teaching colors** show that they are dots, and separate the two shadows of html.

{% include animations/2026-01-15.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                              /* html */
  box-shadow:
    0 0 0 11q #2B2A4A,           /* a purple frame */
    0 0 0 9in;                   /* the teal background */
}
* {                              /* html and body */
  border-inline: dotted 53q;     /* the six discs */
  color: 5AA4B7;                 /* html: teal */
  margin: 85 135;                /* html: 130 × 130px */
  * {                            /* body */
    background: #2B2A4A;         /* goes to the canvas */
    color: 2B2A4A;               /* body: purple */
    margin: 40 -127;             /* body: 284 × 50px */
    rotate: 20deg;
  }
}
```

## How it works

### 1. Three rules, two elements

`&`, outside any other rule, is the root of the page: html. `*` reaches html and body. The nested `*` means "an element inside another element": it matches body, but not html.

body gets the two `*` rules. They have the same weight, and the nested one comes later, so its color and its margins win. It says nothing about the border, so body keeps the one of the first rule.

The `*` rules also reach head and style, but these are not displayed.

### 2. html: a 130px square

- Width: 400 − 2 × 135 = 130px, from x = 135 to 265.
- Height: there is no doctype, so the page is in quirks mode and html fills the height of the window, minus its margins. 300 − 2 × 85 = 130px, from y = 85 to 215.

### 3. Two dotted borders: the four holes

`border-inline` is the left border and the right border. `53q` is 50.09px, and my Chrome rounds it down to 50px.

The dots of a `dotted` border are as wide as the border: here, discs of 50px. On a side of 130px, my Chrome puts two of them, one at each end, with a gap of 30px: 50 + 30 + 50.

The border has no written color, so it takes the text color, `5AA4B7`. A color without its `#` is valid here only because the page is in quirks mode.

On the target, the holes are 50px wide, centered at (160, 110), (240, 110), (160, 190) and (240, 190).

### 4. The purple comes from body

html has no background, so the canvas takes the one of body, `#2B2A4A`. body then paints nothing in its own box. At this point, the whole canvas is purple.

### 5. A 9in shadow: the teal background

`0 0 0 9in` is a shadow with no offset, no blur and a spread of 9in, so 864px on each side. It covers the whole canvas. It has no written color either, so it takes the text color of html: teal.

But a shadow is not painted under its own box, even when this box is transparent. In the 130px square of html, the purple of the canvas still shows, around the four dots.

### 6. An 11q shadow: the edge of the square

The dots of html touch the edges of its box. The target has a margin of 10px around them. This is the job of the other shadow: `11q` is 10.39px, in the same purple. The first shadow of a list is painted over the next ones, so this frame covers the teal.

The purple square is then 150.79px wide in my Chrome. On the target, it is 150px wide, from (125, 75) to (275, 225).

### 7. body: one dot on each side

The content of html is between its two borders: 30px wide, from x = 185 to 215, and 130px high.

- Width: the two margins of -127 make body wider than its parent. 30 + 2 × 127 = 284px, from x = 58 to 342.
- Height: in quirks mode, body fills the height of html, minus its own margins. 130 − 2 × 40 = 50px, from y = 125 to 175.

body is as high as its border is wide, so each side has a single dot. The two discs are centered at (83, 150) and (317, 150). They take the text color of body, `2B2A4A`.

### 8. A 20° turn

body turns around its center, (200, 150), which is also the center of the canvas. The center of each disc is 117px away from it. After 20°, it is 109.94px away sideways and 40.02px away in height.

The discs go to (90.06, 109.98) and (309.94, 190.02). On the target, they are 50px wide too, centered at (90, 110) and (310, 190): at the same heights as the two rows of holes. They don't touch the square: 10px are left between them.

The box of body turns with them, but it is transparent, so only the discs show.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The border is written once for two boxes. With everything for html in the `&` rule, and the border written again for body, the same picture takes 184 characters.
- The text color of html colors both its border and its big shadow. With `#5AA4B7` written in the two places, and `border-color` for body, the same picture takes 169 characters.
- `color:5AA4B7` and `color:2B2A4A` do without the `#`. With it, the same picture takes 163 characters. The background needs it: with `background:2B2A4A` (160 characters), the declaration is ignored, and 9,488 pixels change.
- The background is in the nested rule. The length is the same in the first `*`, but the canvas then takes the one of html, and body paints a purple bar over the holes. 5,160 pixels change.
- The shadows need their own rule. With everything in the first `*` (159 characters), body gets them too, and covers almost all the canvas in purple. 97,433 pixels change.
- `-inline` costs 7 characters. With `border` alone (154 characters), html is 280px high, body is 100px high, and 27,688 pixels change.
- `rotate:20deg` moves the two discs at once. Without it (148 characters), they stay at the height of the center, and 7,423 pixels change.
- `9in` is short, and big enough. A spread of 135px reaches the left and right edges of the canvas. `2in`, which is 192px, gives the same picture in 161 characters too. With `1in`, 23,400 pixels change.
- `53q` is one character shorter than `50px`, and rounded to the same width. With `50px`, the same picture takes 162 characters.
- `11q` is one character shorter than `10px`, and 0.39px away from it. With `10px`, the code takes 162 characters.
- No space before a `#` or before a minus sign. With one in `11q#2B2A4A` and one in `40-127`, the same picture takes 163 characters.
- No unit in the margins. With px, the same picture takes 170 characters: `40px-127px` doesn't work, so the space comes back too.
- `&` is shorter than `html`. With `html`, the same picture takes 164 characters.
- The nested `*` is shorter than a `body` rule. With `}body{`, the same picture takes 164 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 171 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,325 pixels differ from the target by more than 8 levels on a channel. 604 of them are a line one pixel wide around the purple square: with `11q`, its edges fall between two pixels, and Chrome blends the two colors there. With `10px`, this line disappears. The 721 others are on the outlines of the six discs. The two colors are exactly the ones of the target.

The page must have no doctype. With one, and with the units and the two `#` written, html is only 40px high and body has a height of 0: the two purple discs disappear, and only two holes are left. The CSS Battle judge gives the official code a 100% match.

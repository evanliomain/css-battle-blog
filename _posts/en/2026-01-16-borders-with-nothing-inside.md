---
title: "Borders with nothing inside: a bitten band and three squares in 128 characters"
ref: 2026-01-16
permalink: /2026/01/16/borders-with-nothing-inside/
description: "How one dashed border, its shadow and a hidden disc draw the January 16, 2026 CSS Battle target."
target: /assets/targets/2026-01-16.png
target_url: https://cssbattle.dev/play/BcfBYpWBbOLfQFhYVW34
colors: ["#0f3a22", "#fbfae2", "#279b5a"]
player: h_blierzt
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:#0F3A22}&{margin:45%95;border:dashed 32q#FBFAE2;box-shadow:0-30vw#3C7A;*{border-radius:50%;margin:-110 25 10
---

The January 16 target shows a green band above three cream squares, on a dark green background. A disc of the background color bites the bottom of the band and the top of the middle square. H_Bliertz gives html margins so big that its content has no height. Its top and bottom borders touch, and their dashes make the three squares. The band is the shadow of html, and the disc is body.

Everything you see is in the canvas. The **Wide view** shows the bottom margin, which goes past it, and **Teaching colors** separate the four borders.

{% include animations/2026-01-16.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  background: #0F3A22;
}
& {                              /* html: 210 × 60px */
  margin: 45% 95;
  border: dashed 32q #FBFAE2;    /* the three squares */
  box-shadow: 0 -30vw #3C7A;     /* the green band */
  * {                            /* body: 100 × 100px */
    border-radius: 50%;          /* the disc */
    margin: -110 25 10;
  }
}
```

## How it works

### 1. Three rules, two elements

`*` reaches html and body. `&`, outside any other rule, is the root of the page: html. The `*` nested in it means "an element inside html": it matches body.

The first rule gives both the background. The two others reach one element each, so the two margins never compete.

The two `*` rules also reach head and style, but these are not displayed.

### 2. html: 210 × 60px, all border

`45%95` is two values: 45% at the top and at the bottom, 95 on the left and on the right. A margin in % is always a part of the width, even at the top and at the bottom. The canvas is 400px wide, so 45% is 180px.

- Width: 400 − 2 × 95 = 210px, from x = 95 to 305.
- Height: there is no doctype, so the page is in quirks mode and html fills the height of the window, minus its margins. But 300 − 2 × 180 is −60, and a height can't be negative. The content gets 0, and only the borders are left.

`32q` is 30.24px, and my Chrome rounds this border down to 30px. Two borders of 30px make a box 60px high, from y = 180 to 240.

### 3. A dashed border: three squares

In my Chrome, a dash is here 60px long, twice as long as the border is wide. On 210px, there are three dashes and two gaps of 15px: 60 + 15 + 60 + 15 + 60.

The top border gives three dashes of 60 × 30px. The bottom border gives the same three, right below, because there is nothing between the two. Each pair makes a square of 60 × 60px.

`border` also draws the left and right borders. I colored them to see them: they are two triangles, inside the two outer squares. They add no shape, but they have a use: they take 30px on each side of the content, and body gets its width from it.

On the target, the squares go from y = 180 to 240, at x = 95 to 155, 170 to 230 and 245 to 305.

### 4. The shadow of html: the band

`0-30vw#3C7A` is an offset of 0 to the right and of -30vw down, so 120px up. There is no blur and no spread.

The shadow has the size of html with its borders, 210 × 60px. It doesn't follow the dashes: it is a full rectangle, from y = 60 to 120. This is the band of the target, from (95, 60) to (305, 120).

`#3C7A` has four digits, and the last one is the opacity: A is 10/15, so 67%. Over the dark green, it gives `#279b5a`.

### 5. body: 100 × 100px

The content of html starts at (125, 210). It is 150px wide and has no height.

- Width: 150 − 25 − 25 = 100px, from x = 150 to 250.
- Height: in quirks mode, body fills the height of html, minus its own margins. A negative margin adds height: 0 + 110 − 10 = 100px, from y = 100 to 200.

The three values of `-110 25 10` are the top, the two sides and the bottom.

### 6. A disc you only see by what it hides

The box is a square, so `border-radius:50%` makes a true circle, 50px in radius, centered at (200, 150).

The background of html goes to the canvas. body keeps its own, in the same dark green. body is a child of html, so it is painted over the shadow and over the border.

- It bites the band over 20px in height, and over 80px in width at the bottom edge, from x = 160 to 240.
- It bites the middle square over 20px at x = 200, and over 10px on its two sides.
- It doesn't touch the two outer squares.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The dashes make three squares with one border. With `solid` (127 characters), the gaps close, and 1,710 pixels change.
- `border` alone is enough. With `border-block`, body gets wider, so its side margins must go from 25 to 55: the same picture then takes 134 characters.
- `45%` replaces `180`: the `%` also saves the space that follows. With `180 95`, the same picture takes 129 characters.
- The background is in a rule for the two elements. With only `&{background:#0F3A22;` at the start (126 characters), body is transparent, the disc no longer shows, and 2,305 pixels change.
- html needs its own rule. With everything in the first `*` (126 characters), body gets a dashed border and a shadow too, and 12,580 pixels change.
- The `10` at the end is what makes a circle. Without it (125 characters), the bottom margin is -110 too, body is 220px high, and the ellipse covers the middle square. 3,897 pixels change.
- `border-radius:50%;` costs 18 characters. Without it (110 characters), body is a square, and 1,476 pixels change.
- `50%` is one character shorter than `50px`. With `50px`, the same picture takes 129 characters.
- `#3C7A` is short. With `#279b5a`, the color it gives, the same picture takes 130 characters.
- `32q` is one character shorter than `30px`, and rounded to the same width. With `30px`, the same picture takes 129 characters.
- `-30vw` is one character shorter than `-120px`. With `-120px`, the same picture takes 129 characters.
- No space after a `%`, before a `#` or before a minus sign. With one in these four places, the same picture takes 132 characters.
- No unit in the margins. With px, the same picture takes 136 characters.
- `&` is shorter than `html`. With `html`, the same picture takes 131 characters.
- The nested `*` is shorter than a `body` rule. With `}body{`, the same picture takes 131 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 138 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the straight edges of the band and of the squares are where the target puts them. The target is a JPEG image, and its colors are not perfectly flat: 1,130 pixels differ from my render by more than 8 levels on a channel. By more than 32 levels, 62 pixels are left, all on the outline of the disc. The green of the band is one level away on each channel: `#279b5a` in my render, `#289c5b` in the target.

The page is 420px high, because of the bottom margin. Hide the scrollbar: with a visible one of 15px, html is only 195px wide, and everything moves.

The page must have no doctype. With one, and with the units written in the margins, body has a height of 0: the disc disappears, and the band and the squares are whole. The CSS Battle judge gives the official code a 100% match.

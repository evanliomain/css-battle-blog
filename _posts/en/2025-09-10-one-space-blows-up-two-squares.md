---
title: "One space blows up two squares: a double arrow in 153 characters"
ref: 2025-09-10
permalink: /2025/09/10/one-space-blows-up-two-squares/
description: "How one border on three boxes, a no-break space and an eighth of a turn draw the double arrow of the September 10, 2025 CSS Battle target."
target: /assets/targets/2025-09-10.png
target_url: https://cssbattle.dev/play/1UsNSfamUsiKsDiRCKi1
colors: ["#b0c0ef", "#3e5aa9"]
player: gunnar
chars: 153
score: 693.06
match: 100
code: |
  <dl><p> <style>dl{margin:-130-40;font:3em/2.5'';rotate:45deg}p{margin:10}&{margin:33%92;background:#57d7;*{border:solid.63em#3E5AA9;clip-path:inset(-200%
---

The September 10 target shows a long blue arrow on a lavender blue background. It points both ways, with a double chevron at each end and a bar in the middle. Gunnar Bittersmann draws no chevron at all: they are two square frames, one inside the other, standing on a corner, with the top and the bottom cut off. A single no-break space gives the squares their height.

Use **Teaching colors** to tell the three frames apart, and **Wide view** to see the corners that go past the canvas.

{% include animations/2025-09-10.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>&nbsp;                     /* a real no-break space: 1 character */
<style>
dl {
  margin: -130-40;                /* sticks out of body on every side */
  font: 3em/2.5'';                /* 48px font, 120px line */
  rotate: 45deg                   /* p turns with it */
}
p { margin: 10 }                  /* the gap between the two frames */
& {                               /* html */
  margin: 33%92;                  /* 132px and 92px: 216 × 36px are left */
  background: #57d7;              /* see-through, over white */
  * {                             /* body, dl and p */
    border: solid.63em#3E5AA9;    /* 10px on body, 30px on dl and p */
    clip-path: inset(-200%        /* on body: 40px above and below */
```

## How it works

### 1. Three frames, one inside the other

`<dl>` is in body, and `<p>` is in dl. The `<style>` tag ends up in p, and it is not displayed. The rule on `*` gives the same border to body, dl and p. html has no border: it only sets the place and the background.

Here are the boxes I measure, with dl and p before the rotation:

| | x | y | size | border |
| --- | --- | --- | --- | --- |
| html | 92 to 308 | 132 to 168 | 216 × 36px | none |
| body | 100 to 300 | 140 to 160 | 200 × 20px | 10px |
| dl | 70 to 330 | 20 to 280 | 260 × 260px | 30px |
| p | 110 to 290 | 60 to 240 | 180 × 180px | 30px |

### 2. body is the bar

A margin in percent is counted on the width, even at the top and at the bottom. 33% of 400px is 132px, and 300 − 2 × 132 = 36px are left for the height of html. On the sides, 400 − 2 × 92 = 216px are left.

The code does not touch the margin of body, so body keeps the 8px that the browser gives it. That leaves 200 × 20px. Its font is 16px, so its border is .63 × 16 = 10.08px, drawn as 10px. The top border and the bottom border fill the 20px: body has no inside left, and it looks like a solid bar.

### 3. The same border, three times thicker

`3em` makes the font of dl three times bigger: 48px. p inherits it. The border is written in `em`, so it follows: .63 × 48 = 30.24px, drawn as 30px.

### 4. The no-break space makes the squares

`/2.5` sets the line height: 2.5 × 48 = 120px. p needs a line to use it. A normal space alone would collapse. A no-break space is real text, so p gets one line of 120px. With its two borders, 120 + 2 × 30 = 180px.

Without this space, or with a normal one, p is only 60px high, dl is 140px high, and 19,200 pixels change.

The widths match these heights:

- body has 180px of room between its borders, and dl takes 40px more on each side: 180 + 2 × 40 = 260px;
- inside the borders of dl, 200px are left. Minus the margins of p, that is 200 − 2 × 10 = 180px.

For the height, dl holds the 180px of p, its two margins of 10px and its own borders: 260px. The two frames are squares, with a gap of 10px between them.

The vertical margins of dl, twice -130px, cancel these 260px exactly. For body, dl has no height, so the bar stays thin. dl is also centered on it, at (200, 150).

### 5. An eighth of a turn

`rotate:45deg` turns dl around its center, and p turns with it. A square of 260px has a half diagonal of 130 × √2 = 183.8px. The outer tips land at x = 16.2 and x = 383.8. For p, 90 × √2 = 127.3px puts the inner tips at x = 72.7 and x = 327.3.

The bar does not turn: it is a border of body, not of dl. Its two ends, at x = 100 and x = 300, are hidden under the frame of p, which has the same color.

### 6. body cuts the squares

A `clip-path` on body cuts body and everything in it. With a negative `inset`, the cut is outside the box. `-200%` counts on the size of body:

- 200% of 20px is 40px, so the picture is kept from y = 140 − 40 = 100 to y = 160 + 40 = 200;
- 200% of 200px is 400px, so nothing is cut on the sides.

The top corner and the bottom corner of the squares are gone. What is left of each frame is a chevron on the left and a chevron on the right.

dl and p also get this `clip-path`, but their boxes are much bigger: it cuts nothing there.

### 7. A see-through background

`#57d7` is a blue with an opacity of 7/15, about 47%. Over the white page, I measure `#b0c0ef`. The background is on html, so it covers the whole canvas.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The no-break space is one character, and it uses the line height of `font`. With no space, `font:3em''` on dl and `height:120` on p, the same picture takes 159 characters.
- `em` gives two thicknesses with one border. With `30px` for all, `10px` again for body and `height:120` on p, the code takes 169 characters. The shapes are the same: only 1,360 pixels on the slanted edges change, by 2 levels out of 255 at most.
- `.63em` is a rounded value. The exact one, `.625em`, gives the same picture in 154 characters. With `.6em` (152 characters), the borders are 9px and 28px, and 5,551 pixels change.
- `font` needs a font name, and `''` is the shortest string. Without it (151 characters), the declaration is dropped, all the borders are 10px, and 17,907 pixels change.
- One `-200%` gives 40px on one axis and 400px on the other. With lengths, `inset(-5ch -1in`, the same picture takes 157 characters. With `-5ch` alone (152 characters), the outer chevrons lose their tips, and 4,367 pixels change.
- The `clip-path` stays in the `*` rule. In a rule for body only, `}>*{`, the code takes 156 characters, and the same 1,360 pixels change by 2 levels at most.
- The 8px margin of body is free. With `margin:0` in the `*` rule (162 characters), body is 36px high, the bar is hollow, and 26,001 pixels change.
- The second -130px, at the bottom of dl, counts too. With `margin:-130-40 0` (155 characters), body is 150px high, and 32,693 pixels change.
- `33%92` needs no space after the `%`. With `132 92`, the same picture takes 154 characters.
- `#57d7` is 5 characters. With `#b0c0ef` (155 characters), the background is the same, and 760 pixels on the slanted edges change by a single level.
- `rotate` is a property of its own. With `transform:rotate(45deg)`, the same picture takes 164 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 162 characters.
- No space before a minus sign, a dot, a `#` or a quote, nor after a `%`. With these five spaces, the same picture takes 158 characters.
- Nothing is closed at the end. With `)}}</style>` added, the same picture takes 164 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the background is `rgb(176, 192, 239)`, and the target has `rgb(176, 193, 240)`: one level apart in green and in blue, which I cannot see. Apart from that, 1,250 pixels differ from the target. All of them are on the slanted edges, less than 1px away from the edge. The straight edges are in the same place.

The no-break space has to survive the copy. If it becomes a normal space, the squares are flattened. The page must have no doctype either: with one, the margins without a unit are ignored, and 48,669 pixels change. With `px` added, the picture is the same with or without a doctype. The CSS Battle judge gives the official code a 100% match.

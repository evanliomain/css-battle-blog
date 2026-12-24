---
title: "The same gap, inside and out: four squares and four discs in 133 characters"
ref: 2026-02-26
permalink: /2026/02/26/the-same-gap-inside-and-out/
description: "How four boxes with two side borders each, one margin and a variable with a fallback draw four squares and four discs in the February 26, 2026 CSS Battle target."
target: /assets/targets/2026-02-26.png
target_url: https://cssbattle.dev/play/fP4hVRznGkMEsMASUMCo
colors: ["#db5ead", "#112299", "#70ccdb"]
player: emohdaziz
chars: 133
score: 712.6
match: 100
code: |
  <h3><p c><p><h3 c><style>[c]{--x:dotted#db5ead}&{background:#129;*{margin:5%10 160;*{height:50;border-inline:53Q var(--x,solid#70ccdb
---

The February 26 target shows a cyan square and a pink disc near each corner of a dark blue canvas. At the top, the squares are on the outside. At the bottom, the discs are. Mohamed Ali uses four boxes, and each one only has a left and a right border. A solid border makes two squares, a dotted one makes two discs. The same 160px margin works inside a heading and between two headings, so the two bottom boxes land on the same line.

With **Teaching colors**, each of the four boxes gets its own color.

{% include animations/2026-02-26.html lang=page.lang %}

## The code, spaced out

```css
<h3><p c><p><h3 c>                 /* h3 holds p c and p, then comes h3 c */
<style>
[c] {
  --x: dotted #db5ead;             /* only for p c and h3 c */
}
& {                                /* html */
  background: #129;
  * {                              /* body, and everything inside it */
    margin: 5% 10 160;             /* top, sides, bottom */
    * {                            /* not body: only what is inside it */
      height: 50;
      border-inline: 53Q           /* 50px, on the left and on the right */
        var(--x, solid #70ccdb     /* no --x: a solid cyan border */
```

## How it works

### 1. Four tags, two levels

No tag is closed, so the HTML parser closes them itself:

- `<p c>` goes inside the first h3.
- `<p>` closes `<p c>`. It is still inside the first h3.
- `<h3 c>` closes the second p, and then the first h3: a heading that is still open ends when a new one starts. So it is next to the first h3, not inside it.

The `<style>` lands in the second h3. It is not displayed.

This gives two h3 in body, and two p in the first h3.

### 2. Two nested stars

There is no doctype, so the page is in quirks mode, and a bare `10` or `50` is read in px.

`&` is html here, and its background covers the canvas. The first `*` matches everything inside html: body, the h3 and the p. They all get `margin:5%10 160`. The second `*` matches what is inside those elements. body is not in that list, so it gets no height and no border.

### 3. From the outside to the inside

Each box is 10px away from the sides of its parent:

- **body**: 400 - 2 × 10 = 380px wide.
- **The two h3**: 380 - 2 × 10 = 360px wide, from x = 20 to x = 380.
- **The two p**: the h3 has a 50px border on each side, so 260px are left inside. The p are 260 - 2 × 10 = 240px wide, from x = 80 to x = 320.

The borders are at both ends of each box, and each box is centered on the canvas. That is why the left and right halves are mirror images.

### 4. Margins that collapse

`5%` is taken from the width of the parent. It gives 20px on body, 19px on the h3, and 13px on the p. These top margins touch: nothing separates them, because the borders are only on the sides. So they collapse, and the largest one wins. body, the first h3 and `<p c>` all start at y = 20.

The bottom margin of 160px is used twice:

- **Inside the first h3**: `<p c>` ends at y = 70, so the second p starts at 70 + 160 = 230.
- **Outside**: the first h3 has a fixed height of 50px, so it ends at y = 70 too. The second p sticks out of it, and that changes nothing for the next box. `<h3 c>` also starts at 70 + 160 = 230.

The two bottom boxes are on the same line. The p fits between the two borders of the h3, like at the top.

### 5. One variable, two kinds of border

`[c]` sets `--x` to `dotted#db5ead` on `<p c>` and `<h3 c>`. The border reads it with `var(--x,solid#70ccdb`. An element without `--x` takes the fallback.

A variable is inherited, but only by what is inside the element. The first h3 has no `c`, so its second p gets nothing. The only element inside `<h3 c>` is the `<style>`, and it is not displayed.

- **Top**: the h3, outside, is solid. `<p c>`, inside, is dotted.
- **Bottom**: `<h3 c>`, outside, is dotted. The p, inside, is solid.

That swaps the squares and the discs between the top and the bottom.

### 6. Room for one dot

`53Q` is 53 quarter-millimeters, or 50.08px. Chrome draws it at 50px. The boxes are 50px tall, so a solid border is a 50 × 50px square.

A dot is as wide as the border: 50px. On a side 50px tall, there is room for exactly one. In my tests, there is still a single dot when the box is 99px tall, and it stays at the top. At 100px, there are two dots that touch.

The eight borders never overlap, so the paint order does not matter.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The variable avoids a second border. With `border-inline:53Q solid#70ccdb` for everyone, and a `[c]` rule with `border-inline:53Q dotted#db5ead` after it, the same picture takes 139 characters.
- The fallback avoids a second value of `--x`. Without `,solid#70ccdb` (120 characters), the elements without `c` have no border at all. The squares are gone, the top discs move by 50px, and 14,640 pixels change.
- The `[c]` rule comes first, so the longest part of the code stays open at the end. With that rule at the end, nested after the border, one more bracket has to be closed: 134 characters.
- No closing tag. With `</p>`, `</p>` and `</h3>` written out, the same picture takes 146 characters.
- The fourth tag has to be a heading. With `<p c>` instead (132 characters), it stays in the first h3 and lands at y = 440, below the canvas. The two bottom discs are gone, and 4,044 pixels change.
- The place of `c` matters. With `c` on the first h3 instead of the second (133 characters), the second p inherits `--x`. There are only discs at the top, the bottom is reversed, and 15,000 pixels change.
- The second `*` keeps body clean. With a single `*` for everything (131 characters), body gets a height and two borders too, the boxes are pushed inwards, and 26,280 pixels change.
- `border-inline` is longer than `border`, but it skips the top and the bottom. With `border` (126 characters), 55,788 pixels change.
- `5%` is shorter than `20`, because the `%` ends the number: `5%10 160` needs one space. `20 10 160` gives the same picture in 134 characters.
- `53Q` is shorter than `50px`, which gives the same picture in 134 characters. `52Q` gives a 49px border, and 1,478 pixels change. `54Q` gives 51px, and 1,501 pixels change.
- `height:50` works without a unit in quirks mode. With `50px`, the code takes 135 characters.
- `#129` is `#112299`. The long form takes 136 characters.
- A `#` starts a new value: no space is needed in `dotted#db5ead` or in `solid#70ccdb`. A space in either place makes it 134 characters.
- Nothing is closed at the end. With `)}}}</style>`, the same picture takes 145 characters.

## If you try it at home

In my Chrome, my render of the official code differs from the target on 604 pixels, with the same rule as in the golf notes. They are all on the edges of the discs, 151 on each. The target smooths these edges in another way: four plain 50px boxes with `border-radius:50%`, at the same places, give the same 604 pixels. The blue of the target file is `#12219a`, one step away from `#112299` on each channel.

The page is 440px tall, because of the bottom margin of body. If your browser shows a scroll bar that takes some width, the right side moves: with a 15px bar, html is only 385px wide. The CSS Battle judge gives the official code a 100% match.

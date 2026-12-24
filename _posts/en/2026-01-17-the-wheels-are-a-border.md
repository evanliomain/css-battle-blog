---
title: "The wheels are a border: a car in 131 characters"
ref: 2026-01-17
permalink: /2026/01/17/the-wheels-are-a-border/
description: "How one shadow shared by two boxes and a dotted border draw the January 17, 2026 CSS Battle target."
target: /assets/targets/2026-01-17.png
target_url: https://cssbattle.dev/play/hvq7iWY2n3YgoSQGHn0Y
colors: ["#f4da64", "#50a8c1", "#2b2a4a"]
player: emohdaziz
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:70%60-30%0;box-shadow:32Q -40vw 0-32Q#F4DA64;*{background:#18ab;border-inline:64Q dotted#2b2a4a;margin:-80 30-99 90
---

The January 17 target shows a yellow car on a teal background, with two round wheels in midnight blue. Mohamed Ali writes one shadow for two boxes, html and body. The shadow of html is the car body, and the shadow of body is the cabin. The wheels are the left and right borders of body, in very thick dots.

The two boxes are transparent, and a large part of them is below the canvas. **Teaching colors** and the **Wide view** show them.

{% include animations/2026-01-17.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                              /* html and body */
  margin: 70% 60 -30% 0;         /* html: 340 × 140px */
  box-shadow:                    /* for the two boxes */
    32Q -40vw 0 -32Q #F4DA64;
  * {                            /* body */
    background: #18ab;           /* goes to the canvas */
    border-inline:
      64Q dotted #2b2a4a;        /* the wheels */
    margin: -80 30 -99 90;       /* body: 220 × 319px */
  }
}
```

## How it works

### 1. Two rules, two elements

`*` reaches html and body. The nested `*` means "an element inside another element": it matches body, but not html. The two rules have the same weight, and the nested one comes later, so its margins win on body. The shadow is only in the first rule, so body keeps it too.

The rules also reach head and style, but these are not displayed.

### 2. html: 340 × 140px, almost all below the canvas

`70%60-30%0` is read as four values: 70% at the top, 60 on the right, -30% at the bottom, 0 on the left. A `%` ends a number, and a minus sign starts a new one, so no space is needed.

A margin in % is always a part of the width, even at the top and at the bottom. The canvas is 400px wide: 70% is 280px, and -30% is -120px.

- Width: 400 − 60 = 340px, from x = 0 to 340.
- Height: there is no doctype, so the page is in quirks mode and html fills the height of the window, minus its margins. 300 − 280 + 120 = 140px, from y = 280 to 420.

### 3. The shadow of html: the car body

`32Q -40vw 0-32Q` is four lengths:

- `32Q` to the right: 30.24px.
- `-40vw`, so 160px up.
- `0`: no blur.
- `-32Q`: a negative spread. The shadow loses 30.24px on each of its four sides.

On the right, the offset and the spread cancel each other: the edge stays at x = 340. On the left, they add up: the edge goes from 0 to 60.47. In height, 30.24px are lost at the top and at the bottom, so the shadow goes from y = 150.24 to 229.76.

This is the car body. On the target, it is 280 × 80px, from (60, 150) to (340, 230).

### 4. body: 220 × 319px

`-80 30-99 90` is four values too. In quirks mode, body fills the height of html, and its negative margins make it taller.

- Width: 340 − 90 − 30 = 220px, from x = 90 to 310.
- Height: 140 + 80 + 99 = 319px, from y = 200 to 519.

### 5. The same shadow on body: the cabin

The same offset and the same spread give a shadow from x = 150.47 to 310, and from y = 70.24 to 328.76. But a shadow is not painted under its own box, even when this box is transparent. The box of body starts at y = 200, so the shadow stops there.

The shadow of body is painted over the one of html. With two different colors, the one of body covers the other from y = 150 to 200. Here the yellow is the same and opaque, so nothing shows. On the target, the part of the cabin above the car body is 160 × 80px, from (150, 70) to (310, 150).

Under y = 200, body only hides its own shadow. The one of html is still there: it is the yellow between the wheels.

### 6. A border in dots: the wheels

`border-inline` is the left border and the right border. `64Q` is 60.47px, and my Chrome rounds it down to 60px. The dots of a `dotted` border are as wide as the border: here, discs of 60px.

By scrolling the page, I see three dots on each side. The first ones start at the top of body, from y = 200 to 260. The second ones are 69.5px lower, from y = 329.5 to 389.5, already outside the canvas.

On the target, the wheels are centered at (120, 230) and (280, 230): half on the car body, half below it.

### 7. A background that leaves its box

`#18ab` has four digits, and the last one is the opacity: b is 11/15, so 73%. Over the white page, it gives `#50a8c1`.

html has no background, so the canvas takes the one of body. body then paints nothing in its own box. This is why the yellow of the car body stays yellow between the wheels, and why there is a single teal.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `box-shadow` serves the two boxes. Written again in the nested rule, the same picture takes 165 characters.
- The spread turns the two boxes into the right sizes. Without it (125 characters), the shadows are 30.24px bigger on each side, and 29,402 pixels change.
- The background is in the nested rule, not in the first one. The length is the same in the first one, but body then paints a second layer of teal in its own box, over the car body too. 16,592 pixels change.
- `#18ab` is short. With `#50a8c1`, the color it gives, the code takes 133 characters, and 126 pixels change by one level at most.
- `-inline` costs 7 characters. With `border` alone (124 characters), a third wheel appears between the two others, and 3,328 pixels change.
- `-99` needs its two digits. With `-9` (130 characters), body is only 229px high, the dots get closer, and the next ones show at the bottom of the canvas, from y = 284. 1,347 pixels change.
- `70%` replaces `280`: the `%` also saves the space that follows. With `280 60`, the same picture takes 132 characters. The same goes for `-30%0`: with `-120 0`, it takes 132 characters.
- `-40vw` is one character shorter than `-160px`. With `-160px`, the same picture takes 132 characters.
- `64Q` is one character shorter than `60px`, and rounded to the same width. With `60px`, the same picture takes 132 characters.
- `32Q` is one character shorter than `30px`, and 0.24px away from it. With `30px` in both places, the code takes 133 characters.
- The color sits in the shadow. With a separate `color:F4DA64;`, which doesn't need the `#`, the same picture takes 137 characters.
- No space before a minus sign in `60-30%`, `0-32Q` and `30-99`. With these three spaces, the same picture takes 134 characters. The one in `32Q -40vw` has to stay: the minus sign would join the unit, and without this space my Chrome draws no shadow at all.
- No space before a `#`. With one in both places, the same picture takes 133 characters.
- No unit in the margins. With px, the same picture takes 143 characters.
- `*` is shorter than `body`. With `body` for the nested rule, the same picture takes 134 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 141 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 918 pixels differ from the target by more than 8 levels on a channel. They are on the edges of the yellow shapes and on the outline of the wheels. `32Q` is 30.24px, so some edges fall between two pixels, and Chrome blends the two colors there. With `30px`, the edges of the yellow shapes match, and 320 pixels are left, all on the outline of the wheels. The teal is one level away from the target: `#50a8c1` in my render, `#4fa9c0` in the target.

The page must have no doctype. With one, and with the units written, html and body have a height of 0: the car and its wheels disappear, and only the teal is left. The CSS Battle judge gives the official code a 100% match.

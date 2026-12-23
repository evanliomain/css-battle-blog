---
title: "A giant period for a keyhole: a padlock in 169 characters"
ref: 2026-03-31
permalink: /2026/03/31/a-giant-period-for-a-keyhole/
description: "How one border drawn by html and body, and a period in a 507px font, make the padlock of the March 31, 2026 CSS Battle target."
target: /assets/targets/2026-03-31.png
target_url: https://cssbattle.dev/play/Ioy2OzzBBdX6jHACAnht
colors: ["#d96c7b", "#4c455b"]
player: emohdaziz
chars: 169
score: 679.9
match: 100
code: |
  <p>.<style>&,*+*{color:4c455b;border:5ch solid;margin:110 50 20;background:#d96c7b;*{margin:-59%9%103;border-radius:2in 2in 0 0;border-bottom:0;*{margin:-13;font:537q/0"
---

The March 31 target is a purple-gray padlock on a pink background, with a round keyhole. Mohamed Ali draws the lock with one border, used twice: html is the body of the lock, and body is the shackle. The keyhole is text: a single period, in a 507px font.

Use **Wide view** to see the text box of the period, much higher than the canvas, and **Teaching colors** to tell the two borders apart.

{% include animations/2026-03-31.html lang=page.lang %}

## The code, spaced out

```css
<p>.                               /* the keyhole */
<style>
&, * + * {                         /* html, and body after head */
  color: 4c455b;                   /* for the borders and the period */
  border: 5ch solid;               /* 40px */
  margin: 110 50 20;               /* only html keeps it */
  background: #d96c7b;             /* html's goes to the whole canvas */
  * {                              /* body and p */
    margin: -59% 9% 103;           /* only body keeps it */
    border-radius: 2in 2in 0 0;    /* drawn as 90.2px */
    border-bottom: 0;              /* the shackle is open */
    * {                            /* p */
      margin: -13;
      font: 537q/0"                /* 507.4px, no height, empty font name */
      /* the end of the code closes the rest */
```

## How it works

### 1. Who gets what

The page is html > body > p, with the period and the `<style>` inside p.

- `&`, at the top level, matches the root: html.
- `*+*` matches an element right after a sibling. body comes after `<head>`, so it matches. The `<style>` comes after a period, which is text and not an element, so it doesn't. p has no sibling before it either.
- The first nested `*` matches everything inside html: body and p. `<head>` and `<style>` match too, but they are not displayed.
- The second nested `*` needs one more level: that is p.

So html and body get the border and the background, and p gets neither. body then takes the margins of the first nested rule, and p takes the ones of the second.

### 2. html: the body of the lock

`5ch` is five times the width of a "0". In the default 16px font, a "0" is 8px wide in my Chrome: the border is 40px thick. It names no color, so it takes `color`.

CSS Battle pages have no doctype, so they are in quirks mode. A plain number counts as px in `margin`, `4c455b` is read as a color without its `#`, and html fills the height of the page. html is 400 − 2 × 50 = 300px wide and 300 − 110 − 20 = 170px high, at (50, 110). Inside its border, 220 × 90 are left.

Its background is painted on the whole canvas: that is the pink.

### 3. body: the same border, pulled up

`-59%9%103` is three values. A `%` ends a number, so the next one can start right away: −59% at the top, 9% on the sides, 103px at the bottom.

A margin in % counts on the width of the parent, even at the top. That is 220px here: −129.8px and 19.8px. body starts at (109.8, 20.2) and is 220 − 2 × 19.8 = 180.4px wide.

`border-bottom:0` removes the bottom side. What is left is an arch with two legs.

### 4. The round top

`2in` is 192px. Two corners of 192px need 384px, and the side is only 180.4px wide. Chrome shrinks both to the same scale, down to 90.2px: half of the side. They meet in the middle and make a half circle.

### 5. The opening

The top side of html's border crosses the shackle. body is painted over html, and it has its own pink background: between the two legs, it hides that bar. When I add `body{background:none}`, the bar comes back, and 4,000 pixels change: 100 × 40.

### 6. The keyhole

`537q` is 537 × 96 / 101.6 = 507.4px. The lone `"` opens a font name, and the end of the code closes it: the name is empty, and Chrome uses its default font. In mine, that is Times, where a period is a disc.

At that size, the line would be 584px high, and html and body would stretch around it. `/0` sets the line height to 0: p has no height, and the period still shows. The text box is centered on that flat line, so it goes far above and below the canvas.

p starts at (136.8, 47.2). In my Chrome, the empty space on the left of the period is 54.5px, and the disc is 56.2px wide.

### 7. −13, for two things

`margin:-13` first moves p 13px left and 13px up, and the period follows.

It also changes the height of body. body has no bottom border, so the bottom margin of p joins the one of body: 103 − 13 = 90. In quirks mode, body fills html, margins included: 90 + 129.8 − 90 = 129.8px. It ends at y = 150, exactly where the top bar of html ends.

I checked: with `margin:0` on p, body is only 116.8px high. It stops at y = 137, and 13px of the bar stay visible.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One `color` serves two borders and the period. With the color in the border, `5ch solid#4c455b`, and a separate `color:4c455b` for p, the same picture takes 176 characters.
- `color:4c455b` needs no `#`: with it, the same picture takes 170 characters. `background` does need its own. Without it (168 characters), the declaration is invalid, the canvas stays white, and 81,806 pixels change.
- `&` is html in one character: `html` gives the same picture in 172 characters. `*+*` is one character shorter than `body`, which gives it in 170.
- Both selectors are needed. With `&{` alone (165 characters), body has no border: the shackle is gone, and 17,214 pixels change. With `*{` (165 characters), p gets a border and a background too, and 43,327 pixels change.
- The two `%` save two spaces. `-59% 9% 103` gives the same picture in 171 characters. `-130 20 103`, in px, also takes 171. There, 136 pixels change, all on the period, which moves by 0.2px.
- `103` makes up for the −13 of p. With `90` (168 characters), the legs of the shackle go 13px too low, and 1,040 pixels change. To fix that, p needs `margin:-13-13 0`: the same picture in 173 characters.
- p needs its own margin. Without `margin:-13` (158 characters), it takes the `-59%9%103` of the rule above. The period moves up and right, body is 116.8px high again, and 5,252 pixels change.
- `2in` is any radius that is big enough. `90px`, for the same picture, takes 171 characters. With a single `2in` (161 characters), the four corners are round: they shrink more, and 3,589 pixels change.
- `border-bottom:0` opens the shackle. Without it (153 characters), a 40px bar closes it, and 5,331 pixels change.
- `/0` is worth its two characters. Without it (167 characters), html is 651.2px high, the period and the bottom of the lock leave the canvas, and 18,562 pixels change.
- `"` is a font name in one character. Without it (168 characters), the `font` declaration is invalid, the period stays at 16px, and 2,562 pixels change.
- `<p>` carries the period. Without it (166 characters), no displayed element gets the last rule: the period stays at 16px, body stops at y = 137, and 3,862 pixels change.
- `5ch` is one character shorter than `40px`, which gives the same picture in 170 characters.
- The margins need no unit. With px on all of them, the same picture takes 179 characters.
- The end of the code closes everything. With `"}}}</style>` (181 characters), the picture is the same.

## If you try it at home

In my Chrome (version 159 when this was written), 2,847 pixels differ from the target, with the rule of the golf notes.

- 2,442 of them are around the keyhole. In the target, it is a 60px disc, from x = 170 to 230 and from y = 165 to 225. In my render, the period is 56.2px wide. Its center is 19.4px further right and 5.1px higher.
- The other 405 are on the curved edges of the shackle.

The font decides the shape and the place of the period. With `Times` instead of `"`, my picture is the same. With `Arial`, the period is a square. The animation ends with the disc where the target has it. The CSS Battle judge gives the code a 100% match.

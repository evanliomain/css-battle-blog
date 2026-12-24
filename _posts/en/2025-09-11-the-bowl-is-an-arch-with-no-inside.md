---
title: "The bowl is an arch with no inside: a rounded M in 190 characters"
ref: 2025-09-11
permalink: /2025/09/11/the-bowl-is-an-arch-with-no-inside/
description: "How one border with two round corners, on html, body and an empty p, draws the two arches and the bowl of the September 11, 2025 CSS Battle target."
target: /assets/targets/2025-09-11.png
target_url: https://cssbattle.dev/play/sOG7BeRyAFcytZbdqmX5
colors: ["#23384b", "#f0cd48"]
player: emohdaziz
chars: 190
score: 665.4
match: 100
code: |
  <dt><p><style>&,*+*,p{border:22Q solid#f0cd48;border-radius:2in 2in 0 0;margin:80 230 80 90;*{margin:-20-160-20 120;background:#23384b}dt{height:80;margin:-5 0-30-140;*{margin:50;scale:-1.25
---

The September 11 target shows a thick yellow M on a midnight blue background. Two arches stand side by side, and a solid half disc, like a small bowl, joins them in the middle. Mohamed Ali writes a single border, with two round corners at the top, for html, body and an empty p. On html and body, it makes the arches. On p, there is no room left inside the border: the arch is a solid half disc, and `scale` turns it over to make the bowl.

Use **Teaching colors** to tell the four boxes apart, and to see the one that hides the rest.

{% include animations/2025-09-11.html lang=page.lang %}

## The code, spaced out

```css
<dt><p>                          /* body > dt > p, both empty */
<style>
&, * + *, p {                    /* html, body and p, not dt */
  border: 22Q solid#f0cd48;      /* 20px */
  border-radius: 2in 2in 0 0;    /* the top corners, reduced to 40px */
  margin: 80 230 80 90;          /* html: 80 × 140px */
  * {                            /* body, dt and p */
    margin: -20 -160 -20 120;    /* body: 80 × 140px, further right */
    background: #23384b          /* the canvas, and dt */
  }
  dt {
    height: 80;
    margin: -5 0 -30 -140;       /* 180px wide, over both arches */
    * {                          /* p */
      margin: 50;                /* 80 × 40px, nothing but border */
      scale: -1.25               /* turned over, 100 × 50px */
```

## How it works

### 1. One rule for three boxes

The browser adds html, head and body. p is inside dt, and the `<style>` tag ends up inside p. head and style are not displayed, so four boxes are left, one inside the other: html, body, dt and p.

The first rule has three selectors:

- `&`, outside any other rule, matches html;
- `*+*` matches an element that comes right after another one. Here, only body does: it comes after head;
- `p` matches p.

dt is the only one left out, so it has no border.

| | x | y | size |
| --- | --- | --- | --- |
| html | 90 to 170 | 80 to 220 | 80 × 140px |
| body | 230 to 310 | 80 to 220 | 80 × 140px |
| dt | 110 to 290 | 145 to 225 | 180 × 80px |
| p, before `scale` | 160 to 240 | 145 to 185 | 80 × 40px |
| p, after `scale` | 150 to 250 | 140 to 190 | 100 × 50px |

### 2. html makes the first arch

The side margins leave 400 − 90 − 230 = 80px. The page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 80 − 80 = 140px.

1Q is a quarter of a millimeter, about 0.945px. `22Q` is 20.79px, and the thickness of a border is rounded down to a whole pixel: 20px.

`2in` is 192px. The two top corners would need 2 × 192 = 384px, and the box is only 80px wide. The browser reduces them in the same proportion: 192 × 80 ÷ 384 = 40px. That is half the width, so the top is a half circle. Inside the border, the radius is 40 − 20 = 20px.

### 3. body makes the second one

body is inside html, but it does not stay there. Its left edge is at 90 + 20 + 120 = 230px. Inside html, 40px of width are left. With the margins, body is 40 − 120 + 160 = 80px wide, like html.

At the top, the margin of -20px cancels the border of html. In quirks mode, body fills the height of html too, minus its own margins: 100 + 2 × 20 = 140px. The two boxes have the same size, so the corners are reduced in the same way.

### 4. dt cuts the legs

So far, each arch has two long legs and a bar at the bottom. dt hides what is not needed. It has the color of the canvas, and it is painted over html and body.

Its left edge is at 230 + 20 − 140 = 110px, right where the outer leg of html stops. Its right margin is 0, so it ends at x = 290, right where the outer leg of body starts. Between the two, from y = 145 down, everything is hidden: the inner legs and the two bottom bars. With a see-through dt, 3,726 pixels change.

html has no background, so the one of body goes to the whole canvas. body does not paint it a second time: dt is the only box that hides something.

### 5. The margin of p moves dt

dt has a top margin of -5px, but it does not start at y = 95. dt has no border and no padding, so the top margin of p goes through it and joins its own: 50 − 5 = 45px. The inside of body starts at y = 100, so dt starts at y = 145, and p too. Without the margin of p, I measure dt at y = 95.

### 6. An arch with no inside

p is 180 − 2 × 50 = 80px wide, like the two arches. But it is empty: its content has no height. The top border and the bottom border touch, and the box is 20 + 20 = 40px high. The corners are reduced to 40px here too, the full height of the box. What is left is a solid half disc, 80px wide and 40px high.

`scale:-1.25` does two things. The minus sign turns p over: the flat side is now at the top. The `1.25` makes it bigger around its center, at (200, 165): 80 × 1.25 = 100px wide and 40 × 1.25 = 50px high. The bowl goes from x = 150 to x = 250, from the outside of one inner leg to the outside of the other. Its flat side is at y = 140, 5px above the place where dt cuts the legs, so there is no gap.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| arches | 90 to 170, 230 to 310 | from 80 |
| outer legs | 90 to 110, 290 to 310 | down to 220 |
| half disc | 150 to 250 | 140 to 190 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `*+*` is one character shorter than `body`. With `&,body,p`, the same picture takes 191 characters.
- The first rule names the three boxes that need the border. With `:not(dt)`, which names the one that does not, the same picture takes 191 characters.
- `2in` only has to be big enough. With `40px`, the real radius, the same picture takes 192 characters.
- The two `0` keep the feet straight. With `border-radius:2in` (182 characters), the bottom corners are round too, and 1,716 pixels change.
- `22Q` is one character shorter than `20px`, which gives the same picture in 191 characters.
- The minus sign of `scale` makes the bowl. With `scale:1.25` (189 characters), the round side is at the top, and 1,705 pixels change.
- With `scale:-1` (187 characters), the half disc is only 80px wide, and 1,390 pixels change. Without `scale` (178 characters), 1,796 pixels change.
- The background waits for the second level. In the first rule (190 characters too), dt does not get it and hides nothing: 3,726 pixels change.
- `height:80` stops dt just below the arches. Without it (180 characters), dt is only 40px high, but the bottom margin of p now counts: html and body are 5px taller. The page no longer fits in the window, a scroll bar takes 15px in my Chrome, the arches get narrower, and 3,494 pixels change.
- The -30px margin at the bottom of dt keeps body at 140px. With `margin:-5 0 0-140` (189 characters), html and body grow by 25px, the scroll bar comes too, and 3,494 pixels change as well.
- With `margin:0 0-30-140` (189 characters), dt and p are 5px lower, and 982 pixels change.
- The rules are nested. With the four rules side by side, `&,*+*,p{`, `& *{`, `dt{` and `p{`, the same picture takes 192 characters.
- No space before a minus sign. With a space before each of the four that do without it, the same picture takes 194 characters.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 219 characters.
- No space before the `#` of the border. With it, the same picture takes 191 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 201 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 618 pixels differ from the target. All of them are on the edges of the curves, less than 1px away from the ideal circles. The straight edges are identical.

The page must have no doctype. With one, the margins and the height without a unit are ignored, and 45,761 pixels change. Adding `px` is not enough: html and body no longer fill the height, the two outer legs stop at y = 215, and 200 pixels change. The CSS Battle judge gives the official code a 100% match.

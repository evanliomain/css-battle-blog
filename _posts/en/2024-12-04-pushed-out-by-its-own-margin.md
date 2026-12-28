---
title: "Pushed out by its own margin: two nested Cs in 149 characters"
ref: 2024-12-04
permalink: /2024/12/04/pushed-out-by-its-own-margin/
description: "How html and body draw two rings, and how a dl and a p pushed out of body open them, in the December 4, 2024 CSS Battle target."
target: /assets/targets/2024-12-04.png
target_url: https://cssbattle.dev/play/yJjh7IthFqtvNhfMhW0i
colors: ["#e0e7ff", "#4f77ff"]
player: jrojko
chars: 149
score: 696.67
match: 100
code: |
  <dl><p><style>&,&>*{margin:10 60;border:solid 5ch#4F77FF;border-radius:9in;*{margin:10;background:#E0E7FF;*{margin:10 140;padding:20 30;*{margin:0-80
---

The December 4 target shows two nested letters C, bright blue on a very pale blue, both open on the right. Juraj Rojko draws them as two full rings: html is the large one, body the small one. Two empty boxes, in the color of the background, then open them. They are inside body, but a margin too big for it pushes them out to the right, over the rings.

Use **Teaching colors** to tell the four boxes apart: in the real colors, dl and p can't be seen.

{% include animations/2024-12-04.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                         /* body > dl > p, all empty */
<style>
&, & > * {                      /* html and body */
  margin: 10 60;                /* html: 280 × 280px */
  border: solid 5ch#4F77FF;     /* 40px in my Chrome */
  border-radius: 9in;           /* 864px, far too much: a disc */
  * {                           /* body, dl and p */
    margin: 10;                 /* body: 180 × 180px */
    background: #E0E7FF;        /* the canvas, and the color of dl and p */
    * {                         /* dl and p */
      margin: 10 140;           /* pushes dl out of body */
      padding: 20 30;           /* the only size of dl and p */
      * {                       /* p */
        margin: 0-80            /* 80px wider on each side */
```

## How it works

### 1. Four boxes, one more rule at each level

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed. Four boxes are left, one inside the other: html, body, dl and p.

Outside any other rule, `&` matches html, so `&,&>*` matches html and its children. Then each nested `*` goes one level deeper: body, dl and p for the first one, dl and p for the second one, p only for the last one.

Three of the rules reach p, and all four set a margin. For each box, the deepest one wins. I checked with body, by moving `margin:10 60` after the nested rule: body then keeps the 60px.

Here is what Chrome computes:

| | margin | padding | border | background |
| --- | --- | --- | --- | --- |
| html | 10px 60px | 0 | 40px | none |
| body | 10px | 0 | 40px | yes |
| dl | 10px 140px | 20px 30px | none | yes |
| p | 0 -80px | 20px 30px | none | yes |

And where the boxes end up:

| | x | y | size |
| --- | --- | --- | --- |
| html | 60 to 340 | 10 to 290 | 280 × 280px |
| body | 110 to 290 | 60 to 240 | 180 × 180px |
| dl | 290 to 350 | 110 to 190 | 60 × 80px |
| p | 240 to 400 | 130 to 170 | 160 × 40px |

### 2. html and body are the two rings

`5ch` is five times the width of a 0. In my Chrome, a 0 is 8px wide, so the border is 40px thick.

html is 400 − 2 × 60 = 280px wide. Inside its borders, 200px are left. body takes them, minus 10px on each side: 180px. These 10px are the pale ring between the two Cs.

`9in` is 864px. Such a radius does not fit, so the browser shrinks it to half the size of the box: 140px on html, 90px on body. Both boxes are square, so both become discs. The inside of a border has the same radius minus the 40px: 100px and 50px.

### 3. dl is pushed out of body

Inside its borders, body has 180 − 2 × 40 = 100px of room, from x = 150 to x = 250. dl asks for a margin of 140px on the left alone.

The browser keeps the left margin. dl starts at 150 + 140 = 290px, which is the right edge of body. Its content has no width left: 0px. What remains is the padding, 30px on each side, so dl is 60px wide.

The right margin has no effect here. With `margin:10 0 10 140`, dl stays at the same place.

### 4. p goes back to the left

The content of dl starts at 290 + 30 = 320px, and it is 0px wide. p sits there, with margins of -80px on the sides. Negative margins make a box wider: 0 + 2 × 80 = 160px. p goes from x = 240 to x = 400, exactly the right edge of the canvas.

At x = 240, it starts in the hole of the small ring. At the height where p begins, y = 130, the edge of this hole is at x = 245.8.

### 5. The heights add up to 300px

p is empty, so its height only comes from its padding. Each box then adds its own part:

| | what it holds | what it adds | height |
| --- | --- | --- | --- |
| p | 0px | padding: 2 × 20 | 40px |
| dl | 40px | padding: 2 × 20 | 80px |
| body | 80 + 2 × 10 | borders: 2 × 40 | 180px |
| html | 180 + 2 × 10 | borders: 2 × 40 | 280px |

With the 10px margins of html, that makes 300px, the height of the canvas. Everything has the same center line, y = 150, so the two openings are centered too.

The page has no doctype, so it is in quirks mode, where html and body also stretch to fill the window. Here, there is nothing left to fill.

### 6. The background opens the Cs

html has no background, so the one of body goes to the whole canvas. dl and p paint the same color in their own box, over the rings.

- dl hides the right side of the large ring. The opening is 80px high.
- p hides the right side of the small ring. The opening is 40px high.

The cuts are the top and bottom edges of these two boxes, so they are horizontal.

On the target, I measure:

| | outer radius | inner radius | opening |
| --- | --- | --- | --- |
| large C | 140px | 100px | y = 110 to 190 |
| small C | 90px | 50px | y = 130 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `&,&>*` gives one border to two boxes. With `html,body`, the same picture takes 153 characters.
- dl and p stay out of that rule. With `*` in its place (145 characters), they get the border too, everything grows, and 33,649 pixels change. With `border:0` added for them (154 characters), their corners are still round, and 421 pixels change. With `border-radius:0` as well, the same picture takes 170 characters.
- The rules are nested. Written one after the other, `&,&>*{`, `* *{`, `dl,p{` and `p{`, the same picture takes 154 characters.
- The nested rule has to come last. Placed at the start of the first one (151 characters), it loses the margin of body, which is only 80px wide, and 19,868 pixels change.
- One padding serves both dl and p. Written once for each, with `dl{` and `p{`, the same picture takes 164 characters.
- Without the padding (135 characters), dl and p have no height, both rings stay closed, and 5,011 pixels change.
- The 30 is there for the large ring. With `padding:20` (146 characters), dl stops at x = 330, a piece of the ring is left on its right, and 284 pixels change.
- Without `margin:10 140;` (135 characters), dl and p stay in the middle, and 5,230 pixels change.
- The 10 in front of the 140 counts too. With `0 140` (148 characters), both openings move up by 10px, and 1,725 pixels change.
- The -80px only work on the sides. With `margin:0` (146 characters), p is 60px wide and does not reach the small ring, which stays closed: 1,664 pixels change. With `margin:-80` (148 characters), p also goes up by 80px, and 5,951 pixels change.
- dl can hold a p, and a p can't: with `<p><p>` (148 characters), the second one closes the first. The two boxes are then one below the other, and 11,380 pixels change. With `<div><p>`, the same picture takes 150 characters.
- `5ch` is one character shorter than `40px`, and `9in` two characters shorter than `140px`. Each of these gives the same picture, in 150 and 151 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 165 characters.
- `0-80` needs no space: the minus sign starts a new number. With a space, the same picture takes 150 characters. It is the same with a space before the `#` of the border.
- Nothing is closed at the end. With `}}}}</style>` added, the same picture takes 161 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 2,452 pixels differ from the target. All of them are less than 1px away from one of the four circles. The horizontal cuts are at the same place.

The default font counts, because of `ch`. In my Chrome, it is Times at 16px. With Arial on html, the borders are 44px thick, dl starts at x = 298, and 15,277 pixels change.

The window has to be 300px high. In a window of 340px, html and body stretch by 40px, but dl and p do not move. The rings are no longer round, and the openings are not in the middle anymore.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 62,542 pixels change. With a doctype and `px`, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

---
title: "A solid block over a dotted border: an awning between two posts in 136 characters"
ref: 2026-02-07
permalink: /2026/02/07/a-solid-block-over-dots/
description: "How two empty paragraphs, one with a dotted border and one with a solid border, draw the awning and the half discs of the February 7, 2026 CSS Battle target."
target: /assets/targets/2026-02-07.png
target_url: https://cssbattle.dev/play/qCoyR1NLG3h7xuH0gz8g
colors: ["#192865", "#8877dd", "#ffe08a"]
player: gabriele19
chars: 136
score: 709.43
match: 100
code: |
  <p><p><style>&,p+p{border:32q solid#192865}&{background:#87D;border-block:0;margin:50 25;p{border-top:64q dotted#FFE08A;margin:30 12-120
---

The February 7 target shows a navy awning between two navy posts, on a purple background. Three pale yellow half discs hang below the awning. Gabriele draws everything with borders. The dots are whole discs, on a first paragraph. A second paragraph, a solid navy block, climbs over it and hides their upper half.

With **Teaching colors**, the borders of html and the two paragraphs each have their own color.

{% include animations/2026-02-07.html lang=page.lang %}

## The code, spaced out

```css
<p>                           /* the dots */
<p>                           /* the awning */
<style>
&, p + p {                    /* html and the second p */
  border: 32q solid #192865   /* 30px */
}
& {
  background: #87D;           /* covers the whole canvas */
  border-block: 0;            /* only the two posts are left */
  margin: 50 25;
  p {                         /* both p */
    border-top: 64q dotted #FFE08A;   /* 60px */
    margin: 30 12 -120
```

## How it works

### 1. The two posts

`&` is outside any other rule here, so it means html. CSS Battle pages have no doctype, so they are in quirks mode: a margin without a unit is in px, and html fills the height of the canvas.

- Width: 400 - 25 - 25 = 350px.
- Height: 300 - 50 - 50 = 200px.

`32q` is 30.2px, and the browser rounds a border down to 30px. `border-block:0` then removes the top and bottom borders. The left and right ones are left: two bars of 30 × 200px, from x = 25 to x = 55 and from x = 345 to x = 375.

The background of html covers the whole canvas, not only its box.

### 2. Two paragraphs, two borders

The second `<p>` closes the first one, so the two are side by side in body. The `<style>` is inside the second one, and it is not displayed. Both paragraphs are empty.

The nested `p` rule matches both of them. `p+p` only matches a p that comes right after another p: the second one. So the second p gets two borders, and the browser has to choose:

- `p+p` counts for two tags.
- The nested `p` means `& p`. Here `&` counts for nothing, so it is worth one tag.

`p+p` wins, even though it comes first in the code. The first p has a dotted top border. The second p has four solid borders.

### 3. Three whole dots

body has its default margin of 8px, and each p has 12px on the sides. So a p starts 20px after the post, at x = 75, and it is 250px wide.

`64q` is 60.5px, rounded down to 60px. The top border of the first p goes from y = 80 to y = 140. A dotted border draws discs as wide as the border is thick. My Chrome puts three of them here, and spreads them from one end to the other: 3 × 60 + 2 × 35 = 250. They are 35px apart, and their centers are at x = 105, 200 and 295.

### 4. The awning

The second p has nothing to show inside, so its four borders of 30px touch each other. The top and bottom ones make 30 + 30 = 60px. The result is a solid block of 250 × 60px.

### 5. The climb

The bottom margin of the first p is -120px, and the top margin of the second is 30px. They merge into 30 - 120 = -90px. The first p ends at y = 140, so the second one starts at 140 - 90 = 50. That is the top of the posts too.

The second p comes later in the page, so it is painted over the first. It covers y = 50 to y = 110, and the centers of the dots are at y = 110. Exactly half of each disc is left.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The posts and the awning share one border. With the border written twice, `&{background:#87D;border-inline:32q solid#192865;…p{…;+p{border:32q solid#192865`, the same picture takes 149 characters.
- `border-block:0` goes with this shared border. Without `border-block:0;` (121 characters), html has four borders, everything inside moves down by 30px, and 21,729 pixels change.
- `border-block:0` is one declaration for two sides. With `border-top:0;border-bottom:0`, the same picture takes 150 characters.
- `p+p` wins thanks to its second `p`. With `*+p` (136 characters), it is worth one tag, like the nested `p`, and the later rule wins. The awning then gets a dotted top border, and 20,760 pixels change.
- `&` is short, and it counts for nothing. With `html` instead of each `&` (142 characters), the nested `p` is worth two tags, it beats `p+p`, and the same 20,760 pixels change.
- The `-120` is given to both p, but it is the one of the first p that lifts the block. Without `-120` (132 characters), the block is below the dots, and 30,600 pixels change.
- The minus sign needs no space before it. With `12 -120`, the same picture takes 137 characters.
- `#` needs no space before it either. With a space before the two border colors, the same picture takes 138 characters.
- `32q` and `64q` are one character shorter than `30px` and `60px`. With px, the same picture takes 138 characters.
- In quirks mode, margins need no unit. With px on the five margin values, the same picture takes 147 characters.
- `#87D` is the short form of `#8877DD`. With the long one, the same picture takes 139 characters.
- Nothing is closed at the end. With `}}</style>`, the same picture takes 146 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 197 pixels differ from the target, with the same rule as in the golf notes. They are all on the round edges of the half discs, less than 1px from the edge.

The purple is one step away: `#8877dd` on my render, `#8877dc` in the target. The navy and the yellow are equal.

My Chrome also counts a page 362px tall, more than the canvas. If your browser shows a scroll bar that takes some width, the right side moves: with a 15px bar, the awning is 235px wide instead of 250, and the dots are closer together. The CSS Battle judge gives the official code a 100% match.

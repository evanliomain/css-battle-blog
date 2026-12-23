---
title: "Minus two, then minus one: two loops and a bar in 165 characters"
ref: 2026-03-22
permalink: /2026/03/22/minus-two-then-minus-one/
description: "How one drop drawn twice, with two negative scales, makes the March 22, 2026 CSS Battle target: two teal loops joined by a bar on orange."
target: /assets/targets/2026-03-22.png
target_url: https://cssbattle.dev/play/q5CZQ0czZkUqhnPeWiYt
colors: ["#f3ac3c", "#2d696f", "#fcf3f0"]
player: levito
chars: 165
score: 683.0
match: 100
code: |
  <h6><style>*{margin:135 143;border:16q solid#2D696F;background:#F3AC3C;*{scale:-2;margin:20 15.9ch -90;padding:20;border-radius:50%50%0;background:#FCF3F0;*{scale:-1
---

The March 22 target shows two teal loops on orange, joined by a horizontal bar. Each loop holds a white drop. Veit Lehmann draws the same drop twice, on body and on an h6 inside it. A scale of −2 on body turns everything by half a turn and doubles it. A scale of −1 on h6 turns that one back. The bar is html, made of nothing but its borders.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see where h6 starts, partly outside the canvas.

{% include animations/2026-03-22.html lang=page.lang %}

## The code, spaced out

```css
<h6>
<style>
* {                            /* html, and the two others too */
  margin: 135 143;             /* html: 114 × 30px */
  border: 16q solid#2D696F;    /* 15px: the bar and the two rings */
  background: #F3AC3C;         /* goes to the canvas */
  * {                          /* body and h6 */
    scale: -2;                 /* half a turn, twice as big */
    margin: 20 15.9ch -90;     /* ch follows the font size */
    padding: 20;               /* the inside of the drop */
    border-radius: 50%50%0;    /* three round corners */
    background: #FCF3F0;       /* the white of the drop */
    * {                        /* h6 only */
      scale: -1;               /* turned back */
```

## How it works

### 1. Three levels of `*`

The page has three boxes, one inside the other: html, body and h6.

- The first `*` matches all three.
- The second one matches what is inside html: body and h6.
- The third one matches what is inside body: h6.

So h6 gets everything body gets, and only its `scale` changes. The `border` is written once, in the first rule, and all three boxes use it.

### 2. A bar made of two borders

CSS Battle pages have no doctype, so they are in quirks mode, where a margin without a unit is in px, and html fills the height of the page.

`margin:135 143` leaves 400 − 286 = 114px in width and 300 − 270 = 30px in height. `16q` is 15.12px, and my Chrome rounds this border down to 15px. The top and bottom borders take 15 + 15 = 30px: they touch, and nothing is left between them. html is a plain teal bar, from x = 143 to 257 and from y = 135 to 165.

html is also the root of the page, so its orange background goes to the whole canvas.

### 3. One small drop

body has 20px of padding and 15px of border on each side. Its two side margins are wider than the 84px inside html, so there is no width left for its content. That makes a box of 15 + 20 + 20 + 15 = 70px, square.

`border-radius:50%50%0` is three values: the top left corner, then the top right and bottom left ones together, then the bottom right one. Three corners get a radius of 35px, and the last one stays sharp. This is a drop. The border follows the shape, and the white background fills the inside, so the ring and the white drop come from the same box.

The `-90` at the bottom cancels the box: 20 + 70 − 90 = 0. body takes no height in html, and html keeps its 30px.

### 4. The same margin, two distances

`ch` is the width of the digit 0, so it follows the font size. body has a font of 16px, where `1ch` is 8px. An h6 has a font of 0.67em, 10.72px, where `1ch` is 5.36px. So `15.9ch` is 127.2px for body, but 85.22px for h6.

- body starts 127.2px to the right of the inside of html and 20px below it. Its center is at (320.19, 205).
- The content of body has no size, and sits right at this center. h6 starts 85.22px to the right of it and 20px below. With half of its box, its own center is 120.22px to the right of body's center and 55px below.

### 5. Half a turn, and twice as big

A negative scale flips both axes, which is the same as half a turn. `scale:-2` on body also doubles its size. It works around the center of body, which does not move. body becomes 140 × 140px, with a border of 30px, as thick as the bar. Its sharp corner is now at the top left, on the right end of the bar.

A scale applies to the children too. The distance between the two centers is multiplied by −2: h6 goes from 120.22px on the right to 240.44px on the left, and from 55px below to 110px above. Its center lands at (79.75, 95).

### 6. Turned back

If h6 kept its own `scale:-2`, the two would multiply: −2 × −2 = 4, twice too big. With `scale:-1`, it is −2 × −1 = 2. h6 is as big as body, and two half turns bring it back upright. Its sharp corner is at the bottom right, on the left end of the bar.

body is painted over html, and h6 over both. The bar goes under the loops by almost 7px on each side, in the same color, so the join does not show.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- The size is halved because the border is shared. html needs 15px, so that two borders make a bar of 30px. The loops need 30px. A scale of 2 gives both from the same `16q`.
- The minus sign in `scale:-2` adds half a turn for one character. With `scale:2;rotate:180deg` on body and h6, and `scale:1` at the end, the same picture takes 177 characters.
- `transform:scale(-2)` and `transform:scale(-1` also give the same picture, in 186 characters.
- The minus sign in the last rule counts too. With `scale:1` (164 characters), h6 has the right size and the right place, but its sharp corner is at the top left, away from the bar: 2,828 pixels change. Without the last rule (154 characters), h6 is twice too big: 42,961 pixels change.
- The h6 is there for its font size. With `<p>`, the code takes 164 characters, but `15.9ch` is 127.2px in both boxes, and the left loop goes 83.94px too far: 17,271 pixels change. To give each box its own margin, with `127-90` and then `margin:20 85-90` in the last rule, takes 176 characters.
- `16q`, `4mm` and `5vh` are just as long, and all give a border of 15px here. `15px` takes 166 characters. `15q` is rounded down to 14px, and a gap of 2px opens in the middle of the bar: 5,357 pixels change.
- `50%50%0` needs no space and leaves out the fourth value: with `50%50%0 50%`, the same picture takes 169 characters. `5in 5in 0` does the same in 167.
- `50%` alone (161 characters) makes two full discs, with no sharp corner to join the bar: 2,534 pixels change.
- The space before `-90` has to stay. In `15.9ch-90` (164 characters), the browser reads one number with the unit `ch-90`, which does not exist. The margin is dropped, body and h6 take the one of html, and 38,633 pixels change.
- The `-90` itself cannot go. Without it (161 characters), body takes room in html, which grows to 250px in height: 50,775 pixels change.
- No space is needed before a `#`: with `solid #`, the same picture takes 166 characters.
- The last `*` is one character shorter than `h6`, which takes 166 for the same picture.
- Nothing is closed at the end. With `}}}</style>`, the same picture takes 176 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the two loops and the bar are where the target has them, but the edges of the loops are not smoothed in the same way. 938 pixels differ from the target by more than 8 in one channel, up to 144. They are all within 1px of the inner and outer edges of the two loops. Chrome 143, 151 and 160 give exactly the same picture as my Chrome. The CSS Battle judge gives the official code a 100% match.

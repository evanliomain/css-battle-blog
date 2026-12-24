---
title: "Three frames lose their bottom: a stepped arch over a small one in 125 characters"
ref: 2025-06-10
permalink: /2025/06/10/three-frames-lose-their-bottom/
description: "How body, p and h2 share one list of two shadows, a blue frame and a yellow eraser, to draw the two outlined arches of the June 10, 2025 CSS Battle target."
target: /assets/targets/2025-06-10.png
target_url: https://cssbattle.dev/play/um7i7cUKqD7IVLYsP486
colors: ["#eeb850", "#243d83"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <p><h2><style>*{padding:15%0 .1;margin:35;*{background:#EEB850;box-shadow:0 23q#EEB850,0 0 0 5vw#243D83;*{margin:4.2%5ch -170
---

The June 10 target shows two arches in blue outline on a yellow background. The big one has a step on each side, the small one is a plain upside-down U inside it. Both are open at the bottom. Ilya Streltsyn draws them with three boxes, body, p and h2, which share the same two shadows. The blue one makes a frame around each box. The yellow one slides down and hides the bottom of the frame.

With **Teaching colors**, you can tell the three boxes and their yellow shadows apart. **Wide view** shows how far body would go without the `.1` of the padding.

{% include animations/2025-06-10.html lang=page.lang %}

## The code, spaced out

```css
<p><h2>                          /* two empty boxes in body */
<style>
* {
  padding: 15% 0 .1;             /* html: 60px, body: 49.5px, p and h2: 39px */
  margin: 35;                    /* html and body */
  * {                            /* body, p and h2 */
    background: #EEB850;         /* the canvas, from body */
    box-shadow:
      0 23q#EEB850,              /* 21.73px down: hides the bottom */
      0 0 0 5vw#243D83;          /* the 20px frame */
    * {                          /* p and h2 */
      margin: 4.2% 5ch -170      /* 5ch: 40px on p, 60px on h2 */
```

## How it works

### 1. Three nested rules, four boxes

The browser adds html, head and body. An h2 can't be inside a p, so `<h2>` closes the p: p and h2 are next to each other in body. The `<style>` tag ends up in h2. head and style are not displayed.

Each nested `*` goes one level deeper:

- `*` matches html and everything in it: the padding, and the margin of 35px;
- `* *` leaves html out: body, p and h2 get the background and the shadows;
- `* * *` leaves body out too: p and h2 get another margin.

html has no background, so the one of body goes to the whole canvas.

In my Chrome, the boxes are here:

| | x | y | size |
| --- | --- | --- | --- |
| html | 35 to 365 | 35 to 265 | 330 × 230px |
| body | 70 to 330 | 130 to 229.9 | 260 × 99.9px |
| p | 110 to 290 | 190.4 to 229.5 | 180 × 39.1px |
| h2 | 130 to 270 | 70.4 to 109.5 | 140 × 39.1px |

### 2. One 15% for three sizes

A padding in % is a share of the width of the parent. So the same 15% gets smaller from one level to the next:

- html: 15% of the 400px of the canvas, 60px;
- body: 15% of the 330px of html, 49.5px;
- p and h2: 15% of the 260px of body, 39px.

The 60px of html push body down: 35 + 60 + 35 = 130. p and h2 are empty, so their padding is all their height.

The page has no doctype, so it is in quirks mode. There, body fills the height of html, minus its margins. It stops at y = 229.9.

### 3. One 5ch for two widths

`5ch` is five times the width of a 0. It depends on the font of each box. In my Chrome, p has a font of 16px and h2 one of 24px, so `5ch` is 40px on p and 60px on h2. h2 is 40px narrower than p.

### 4. h2 climbs over p

h2 comes after p, so it should be below. But p has a bottom margin of -170px. It merges with the top margin of h2, 4.2% of 260px, which is 10.9px: −170 + 10.9 = -159.1px. From the bottom of p, h2 starts 159.1px higher. It ends up exactly 120px above p, and 60px above the top of body.

### 5. A frame, then an eraser

`0 0 0 5vw` is a shadow with no offset, no blur, and a spread of 5% of 400px: 20px. It sticks out by the same amount on each side, so each box gets a blue frame. A shadow is never painted under its own box, but here it wouldn't show anyway: the boxes are yellow.

`0 23q` is a yellow copy of the box, 21.73px lower. In a list of shadows, the first one is on top, so this one covers the blue one. It is as wide as the box: it hides the bottom of the frame between the two sides, and leaves the sides alone. Each frame becomes an upside-down U.

### 6. Two frames in one outline

p and h2 are painted after body. The frame of h2 comes down to y = 130, just like the top bar of the frame of body. Between x = 130 and x = 270, the yellow shadow of h2 covers that bar. The two frames join, and their outline is the stepped arch.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| big arch | 50 to 350 | 110 to 250 |
| its top step | 110 to 290 | from 50 |
| small arch | 90 to 310 | 170 to 250 |

All the lines are 20px thick.

### 7. What the .1 is for

h2 has a bottom margin of -170px too, and it is the last box in body. With a bottom padding of 0, nothing separates this margin from the one of body: the two merge. body then grows by 170px, down to y = 400, and the sides of the big arch run to the bottom of the canvas.

A tenth of a pixel of padding is enough to keep the two margins apart.

It also makes p a little higher. p stops at y = 229.5, so its frame stops at 249.5, and my Chrome paints it down to 250. Without the `.1` on p, the frame stops at 249.4, and the sides of the small arch are 1px shorter.

## Golf notes

Below, a pixel counts as changed when it differs by more than 8 in one channel from my render of the official code. "The same picture" means that no pixel changes.

- The `.1` costs one character more than a `0`. With `15%0 0` (124 characters), 2,040 pixels change.
- The tag h2 does the work of a second margin. With two p, `<p><p>` (124 characters), both boxes are 180px wide, and 4,800 pixels change. Written with two margins, `4.2%60 -170` and then `p{margin-inline:5ch`, the same picture takes 144 characters.
- The rules are nested. Side by side, `*{`, `* *{` and `p,h2{`, the same picture takes 130 characters.
- The yellow shadow has to be first. With the two shadows swapped (125 characters too), the frames stay closed, and 7,200 pixels change.
- `4.2%` is there for the last pixel. With `4%` (123 characters), h2 goes up by 1px, the sides of the small arch lose 1px, a thin line shows under h2, and 500 pixels change.
- `5vw` is one character shorter than `20px`, and `23q` one shorter than `22px`. Each of these gives the same picture in 126 characters.
- No space after a `%`, and none before a `#`. With the two spaces after `%`, the same picture takes 127 characters. With the two before `#`, it takes 127 as well.
- In quirks mode, `.1`, `35` and `-170` need no unit. With `px`, the same picture takes 131 characters.
- Nothing is closed at the end. With `}}}</style>`, the same picture takes 136 characters.

## If you try it at home

In my Chrome (version 159 when this was written), all the shapes are identical to the target. 400 pixels are one level off in the blue channel: `#eeb84f` in place of `#eeb850`. They are two lines 1px high, at y = 131 and y = 251, where the yellow shadows end. You can't see them.

The page must have no doctype. With one, the paddings and margins that contain a number without a unit are ignored, and 36,000 pixels change. Adding `px` is not enough: html and body no longer fill the height, the big arch stops at y = 200, and 2,000 pixels change. The CSS Battle judge gives the official code a 100% match.

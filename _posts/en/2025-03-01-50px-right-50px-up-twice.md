---
title: "50px right, 50px up, twice: three purple Ls in 108 characters"
ref: 2025-03-01
permalink: /2025/03/01/50px-right-50px-up-twice/
description: "How three empty boxes, html, body and p, share one shadow and draw the three purple Ls of the March 1, 2025 CSS Battle target."
target: /assets/targets/2025-03-01.png
target_url: https://cssbattle.dev/play/3cjONxWcsCd7qXH8C6Cx
colors: ["#4b4d88", "#5aed9c"]
player: velmurugan
chars: 108
score: 742.9
match: 100
code: |
  <p><style>*{margin:130 50%40%140;padding:40;box-shadow:-32q 32q#4B4D88;background:#5AED9C;*{margin:-90 10 10
---

The March 1 target shows three identical purple Ls on a mint green background. They are set like stairs on a diagonal, from the bottom left to the top right. Velmurugan Sivaprakasam uses three empty boxes, html, body and p, and gives them all the same purple shadow. The shadow is moved away and is not drawn under its box, so an L is left. Each box sits 50px to the right of the previous one, and 50px higher.

Use **Teaching colors** to tell the three boxes and their shadows apart.

{% include animations/2025-03-01.html lang=page.lang %}

## The code, spaced out

```css
<p>                                  /* html > body > p: three boxes */
<style>
* {                                  /* every element */
  margin: 130 50% 40% 140;           /* html starts at (140, 130) */
  padding: 40;                       /* 80 × 80px, with nothing inside */
  box-shadow: -32q 32q #4B4D88;      /* 30.24px to the left and down */
  background: #5AED9C;               /* the canvas */
  * {                                /* what is inside html: body and p */
    margin: -90 10 10                /* 50px to the right, 50px up */
```

## How it works

### 1. Three boxes

The browser adds html, head and body, and puts the style tag inside the p. head and style are not displayed. Three boxes are left, one inside the other: html, body and p.

The first `*` matches all of them. The second one is nested, so it only matches an element that is inside another one: body and p, but not html. Both rules have the same weight and the nested one comes last, so its margins win.

| | x | y | size |
| --- | --- | --- | --- |
| html | 140 to 220 | 130 to 210 | 80 × 80px |
| body | 190 to 270 | 80 to 160 | 80 × 80px |
| p | 240 to 320 | 30 to 110 | 80 × 80px |

### 2. html: nothing but padding

In a margin, percentages are always taken from the width, even at the top and at the bottom. Here, `50%` is 200px on the right, and `40%` is 160px at the bottom.

- In width, 400 − 140 − 200 = 60px are left. That is less than the two 40px paddings.
- In height, the page has no doctype, so it is in quirks mode, where html fills the height of the window. 300 − 130 − 160 = 10px are left, less than the paddings again.

The content can't be smaller than 0, and the padding does not shrink. The box is 40 + 0 + 40 = 80px on each side, starting at (140, 130).

### 3. The shadow makes the L

The shadow has the size of the box: 80 × 80px. `-32q 32q` moves it to the left and down. A `q` is a quarter of a millimeter, so 32q is 30.24px.

A shadow is never drawn under its own box, even when the box is see-through. I checked: with a transparent background on body and p, no pixel changes. What is left is a strip on the left and a strip at the bottom, 30.24px thick. Together, they make an L.

This matters for html. Its background goes to the whole canvas, not to its box. The shadow is still cut along the edges of the box.

### 4. 50px to the right, 50px up

body starts from the content of html. That is 40px inside the box, at the point (180, 170). Then its margins move it:

- 40 + 10 = 50px to the right;
- 40 − 90 = -50px, so 50px up.

p has the same margins, and body has the same padding. So p makes the same move, starting from body. The paddings keep the margins apart: they don't merge.

### 5. The bottom margin stops body

In quirks mode, body also fills the height of html, minus its own margins. The content of html is 0px high. The -90px at the top give 90px to body, and the 10px at the bottom take 10 away: 0 + 90 − 10 = 80px. That is exactly the two paddings, so the box stays 80px high.

With `margin:-90 10`, the bottom margin is -90px too. body is then 0 + 90 + 90 = 180px high, and so is its shadow.

### 6. What goes over what

body is painted after html, and p after body. The L of body goes over the box of html, and the L of p over the box of body. No box covers an L, and the three Ls don't touch.

On the target, I measure:

| | x | y | thickness |
| --- | --- | --- | --- |
| bottom L | 110 to 190 | 160 to 240 | 30px |
| middle L | 160 to 240 | 110 to 190 | 30px |
| top L | 210 to 290 | 60 to 140 | 30px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The shadow is written once for three boxes. The p costs 3 characters. Without it (105 characters), the top L disappears and 4,061 pixels change.
- The nested `*{` replaces `}* *{`, which gives the same picture in 110 characters. Without this second rule (89 characters), body and p take the margins of html, and 11,532 pixels change.
- `32q` is one character shorter than `30px`. With `-30px 30px`, the code takes 110 characters. 663 pixels change, all on the outer edges of the Ls. With `31q` (108 characters), the shadow moves by 29.29px and 1,314 pixels change.
- The two percentages need no space after them. With `margin:130 200 160 140`, the same picture takes 110 characters.
- The right margin keeps html narrow. With `margin:130 140` (102 characters), html is 120px wide, its L gets longer, and 1,271 pixels change.
- The third value of `margin:-90 10 10` costs 3 characters. Without it (105 characters), body is 180px high and 5,361 pixels change.
- The background stays in the common rule, although only html needs it. With `&{background:#5AED9C}` in a rule of its own, the same picture takes 110 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 120 characters.
- No space before the `#` of the shadow. With it, the same picture takes 109 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 118 characters.

## If you try it at home

The target file has slightly noisy colors: 5,072 pixels are neither exactly the green nor exactly the purple, all of them within 6px of the edges of the Ls. In my Chrome (version 159 when this was written), 5,282 pixels of the official code differ from the target.

The noise is not the only reason: 32q is 0.24px more than 30px. Each L goes 0.24px too far to the left and at the bottom, which gives a faint line along the outside. It also stops 0.24px short at the top and on the right. With `30px` in place of `32q`, the edges fall on whole pixels, and the only pixels that differ are the 5,072 noisy ones.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 18,473 pixels change. With a doctype and `px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

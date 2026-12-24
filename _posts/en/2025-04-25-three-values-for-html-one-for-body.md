---
title: "Three values for html, one for body: a U and two discs in 132 characters"
ref: 2025-04-25
permalink: /2025/04/25/three-values-for-html-one-for-body/
description: "How one box-shadow with a variable gives html a U and body a small disc in the April 25, 2025 CSS Battle target."
target: /assets/targets/2025-04-25.png
target_url: https://cssbattle.dev/play/CJNmGjnQKtpmBABqPK3k
colors: ["#f5e3b5", "#8d424d"]
player: levito
chars: 132
score: 713.68
match: 100
code: |
   <style>*{margin:-90 170 180;border-radius:1in;box-shadow:0 var(--s,63q 0 32q)#8D424D;background:#F5E3B5;*{--s:-63q;margin:225 15-45
---

The April 25 target shows a burgundy U on a cream background. It comes down from the top edge, and its bottom is thick and round. There is a burgundy disc in its opening, and a cream disc in its bottom. Veit Lehmann writes a single shadow for html and body, with a variable in it. On html, the variable stands for three values, and the shadow is the U. On body, it stands for one value, and the shadow is the burgundy disc.

Use **Teaching colors** to tell the two boxes from their shadows, and **Wide view** to see the part of html and of its shadow that is above the canvas.

{% include animations/2025-04-25.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                              /* a line of text in body, nobody sees it */
<style>
* {                                 /* html and body */
  margin: -90 170 180;              /* html: 60 × 210px, starts above the canvas */
  border-radius: 1in;               /* as round as possible */
  box-shadow:
    0 var(--s, 63q 0 32q)#8D424D;   /* html: down 63q, no blur, spread 32q */
  background: #F5E3B5;              /* the canvas, and the cream disc */
  * {                               /* body */
    --s: -63q;                      /* body: up 63q, nothing else */
    margin: 225 15-45               /* 30 × 30px, below html */
```

## How it works

### 1. Two boxes, one below the other

The browser adds html, head and body. Two boxes are displayed: html, and body inside it. head and style are not displayed.

The outer `*` matches every element. The nested `*` only matches elements that are inside another one, so its rule applies to body, not to html. It comes later than the outer one, so its margin wins on body.

The page has no doctype, so it is in quirks mode. A margin without a unit is read in pixels, and both boxes fill the height they are given, minus their margins.

- html: 400 − 2 × 170 = 60px wide, 300 + 90 − 180 = 210px high.
- body: 60 − 2 × 15 = 30px wide, 210 − 225 + 45 = 30px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 170 to 230 | -90 to 120 | 60 × 210px |
| body | 185 to 215 | 135 to 165 | 30 × 30px |

The top margin of body, 225px, is larger than html. body lands 15px below it, and the negative bottom margin gives it its height.

### 2. The first character keeps html short

The code starts with a no-break space (U+00A0). It counts as text, so the browser opens body right away and puts the space and the `<style>` tag in it. It makes a line of text, 18px high in my Chrome. That is less than the 30px of body, so it doesn't change its size.

Without it, or with a normal space, the `<style>` tag goes to head and body is empty. I measured that page: body stays in the same place, but html is 435px high instead of 210px. That is 225px more, the top margin of body. html then goes down to y = 345, past the bottom of the canvas, and so does the opening of the U.

### 3. The same radius on two boxes

`1in` is 96px. That is too much for boxes that are 60px and 30px wide. The browser reduces it to half of the width: 30px on html, 15px on body. html gets two round ends, and body is a disc.

### 4. Three values for html

A shadow can have four lengths: x, y, blur and spread. The last two are optional. Here x is written, `0`, and `var()` gives the rest.

`--s` is not set on html. So `var(--s,63q 0 32q)` gives its fallback, which is everything after the first comma: three values. A `q` is a quarter of a millimeter, 0.945px.

- y: `63q`, 59.53px down;
- blur: `0`;
- spread: `32q`, 30.24px more on every side.

The shadow is 60 + 2 × 30.24 = 120.48px wide, and it goes down to 120 + 59.53 + 30.24 = 209.76. The spread also adds to the radius: 30 + 30.24 = 60.24px, half of the width again.

An outer shadow is never painted under its own box. So the shape of html stays empty, and the canvas shows there. This is the opening of the U, 60px wide, with a round bottom at y = 120.

The top of the shadow is round too, but it starts at y = -60.71. Its curves end at -60.71 + 60.24 = -0.47, just above the canvas. The sides of the U are straight as soon as they come in.

### 5. One value for body

On body, `--s` is `-63q`. The same line now reads `0 -63q #8D424D`: no blur, no spread. The shadow has the size of body, and it goes 59.53px up. It is a disc of 30px, from y = 75.47 to y = 105.47. It doesn't touch body, so nothing is cut out of it.

body is painted after html and its shadow. Its own shadow lands inside html, in the opening of the U.

### 6. One background, two uses

The background of html goes to the whole canvas. That is why html itself doesn't show.

The one of body stays in its box. body sits on top of the thick bottom of the U and hides a disc of it. This is the cream disc.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| U | 140 to 260 | 0 to 210 |
| opening of the U | 170 to 230 | 0 to 120 |
| burgundy disc | 185 to 215 | 75 to 105 |
| cream disc | 185 to 215 | 135 to 165 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids a second `box-shadow`. With one shadow for html and another one for body, the color is written twice, and the same picture takes 138 characters.
- Without `--s:-63q;` (123 characters), body takes the three values of html. Its shadow goes down and gets wider, the burgundy disc is gone, and 4,749 pixels change.
- The no-break space costs one character. Without it (131 characters), 12,247 pixels change. A normal space gives the same result as nothing. A dot is visible: 8 pixels change in the cream disc.
- `1in` is one character shorter than `30px`, which gives the same picture. Without any radius (114 characters), 2,939 pixels change.
- The background has to be on both boxes. Placed in the nested rule (132 characters too), only body has it. The canvas then takes it, body doesn't paint it anymore, the cream disc is gone, and 746 pixels change.
- `63q` is one character shorter than `60px`. With `60px` in both places (134 characters), 413 pixels change, all on the edges.
- `32q` is one character shorter than `30px`. With `30px` (133 characters), 556 pixels change, all on the edges too.
- The negative top margin hides the top of the shadow. With `margin:0 170 180` and `135` in place of `225` (130 characters), the U starts at y = 29.29 with round corners, and 3,389 pixels change.
- The third values of the margins set the heights. Without `180` (128 characters), html is 480px high, and 12,152 pixels change. Without `-45` (129 characters), only the line of text gives body its height, 18px, html is 468px high, and 12,706 pixels change.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 134 characters.
- `15-45` needs no space: the minus sign starts a new number. With a space, the same picture takes 133 characters.
- The margins have no unit. With `px`, the same picture takes 145 characters. The space before `-45px` is needed there: `15px-45px` is not valid.
- No space before the `#` of the shadow. With it, the same picture takes 133 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 142 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 857 pixels differ from the target. 300 of them are along the two outer sides of the U: the shadow goes 0.24px past the edges of the target on each side. The other 557 are on the round edges, less than 1px away from the curve. With `60px` and `30px` in place of `63q` and `32q`, the sides are identical, and 533 pixels differ, all on the round edges.

If you copy the code, check that the first character is still a no-break space. The page must also have no doctype. With one, the margins without a unit are ignored, and 39,976 pixels change. Adding `px` is not enough: html and body no longer fill the height, body is only 18px high, and 3,386 pixels change. The CSS Battle judge gives the official code a 100% match.

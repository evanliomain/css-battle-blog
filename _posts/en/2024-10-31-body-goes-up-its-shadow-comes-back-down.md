---
title: "body goes up, its shadow comes back down: a tower in 112 characters"
ref: 2024-10-31
permalink: /2024/10/31/body-goes-up-its-shadow-comes-back-down/
description: "How html and body, 108px apart, share three shadows to draw the tower of the October 31, 2024 CSS Battle target."
target: /assets/targets/2024-10-31.png
target_url: https://cssbattle.dev/play/E9uxutvhZS0vT8G35Dqj
colors: ["#f3ead2", "#d96c7b"]
player: selenit
chars: 112
score: 737.55
match: 100
code: |
  <style>*{background:#F3EAD2;margin:57%146 0;color:D96C7B;box-shadow:0 0 0 9vw,0-36vh,0 36vh;*{margin:-108 36 108
---

The October 31 target shows a pinkish red tower on a cream background. It has a mast at the top, an arch below it, then a wider base on three legs that run off the bottom of the canvas. Ilya Streltsyn draws it with html and body only, and gives them the same three shadows. body stands 108px above html, and one of its shadows comes back down by 108px. It lands in the middle of html, and makes the middle leg.

Use **Teaching colors** to tell the shadows of html and body apart, and **Wide view** to see the one that falls below the canvas.

{% include animations/2024-10-31.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html, and body too */
  background: #F3EAD2;      /* the canvas, and the opening of the arch */
  margin: 57% 146 0;        /* html: 108 × 72px, at the bottom */
  color: D96C7B;            /* the color of the shadows */
  box-shadow:
    0 0 0 9vw,              /* a frame of 36px */
    0 -36vh,                /* a copy, 108px higher */
    0 36vh;                 /* a copy, 108px lower */
  * {                       /* body */
    margin: -108 36 108     /* 36 × 72px, 108px above html */
```

## How it works

### 1. Two boxes of the same height

The browser adds html, head and body. The `<style>` tag goes in head, which is not displayed. Two boxes are left: html, and body inside it. The first `*` matches both. The nested `*` matches what is inside another element, so body but not html. Its margin comes later, so it wins on body.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is in pixels, html fills the height of the window minus its margins, and body fills html minus its own margins. A margin in % is counted on the width, even at the top: `57%` of 400 is 228px.

- html: 400 − 2 × 146 = 108px wide, 300 − 228 = 72px high;
- body: 108 − 2 × 36 = 36px wide, 72 + 108 − 108 = 72px high.

The -108px at the top moves body up, out of html. The 108px at the bottom keep its height at 72px.

| | x | y | size |
| --- | --- | --- | --- |
| html | 146 to 254 | 228 to 300 | 108 × 72px |
| body | 182 to 218 | 120 to 192 | 36 × 72px |

### 2. Three shadows, two lengths

The three shadows have no blur, and no color of their own. They take the one of `color`.

- `0 0 0 9vw` only has a spread. `9vw` is 9% of 400, so 36px. It makes a frame of 36px around the box.
- `0-36vh` is a copy of the box, moved up. `36vh` is 36% of 300, so 108px.
- `0 36vh` is the same copy, moved down.

108 is 72 + 36: the height of a box plus the thickness of the frame. Each copy starts right where the frame of its box stops. They touch, with no gap and no overlap.

### 3. html only shows its frame

A shadow is never painted under its own box. The frame of html leaves an opening of 108 × 72px. Its bottom side is below the canvas. What is left is the base: a bar from y = 192 to y = 228, and the two outer legs.

The two copies of html don't show:

- the one that goes up lands from y = 120 to y = 192. This is exactly the height of body, and body is painted after html. body and its frame cover the whole copy;
- the one that goes down starts at y = 336, 36px below the canvas.

I checked by taking these two shadows away from html only: no pixel changes.

### 4. body shows all three

The frame of body goes from x = 146 to x = 254, and from y = 84 to y = 228. This is the arch. Its lower side goes over the bar of the base, in the same color.

The copy that goes up is the mast, from y = 12 to y = 84.

The copy that goes down starts at 120 + 108 = 228. This is the top of html, because body went up by the same 108px. The copy fills the middle of the opening of html, from top to bottom: this is the middle leg.

### 5. The arch has to be repainted

The background of html goes to the whole canvas. body keeps its own, in its box. It has the same cream color, and it looks useless, but the copy of html is right behind it. Without the background of body, the opening of the arch turns pink: 2,592 pixels, which is 36 × 72.

The two openings of the base don't need this. There is nothing behind them but the canvas.

### 6. Against the target

| | drawn by | x | y |
| --- | --- | --- | --- |
| mast | body, `0-36vh` | 182 to 218 | 12 to 84 |
| arch | body, `0 0 0 9vw` | 146 to 254 | 84 to 192 |
| opening of the arch | body, `background` | 182 to 218 | 120 to 192 |
| base and outer legs | html, `0 0 0 9vw` | 110 to 290 | 192 to 300 |
| middle leg | body, `0 36vh` | 182 to 218 | 228 to 300 |

The openings of the base go from x = 146 to 182 and from x = 218 to 254, starting at y = 228. The frame of body covers the middle of the bar, down to y = 228, but both have the same color.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows is enough for two boxes, even if html only shows the first one. With `box-shadow:0 0 0 9vw` in the first rule and the full list on body, the same picture takes 133 characters.
- The background is in the rule of both boxes. Moved to body only (112 characters too), it goes to the canvas, body no longer paints its box, and the 2,592 pixels of the opening turn pink.
- The pink is written once, in `color`. With `#D96C7B` in each of the three shadows and no `color`, the same picture takes 120 characters.
- `color:D96C7B` has no `#`, because quirks mode accepts it there. With it, the same picture takes 113 characters. The background needs its `#`: without it (111 characters), it is ignored, the page is white, and the opening of the arch turns pink.
- `57%146` needs no space after the `%`. With `228 146`, the same picture takes 113 characters.
- The 0 at the end of `57%146 0` costs two characters, with its space. Without it (110 characters), html also gets 228px at the bottom. Its height drops to 0, the one of body too, and 12,960 pixels change.
- The last 108 gives body its height. Without it (108 characters), body is 288px high. It runs down to y = 408, over the base, and 9,072 pixels change.
- `9vw` is one character shorter than `36px`, and `36vh` one shorter than `108px`. Each of these changes gives the same picture in 113 characters.
- A shadow needs a unit, even in quirks mode. With `36` in place of `9vw` (111 characters), the whole `box-shadow` is ignored, and the canvas is empty.
- `0-36vh` has no space before the minus sign. With it, the same picture takes 113 characters.
- The margins have no unit. With `px`, the same picture takes 120 characters.
- The rule of body is nested. With `}* *{` in place of `;*{`, the same picture takes 114 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 122 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its cream is mostly `#f2ebd1`, and its pink `#d86c7b`. To compare, I give each pixel the closer of the two colors of the code. In my Chrome (version 159 when this was written), no pixel then differs from the target.

The page must have no doctype. With one, the margins without a unit and the color without its `#` are ignored, and 44,704 pixels change. Adding `px` and the `#` is not enough: html and body have no height anymore, and 12,960 pixels change. With `height:72px` in the first rule as well, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

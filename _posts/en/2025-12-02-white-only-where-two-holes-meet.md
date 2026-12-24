---
title: "White only where two holes meet: two overlapping rings in 118 characters"
ref: 2025-12-02
permalink: /2025/12/02/white-only-where-two-holes-meet/
description: "How html and body, with the same outline and the same huge shadow, draw the two black rings and the white almond of the December 2, 2025 CSS Battle target."
target: /assets/targets/2025-12-02.png
target_url: https://cssbattle.dev/play/LWqFTze8i9gxWunWBC2s
colors: ["#696448", "#222222", "#ffffff"]
player: glo_www
chars: 118
score: 729.91
match: 100
code: |
  <style>*{outline:solid 32q#222;margin:110 130 110 190;border-radius:9in;box-shadow:0 0 0 9in#696448;*{margin:0 60 0-60
---

The December 2 target shows two thick black rings on an olive background. They sit side by side and overlap. In the center, a small white almond is left. glo_www draws all of it with two boxes, html and body, that share the same outline and the same huge shadow. A shadow leaves a hole at the place of its own box. The page stays white only where the two holes meet.

Use **Teaching colors** to tell the two shadows and the two outlines apart.

{% include animations/2025-12-02.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  outline: solid 32q#222;       /* a 30px ring around the box */
  margin: 110 130 110 190;      /* html: 80 × 80px */
  border-radius: 9in;           /* more than enough for a disc */
  box-shadow: 0 0 0 9in#696448; /* 864px of olive around the box */
  * {                           /* body only */
    margin: 0 60 0-60           /* same size, 60px to the left */
```

## How it works

### 1. Two boxes of the same size

The browser adds html, head and body. The style ends up in head, which is not displayed. Two boxes are left: html, and body inside it.

The first `*` matches both. The nested `*` matches what is inside another element, so body but not html. Both rules set a margin on body: the nested one comes later, so it wins.

The page has no doctype, so it is in quirks mode. There, a margin without a unit is read in pixels, and html fills the height of the window minus its margins:

- width of html: 400 − 190 − 130 = 80px;
- height of html: 300 − 2 × 110 = 80px.

`0 60 0-60` is four values: 0, 60, 0 and -60. body has 60px on the right and -60px on the left. They cancel out, so body is as wide as html, but it starts 60px further left. It fills the height of html too.

| | x | y | size |
| --- | --- | --- | --- |
| html | 190 to 270 | 110 to 190 | 80 × 80px |
| body | 130 to 210 | 110 to 190 | 80 × 80px |

`9in` is 9 × 96 = 864px. This radius is far too big for the box, so the browser cuts it down to half the side, 40px. Both boxes are discs.

### 2. A shadow with a hole

`box-shadow:0 0 0 9in#696448` has no offset and no blur, only a spread of 864px. It is an olive disc, 864px larger than the box on every side, and it covers the whole canvas.

An outer shadow is never painted under its own box. The boxes have no background, so each shadow has a round hole, 80px wide, at the place of its box.

### 3. Two holes, one almond

html's shadow is painted first, with a hole at html's disc. Then body's shadow is painted over it, with a hole at body's disc. For each place:

- in html's disc only, body's shadow fills the hole: olive;
- in body's disc only, html's shadow shows through the hole: olive;
- in both discs, there is no shadow at all: the white of the page.

I checked it by removing one shadow at a time. Without body's shadow, the rest of html's disc turns white, and 2,280 pixels change. Without html's shadow, the rest of body's disc turns white, and 2,190 pixels change.

The centers of the two discs are 60px apart, and their radius is 40px. So the almond is 2 × 40 − 60 = 20px wide. Its height is 2 × √(40² − 30²), 52.9px. Nothing paints it: with a pink background on html, the almond turns pink, and nothing else does.

### 4. The rings go on top

`32q` is 32 quarters of a millimeter, 30.24px. My Chrome rounds the outline down to 30px. An outline follows the round corners, is drawn around the box, and takes no room. Each disc of 80px gets a ring, 140px wide in all.

Outlines are painted after the shadows. This matters for html: its ring stays whole, even though body's shadow is painted after html's shadow. With `position:relative` on body, body's shadow is painted over html's ring, and 6,607 pixels change.

The two rings overlap too. With two different colors, I see html's ring over body's. With one color, it makes no difference.

Each ring starts 40px from its center, and the almond is less than 40px from both centers. So the rings do not cover it, they touch its edges.

### 5. What is left on the target

| | x | y | visible size |
| --- | --- | --- | --- |
| left ring | 100 to 240 | 80 to 220 | 140 × 140px, 30px thick |
| right ring | 160 to 300 | 80 to 220 | 140 × 140px, 30px thick |
| white almond | 190 to 210 | 124 to 176 | 20 × 52px |

Inside each ring, an olive crescent is left. In the middle row, y = 150, both are 30px wide: from x = 130 to 160 and from x = 240 to 270.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The outline, the radius and the shadow are written once, for two boxes. The nested rule only moves body, in 19 characters. Without it (99 characters), body gets the big margins too and has no size left. 18,283 pixels change.
- The -60px and the 60px go together. With `margin:0` in the nested rule (110 characters), body lands on html: one ring around a white disc, and 11,262 pixels change.
- The ring could be a second shadow, `box-shadow:0 0 0 32q#222,0 0 0 9in#696448`, without the outline. That takes only 110 characters, but body's olive then covers a large part of html's ring, and 7,438 pixels change.
- An outline takes no room. With `border` in its place (117 characters), html grows to 80 × 120px and body to 60 × 60px. Only a dark disc of 60px is left, and 18,089 pixels change.
- No background is written: the white is the bare page.
- `9in` is a short way to write a big length. With `864px` for the shadow, the same picture takes 120 characters. For the radius, `40px` gives the same picture in 119 characters.
- `32q` is one character shorter than `30px`, which gives the same picture in 119 characters. `31q` gives 29px, and 1,635 pixels change.
- No space before a `#`: with one after `32q`, the same picture takes 119 characters. No space before the minus sign either: with `0 -60`, 119 characters too.
- `#222` is short for `#222222`, which gives the same picture in 121 characters.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 120 characters.
- The margins have no unit. With `px`, the same picture takes 130 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 128 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the rings, the crescents and the almond land at the same place as in the target. The target file I have is a JPEG, so its colors vary a little: its olive is mostly (105, 100, 71), and mine is (105, 100, 72). In all, 106,278 pixels differ from my render, but only 189 by more than 30 levels on a channel. All of these are on the edge of a circle, less than 1px away.

The page must have no doctype. With one, the margins without a unit are ignored, and 35,246 pixels change. Adding `px` is not enough: html and body have no height left, and 15,582 pixels change. The CSS Battle judge gives the official code a 100% match.

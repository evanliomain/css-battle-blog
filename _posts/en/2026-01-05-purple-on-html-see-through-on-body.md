---
title: "Purple on html, see-through on body: a two-sided comb in 107 characters"
ref: 2026-01-05
permalink: /2026/01/05/purple-on-html-see-through-on-body/
description: "How html and body share one conic gradient, and how a variable removes its purple on body, in the January 5, 2026 CSS Battle target."
target: /assets/targets/2026-01-05.png
target_url: https://cssbattle.dev/play/Blb7MuTMOoVdpEa6CYY3
colors: ["#8647e6", "#efeb99"]
player: saschaadams
chars: 107
score: 744.26
match: 100
code: |
  <StYle>*{background:conic-gradient(var(--b,#8647E6)75%,#EFEB99 0)4px 0/7em 85vw;*{margin:130 56 0;--b:#0000
---

The January 5 target shows a pale yellow comb on a purple background. It has four wide teeth going up, three going down, and a horizontal band between them. Sascha Adams draws the four top teeth with html and the three bottom ones with body, from the same gradient. A variable makes the purple of this gradient transparent on body only.

Use **Teaching colors** to tell the teeth of html from those of body, and **Wide view** to see the tiles that go past the canvas.

{% include animations/2026-01-05.html lang=page.lang %}

## The code, spaced out

```css
<StYle>
* {                                  /* html and body */
  background:
    conic-gradient(
      var(--b, #8647E6) 75%,         /* html: purple, body: nothing */
      #EFEB99 0                      /* the last quarter: yellow */
    )
    4px 0 /                          /* first tile, 4px from the left */
    7em 85vw;                        /* tiles of 112 × 340px */
  * {                                /* body */
    margin: 130 56 0;                /* a box of 288 × 170px */
    --b: #0000                       /* transparent */
```

## How it works

### 1. Two boxes, one inside the other

Only html and body are displayed: head and style are not. The outer `*` matches both boxes, so they get the same background. The nested `*` needs an element inside another one: it matches body, but not html.

HTML tag names are not case-sensitive, so `<StYle>` is a plain `<style>` tag.

### 2. A tile with one yellow quarter

A conic gradient turns clockwise around the center of its tile, starting from the top. Here, the first color goes up to 75%, three quarters of the turn. The yellow comes next, with a position of `0`. It can't go back before the 75%, so it starts right there, with a sharp edge. It fills the last quarter: the top left one.

The tile is `7em` wide and `85vw` high. The font size is 16px and the canvas is 400px wide, so it measures 112 × 340px. The yellow quarter measures 56 × 170px.

### 3. The teeth of html

The background of html goes to the whole canvas. The first tile starts at x = 4, and the next ones follow every 112px. Each one brings a yellow bar as wide as the gap after it.

The yellow stops at half the tile, at y = 170. The next row of tiles would start at y = 340, below the canvas. So the rest stays purple.

### 4. The box of body

The page has no doctype, so it is in quirks mode. There, the margins need no unit, and body fills the height of the canvas, minus its margins. `margin:130 56 0` means 130px at the top, 56px on both sides and 0 at the bottom. I measure a box of 288 × 170px, from (56, 130) to (344, 300).

### 5. The same tiles, without the purple

body has the same background, but its tiles start from its own box. The first one is at x = 56 + 4 = 60 and y = 130. This is half a tile to the right of those of html: the yellow bars of body fall under the gaps.

`var(--b,#8647E6)` reads the variable `--b`, and takes the purple if there is none. `--b` is set on body only, and a variable never goes up to the parent. So html is purple, and body gets `#0000`, which is transparent. Three quarters of its tiles let the picture of html show through.

body is 170px high, exactly the height of a yellow quarter. Its bars go down to the bottom of the canvas.

### 6. The band in the middle

On the target, the bars are here:

| | x | y |
| --- | --- | --- |
| html | 4 to 60, 116 to 172, 228 to 284, 340 to 396 | 0 to 170 |
| body | 60 to 116, 172 to 228, 284 to 340 | 130 to 300 |

No bar draws the band. Between y = 130 and y = 170, both sets are there. Each bar of body fills a gap of html, edge to edge, so the yellow goes from x = 4 to x = 396 without a break. The band is 40px high.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One background serves twice. With the purple written directly and `background-image:conic-gradient(#0000 75%,#EFEB99 0)` on body, the same picture takes 142 characters.
- The fallback saves a declaration. With `--b:#8647E6;` in the outer rule and `var(--b)` in the gradient, the same picture takes 111 characters.
- Without `--b:#0000` (97 characters), body is purple too. It covers the teeth of html from y = 130 to y = 170, and 4,800 pixels change.
- `#0000` is 5 characters. With `transparent`, the same picture takes 113.
- `#EFEB99 0` is short for `#EFEB99 75%`: with it, the same picture takes 109 characters.
- The yellow comes last. With `#EFEB99 25%,var(--b,#8647E6)0`, it goes to the top right quarter. The tiles must then start at `60px`, and the same picture takes 108 characters.
- `7em` is two characters shorter than `112px`, and `85vw` one character shorter than `340px`, for the same picture.
- The height of the tile is needed. With `7em` alone (102 characters), each tile takes the height of its box. The yellow stops at y = 150 on html and at y = 215 on body, and 24,360 pixels change.
- `margin:130 56 0` has three values, and the left side copies the right one. With `margin:130 56` (105 characters), 130px are taken at the bottom too: body is only 40px high, and 21,840 pixels change.
- The rule is nested. With `}*>*{` instead of `;*{`, the same picture takes 109 characters.
- No unit in the margins. With `px`, the same picture takes 111 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 117 characters.

## If you try it at home

In my Chrome (version 159 when this was written), no pixel differs from the target, as long as the scrollbars are hidden. html measures 430px high, more than the canvas, so the page can scroll. With a visible scrollbar of 15px, body is 15px narrower, and its last tooth stops at x = 329 instead of 340.

The page must have no doctype. With one, the margins without a unit are ignored and body has no height: its teeth are gone, and 28,560 pixels change. With `px` in the margins and `height:170px` on body, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

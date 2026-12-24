---
title: "No background, eight shadows: two crescents and a split disc in 139 characters"
ref: 2025-04-26
permalink: /2025/04/26/no-background-eight-shadows/
description: "How one list of four shadows, shared by html and body, paints every pixel of the April 26, 2025 CSS Battle target."
target: /assets/targets/2025-04-26.png
target_url: https://cssbattle.dev/play/c29cz9hPNzRT3nTtLPsD
colors: ["#282828", "#ea3323"]
player: levito
chars: 139
score: 706.34
match: 100
code: |
  <style>*{margin:25%190;box-shadow:inset 0 0 0 16q#282828,-5vw 0,5vw 0,0 0 0 1in#282828;color:EA3323;*{zoom:2;margin:-5-25;border-radius:1in
---

The April 26 target shows two bright red crescents on a charcoal background, one on each side of a dark ring. Inside the ring, a small red disc is cut in two by a vertical dark bar. Veit Lehmann declares no background at all. html and body share one list of four shadows, and those shadows paint everything, even the charcoal of the canvas. body is a ring in front, and html shows through its hole.

Use **Teaching colors** to tell the eight shadows apart, and **Wide view** to see how far the last one goes past the canvas.

{% include animations/2025-04-26.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                             /* html and body */
  margin: 25%190;               /* html: 20 × 100px, in the center */
  box-shadow:
    inset 0 0 0 16q#282828,     /* 1. charcoal, inside the box */
    -5vw 0,                     /* 2. a red copy on the left */
    5vw 0,                      /* 3. a red copy on the right */
    0 0 0 1in#282828;           /* 4. charcoal, all around */
  color: EA3323;                /* the red of shadows 2 and 3 */
  * {                           /* body */
    zoom: 2;                    /* doubles all its lengths */
    margin: -5-25;              /* 120 × 120px, sticks out of html */
    border-radius: 1in          /* as round as possible: a disc */
```

## How it works

### 1. Two boxes in the center

The browser adds html, head and body around the `<style>` tag. head and style are not displayed. That leaves html and body.

The outer `*` matches both. The inner `*` only matches elements that are inside another one, so its rule applies to body, not to html. It comes later than the outer one, so body gets `-5-25` as its margin.

The page has no doctype, so it is in quirks mode. A margin without a unit is read in pixels, and both boxes fill the height they are given.

- html: `25%` is 25% of the 400px of the canvas, so 100px. 400 − 2 × 190 = 20px wide, 300 − 2 × 100 = 100px high.
- body: `zoom:2` doubles its margins, to -10px and -50px. 20 + 2 × 50 = 120px wide, 100 + 2 × 10 = 120px high.

| | x | y | size |
| --- | --- | --- | --- |
| html | 190 to 210 | 100 to 200 | 20 × 100px |
| body | 140 to 260 | 90 to 210 | 120 × 120px |

`border-radius:1in` is 192px with the zoom. It is too big for body, so the browser reduces it to 60px, half of its side. body is a disc.

### 2. One list, two sizes

Each box has all four shadows. The zoom doubles the ones of body:

| | html | body |
| --- | --- | --- |
| 1. inner, `16q` | 15.12px | 30.24px |
| 2 and 3. copies, `5vw` | 20px | 40px |
| 4. spread, `1in` | 96px | 192px |

`5vw` is 5% of the width of the canvas, but it is doubled too: on body, `-5vw` gives exactly the same picture as `-20px`.

Shadows 2 and 3 have no color. They take the one of the text, `color`. `EA3323` has no `#`: quirks mode accepts it.

### 3. html makes the bar and the red of the disc

The inner shadow is 15.12px thick on each side, and html is only 20px wide. It fills the whole box: this is the dark bar.

The two copies of html are next to it: one from x = 170 to x = 190, the other from x = 210 to x = 230. They are red strips, 100px high.

The fourth shadow is a charcoal rectangle around all this, from x = 94 to x = 306 and from y = 4 to y = 296.

### 4. body is a ring with a see-through hole

body comes after html, so its shadows are painted on top. Its inner shadow is 30.24px thick. It leaves a round hole, 120 − 2 × 30.24 = 59.52px wide.

body has no background, and an outer shadow is never painted under its own box. So nothing of body is in the hole, and html shows through: a red strip, the dark bar, a red strip. The edge of the hole gives them their round sides. The ring hides the rest, ends of the strips included.

### 5. The crescents are what is left of two discs

The two copies of body are red discs with a radius of 60px, centered at x = 160 and x = 240. Each one is cut by the box of body, where no outer shadow is painted. A crescent is left on each side, 40px thick in the middle.

### 6. The canvas is painted by a shadow

The fourth shadow of body starts from a disc of 60px and grows by 192px. It is a disc too, with a radius of 252px. The center of the canvas is 250px away from its corners, so everything is covered, with 2px to spare.

In a list of shadows, the first one is on top. The charcoal comes last, so it stays behind the crescents.

It covers the fourth shadow of html too, except in one place. In my Chrome, the ring and the outer shadows don't join perfectly along the edge of body, and what is behind shows a little. Without the fourth shadow on html, that is the white of the page, and 400 pixels change slightly.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| crescents | 100 to 180, 220 to 300 | 90 to 210 |
| ring, outside | 140 to 260 | 90 to 210 |
| small disc | 170 to 230 | 120 to 180 |
| bar | 190 to 210 | inside the disc |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `zoom:2` lets both boxes share one list. Without the zoom, with a second list for body, and its margins and shadows doubled by hand, the same picture takes 199 characters.
- Without `zoom:2;` (132 characters), body is 70 × 110px and its last shadow no longer covers the canvas. 64,157 pixels change.
- The last shadow replaces a background. Without it (122 characters), the canvas is white, and 99,957 pixels change.
- `1in` is just enough for the corners. With `2cm` (139 characters too), the radius is only 211.2px, and 7,245 pixels change.
- The order matters. With the last shadow placed before the two red ones (139 characters too), it covers them, and 11,432 pixels change.
- The red is written once, in `color`. Written in the two shadows instead, the same picture takes 140 characters.
- `EA3323` works without its `#`. With it, the same picture takes 140 characters.
- `16q` is one character shorter than `15px`. With `15px` (140 characters), the hole is 60px wide, and 192 pixels change on its edge.
- `5vw` is one character shorter than `20px`. With `20px` in both shadows, the same picture takes 141 characters.
- `25%` is as long as `100`, but the number after it can touch the `%`. With `100 190`, the same picture takes 140 characters.
- `-5-25` needs no space: the minus sign starts a new number. With a space, the same picture takes 140 characters.
- body needs its two margins. With `margin:-5` (136 characters), it is only 40px wide, and 14,678 pixels change.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 141 characters.
- No space before the `#` of the two charcoals. With a space before each, the same picture takes 141 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 149 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,151 pixels differ from the target. All of them are on the edges of the round shapes, less than 1px away from the curve. The sides of the bar are identical.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 48,289 pixels change. Adding `px` and the `#` is not enough: html and body no longer fill the height, both are 0px high, and 18,822 pixels change. The CSS Battle judge gives the official code a 100% match.

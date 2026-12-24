---
title: "A box that fits in the dark dot: a keyhole in 104 characters"
ref: 2025-06-02
permalink: /2025/06/02/a-box-that-fits-in-the-dark-dot/
description: "How the same radial gradient, whole on html and reduced to its center on body, draws the keyhole of the June 2, 2025 CSS Battle target."
target: /assets/targets/2025-06-02.png
target_url: https://cssbattle.dev/play/RMgZxsd0PkWq3vozkyPx
colors: ["#23384b", "#d36354", "#d9d9d9"]
player: levito
chars: 104
score: 748.45
match: 100
code: |
   <style>*{*{margin:42%185 80}background:radial-gradient(1q,#23384B 32q,#D36354 0 53q,#CCCB 0 74q,#23384B
---

The June 2 target shows a light gray disc on a midnight blue background. Inside, there is an orange-red ring, then a midnight blue dot in the center. A slit of the same blue goes down from the dot to the bottom of the disc, like a keyhole. Veit Lehmann gives the same radial gradient to html and to body. On html, it draws the disc, the ring and the dot. body is a box so small that it only gets the blue center of the gradient: this is the slit.

Use **Teaching colors** to tell the center of the two gradients apart: in the real colors, both are the same blue.

{% include animations/2025-06-02.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                      /* some text, so that body is not empty */
<style>
* {                         /* html and body */
  * {                       /* body */
    margin: 42% 185 80      /* 168px, 185px, 80px: a 30 × 52px box */
  }
  background: radial-gradient(
    1q,                     /* a circle, not an ellipse */
    #23384B 32q,            /* the dot: 30.24px */
    #D36354 0 53q,          /* the ring: up to 50.08px */
    #CCCB 0 74q,            /* the disc: up to 69.92px */
    #23384B                 /* everything past that */
```

## How it works

### 1. Four colors, three radii

`*` matches html and body, and both get the gradient. `q` is a quarter of a millimeter: 0.945px. From the center, the gradient goes through:

| color | up to |
| --- | --- |
| midnight blue | `32q` = 30.24px |
| orange-red | `53q` = 50.08px |
| light gray | `74q` = 69.92px |
| midnight blue | everywhere else |

A stop can't start before the previous one. So the `0` of `#D36354 0 53q` is moved up to `32q`, where the first color ends, and the edge is sharp. The same goes for the gray.

html fills the canvas, so its circles are centered at (200, 150). On the target, the disc, the ring and the dot have radii of 70, 50 and 30px.

### 2. What `1q` does

`1q` is the size of the gradient. With a single length, the gradient is a circle. It also puts the end of the gradient 0.945px from the center. The last color has no position, so it goes to that end. But this is before `74q`, so it is moved up to `74q`, and the last edge is sharp too.

### 3. A gray that lets the page through

`#CCCB` is the short form of `#CCCCCCBB`: the gray `#CCC`, 73% opaque. Behind html, there is only the white page. The mix gives 0.733 × 204 + 0.267 × 255 = 217.6. The gray of the target, `#d9d9d9`, is 217. In my Chrome, the disc is a mix of `#d9d9d9` and `#dadada` pixels.

### 4. A 30 × 52px box

The nested `*` matches what is inside html, so body, but not html itself. `margin:42%185 80` leaves this box:

- at the top, 42%. A margin in percent counts from the width, even at the top: 0.42 × 400 = 168px;
- on the sides, 185px: 400 − 2 × 185 = 30px of width are left;
- at the bottom, 80px. The page has no doctype, so it is in quirks mode, and body fills the height: 300 − 168 − 80 = 52px.

body goes from x = 185 to 215 and from y = 168 to 220. On the target, the slit goes from x = 185 to 215 too.

### 5. body only gets the blue

The gradient of body is centered on body, at (200, 194). There, it would draw a second set of rings. But the corners of body are √(15² + 26²) = 30.02px away from its center, and the blue goes up to 30.24px. The whole box fits in the blue dot. No orange-red gets in.

The box starts at y = 168, inside the dot of html, which goes down to y = 180. It ends at y = 220, right where the gray disc ends. In between, it cuts through the ring and the disc. Without the background of body, 1,214 pixels change: that is the visible part of the slit.

### 6. A space that holds the page

The code starts with a no-break space (U+00A0). It draws nothing, but it is text, so body is not empty. Without it, I measure the same box for body, but html becomes 388px high: 168 + 52 + 168.

The center of html is then at y = 194, exactly like the one of body. The rings move down by 44px, body ends up in the middle of the dot, and the slit is gone.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The no-break space is one character. Without it (103 characters), 17,530 pixels change. With a plain space (104 characters too), the result is the same as with nothing at all. With a letter `a`, html keeps its 300px, but the letter shows in the slit, and 50 pixels change.
- The gradient is written once, for two elements.
- `42%` is as long as `168`, but no space is needed after a `%`. `168 185` gives the same picture in 105 characters.
- `42%` leaves little room. With `40%` (104 characters too), body is 60px high, its corners leave the blue, and 60 pixels turn orange-red.
- Without `1q,` (101 characters), the circles are ellipses, the last color fades in up to the corners of the canvas, and 109,874 pixels change. With `circle,` instead, and a `0` after the last color, the same picture takes 110 characters.
- Each `0` is a short way to write the previous stop again. With `32q 53q` and `53q 74q`, the same picture takes 108 characters.
- `32q`, `53q` and `74q` each save one character on `30px`, `50px` and `70px`. With these three (107 characters), 76 pixels change.
- `#CCCB` is two characters shorter than `#D9D9D9`. With the opaque gray (106 characters), 4,081 pixels change, by a single level out of 255. `#CCC` is one character shorter (103 characters), but it is too dark: 6,876 pixels change, by up to 14 levels.
- The margin comes first, in a nested rule. Its `}` is enough to separate it from the background, and the end of the code stays open. With the background first, a `)` and a `;` are needed before the nested rule, and the same picture takes 105 characters.
- Nesting also saves the repeated selector. With `* *{…}*{…`, the same picture takes 106 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 108 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 114 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 449 pixels differ from the target by more than one level out of 255. All of them are less than 1px away from the edge of one of the three circles. The sides of the slit are identical. In the gray, 4,002 more pixels differ by one level: those are `#dadada` ones.

The page must have no doctype. With one, the margins without a unit are ignored, html is only 34px high, its rings repeat from top to bottom, and 23,203 pixels change. Adding `px` is not enough: html is 266px high, body only 18px, and 9,448 pixels change. The CSS Battle judge gives the official code a 100% match.

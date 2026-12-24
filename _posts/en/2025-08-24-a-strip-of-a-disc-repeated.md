---
title: "A strip of a disc, repeated: a straight face in 164 characters"
ref: 2025-08-24
permalink: /2025/08/24/a-strip-of-a-disc-repeated/
description: "How a tiled radial gradient, a dotted border and a shadow draw the wavy face of the August 24, 2025 CSS Battle target."
target: /assets/targets/2025-08-24.png
target_url: https://cssbattle.dev/play/b150AE1x633kzUxkl6cC
colors: ["#3b240c", "#62e383"]
player: nicktheromaniancoder
chars: 164
score: 683.8
match: 100
code: |
  <style>*{*{--b:5vw dotted;margin:60%60 170;box-shadow:0 5ch}background:radial-gradient(1q,#3B240C 95q,#62E383)69q/35%;color:#62E383;border-inline:var(--b,25vw solid
---

The August 24 target shows a dark brown face on a bright green background. Its sides are straight, and its top and bottom edges have three bumps each. Two round eyes and a flat mouth are green. Nick draws a big brown disc, keeps only a strip of it, and repeats that strip: this makes the bumps. The eyes are the dotted border of body, and the mouth is its shadow.

**Teaching colors** show which part of the code paints which shape. Step 4 also shows the strips hidden behind the borders of html.

{% include animations/2025-08-24.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                                 /* html and body */
  * {                               /* body, not html */
    --b: 5vw dotted;                /* its own border: 20px dots */
    margin: 60%60 170;              /* 120px, 60px, 170px: body is 80 × 10px */
    box-shadow: 0 5ch               /* the mouth, 40px lower */
  }
  background: radial-gradient(1q,   /* a circle */
    #3B240C 95q,                    /* brown up to 89.8px */
    #62E383)                        /* then green, at once */
    69q / 35%;                      /* 70px tiles, starting at 65.2px */
  color: #62E383;                   /* for the borders and the shadow */
  border-inline: var(--b,           /* body: 5vw dotted */
    25vw solid                      /* html: 100px on each side */
```

## How it works

### 1. One border line, two borders

`*` matches html and body. The nested `*` matches what is inside another element: body, but not html.

The nested rule sets `--b` to `5vw dotted`. Then `border-inline:var(--b,25vw solid` is written once, for both boxes:

- on html, `--b` does not exist, so the fallback is used: 25vw, or 100px, solid;
- on body, `--b` exists: 5vw, or 20px, dotted.

`border-inline` only makes the left and right borders. On html, they cover x = 0 to 100 and x = 300 to 400. They are green, like the background, and 200px are left between them. These are the straight sides of the face.

The last three declarations come after the nested rule, but they still belong to the outer `*`. They set nothing that the nested rule sets, so nothing gets replaced.

### 2. A disc with a sharp edge

`radial-gradient(1q,…)` is a circle with a radius of 1Q, or 0.945px. The brown stops at 95Q, or 89.8px, far past that radius.

The green has no position, so it should come at the end of the circle, at 1Q. But a color cannot come before the previous one. It moves to 95Q too. Brown and green meet at the same place, and the edge is sharp.

### 3. A tile narrower than the disc

`69q/35%` gives the position, then the size. 35% of the 200px between the borders is 70px. The height is not written, so the tile takes the whole height: 300px.

The disc is 179.5px wide, and the tile only 70px. Each tile keeps the middle strip of the disc. Its top is an arc: 60.2px from the top of the canvas in the middle, 67.3px on the edges of the tile. The bottom is the same, upside down.

The tiles repeat, and each one brings a bump. `69q` is 65.2px, counted from the inside of the left border. The three visible discs have their centers at x = 130.2, 200.2 and 270.2. The tiles go on behind the borders of html, which hide them.

### 4. The margins place body

The page has no doctype, so it is in quirks mode. There, body fills the height of html, minus its margins, and a margin without a unit is in pixels.

- top: 60%, always counted on a width. 60% of 200px is 120px;
- sides: 60px, so 200 − 2 × 60 = 80px are left;
- bottom: 170px, so 300 − 120 − 170 = 10px are left.

body goes from x = 160 to x = 240, and from y = 120 to y = 130. It has the same gradient as html, in much smaller tiles. Everything is within 95Q of the center, so its background is brown everywhere. With a transparent body, no pixel changes.

### 5. The eyes and the mouth

Each side border of body is 20px wide and 10px high. In my Chrome, it gets one dot, painted whole: a 20px disc that starts at the top of body and sticks out 10px below. These are the eyes.

`box-shadow:0 5ch` copies the box of body, 80 × 10px, and moves it down. `5ch` is five times the width of a 0, or 40px in my Chrome. The shadow stays rectangular: the dots do not change its shape. This is the mouth.

Neither the borders nor the shadow have a color of their own. They take the one of the text, set by `color`: the green.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| face | 100 to 300 | 60 to 240 |
| eyes | 160 to 180, 220 to 240 | 120 to 140 |
| mouth | 160 to 240 | 160 to 170 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `var(--b,…)` avoids writing `border-inline` twice. With the nested rule at the end and its own `border-inline:5vw dotted`, the same picture takes 166 characters.
- `border-inline` cannot be just `border` here (157 characters). html also gets a top and a bottom border, it becomes 521px high, and 30,716 pixels change.
- `1q` makes a circle and also gives the sharp edge for free. With `circle` and a `0` after the green, the same picture takes 170 characters.
- With `circle` but without that `0` (168 characters), the brown fades into the green, and 24,980 pixels change.
- The green of `color` serves both borders and the shadow. Written in each of the three places, the same picture takes 171 characters.
- `60%` is followed by `60` with no space. With `120 60 170`, or with a space after the `%`, the same picture takes 165 characters.
- The third value of the margin sets the height of body. Without it (160 characters), body is 60px high, each side gets two dots, the shadow is 60px high too, and 4,188 pixels change.
- `5vw`, `25vw`, `5ch` and `35%` are each one character shorter than `20px`, `100px`, `40px` and `70px`. Each of these gives the same picture in 165 characters.
- With `0` in place of `69q` (162 characters), the bumps move about 5px to the right, and 386 pixels change.
- The margins have no unit. With `px`, the same picture takes 168 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 174 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 407 pixels differ from the target: 265 on the wavy edges and 142 on the edges of the eyes. All of them are less than 1px away from the curve. The straight edges are identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 84,856 pixels change. Adding `px` is not enough: html is then only 170px high, body has no height left, and 52,395 pixels change. The CSS Battle judge gives the official code a 100% match.

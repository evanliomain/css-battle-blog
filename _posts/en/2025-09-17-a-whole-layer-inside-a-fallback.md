---
title: "A whole layer inside a fallback: two crossed arcs on a disc in 149 characters"
ref: 2025-09-17
permalink: /2025/09/17/a-whole-layer-inside-a-fallback/
description: "How one background shared by html and body, and a var() fallback that holds a second layer, draw the disc and the two arcs of the September 17, 2025 CSS Battle target."
target: /assets/targets/2025-09-17.png
target_url: https://cssbattle.dev/play/iv9lcjL9TuCndTIaWMNI
colors: ["#fae29e", "#4a9a86"]
player: pinpal
chars: 149
score: 696.67
match: 100
code: |
  <style>*{*{--c:129q;scale:-1}background:radial-gradient(1q at 0,#0000 110px,#FAE29E+0+35vw,#0000)var(--c,138q,radial-gradient(1q,#4A9A86 70vh,#FAE29E
---

The September 17 target shows a large teal disc on a pale yellow background. The disc is cut by the four sides of the canvas. In the middle, two thick pale yellow half rings cross, and their ends are cut straight. PINPAL gives the same background to html and to body: one half ring each, and `scale:-1` turns the one of body over. The disc is a second layer, written inside the fallback of a variable, so only html gets it.

Use **Teaching colors** to tell the two half rings apart, and **Wide view** to see how far the circle of the disc goes past the canvas.

{% include animations/2025-09-17.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                         /* html, and body too */
  * {                       /* body only */
    --c: 129q;              /* its position, 121.9px */
    scale: -1               /* half a turn */
  }
  background:
    radial-gradient(        /* first layer: the half ring */
      1q at 0,              /* centered on the left edge */
      #0000 110px,          /* see-through inside */
      #FAE29E +0 +35vw,     /* yellow from 110px to 140px */
      #0000                 /* see-through outside */
    )
    var(--c,                /* body: 129q, and nothing else */
      138q,                 /* html: the position, 130.4px */
      radial-gradient(      /* html: a second layer, the disc */
        1q,
        #4A9A86 70vh,       /* teal up to 210px */
        #FAE29E             /* then pale yellow */
```

## How it works

### 1. Two boxes

The `<style>` tag goes to head, and body is empty. head and style are not displayed, so two boxes are left: html and body.

`*` matches both. The second `*` is inside the first one, so it matches what is inside html: body, but not html. That is where `--c` and `scale:-1` are set.

The page has no doctype, so it is in quirks mode: html and body fill the height of the window. body keeps its default margin of 8px.

| | x | y | size | `--c` |
| --- | --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px | not set |
| body | 8 to 392 | 8 to 292 | 384 × 284px | `129q` |

### 2. A ring cut in half

The first layer is a radial gradient. `1q` is the radius of its circle, 0.945px. That is almost nothing, but the stops have their own lengths and go much further:

- see-through up to 110px;
- `#FAE29E+0+35vw` is one color with two positions, `0` and `35vw`. The `+` signs separate them, where a space would do. A stop cannot come before the previous one, so `0` becomes 110px. `35vw` is 140px. The ring is 30px thick;
- the last `#0000` has no position, so it goes to 100%, which is 1q. That is before 140px too, so it starts at 140px, with a sharp edge.

`at 0` puts the center on the left edge of the box, halfway down. Only the right half of the ring is inside the layer.

### 3. One comma, two backgrounds

After the ring comes `var(--c,138q,radial-gradient(…`. The fallback of `var()` starts after the first comma and runs to the closing parenthesis. The other commas are part of it. Here nothing is closed, so it runs to the end of the code.

- **html** has no `--c`. It gets the whole fallback: `138q`, a comma, and a second gradient. The comma ends the first layer. In my Chrome, html has two background images.
- **body** has `--c:129q`. The fallback is not used. body has one background image, at `129q`, and it is see-through around the ring.

### 4. The disc

The second layer has no `at`, so its center is the center of the canvas, (200, 150). `70vh` is 210px. The last color has no position, so it starts at 210px, with a sharp edge.

A disc of 420px is larger than the canvas, both in width and in height. Only the four corners stay pale yellow. The first layer is on top, so the ring of html is painted over the disc.

### 5. Two half rings face to face

With one value, the position moves the layer sideways. The left edge of the layer moves with it, and that edge cuts the ring straight.

- html: `138q` is 130.4px.
- body: `129q` is 121.9px. body starts at 8px, so its half ring starts at 129.9px.

At this point, the two half rings are nearly at the same place. Then `scale:-1` flips body from left to right and from top to bottom. Its center is the center of the canvas, so 129.9 becomes 400 − 129.9 = 270.1px.

A background moved sideways also repeats. The next copies of the half rings are 400px away on html and 384px away on body: none of them reaches the canvas.

On the target, I measure:

| | x | y | drawn by |
| --- | --- | --- | --- |
| half ring open to the left | 130 to 270 | 10 to 290 | html |
| half ring open to the right | 130 to 270 | 10 to 290 | body |
| flat ends, left | x = 130 | 10 to 40, 260 to 290 | html |
| flat ends, right | x = 270 | 10 to 40, 260 to 290 | body |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The disc sits in the fallback, so the ring is written once. With one background for html and one for body, the same picture takes 206 characters. With the ring alone in a variable, it takes 170 characters.
- `--c` has to be set on body. Without it (140 characters), body also gets the disc, it covers the half ring of html, and 14,908 pixels change.
- `129q` makes up for the 8px margin of body. With `138q` for both (149 characters too), 4,892 pixels change. With `margin:0` and an empty `--c`, `138q` can be written once before `var()`, but the code takes 155 characters and 974 pixels change.
- `scale:-1` is shorter than `rotate:180deg` or `rotate:.5turn`. Each gives the same picture in 154 characters. Without it (140 characters), only one half ring shows, and 10,578 pixels change.
- The nested rule comes first. Placed after the background, it needs the two parentheses to be closed, and the same picture takes 151 characters.
- `1q` is shorter than `circle`, and it puts the last color at the right place for free. With `circle`, that color needs a `0`, and the same picture takes 155 characters when I change one gradient, 161 when I change both.
- The `0` in `+0+35vw` saves writing `110px` twice. With `110px 35vw`, the same picture takes 153 characters. Without the `0` (147 characters), the yellow fades in, and 22,034 pixels change.
- `35vw` and `70vh` are one character shorter than `140px` and `210px`. Each of these gives the same picture in 150 characters.
- Nothing is closed at the end. With `))}</style>` added, the same picture takes 160 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,752 pixels differ from the target. They are all on the edges of the shapes, less than 1px away from them. `138q` and `129q` do not fall on whole pixels. With `130px` and `122px`, 899 pixels still differ.

The page must have no doctype. With one, html is only 8px high and body has no height, and 28,074 pixels change. The CSS Battle judge gives the official code a 100% match.

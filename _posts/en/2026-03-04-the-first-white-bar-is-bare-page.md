---
title: "The first white bar is bare page: three bars over a comb in 149 characters"
ref: 2026-03-04
permalink: /2026/03/04/the-first-white-bar-is-bare-page/
description: "How one empty box with four shadows leaves a hole for the white page: the March 4, 2026 CSS Battle target."
target: /assets/targets/2026-03-04.png
target_url: https://cssbattle.dev/play/zrWt9PSSLFopm2DPxoxD
colors: ["#3c8b98", "#bfffae", "#fff"]
player: saschaadams
chars: 149
score: 696.67
match: 100
code: |
  <StYle>&{color:#BFFFAE;margin:40 235 45%115;box-shadow:64q 5lh,30vw 0#fff,64q 0,0 0 0 9in#3C8B98;*{border:53q solid;border-top:0;margin:90-180-140-60
---

The March 4 target shows three upright bars on blue-green: white, light green, white. Below them, there is a light green comb with three teeth. Sascha Adams starts from a small empty box, and gives it four shadows. One of them covers the whole canvas, except the box. The white page shows through, and that is the first bar.

Use **Teaching colors** to tell apart the shadows, the borders and the bare page.

{% include animations/2026-03-04.html lang=page.lang %}

## The code, spaced out

```css
<StYle>
& {                          /* html */
  color: #BFFFAE;            /* light green, for shadows and borders */
  margin: 40 235 45% 115;    /* a 50 × 80px box, with no background */
  box-shadow:
    64q 5lh,                 /* the middle tooth, light green */
    30vw 0 #fff,             /* the bar on the right, white */
    64q 0,                   /* the bar in the middle, light green */
    0 0 0 9in #3C8B98;       /* the blue-green background */
  * {                        /* body */
    border: 53q solid;       /* 50px, light green */
    border-top: 0;           /* the sides and the bottom are left */
    margin: 90 -180 -140 -60; /* a 290 × 130px box, below the bars */
```

The tag is written `<StYle>`: uppercase and lowercase make no difference in a tag name.

## How it works

When I say that a pixel changes, one of its channels moves by more than 8 levels out of 255, compared with my render of the official code.

### 1. A small box on a white page

`&`, outside any other rule, is the root of the page: html. It only gets margins, no size.

- Width: 400 - 115 - 235 = 50px.
- A margin in `%` is based on the width, even at the bottom. So `45%` is 45% of 400, or 180px.
- The code has no doctype, so the page is in quirks mode, and html fills the height of the window. Height: 300 - 40 - 180 = 80px.

The box goes from (115, 40) to (165, 120). This is exactly where the first white bar is. But html has no background, and neither does body. In the box, there is only the page, which is white.

### 2. The background is a shadow

The last shadow, `0 0 0 9in#3C8B98`, does not move and has no blur. It grows by 9in, or 864px, on each side. The farthest edge of the canvas is 235px away from the box, so the shadow covers everything.

Everything, except the box. A shadow is never painted under its own box, even a transparent one. So a hole of 50 × 80px is left in the blue-green, and the white page shows through.

I checked it with `background:red` on html: 4,000 pixels turn red, all of them in the box. 50 × 80 is 4,000.

### 3. Three copies of the box

The three other shadows have no spread. Each one is a copy of the box, moved:

| Shadow | Moved by | Goes from | To | Color |
| --- | --- | --- | --- | --- |
| `64q 0` | 60.47px right | (175.47, 40) | (225.47, 120) | light green |
| `30vw 0#fff` | 120px right | (235, 40) | (285, 120) | white |
| `64q 5lh` | 60.47px right, 90px down | (175.47, 130) | (225.47, 210) | light green |

Two of them have no color. A shadow without a color takes the one of `color`, here `#BFFFAE`.

`lh` is the line height. In my Chrome, it is 18px with the default font, so `5lh` is 90px.

The first shadow of the list is on top, and the last one is at the bottom. So the giant shadow has to come last. If it comes first, it hides the three others, and 12,160 pixels change.

### 4. body spills out of html

body is inside html, so it starts from the 50 × 80px box. Its margins are 90 at the top, -180 on the right, -140 at the bottom and -60 on the left. A negative margin pushes the edge outside:

- width: 50 + 180 + 60 = 290px;
- height: 80 - 90 + 140 = 130px, because in quirks mode body fills the height of html.

body goes from (55, 130) to (345, 260). This is the outline of the comb.

### 5. Two teeth and a base

`border:53q solid` gives 50.08px. Chrome rounds a border down to whole pixels, so it is 50px wide. It has no color either: it takes `color`, which body inherits from html.

`border-top:0` removes the top. What is left:

- the left side, from x = 55 to 105: the first tooth;
- the right side, from x = 295 to 345: the last tooth;
- the bottom, from y = 210 to 260: the base.

The middle tooth is the shadow `64q 5lh`. It ends at y = 210, right where the base starts. body is painted above the shadows of html, but it has no background, so the tooth stays visible between its sides.

## Golf notes

- The first white bar costs no color and no shadow. With `background:#fff` on html, the same picture takes 165 characters.
- `color` is written once, for two shadows and the border. With `#BFFFAE` in all three places instead, the same picture takes 156 characters.
- `64q` is one character shorter than `60px`, and it is there twice. With `60px`, the code takes 151 characters.
- `5lh`, `30vw` and `53q` each save one character. With `90px`, `120px` or `50px` instead, the same picture takes 150 characters.
- `9in` is a short way to write a large length. The spread needs at least 235px to reach the right edge. With `235px`, the same picture takes 151 characters.
- `45%115` needs no space after the `%`. With `180 115`, the same picture takes 150 characters.
- `90-180-140-60` needs no spaces either: each minus sign starts a new number. With spaces, the same picture takes 152 characters.
- Margins without a unit are in pixels in quirks mode.
- `border-top:0` avoids listing the sides. With `border:solid;border-width:0 53q 53q`, the same picture takes 155 characters.
- `&` is 3 characters shorter than `html`. `*` is just as short as `&`, but body then gets the four shadows too, and 30,630 pixels change.
- The end of the code closes everything. With `}}</style>` at the end, the same picture takes 159 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 320 pixels are different from the target. They are all in two columns, x = 175 and x = 225, on the edges of the two light green shadows. `64q` is 60.47px, so these edges fall between two pixels. In the target, they are at 175 and 225. With `60px` in both places, my render is identical to the target. The CSS Battle judge gives the official code a 100% match.

---
title: "The parent's outline goes on top: a dark frame and four gray bars in 99 characters"
ref: 2025-12-13
permalink: /2025/12/13/the-parent-outline-goes-on-top/
description: "How the outlines of html and body, one over the other, draw the dark frame and the four gray bars of the December 13, 2025 CSS Battle target."
target: /assets/targets/2025-12-13.png
target_url: https://cssbattle.dev/play/fI9lBlcOmGPyaCSXPUUy
colors: ["#482222", "#a33e52", "#d9d9d9"]
player: h_blierzt
chars: 99
score: 755.69
match: 100
code: |
  <stylE>*{margin:80;outline:var(--b,32q#482222)solid;*{background:#A33E52;margin:30-0;--b:64q#D9D9D9
---

The December 13 target shows a dark brown frame on a dark pink background. A gray bar runs along each side of the frame, on the outside. Two more gray bars are inside, at the top and at the bottom. H_Bliertz draws all of it with two outlines: a brown one around html and a gray one, twice as thick, around body. The brown one is painted on top, and it cuts the gray one into four bars.

Use **Teaching colors** to tell the two outlines apart.

{% include animations/2025-12-13.html lang=page.lang %}

## The code, spaced out

```css
<stylE>
* {                                    /* html and body */
  margin: 80;                          /* html: 240 × 140px */
  outline: var(--b, 32q#482222)solid;  /* 30px brown, unless --b is set */
  * {                                  /* body only */
    background: #A33E52;               /* goes to the whole canvas */
    margin: 30-0;                      /* 30px and 0: 240 × 80px */
    --b: 64q#D9D9D9                    /* 60px gray, for body */
```

## How it works

### 1. Two boxes

The browser adds html, head and body. The style ends up in head, which is not displayed. Two boxes are left: html, and body inside it.

The first `*` matches both. The nested `*` matches what is inside another element, so body but not html. Both rules set a margin on body: the nested one comes later, so it wins.

| | x | y | size |
| --- | --- | --- | --- |
| html | 80 to 320 | 80 to 220 | 240 × 140px |
| body | 80 to 320 | 110 to 190 | 240 × 80px |

The page has no doctype, so it is in quirks mode. There, html fills the height of the window minus its margins: 300 − 2 × 80 = 140px. body fills html the same way: 140 − 2 × 30 = 80px.

### 2. One outline, two values

`outline:var(--b,32q#482222)solid` applies to html and to body. `--b` is only set on body:

- html has no `--b`, so it takes the fallback, `32q#482222`;
- body takes its own value, `64q#D9D9D9`.

1Q is a quarter of a millimeter, 0.945px. `32q` is 30.24px and `64q` is 60.47px. My Chrome rounds outline widths down: 30px and 60px.

An outline is drawn around the box and takes no room. html and body keep the sizes of the table, and only the painted areas are larger:

| | x | y | size |
| --- | --- | --- | --- |
| outline of html | 50 to 350 | 50 to 250 | 300 × 200px |
| outline of body | 20 to 380 | 50 to 250 | 360 × 200px |

body is 30px shorter than html at the top and at the bottom, and its outline is 30px thicker. So both outlines stop at the same height, y = 50 and y = 250.

### 3. html is painted last

The two outlines overlap. body is inside html, so I would expect body on top. It is the other way around: the outline of html is painted over the one of body.

I checked it with a brown at 50% opacity (`#48222280`). The gray shows through everywhere in the frame, over 26,400 pixels. With `position:relative` on body, the order changes: the gray goes on top, and no brown pixel is left.

### 4. Four bars are left

The outline of body covers 360 × 200 − 240 × 80 = 52,800 pixels. The brown frame hides 26,400 of them, exactly half. The other half makes the four bars. On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| brown frame | 50 to 350 | 50 to 250 | 300 × 200px, 30px thick |
| side bars | 20 to 50, 350 to 380 | 50 to 250 | 30 × 200px each |
| inner bars | 80 to 320 | 80 to 110, 190 to 220 | 240 × 30px each |
| pink center | 80 to 320 | 110 to 190 | 240 × 80px |

The side bars are the part of the gray that goes past the frame. The inner bars are the part that fits between the box of body and the frame.

### 5. One background for the canvas

html has no background, so the one of body goes to the whole canvas. It is not painted a second time in the box of body: with a pink at 50% opacity (`#A33E5280`), the center has the same color as the rest of the background.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids a second `outline`. With `outline:32q solid#482222` on `*` and `outline:64q solid#D9D9D9` on body, the same picture takes 101 characters.
- The fallback avoids a second `--b`. With `--b:32q#482222;outline:var(--b)solid` in the first rule, the same picture takes 103 characters.
- `solid` is outside `var()`, so it is written once. With `32q solid#482222` and `64q solid#D9D9D9` inside the variable, the same picture takes 106 characters.
- No spaces around the colors. A `#` ends the unit `q`, and the closing parenthesis ends the color. The variable keeps its value as written, `64q#D9D9D9`. With a space after the comma, before each `#` and before `solid`, the same picture takes 103 characters.
- `32q` is one character shorter than `30px`, and `64q` one shorter than `60px`. With both in pixels, the same picture takes 101 characters. One less is not enough: `31q` gives 29px and 996 pixels change, `63q` gives 59px and 516 pixels change.
- `30-0` is two numbers, 30 and -0: the minus sign starts the second one, without a space. My Chrome computes `30px 0px`. `30 0` has the same length and gives the same picture.
- The 0 matters. With `margin:30` (97 characters), body is only 180px wide, its outline stops at the edges of the frame, and the side bars disappear. 16,800 pixels change.
- The outlines take no room. With `border` in their place (98 characters), html grows to 240 × 240px, and 66,000 pixels change.
- The second rule is nested. With `}* *{` in place of `;*{`, the same picture takes 101 characters.
- The margins have no unit: quirks mode reads them as pixels. With `80px` and `30px 0`, the same picture takes 103 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 109 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives the target exactly: 0 pixels differ.

The page must have no doctype. With one, the margins without a unit are ignored, and 72,440 pixels change. Adding `px` is not enough: html is only 30px high, body has no height, and 40,200 pixels change. The CSS Battle judge gives the official code a 100% match.

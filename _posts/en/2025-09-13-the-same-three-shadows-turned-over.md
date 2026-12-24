---
title: "The same three shadows, turned over: a ring of bars in 156 characters"
ref: 2025-09-13
permalink: /2025/09/13/the-same-three-shadows-turned-over/
description: "How two borders, one list of three shadows and a scale of -1 draw the eight dark bars of the September 13, 2025 CSS Battle target."
target: /assets/targets/2025-09-13.png
target_url: https://cssbattle.dev/play/74qJGiNEE80krdJNMMfp
colors: ["#f1e1be", "#240d29"]
player: h_blierzt
chars: 156
score: 690.43
match: 100
code: |
  <dt><stylE>&{>*{margin:-20 80}background:#F1E1BE;color:240D29;margin:35%0;border-inline:solid 35vh;*{box-shadow:0 95px,-74q 69q,74q 69q;*{scale:-1;height:50
---

The September 13 target shows dark purple bars on a beige background. Six upright bars are arranged in a circle. Two long horizontal bars start from the left and right edges and point at its center. H_Bliertz draws the long bars with the two side borders of html. The six others are shadows: body has three of them at the bottom, and an empty dt has the same three, turned over to the top by `scale:-1`.

Use **Teaching colors** to see which box draws which bar.

{% include animations/2025-09-13.html lang=page.lang %}

## The code, spaced out

```css
<dt>                            /* body > dt, empty: the second box */
<stylE>
& {                             /* html */
  > * {                         /* body (and head, not displayed) */
    margin: -20 80              /* 30 × 60px */
  }
  background: #F1E1BE;          /* beige, on the whole canvas */
  color: 240D29;                /* for the borders and the shadows */
  margin: 35% 0;                /* 140px at the top and at the bottom */
  border-inline: solid 35vh;    /* 105px on each side: the long bars */
  * {                           /* body and dt */
    box-shadow:
      0 95px,                   /* bottom bar */
      -74q 69q,                 /* bottom left bar */
      74q 69q;                  /* bottom right bar */
    * {                         /* dt only */
      scale: -1;                /* its three bars go to the top */
      height: 50
```

## How it works

### 1. Three boxes

The browser adds html, head and body. The `<style>` tag ends up inside dt. head and style are not displayed, so three boxes are left, one inside the other: html, body and dt.

Outside any other rule, `&` matches html. Inside `&{…}`:

- `>*` matches the children of html: body, and head, which has no box;
- the first `*` matches everything inside html, so body and dt;
- the second `*`, inside the first one, matches what is one level deeper: dt, but not body.

These are the boxes I read in Chrome:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 140 to 160 | 400 × 20px |
| body | 185 to 215 | 120 to 180 | 30 × 60px |
| dt | 185 to 215 | 120 to 170 | 30 × 50px |

Only html has a background, and the browser spreads it over the whole canvas. body and dt are see-through, and nothing shows in the middle.

### 2. html makes the two long bars

A vertical margin in % is computed from the width of the parent, not from its height. So `35%` is 35% of 400px: 140px at the top and at the bottom. The page has no doctype, so it is in quirks mode, where html fills the height of the window, minus its margins: 300 − 2 × 140 = 20px.

`border-inline` puts a border on the left and on the right only. `35vh` is 35% of the height of the window: 105px. Each border is a bar of 105 × 20px, and 190px are left between them.

The border has no color of its own. It takes the one of the text, `240D29`.

### 3. body, a small box in the middle

On the sides, 190 − 2 × 80 = 30px. In quirks mode, body fills the height of html, minus its own margins. They are negative here, so they add up: 20 + 2 × 20 = 60px. body sticks out of html by 20px at the top and at the bottom.

### 4. Three shadows at the bottom

A shadow has the size of its box. Without a color, it takes the one of the text, like the border. The three shadows of body are three bars of 30 × 60px:

- `0 95px` goes straight down, from y = 215 to y = 275;
- `-74q 69q` and `74q 69q` go to the left and to the right, and less far down.

`q` is a quarter of a millimeter, about 0.945px. 74q make 69.92px, and 69q make 65.20px.

### 5. The same three, turned over

dt gets the same shadows, because the first `*` matches it too. It starts at the same place as body, but it is 50px high. Without `scale:-1`, its shadows would land on the ones of body and add nothing.

`scale:-1` sends every point to the other side of the center of the box, like half a turn. The shadows are part of what is scaled. The center of dt is at x = 200, y = 145, so a height y becomes 290 − y. The bottom shadow, from 215 to 265, lands between 25 and 75. The left one goes to the right, and the right one to the left.

The bars of dt are 50px long, and the ones of body 60px. The circle is not quite symmetrical, and neither is the target. This is what I measure on it:

| | drawn by | x | y | size |
| --- | --- | --- | --- | --- |
| long bars | html | 0 to 105, 295 to 400 | 140 to 160 | 105 × 20px each |
| top bar | dt | 185 to 215 | 25 to 75 | 30 × 50px |
| upper side bars | dt | 115 to 145, 255 to 285 | 55 to 105 | 30 × 50px each |
| lower side bars | body | 115 to 145, 255 to 285 | 185 to 245 | 30 × 60px each |
| bottom bar | body | 185 to 215 | 215 to 275 | 30 × 60px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `scale:-1` replaces three shadows. Without it (147 characters), the three top bars are missing, and 4,982 pixels change.
- `height:50` gives dt a size. Without it (146 characters), dt is 0px high and so are its shadows: 4,662 pixels change. With `height:60` (156 characters), the top bars start at the same place but are 60px long, and 982 pixels change.
- `rotate:180deg` gives the same picture as `scale:-1`, in 161 characters.
- The color is written once, for two borders and six shadows. With the color on the border and on each of the three shadows, the same picture takes 171 characters.
- `240D29` has no `#`: quirks mode accepts that for `color`. With the `#`, the same picture takes 157 characters. It does not work for `background`: without its `#` (155 characters), the canvas is white, and 106,236 pixels change.
- `35%0` is one character shorter than `140 0`, and `35vh` one shorter than `105px`. Each of these gives the same picture in 157 characters.
- `>*` keeps the margin away from dt. With the margin moved into the first `*` (153 characters), dt is 0px wide, and its three bars are missing: 4,662 pixels change.
- The -20px make body 60px high. With `margin:0 80` (154 characters), html is stretched to 50px by dt, the long bars get thicker, and 12,988 pixels change.
- dt has no margin of its own. With a p (155 characters), its default margins make body 50px high and html 26px high, and 2,242 pixels change.
- `q` is one letter. With `-70px 65px,70px 65px`, the code takes 160 characters.
- The rules are nested. With the four rules written side by side, `&>*{`, `&{`, `& *{` and `& * *{`, the same picture takes 163 characters.
- The margins of body and the height of dt have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 162 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 167 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 680 pixels differ from the target. All of them are on the edges of the four side bars. 74q and 69q are not whole numbers of pixels: these bars are 0.08px off sideways, and 0.2px off vertically. With `-70px 65px,70px 65px`, no pixel differs.

The page must have no doctype. With one, the margins, the height and the color without `#` are ignored, the six upright bars disappear, and 14,444 pixels change. Adding `px` and the `#` is not enough: the long bars are only 10px thick, the bars of body are 50px long, and 3,082 pixels change. The CSS Battle judge gives the official code a 100% match.

---
title: "The outline takes the text color: twelve bars in 132 characters"
ref: 2025-01-02
permalink: /2025/01/02/the-outline-takes-the-text-color/
description: "How one outline without a color, yellow on three empty img and blue on body, draws the twelve bars of the January 2, 2025 CSS Battle target."
target: /assets/targets/2025-01-02.png
target_url: https://cssbattle.dev/play/tVqrUklYIgrYYaxbs5Is
colors: ["#2f5a76", "#f5bb60"]
player: zpiboo
chars: 132
score: 713.68
match: 100
code: |
  <img><img><img><style>*>*{background:#2F5A76;outline:solid 32q;color:2F5A76;margin:105 20;*{color:F5BB60;margin:-30 45;padding:75 15
---

The January 2 target shows twelve yellow-orange bars on a slate blue background, in three identical columns. Each column has a horizontal bar at the top, two vertical bars in the middle and a horizontal bar at the bottom. Zpiboo gives the same outline to body and to three empty img, and writes no color in it. An outline without a color takes the text color of its box: yellow on the img, blue on body. The yellow outlines make three tall frames, and the blue one cuts each of them into four bars.

Use **Teaching colors** to see the outline of body: in the real colors, only the cuts it makes are visible.

{% include animations/2025-01-02.html lang=page.lang %}

## The code, spaced out

```css
<img><img><img>            /* no src: three empty boxes */
<style>
* > * {                    /* body and the three img, not html */
  background: #2F5A76;     /* the one of body goes to the canvas */
  outline: solid 32q;      /* 30px, in the text color */
  color: 2F5A76;           /* so: blue on body */
  margin: 105 20;          /* body: 360 × 90px */
  * {                      /* the img only */
    color: F5BB60;         /* so: yellow on the img */
    margin: -30 45;        /* 120px wide on the line, 90px high */
    padding: 75 15         /* 30 × 150px */
```

## How it works

### 1. Who gets what

The browser adds html, head and body. The three img and the `<style>` tag go in body. head and style are not displayed.

`*>*` matches every element that has a parent. That leaves html out, and takes body and the img. The nested `*` matches what is inside those: the img, but not body. Both rules have the same specificity, zero. When they set the same property, the nested one comes later, so it wins.

These are the values I measure:

| | html | body | img |
| --- | --- | --- | --- |
| background | none | blue | blue |
| outline | none | 30px | 30px |
| color | black | blue | yellow |
| margin | 0 | `105 20` | `-30 45` |
| padding | 0 | 0 | `75 15` |

html has no background, so the one of body goes to the whole canvas.

### 2. body is a band

The page has no doctype, so it is in quirks mode. There, margins can do without their unit, and body fills the height of the window, minus its margins: 300 − 2 × 105 = 90px. In width, 400 − 2 × 20 leaves 360px.

### 3. Three img fill it exactly

The img have no `src`: there is no picture, and no icon either. Their content is 0 × 0px, but the padding still counts: 2 × 15 = 30px wide, 2 × 75 = 150px high.

They sit on one line, like three words. With its margins, each img takes 45 + 30 + 45 = 120px. Three of them take 360px, exactly the width of body.

In height, the margins are negative: each img counts for 150 − 2 × 30 = 90px on the line, which is the height of body. So body does not grow, and each img sticks out by 30px at the top and at the bottom.

| | x | y | size |
| --- | --- | --- | --- |
| body | 20 to 380 | 105 to 195 | 360 × 90px |
| first img | 65 to 95 | 75 to 225 | 30 × 150px |
| second img | 185 to 215 | 75 to 225 | 30 × 150px |
| third img | 305 to 335 | 75 to 225 | 30 × 150px |

### 4. One outline, two colors

`32q` is 30.24px, and my Chrome rounds it down to 30px. `outline:solid 32q` gives a style and a thickness, but no color. In that case, my Chrome takes the text color of the box. The page has no text: `color` is only there for the outlines.

On the img, the text color is yellow. An outline is drawn around the box and takes no room, so each img gets a yellow frame of 90 × 210px. The three frames are 30px apart.

On body, the text color is the blue of the background. Its outline is a blue frame, 30px thick, all around the band.

If I remove `color:2F5A76`, the outline of body turns black. If I remove `color:F5BB60` instead, the img take the blue of the first rule, and nothing can be seen anymore.

### 5. The parent goes on top

The img are inside body, so I would expect their outlines on top. It is the other way around: the outline of body is painted last. I checked it with a red text color on body: its outline shows in full, and it goes across the three yellow frames.

With `position:relative` on the img, the order changes. The yellow goes on top, and the three frames are whole.

The outline of body covers y = 75 to 105, and y = 195 to 225. Each frame has two sides, and each side is cut twice, over 30 × 30px. That makes 12 cuts, or 10,800 pixels.

On the left and on the right, the outline of body goes from x = -10 to 20 and from x = 380 to 410. There is no yellow there, so it hides nothing.

### 6. Four bars per frame

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| top bars | 35 to 125, 155 to 245, 275 to 365 | 45 to 75 | 90 × 30px |
| vertical bars | 35 to 65, 95 to 125, 155 to 185, 215 to 245, 275 to 305, 335 to 365 | 105 to 195 | 30 × 90px |
| bottom bars | 35 to 125, 155 to 245, 275 to 365 | 225 to 255 | 90 × 30px |

All the gaps are 30px. The one between two vertical bars is the inside of an img. The ones above and below them are the outline of body.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Text colors are shorter than outline colors. With `#2F5A76` in the outline, no more `color` on body, and `outline-color:#F5BB60` on the img, the same picture takes 135 characters.
- `color` accepts a color without its `#` in quirks mode. With the two `#`, the same picture takes 134 characters. `background` doesn't: with `background:2F5A76` (131 characters), the declaration is ignored, the page is white, and 60,000 pixels change.
- `*>*` matches body and the img, so the outline is written once. With `body{` in its place (133 characters), the img have no outline, and the twelve bars disappear: 32,400 pixels change. With `*{` (130 characters), html takes the margins of body, body takes the ones of the img, and 20,700 pixels change.
- The nested rule comes last. If the color and the margin of body are written after it (132 characters too), the img take them, and the twelve bars disappear.
- The cuts cost 19 characters. With the outline on the img only, `outline:solid 32q#F5BB60`, the code takes 113 characters. The three frames stay whole, and 10,800 pixels change.
- The yellow frames could be borders. With `outline:solid 32q#2F5A76` for all, then `border:solid 32q#F5BB60;margin:-60 15` on the img, the same picture takes 137 characters.
- `<img>` is longer than `<p>`, but three img go on one line by themselves. With three `<p>` and `float:left`, the same picture takes 137 characters.
- `padding` is shorter than a width and a height. With `width:30;height:150`, the code takes 138 characters. My Chrome then draws a thin gray line around each empty img, and 540 pixels change.
- There is no space between the img. With one between each (134 characters), it takes 4px on the line, the third img goes to the next line, and 20,160 pixels change.
- The width of body has no slack. With `105 21` (132 characters too), body is 358px wide, the third img goes to the next line, and 18,900 pixels change.
- The -30px keep body at 90px. With `margin:0 45` (130 characters), body is 150px high, its outline goes down with it, and 16,200 pixels change.
- `32q` is one character shorter than `30px`, which gives the same picture in 133 characters. With `31q`, the outlines are 29px thick, and 1,776 pixels change. With `33q`, they are 31px thick, and 1,980 pixels change.
- The rules are nested. With `}img{` in place of `;*{`, the same picture takes 134 characters.
- The margins and the padding have no unit. With `px`, the same picture takes 144 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 142 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code gives the target exactly: no pixel differs.

The default font changes nothing. With a 40px monospace font or a 40px Verdana on html, I get the same picture.

The page must have no doctype. With one, the margins, the padding and the text colors are ignored, and 45,458 pixels change. With `px` and the `#` added, one difference is left: the line of the img is 94px high instead of 90px. body grows by 4px, the bottom of its outline goes down with it, and 1,800 pixels change. With `line-height:0` as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

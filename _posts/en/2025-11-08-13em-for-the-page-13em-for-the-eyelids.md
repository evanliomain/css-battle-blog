---
title: "13em for the page, 13em for the eyelids: a face in 175 characters"
ref: 2025-11-08
permalink: /2025/11/08/13em-for-the-page-13em-for-the-eyelids/
description: "How one list of three shadows, two font sizes and a mirror draw the November 8, 2025 CSS Battle target."
target: /assets/targets/2025-11-08.png
target_url: https://cssbattle.dev/play/2qWE0ANpQnAkjdd2lht5
colors: ["#ffe5ac", "#313131"]
player: gunnar
chars: 175
score: 675.45
match: 100
code: |
   <style>*{color:FFE5AC;border-radius:9in;margin:85 35%165;box-shadow:0 5pc#313131,-11q 9q,0 0 0 13em;*{background:#222e;margin:20 8%0 80;-webkit-box-reflect:left 40px;font:5%'
---

The November 8 target shows a dark gray face on a pale yellow background: two round eyes under curved eyelids, a nose between them, and a big pill-shaped mouth. Gunnar Bittersmann paints the canvas dark, then covers it with a yellow shadow. The same list of three shadows is used twice. `13em` is 208px on html, enough for the whole page, and 10.4px on body, just enough for the eyelids.

The code starts with a character you cannot see: a no-break space (U+00A0). It counts as one of the 175 characters, and step 7 shows what it is for. Use **Teaching colors** to tell the three shadows apart, and **Canvas only** to see the face larger.

{% include animations/2025-11-08.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<style>                      /* a real no-break space: 1 character */
* {                                /* html, and body too */
  color: FFE5AC;                   /* the yellow of the shadows */
  border-radius: 9in;              /* fully rounded ends */
  margin: 85 35% 165;              /* html: 120 × 50px */
  box-shadow:
    0 5pc #313131,                 /* the mouth */
    -11q 9q,                       /* the patch by the nose */
    0 0 0 13em;                    /* the page, then the eyelid */
  * {                              /* body */
    background: #222e;             /* the dark canvas */
    margin: 20 8% 0 80;            /* the right eye: 30.4 × 30px */
    -webkit-box-reflect: left 40px;  /* the left eye */
    font: 5% ''                    /* a tiny em: 0.8px */
```

The last quote is never closed. The end of the code closes it, so the font has an empty name.

## How it works

### 1. A dark canvas

There is no doctype, so the page is in quirks mode: a margin without a unit is read in px, and html fills the height of the window, minus its margins. `35%` is 140px out of 400. So html is 400 − 2 × 140 = 120px wide and 300 − 85 − 165 = 50px high. `9in` is 864px, far more than needed: the ends are half circles with a radius of 25px.

html has no background. In that case, the background of body goes to the whole canvas. body itself does not paint it a second time.

`#222e` is the short form of `#222222ee`: a gray that is 93.3% opaque. Over the white page, it gives 0.933 × 34 + 0.067 × 255 = 48.7, so 49 on each channel. That is `#313131`, the dark gray of the target.

### 2. A shadow as large as the page

`0 0 0 13em` has no offset and no blur, only a spread. The font size of html is 16px, so the shadow grows by 13 × 16 = 208px on every side. It goes from x = -68 to 468 and from y = -123 to 343. Its corners are round, but they stay outside the canvas.

The shadow has no color of its own, so it takes the text color, `FFE5AC`. In quirks mode, `color` accepts a hex color without its `#`.

A shadow is never painted under its own box. So the 120 × 50px pill stays open, and the dark canvas shows through it. This is the top of the face.

### 3. The mouth

`0 5pc#313131` is a copy of the pill, 5 × 16 = 80px lower. It is first in the list, so it is painted over the yellow. The mouth goes from y = 165 to 215.

`-11q 9q` is another copy, 10.39px to the left and 8.50px lower (`q` is a quarter of a millimeter, 0.945px). On html, it is yellow on yellow, so I cannot see it.

### 4. An eye and its eyelid

The second `*` is inside the first one: it matches body. body keeps the color, the radius and the three shadows.

Its margins are taken inside html. `8%` is 8% of 120px, so 9.6px. body is 120 − 80 − 9.6 = 30.4px wide, and 50 − 20 = 30px high, at x = 220 and y = 105. With its round ends, it is almost a circle.

`font:5%'` sets the font size to 5% of 16px. In my Chrome, `1em` is now 0.8px for the shadows of body. `13em` is no longer 208px but 13 × 0.8 = 10.4px: a yellow ring around the eye.

The ring covers a part of the dark pill. What is left above it is the curved eyebrow. The eye is the hole in the ring, and there again, I see the dark canvas.

### 5. A patch by the nose

The ring is round, so it would leave a dark corner below it, on the side of the nose. The second shadow of body covers that corner: it is a copy of the eye, 10.39px to the left and 8.50px lower. Its left edge is at 220 − 10.39 = 209.61, and the target has the edge of the nose at 210.

The first shadow of body is a dark disc, 80px below the eye. It falls inside the mouth, which has the same color.

### 6. The mirror

`-webkit-box-reflect:left 40px` draws a flipped copy of body on its left, with its three shadows. The 40px are counted from the box of body, not from its shadows. The copy ends at 220 − 40 = 180, and its other edge is at 149.6. The axis is at x = 200, the center of the canvas.

On the target, I measure:

| | x | y | drawn by |
| --- | --- | --- | --- |
| top of the face | 140 to 260 | 85 to 135 | the hole in the shadow of html |
| right eye | 220 to 250 | 105 to 135 | the hole in the shadow of body |
| left eye | 150 to 180 | 105 to 135 | the reflection |
| nose | 190 to 210 | down to 135 | what the rings and the patches leave |
| mouth | 140 to 260 | 165 to 215 | the first shadow of html |

### 7. The invisible character

For the HTML parser, a no-break space is not white space. It opens body, and the style tag ends up in body as well. The space makes a line of text, 8px high in my Chrome, and there is nothing to see on it.

Without it, the style tag goes to head and body is empty. body keeps its place and its size, but html becomes 70px high in my Chrome. That is 20px too many, the top margin of body. With a top margin of 10, I measure 10px too many.

The hole then goes down to y = 155, so there is dark under the eyes. The mouth goes from y = 165 to 235.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The no-break space costs one character. Without it (174 characters), 4,506 pixels change. A plain space (175 characters) is dropped by the parser, and the same 4,506 pixels change.
- `font:5%'` lets body use the shadows of html again. Without it (166 characters), the third shadow of body and its reflection are as large as the page: they cover the face, only one dark disc is left, and 9,081 pixels change. With a second list for body, `box-shadow:-11q 9q,0 0 0 11q`, and no `-11q 9q` on html, the code takes 187 characters, and 219 pixels change.
- The quote is needed: `font` wants a family name. With `font:5%` alone (174 characters), the declaration is invalid, and the picture is the one without `font`. With `font-size:5%`, the same picture takes 179 characters.
- `13em` has to suit both boxes. With `9em` (174 characters), the yellow of html is too small for the canvas and the ring is only 7.2px: 12,506 pixels change.
- `#222e` is two characters shorter than `#313131`, which gives the same picture in 177 characters. `#222` (174 characters) is too dark: 3,803 pixels change.
- The background is in the inner rule. In the outer one (175 characters too), html gives its background to the canvas, but body paints its own as well: the eyes become `#232323`, and 1,500 pixels change.
- The mirror saves a second eye. Without it (145 characters), the left eye is missing, and 1,334 pixels change.
- The patch costs 8 characters. Without `,-11q 9q` (167 characters), the nose gets wider at the bottom, and 254 pixels change.
- The two yellow shadows share the text color. With `#FFE5AC` written in each of them, and no `color`, the same picture takes 176 characters.
- `FFE5AC` saves the `#`. With it, the same picture takes 176 characters.
- `35%165` and `8%0` need no space after the `%`. With `140 165` or `10 0`, the same picture takes 176 characters each time.
- `5pc` is one character shorter than `80px`, and `9in` than `25px`: 176 characters each time for the same picture.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 177 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 186 characters.

## If you try it at home

Copy the first character too. If it is lost, or replaced by a plain space, html is 70px high.

In my Chrome (version 159 when this was written), 931 pixels differ from the target. 236 of them differ by a single level out of 255. 78 differ by more than 100 levels, up to 179, and they are all on the edges of the shapes.

The page must have no doctype. With one, the margins and the color are ignored, and 118,602 pixels change. With `px` and the `#` added, 5,604 pixels still change: html and body no longer fill the height, and they are 28px and 8px high. With `height:50px` on html and `height:30px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

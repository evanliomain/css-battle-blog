---
title: "The border grows with the font: two bars joined by a U in 162 characters"
ref: 2025-07-19
permalink: /2025/07/19/the-border-grows-with-the-font/
description: "How one 5ch border shared by html, body and p, and a bigger font on p, draw the bars and the U of the July 19, 2025 CSS Battle target."
target: /assets/targets/2025-07-19.png
target_url: https://cssbattle.dev/play/jMQhLYgZgAqjEBG95Ea0
colors: ["#b6ebe7", "#5f2bb7", "#9382e4"]
player: h_blierzt
chars: 162
score: 685.41
match: 100
code: |
  .<p> <stylE>&{box-shadow:0 5ch}*{margin:70 120;color:#9382E4;border-inline:solid 5ch;*{background:#B6EBE7;margin:0-135;*{color:5F2BB7;margin:8%-40 0;font:3lh/5pc'
---

The July 19 target shows two dark purple blocks on a pale turquoise background. Lighter purple squares stick out above and below each of them, and a U shape joins the two blocks at the bottom. H_Bliertz gives the same side borders to html, body and p. They are 5ch wide, so they follow the font: 40px on html and body, 135px on p, which has a bigger one. The shadow of html closes the U.

Use **Teaching colors** to tell the three boxes and the shadow apart.

{% include animations/2025-07-19.html lang=page.lang %}

## The code, spaced out

```css
.<p>&nbsp;                      /* a dot in body, a no-break space in p */
<stylE>
& {                             /* html */
  box-shadow: 0 5ch             /* the same box, 40px lower */
}
* {                             /* html, body and p */
  margin: 70 120;               /* html: 160 × 160px */
  color: #9382E4;               /* for the text, the borders and the shadow */
  border-inline: solid 5ch;     /* left and right: 40px, 135px on p */
  * {                           /* body and p */
    background: #B6EBE7;
    margin: 0-135;              /* body: 350 × 160px */
    * {                         /* p */
      color: 5F2BB7;            /* #5f2bb7, for its borders too */
      margin: 8%-40 0;          /* 350px wide, at y = 109.6 */
      font: 3lh/5pc'            /* 54px font, line of 80px */
```

## How it works

### 1. Three boxes, three levels

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The rules are nested the same way. The first `*` matches every element. The second one matches what is inside another element, so body and p. The third one goes one level deeper: of the three boxes, it only matches p.

In my Chrome, I measure:

| | x | y | size | side borders |
| --- | --- | --- | --- | --- |
| html | 120 to 280 | 70 to 230 | 160 × 160px | 40px |
| body | 25 to 375 | 70 to 230 | 350 × 160px | 40px |
| p | 25 to 375 | 109.6 to 189.6 | 350 × 80px | 135px |

p is painted from y = 110 to y = 190.

### 2. html makes the arms of the U

120px on each side leave 400 − 2 × 120 = 160px. For the height, the page has no doctype, so it is in quirks mode. There, html fills the height of the window, minus its margins: 300 − 2 × 70 = 160px.

`border-inline` only sets the left and right borders. `5ch` is five times the width of a 0. In the default font, Times at 16px in my Chrome, a 0 is 8px wide: the borders are 40px. No color is given, so they take the color of the text, `color`.

### 3. The shadow makes the bottom of the U

`box-shadow:0 5ch` moves the shadow down by 40px, with no blur and no color: it takes `color` too. The shadow is the same 160 × 160px box, from y = 110 to y = 270.

A shadow is never painted under its own box, even when the box is see-through. So nothing shows between the two arms. Only the bottom 40px are left, from y = 230 to y = 270, over the full 160px. They join the two borders.

### 4. body makes the outer bars

80px are left between the borders of html. With -135px on each side, body is 80 + 2 × 135 = 350px wide. In quirks mode, it also fills the height of html. Its 40px borders are the two outer bars.

body has a background, but html has none. In that case, the background of body goes to the whole canvas, behind html, and body itself stays see-through. The arms of the U remain visible.

### 5. The dot pushes p down

The dot is text in body. It takes a line at the top, 18px high in my Chrome. The top margin of p is 8% of the inside of body, 270px wide: 21.6px. p starts at 70 + 18 + 21.6 = 109.6.

The dot does a second job: it separates the margin of p from the one of body. Without it, the two margins merge, and body starts at y = 91.6 too.

On the sides, -40px make p as wide as body: 270 + 2 × 40 = 350px.

### 6. The bigger font widens the border

`font:3lh/5pc'` only applies to p. `lh` is a line height. In a font size, it is the one of the parent: 18px in body. So the font of p is 3 × 18 = 54px. A 0 is now 27px wide, and the same `5ch` gives 5 × 27 = 135px.

p has its own color, so its borders are dark purple. They cover the borders of body and html on their way.

### 7. A line of 80px, thanks to the no-break space

`5pc` is 5 × 16 = 80px: the height of a line of p. But an empty p has no line. Between `<p>` and the style tag, there is a no-break space (U+00A0). It counts as text, so p gets its line, and it is 80px high.

`font` also needs the name of a font. The `'` at the end opens a string that is never closed, so the name is empty. No font has that name, and my Chrome falls back to its default font, Times. This matters, because the font sets the width of the 0: with Arial, the borders are 150px wide.

### 8. On the target

| | x | y | color |
| --- | --- | --- | --- |
| dark blocks | 25 to 160, 240 to 375 | 110 to 190 | dark purple |
| squares above | 25 to 65, 120 to 160, 240 to 280, 335 to 375 | 70 to 110 | light purple |
| squares below | the same four | 190 to 230 | light purple |
| bottom of the U | 120 to 280 | 230 to 270 | light purple |

The turquoise gap between the two dark blocks is the inside of p, 350 − 2 × 135 = 80px wide.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- Without the font (148 characters), p has the 40px borders and the 18px line of the other boxes, and 20,160 pixels change.
- `font` sets the border and the height of p in one go. With `height:80;border-width:0 135` and without the no-break space, the same picture takes 176 characters. With `font-size:3lh;line-height:5pc`, it takes 178.
- Without the `'` (161 characters), `font` has no name and is ignored: the same 20,160 pixels change. With a letter for a name, the space before it is needed, and `3lh/5pc a` gives the same picture in 163 characters.
- The `'` is not closed, so `font` has to come last. If it comes before `margin`, the string has to be closed, and the same picture takes 163 characters.
- `5ch` has to be a font unit. With `solid 40px` (163 characters), p gets 40px borders too, and 15,200 pixels change.
- The colors go through `color`. With `#9382E4` in the shadow and in the border, and `border-color:5F2BB7` on p, it takes 169 characters, and only the dot changes: it turns black.
- `5F2BB7` has no `#`, quirks mode accepts it in `color`. With it, the same picture takes 163 characters. `#9382E4` keeps its own: CSS reads `9382E4` as a number, 9382 followed by four zeros. Without the `#` (161 characters), the declaration is ignored, and all the light purple turns black.
- The no-break space cannot be an ordinary one. With an ordinary space (162 characters too), p is 0px high, body loses 21.6px, and 23,360 pixels change. Written `&nbsp;`, it gives the same picture in 167 characters.
- Without the dot (161 characters), body and p start at y = 91.6, and 11,487 pixels change.
- The last 0 of `margin:8%-40 0` removes the bottom margin of p. Without it (160 characters), body stops 21.6px higher, and 1,760 pixels change.
- The shadow stays on html only. On `*` (160 characters), body and p get one too, and 22,100 pixels change.
- The background is in the second rule. If it moves to the first `*` (162 characters too), html has a background, body keeps its own and hides the two arms: 6,400 pixels change.
- The rules are nested. With `*{`, `* *{` and `p{` written side by side, the same picture takes 164 characters.
- `3lh` is one character shorter than `54px`, and `5pc` one shorter than `80px`. Each of these gives the same picture in 163 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 171 characters.
- Nothing is closed at the end. With `'}}}</style>` added, the same picture takes 173 characters.

## If you try it at home

Copy the code with its no-break space: some editors replace it with an ordinary space.

In my Chrome (version 159 when this was written), the shapes are at the exact pixel. There are two small differences. The dot is visible: it paints 7 pixels, near x = 67 and y = 83, that the target does not have. And the dark purple of the target is `#5e2bb7`, one step away from the `#5f2bb7` of the code.

The page must have no doctype. With one, the margins without a unit and the color without a `#` are ignored, and 66,066 pixels change. Adding the `px` and the `#` is not enough: html and body are only 119.6px high, and 12,800 pixels change. The CSS Battle judge gives the official code a 100% match.

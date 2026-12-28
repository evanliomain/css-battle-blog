---
title: "Boxes of 62px, squares of 56px: a cross between four squares in 132 characters"
ref: 2024-11-29
permalink: /2024/11/29/boxes-of-62px-squares-of-56px/
description: "How four empty img and one outline in em, 128px thick on html and 16px on the img, draw the cross and the four squares of the November 29, 2024 CSS Battle target."
target: /assets/targets/2024-11-29.png
target_url: https://cssbattle.dev/play/JTg2qh86nAqBKtKhSCMp
colors: ["#f3ac3c", "#35312f"]
player: beo
chars: 132
score: 713.68
match: 100
code: |
  <img><img><img><img><style>*{background:#F3AC3C;outline:solid+8em#35312F;margin:50 100;*{*{margin:44}padding:31;margin:-81;font:2px'
---

The November 29 target shows a thick yellow-orange cross on a dark gray background. A square of the same color sits in each of its four corners, behind a dark L. Beo draws the squares with four empty img, and no box is made for the cross. The dark lines are outlines. The one of html is painted last: it hides everything around the drawing, and it trims the squares too.

Use **Teaching colors** to tell the two kinds of outlines apart, and **Wide view** to see how far they go.

{% include animations/2024-11-29.html lang=page.lang %}

## The code, spaced out

```css
<img><img><img><img>            /* no src: four empty boxes */
<style>
* {                             /* html, body and the img */
  background: #F3AC3C;          /* the one of html goes to the canvas */
  outline: solid+8em#35312F;    /* 128px on html, 16px on the img */
  margin: 50 100;               /* html: 200 × 200px */
  * {                           /* body and the img */
    * {                         /* the img only */
      margin: 44                /* 150px each on the line */
    }
    padding: 31;                /* img: 62 × 62px */
    margin: -81;                /* body: 362 × 362px */
    font: 2px'                  /* an empty font name, never closed */
```

## How it works

### 1. Three levels, one `*` each

The browser adds html, head and body. The four img and the `<style>` tag go in body. head and style are not displayed.

- The first `*` matches everything, html included.
- The second one, inside, matches what is inside another element: body and the img.
- The third one matches what is one level deeper: the img.

On the target, the squares are where a margin of 44px puts the img. So I read the code that way: -81px for body, 44px for the img. My Chrome doesn't, and I come back to it at the end. The positions below are measured with the rule of the img written just before `font`.

| | x | y | size |
| --- | --- | --- | --- |
| html | 100 to 300 | 50 to 250 | 200 × 200px |
| body | 19 to 381 | -31 to 331 | 362 × 362px |
| top img | 94 to 156, 244 to 306 | 44 to 106 | 62 × 62px each |
| bottom img | 94 to 156, 244 to 306 | 194 to 256 | 62 × 62px each |

### 2. body makes room for the img

The page has no doctype, so it is in quirks mode. There, margins do without a unit, and html and body fill the height of the window, minus their margins. html is 400 − 2 × 100 = 200px wide and 300 − 2 × 50 = 200px high.

The margin of body is negative, so body sticks out of html by 81px on each side: 200 + 2 × 81 = 362px. Its padding takes 31px on each side. The room inside is 362 − 2 × 31 = 300px, in both directions.

### 3. Four img, two rows

The img have no `src`, so they have no content. The padding of 31px still counts: each one is a box of 62 × 62px.

They follow each other on the line like words. With its margins, an img takes 44 + 62 + 44 = 150px. Two of them fill the 300px of body exactly, and the two others go to the next line. The rows are 150px high too, so they fill body from top to bottom.

Between two img, there are 44 + 44 = 88px.

### 4. One outline, two thicknesses

An `em` is the font size of the element. html keeps the default size, 16px. body and the img get `font:2px`. So `8em` is worth:

- 8 × 16 = 128px on html;
- 8 × 2 = 16px on body and on the img.

`font` needs a name after the size. Here it is a quote that nothing closes, so the name is empty. That is enough.

The outline of an img takes 16px out of the gap on its side. Out of the 88px, 88 − 2 × 16 = 56px are left: the thickness of the cross.

### 5. The outline of html trims everything

The background of html goes to the whole canvas. Without its outline, there would be yellow all around the drawing: 58,624 pixels change. The outline goes from x = -28 to x = 428, and from y = -78 to y = 378. It covers the whole canvas, except the 200 × 200px of html.

It is painted after body and the img, even though they are inside html. I checked it with a red outline on html: the 80,000 pixels around the square turn red, and nothing goes over them.

The img start at x = 94, 6px before html. Those 6px are hidden, at the top as well, and the same goes for each corner. The boxes are 62px wide, the squares 56px. The outer sides of the img outlines are hidden too. Only an L is left of each one.

With `position:relative` on the img, they go on top of the outline of html. The four squares then show their full 62px, and 2,832 pixels change.

The outline of body is under the one of html all along. In red, it doesn't show anywhere.

### 6. The cross is what is left

No box has the shape of the cross. With a blue background on body, 19,264 pixels turn blue: exactly the cross. It is the background of body, between the four Ls.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| squares | 100 to 156, 244 to 300 | 50 to 106, 194 to 250 | 56 × 56px each |
| vertical arm | 172 to 228 | 50 to 250 | 56 × 200px |
| horizontal arm | 100 to 300 | 122 to 178 | 200 × 56px |

The dark lines between them are 16px thick.

## Golf notes

In this section, every variant has the rule of the img, `*{margin:44}`, just before `font`. The code is still 132 characters long, and in my Chrome it gives exactly the target. "The same picture" means that no pixel differs from the target.

- One outline does two jobs, thanks to the em. With `128px` in place of `8em`, `outline-width:16px` on the img and no more `font`, the same picture takes 143 characters.
- With `128px` everywhere and no `font` (124 characters), the outlines of the img cover the cross, and 26,624 pixels change. With `16px` everywhere (123 characters), the canvas is yellow around the drawing, and 52,208 pixels change.
- The quote is the shortest font name. With a letter, `font:2px a`, the same picture takes 133 characters. With `font-size:2px`, it takes 136. Without the quote (131 characters), the declaration is not valid, the outlines of the img are 128px thick, and 26,624 pixels change.
- `padding` is shorter than a width and a height. With `width:62;height:62` on the img and `margin:-50` on body, the code takes 140 characters. My Chrome then draws a thin gray line around each empty img, and 444 pixels change.
- The padding is shared by body and the img. It could be smaller: with `padding:28;margin:-72` (132 characters too), the img are 56px wide, html has nothing to trim off them, and the picture is the same.
- The width of body has no slack. With `margin:-80` (132 characters too), 298px are left inside, there is only one img per line, and 13,328 pixels change. With `-82`, the two rows are still there, but each img moves by 1px, and 1,020 pixels change.
- The number of `em` sets the dark lines. With `7em`, they are 14px thick, and 1,136 pixels change. With `9em`, they are 18px thick, and 1,168 pixels change.
- There is no space between the img. With one between the first two (133 characters), they no longer fit on one line, and 9,552 pixels change.
- Each img costs 5 characters. With three of them (127 characters), the bottom right square is no longer cut off from the cross, and 2,048 pixels change.
- The background is written once, for everybody. On html only, with `&{background:#F3AC3C}`, the same picture takes 134 characters.
- The rule of the img comes before another declaration. Written last, it no longer needs its `}`, but the font needs its second quote and a `;`: the same picture takes 133 characters.
- The rules are nested. Side by side, with `* *{` and `* * *{`, the same picture takes 139 characters. With `img{` in place of the third `*{`, and written last, it takes 135.
- The `+` in `solid+8em` takes the place of a space. `solid 8em` and `8em solid` have the same length and give the same picture. There is no space before the `#`: with one, the same picture takes 133 characters.
- The margins and the padding have no unit. With `px`, the same picture takes 142 characters.
- Nothing is closed at the end. With `'}}</style>` added, the same picture takes 143 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code draws a plain yellow square of 200 × 200px. 8,192 pixels differ from the target: the four dark Ls are missing.

This comes from the order of the declarations. `margin:-81` is written after the nested rule `*{margin:44}`. A `*` has no weight, so the last one wins, and in my Chrome the img get -81px like body. They leave through the top: I find them all between y = -81 and y = -19, above the canvas. With `margin:44!important`, no pixel differs from the target. With the rule moved just before `font`, no pixel differs either.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 61,104 pixels differ from the target. Adding `px` and moving the rule is not enough: the second row is 1px lower, html is 202px high, and 592 pixels differ. The CSS Battle judge gives the official code a 100% match.

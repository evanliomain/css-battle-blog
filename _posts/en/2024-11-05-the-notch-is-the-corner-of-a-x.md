---
title: "The notch is the corner of a ×: a yellow tooth in 125 characters"
ref: 2024-11-05
permalink: /2024/11/05/the-notch-is-the-corner-of-a-x/
description: "How a dot, four of its shadows and the corner of a × from the next line draw the yellow shape of the November 5, 2024 CSS Battle target."
target: /assets/targets/2024-11-05.png
target_url: https://cssbattle.dev/play/e4y3zJu9OIFOX0tty0v2
colors: ["#61a750", "#fade8b"]
player: gabriele19
chars: 125
score: 721.52
match: 100
code: |
  <center>· _×<body bgcolor=61A75 text=FADE8B style=text-shadow:5vw+0,-5vw+0,10q+40q,-10q+40q,-350q+22q#62A84F;font:899q/.278'>
---

The November 5 target shows a pale yellow shape on a green background. It looks like a tooth: a wide rounded top, a slightly narrower bottom, and a small notch in the middle of the bottom edge. Gabriele types a single dot in a huge font, and copies it four times with text shadows. The notch comes from another character, a ×. It is on the next line, out of the canvas, and only the corner of its green shadow comes back to cut the shape.

**Wide view** shows where the × really is. With **Teaching colors**, you can see its green shadow, which is almost the same color as the background.

{% include animations/2024-11-05.html lang=page.lang %}

## The code, spaced out

```css
<center>                      /* centers the dot */
· _×                          /* line 1: the dot, line 2: _ and × */
<body
  bgcolor=61A75               /* read as #61A750: the canvas */
  text=FADE8B                 /* the letters, and four shadows */
  style=
    text-shadow:
      5vw+0,                  /* 20px to the right */
      -5vw+0,                 /* 20px to the left */
      10q+40q,                /* 9.4px to the right, 37.8px down */
      -10q+40q,               /* 9.4px to the left, 37.8px down */
      -350q+22q#62A84F;       /* green: 330.7px to the left, 20.8px down */
    font:899q/.278'           /* 849.4px letters, 236.1px lines */
>
```

This version is only for reading. In the real code, the value of `style` has no space and no line break.

## How it works

The drawing depends on the font. The code names none, and my Chrome then uses Times, which does not give the target. With Liberation Serif, a free font, I get the shape. So I measured everything below with that font, and the animation shows it too.

### 1. The body tag comes last

`<center>` is the first tag of the page. The browser opens body by itself to put it in. When it reads `<body …>` later, body already exists: it only adds the attributes to it. I checked in the page: there is one body, with the three attributes, and center is inside.

`bgcolor` and `text` are old attributes. They need no `#`, and `bgcolor` adds the missing digit: `61A75` becomes `#61A750`.

### 2. A dot of 100px

1q is a quarter of a millimeter, or 0.945px. So `899q` is 849.4px. At this size, the middle dot `·` is a disc 100.4px wide. `<center>` puts it in the middle: it goes from x = 149.8 to 250.2, and from y = 80.6 to 181.

### 3. Four copies

A text shadow without a color takes the one of the text. The first four are yellow:

| shadow | sideways | down | what it makes |
| --- | --- | --- | --- |
| 1 and 2 | 20px on each side | 0 | the top, 140px wide |
| 3 and 4 | 9.4px on each side | 37.8px | the bottom, 119px wide |

The top edge is made of three discs, 20px apart. Between two of them, it only goes down by 1px, so it looks flat. Shadows 1 and 2 alone would leave a hollow of 4.2px. The dot fills it.

### 4. A second line, out of the canvas

body keeps its default margins of 8px, so there are 384px for the text. The dot takes 282.9px of them. `_×` would need 903.8px: it goes to the next line, at the space. This line is wider than its box, so it is not centered. It starts at the left edge, at x = 8.

Neither of the two characters can be seen:

- the underscore is drawn from y = 715 to 757, far below the canvas;
- it is 424.7px wide, so it pushes the × to the right. The × is drawn from x = 500 to 845, out of the canvas too. So are its four yellow shadows, which are at most 20px further to the left.

### 5. The green shadow brings a corner back

The fifth shadow has its own color, `#62A84F`. It is one level away from the background on each channel, so you can't see it on the canvas. It moves the × by 330.7px to the left and 20.8px down.

The × is made of two bars at 45 degrees, with square ends. The end of its upper left bar has a corner that points up. In the shadow, this corner is at x = 200 and y = 213.5: right in the middle, 5.3px above the bottom of the shape.

The dot and the underscore have a green shadow too. The one of the dot is out of the canvas on the left, the one of the underscore is still below.

### 6. Why the last shadow is on top

In a list of shadows, the first one is painted on top, and all of them go under the letters. The green one is the last, so it should be under the yellow ones.

But Chrome paints one line after the other: first the dot with its shadows, then `_×` with theirs. I checked with a blue shadow, moved up until it touched the dot. On the second line, the shadow of the × covers the dot. With everything on a single line, it goes under it.

### 7. Against the target

| | my render | target |
| --- | --- | --- |
| top part, x | 130 to 270 | 130 to 270 |
| top edge, y | 81 | 81 |
| bottom part, x | 140 to 260 | 140 to 260 |
| bottom edge, y | 219 | 219 |
| top of the notch, y | 214 | 212 |
| notch at y = 217, x | 196 to 204 | 196 to 204 |

On the target, the notch has round sides and a thin tip. The corner of the × has straight sides. The difference is about the last two pixels at the top.

## Golf notes

I made these renders with Liberation Serif, unless I say otherwise. "The same picture" means that no pixel changes, compared with the official code. A pixel counts as changed when one of its channels moves by more than 8.

- The notch costs 20 characters: ` _×` and the fifth shadow. Without them (105 characters), 40 pixels change. The two bottom discs then leave a hollow of only 0.9px.
- The underscore pushes the × in one character. Two no-break spaces have the same width, and give the same picture in 126 characters. With nothing in its place (124 characters), the × comes onto the canvas, and 19,965 pixels change.
- The space makes the line break. With `<br>`, the same picture takes 128 characters. With `·_×` (124 characters), everything is on one line that starts at x = 8: the shape moves to the left, the notch is gone, and 14,281 pixels change.
- `<center>` is short. With `text-align:center` in `style`, the same picture takes 135 characters. Without either (117 characters), the shape is 50.6px too far to the left, and 14,281 pixels change.
- The `+` signs save the quotes around `style`. A `+` starts a new number, where a space would end the attribute. With spaces and quotes, the same picture takes 127 characters. With spaces and no quotes (125 characters), the style stops at `text-shadow:5vw`, the letters are tiny, and 16,106 pixels change.
- The yellow is written once. With `#FADE8B` in each of the four shadows too, the same picture takes 153 characters.
- `text` saves one character: with `color:FADE8B;` in `style`, the same picture takes 126.
- `bgcolor` does without its last 0. With `61A750`, the same picture takes 126 characters. With a `#` in front of both colors, it takes 127.
- The attributes replace a style sheet. With `<style>&{`, spaces, the same colors in CSS and nothing closed at the end, the same picture takes 127 characters.
- The single quote at the end opens a string that never closes: it is an empty font name. `font` needs a name. Without it (124 characters), the whole declaration is ignored, and 16,343 pixels change. A letter can't touch `.278`, but it can touch a `%`: with `27.8%a`, the same picture takes 126 characters.
- `font` sets two things at once. With `font-size:899q;line-height:.278` in its place, the code takes 141 characters. This one I compared with Times on both sides, since it names no font: the same picture.
- The line height moves the dot into place. Without `/.278` (120 characters), the letters start much lower, no yellow is left on the canvas, and 16,039 pixels change.
- `5vw` is one character shorter than `20px`, twice. With `20px`, the same picture takes 127 characters.
- No space before the `#` of the green. With quotes and that space, the code takes 128 characters instead of 127.
- body is never closed. With `</body>`, the same picture takes 132 characters. But the last `>` is needed: without it (124 characters), the tag is never finished, and the whole canvas is white.

## If you try it at home

The target is a JPEG image, so I only count a pixel as different when a channel is more than 20 away.

In my Chrome (version 159 when this was written, on a Mac), the official code uses Times, and 5,102 pixels differ. The dot is 98px wide, and it is 13px too far to the left. The corner of the × is at y = 240, below the shape, so there is no notch. With Times New Roman, 3,903 pixels differ: the dot is only 87px wide, and the × does not touch the shape either.

With Liberation Serif, 499 pixels differ. 481 of them are at most 2px away from the edges of the shape, and the 18 others less than 7px away.

A doctype changes nothing here: every length has its unit, and I get the same picture. The CSS Battle judge gives the official code a 100% match.

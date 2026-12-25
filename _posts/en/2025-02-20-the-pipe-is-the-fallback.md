---
title: "The ring is a shadow, the pipe is the fallback: a cylinder in 137 characters"
ref: 2025-02-20
permalink: /2025/02/20/the-pipe-is-the-fallback/
description: "How one box-shadow line gives html and body two different shadows, and draws the cylinder of the February 20, 2025 CSS Battle target."
target: /assets/targets/2025-02-20.png
target_url: https://cssbattle.dev/play/zeU7419ICIJhJK3tIIMU
colors: ["#3f4869", "#fbe374", "#9d893a"]
player: gunnar
chars: 137
score: 708.39
match: 100
code: |
   <style>*{background:#3F4869;margin:90 80;*{margin:85 90 5;scale:3 2;border-radius:50%;--s:7q 0 10px#FBE374}box-shadow:0 var(--s,5lh#ca2a
---

The February 20 target shows a cylinder seen from above, on a slate blue background. Its top is a pale yellow ellipse with a slate blue hole, closer to the top than to the bottom. Its olive side goes down to the bottom of the canvas. Gunnar Bittersmann draws the yellow and the olive with a single `box-shadow` line, shared by html and body. A CSS variable gives body its own shadow. html has no such variable, so it takes the fallback.

Use **Teaching colors** to tell the two boxes and their shadows apart, and **Wide view** to see where the olive goes without the invisible character at the start of the code.

{% include animations/2025-02-20.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                              /* text, so body is not empty */
<style>
* {                                 /* html and body */
  background: #3F4869;              /* the canvas, and the hole */
  margin: 90 80;                    /* html: 240 × 120px */
  * {                               /* body */
    margin: 85 90 5;                /* 60 × 30px */
    scale: 3 2;                     /* 180 × 60px on screen */
    border-radius: 50%;             /* an ellipse */
    --s: 7q 0 10px#FBE374           /* the yellow shadow */
  }
  box-shadow: 0 var(--s,5lh#ca2a    /* or the olive one */
```

## How it works

### 1. Two boxes made of margins

The code starts with a no-break space. It is text, so the browser opens body for it, and `<style>` ends up inside body. head and style are not displayed. Two boxes are left: html, and body inside it.

The first `*` matches both. The nested `*` means `* *`, an element inside another one, so it matches body but not html. body gets its own margins this way.

No box has a width or a height. The page has no doctype, so it is in quirks mode: html fills the height of the window, body fills the height of html, and each one leaves out its margins.

| | width | height | position |
| --- | --- | --- | --- |
| html | 400 − 2 × 80 = 240px | 300 − 2 × 90 = 120px | x 80 to 320, y 90 to 210 |
| body | 240 − 2 × 90 = 60px | 120 − 85 − 5 = 30px | x 170 to 230, y 175 to 205 |

### 2. One line, two shadows

Both boxes get the same declaration:

```css
box-shadow: 0 var(--s,5lh#ca2a
```

`var(--s,5lh#ca2a)` means: the value of `--s`, or `5lh#ca2a` if there is no `--s`. The browser closes the parenthesis by itself at the end of the code.

- **On html**, there is no `--s`. The browser reads `0 5lh#ca2a`: a shadow moved down by 5 lines, with no blur and no spread.
- **On body**, the nested rule sets `--s`. The browser reads `0 7q 0 10px#FBE374`: moved down by 7q, no blur, and a spread of 10px.

A variable goes down from parent to child, never up. So the `--s` of body does not reach html. The first `0`, the horizontal offset, is the same for both shadows, so it stays out of the variable.

### 3. The olive side

`lh` is the height of a line of text, so it depends on the font. In my Chrome it is 18px, and 5lh is 90px. The shadow of html goes from y = 180 to y = 300, the bottom of the canvas.

A shadow is never drawn under its own box, even a see-through one. html ends at y = 210, so the olive only starts there.

`#ca2a` is short for `#ccaa22aa`. The last two digits are the opacity: 170 out of 255, two thirds. Over the slate blue, this gives `#9d893a`, the olive I measure in my render. In the target it is `#9c8a39`, one level away on each channel.

### 4. The yellow ring

`border-radius:50%` turns body into an ellipse of 60 × 30px, and its shadow is an ellipse too. The spread adds 10px on every side: 80 × 50px. Then the shadow moves down by 7q. A `q` is a quarter of a millimeter, so 7q is 6.61px.

`scale:3 2` makes body three times wider and two times taller, from its center, at (200, 190). The shadow follows:

| | before | after `scale` |
| --- | --- | --- |
| body | 60 × 30px | 180 × 60px |
| shadow | 80 × 50px | 240 × 100px |
| spread, on the sides | 10px | 30px |
| spread, top and bottom | 10px | 20px |
| moved down by | 6.61px | 13.23px |

So a single spread gives a ring that is wider on the sides, and the ellipse is as wide as html. The hole is body itself. The shadow goes down and body does not: about 6.8px of yellow are left above the hole, and 33.2px below.

### 5. Why the hole needs a background

The yellow is not drawn under body. But the hole goes down to y = 220, and the olive of html starts at y = 210. With a see-through body, olive shows at the bottom of the hole. The background of body has the color of the canvas and hides it.

The background of html covers the whole canvas.

### 6. What the no-break space is for

Without it, `<style>` goes into head and body is empty. When nothing separates the top and bottom margins of a box, they can merge into one, and the larger one wins. Here, 85px and 5px become 85px.

body does not move. But below it, html now has 85px and not 5px: 85 + 30 + 85 = 200px high, which is what I measure. The olive only starts at y = 290, and most of it is off the canvas. With other margins for body, the sum holds too: `60 90 5` gives 60 + 55 + 60 = 175px. And `height:30` on body, without the no-break space, brings back the same picture.

### 7. Against the target

| | render | target |
| --- | --- | --- |
| ring, x | 80 to 320 | 80 to 320 |
| ring, y | 153.2 to 253.2 | 153 to 253 |
| hole, x | 110 to 290 | 110 to 290 |
| hole, y | 160 to 220 | 160 to 220 |
| side, x | 80 to 320 | 80 to 320 |

One detail differs. The ring is at its widest at y = 203, and the olive only starts at y = 210. In between, the edge of the ellipse curves inwards by about 1px, and slate blue shows there. In the target, that thin gap is olive.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. When I count pixels, I leave out differences of a single level out of 255, which cannot be seen.

- The variable saves a second `box-shadow`. With one on each box, the same picture takes 138 characters.
- The shared `0` stays out of the variable. Written in both values, `--s:0 7q…` and `var(--s,0 5lh…`, the same picture takes 139 characters.
- The nested rule comes first. With `box-shadow` before it, `var(` has to be closed and a `;` is needed, for only one `}` less: 138 characters for the same picture.
- `--s` has to be on body. On html, body inherits it, both boxes get a yellow shadow, and 17,711 pixels change, for 137 characters too.
- Nesting is shorter than two rules side by side. With `* *{` after the first rule, the same picture takes 140 characters.
- `scale` with two values makes the ring uneven. With `scale:3` (135 characters), the ellipses are too tall, and 13,003 pixels change.
- `50%` gives an ellipse. With `1in`, just as long, the ends of body are half circles before the scale, its top and bottom stay flat, and 3,993 pixels change.
- `5lh` is one character shorter than `90px`, for the same picture. One pixel less, `89px`, leaves a line of slate blue at the bottom.
- `7q` is one character shorter than `7px`, and closer to the target. With `7px`, 951 pixels change.
- `#ca2a` has an opacity, and is two characters shorter than the opaque `#9d893a`, for the same picture.
- The background is on both boxes. On html only, with `&{background:#3F4869}` (139 characters), the olive shows in the hole, and 987 pixels change.
- The no-break space is one character. Without it (136 characters), or with a plain space (137 characters), 11,573 pixels change. Written `&nbsp;`, it gives the same picture in 142 characters, and a `<br>` in its place takes 140.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 147 characters.
- No space before the `#` of the shadows. Each space would cost one character.
- Nothing is closed at the end, not even `var(`. With `)}</style>` added, the same picture takes 147 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,087 pixels differ from the target by more than one level. All of them are on the edges of the two ellipses, within 1px of the curve. The olive side is one level away everywhere, which cannot be seen.

If the olive is almost gone, check that your editor kept the no-break space. If it stops before the bottom of the canvas, look at the height of a line in your font: 5lh must be at least 90px.

The page must also have no doctype. With one, the margins without a unit are ignored, and 51,537 pixels change. Adding `px` is not enough: body is only as high as its line of text, 18px in my Chrome, and 11,947 pixels change. With `height:120px` on html and `height:30px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

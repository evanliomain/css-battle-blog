---
title: "Body steps back 8px to write 3in: three rectangles in 87 characters"
ref: 2025-03-14
permalink: /2025/03/14/body-steps-back-8px-to-write-3in/
description: "How one empty body tag and three shadows with no color of their own draw the March 14, 2025 CSS Battle target."
target: /assets/targets/2025-03-14.png
target_url: https://cssbattle.dev/play/6gueBqZYZYbBpPVrKYdR
colors: ["#d96c7b", "#8b0050"]
player: gunnar
chars: 87
score: 774.56
match: 100
code: |
  <body bgcolor=D96C7B text=8B005 style=margin:181+92%45-8;box-shadow:93q+0,199q+0,3in+0>
---

The March 14 target shows three small dark magenta rectangles on a pinkish red background. They stand upright, in a row, in the lower part of the canvas. Gunnar Bittersmann writes a single `<body>` tag, and leaves it empty. Its margins make it as big as one rectangle, on the left edge of the canvas. Three shadows copy it to the right. body itself can't be seen.

Use **Teaching colors** to see body and tell the three shadows apart, and **Wide view** to see the 8px of body that are out of the canvas.

{% include animations/2025-03-14.html lang=page.lang %}

## The code, spaced out

```css
<body
  bgcolor=D96C7B      /* the background: it goes to the whole canvas */
  text=8B005          /* the text color, read as #8b0050 */
  style=
    margin:
      181             /* top */
      +92%            /* right: 368px */
      45              /* bottom */
      -8;             /* left: body is 40 × 74px, from x = -8 */
    box-shadow:
      93q +0,         /* a copy, 87.87px to the right */
      199q +0,        /* another one, 188.03px to the right */
      3in +0          /* the last one, 288px to the right */
>
```

## How it works

### 1. One tag, and only one visible box

The browser adds html and head. head is not displayed, and html has no color. body is the only box that has an effect.

`bgcolor` is an old attribute that sets the background of body. html has no background, so the one of body goes to the whole canvas.

### 2. Four margins make the size

The page has no doctype, so it is in quirks mode. It changes two things here: the numbers without a unit are read as pixels, even in a `style` attribute, and body fills the height of the window, minus its margins.

| margin | value | in px |
| --- | --- | --- |
| top | `181` | 181px |
| right | `+92%` | 92% of 400px: 368px |
| bottom | `45` | 45px |
| left | `-8` | -8px |

So body is 400 − 368 + 8 = 40px wide and 300 − 181 − 45 = 74px high. It goes from x = -8 to x = 32, and from y = 181 to y = 255. That is the size of one rectangle, and the three rectangles are at this height.

### 3. A `+` in place of a space

The `style` attribute has no quotes, so the first space would end it. The values need something else between them. A sign can start a number: `+92%` is 92%, `+0` is 0, and `-8` starts a new value by itself. After the `%`, nothing is needed: `92%45` is read as two values.

### 4. A color with five digits

`text` is another old attribute: it sets the text color of body. It has its own way of reading colors. It adds zeros at the end until the length is a multiple of three, then cuts the result into three equal parts. `8B005` becomes `8B0050`, then `8B`, `00` and `50`. In Chrome, the computed color is `rgb(139, 0, 80)`, or `#8b0050`.

body has no text. But a shadow without a color takes the text color of its box. The three shadows have no color, so all three are dark magenta.

### 5. Three copies of body

With two lengths, a shadow is an exact copy of the box, with sharp edges. The first length moves it to the right, the second one, 0, leaves it at the same height. 1q is a quarter of a millimeter, about 0.945px, and 1in is 96px.

| shadow | shift | from x | to x | target |
| --- | --- | --- | --- | --- |
| `93q+0` | 87.87px | 79.87 | 119.87 | 80 to 120 |
| `199q+0` | 188.03px | 180.03 | 220.03 | 180 to 220 |
| `3in+0` | 288px | 280 | 320 | 280 to 320 |

On the target, the three rectangles go from y = 181 to y = 255, like body.

### 6. body leaves no trace

A shadow is never painted under its own box. It changes nothing here: body ends at x = 32, and the first copy starts at x = 79.87.

body does not show either. Its background went to the canvas, so it does not paint it a second time on itself. To check, I gave the background to html and a red one to body. A red rectangle then appears on the left, from x = 0 to x = 32.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The dark color is written once, for three shadows. With `#8B0050` in each of them and no `text`, the same picture takes 97 characters. With `color:8B0050` in the style, it takes 89.
- The old attributes need no `#`. With one in `bgcolor`, the same picture takes 88 characters.
- The last 0 of the color is not written. With `8B0050`, the same picture takes 88 characters.
- There is no `<style>` tag. With `<style>&>*{`, the two colors and the same declarations, the same picture takes 91 characters.
- The -8px make the last shift 288px, which is exactly `3in`. With body starting at x = 0, `margin:181+90%45+0`, the shifts are 80, 180 and 280px. Written `5pc`, `45vw` and `70vw`, the code takes 88 characters.
- `3in` is two characters shorter than `288px`, which gives the same picture in 89 characters.
- `93q` is one character shorter than `88px`, and `199q` one shorter than `188px`. Each of these takes 88 characters and changes 148 pixels: the two columns on the sides of one rectangle.
- `92%` is as long as `368`, but it needs no sign after it. With `181+368+45-8`, the same picture takes 88 characters.
- The left margin has to be there. With `181+92%45` (85 characters), it copies the right one, body is 0px wide, and the three rectangles are gone.
- The second length of a shadow is required. With `93q` in place of `93q+0` (85 characters), the whole declaration is ignored, and the three rectangles are gone.
- The margins have no unit. With `px`, quotes are needed around the style: without them, `45px-8px` is read as a single value, and the margin is ignored. The same picture then takes 96 characters.
- The shadows need their units, even in quirks mode. With `88`, `188` and `288` (85 characters), they are ignored.
- No quotes around the style. With quotes, and spaces in place of the `+`, the same picture takes 89 characters.
- body is not closed. With `</body>` added, the same picture takes 94 characters.
- The last `>` is needed. Without it (86 characters), the browser drops the unfinished tag, and the page stays white.

## If you try it at home

The target is a JPEG image, so its colors are slightly off: its background is mostly `#d86c7b`, not `#d96c7b`. To compare, I give each pixel the closer of the two colors. In my Chrome (version 159 when this was written), no pixel then differs from the target. The first rectangle is 0.13px too far to the left, and the second one 0.03px too far to the right. The columns on their sides are a little blended: 296 pixels in all.

Hide the scrollbars: html is 436px high, more than the window. With visible scrollbars of 15px, the 92% count on 385px, and the rectangles are 1.2px narrower.

The page must have no doctype. With one, the margins without a unit are ignored, body is 0px high, and the three rectangles are gone. With a doctype, quotes, `px` and `height:74px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

---
title: "One petal moved twice: a curved band and a petal in 107 characters"
ref: 2025-10-20
permalink: /2025/10/20/one-petal-moved-twice/
description: "How an empty body, one shadow inside and one shadow outside draw the two pink petals of the October 20, 2025 CSS Battle target."
target: /assets/targets/2025-10-20.png
target_url: https://cssbattle.dev/play/xOAlsj8pyAHbSppU5qKW
colors: ["#d8bec4", "#a34d60"]
player: gunnar
chars: 107
score: 744.26
match: 100
code: |
  <body bgcolor=D8BEC4 text=A34D6 style=margin:80+50%80+120;border-radius:0+9in;box-shadow:inset+5ch+0,5em+0>
---

The October 20 target shows two dark pink shapes side by side on a pale pink background. The right one is a petal: two round corners, two sharp ones. The left one is a narrow curved band, cut from the same petal. Gunnar Bittersmann gives the petal shape to body, and leaves it empty. One shadow inside body makes the band, one shadow outside makes the petal.

Use **Teaching colors** to tell the two shadows apart, and to see the empty body.

{% include animations/2025-10-20.html lang=page.lang %}

## The code, spaced out

```css
<body
  bgcolor=D8BEC4              /* the canvas */
  text=A34D6                  /* read as #a34d60: the two shadows */
  style=
    margin:80+50%80+120;      /* body: 80 × 140px */
    border-radius:0+9in;      /* two round corners, reduced to 80px */
    box-shadow:
      inset+5ch+0,            /* inside, 40px: the band */
      5em+0                   /* outside, 80px: the petal */
>
```

## How it works

### 1. An empty box

The margins are 80px at the top, 50% on the right, 80px at the bottom and 120px on the left. The percentage is taken from the width of the canvas: 50% of 400 is 200px. So body is 400 − 200 − 120 = 80px wide.

The page has no doctype, so it is in quirks mode. A margin without a unit is read in px there, and body fills the height of the canvas, minus its margins: 300 − 80 − 80 = 140px.

`bgcolor` gives body its background color. html has none, so the color goes to the whole canvas, and body itself does not show.

### 2. Plus signs that are not spaces

The value of `style` has no quotes, so it cannot contain a space: the attribute would stop there. The code uses `+` signs, but they do not stand for spaces. Each one is the sign of the number after it: `80+50%80+120` is read as 80, +50%, 80 and +120. A new sign starts a new number, and `%` ends one.

That is why a `+` only works before a number. Before a color, as in `0+#A34D60`, the whole `box-shadow` is refused, and nothing is drawn.

### 3. Two round corners

With two values, `border-radius` gives the first one to the top left and bottom right corners, and the second one to the two others. So `0+9in` rounds the top right and the bottom left.

9in is 864px. The browser reduces the radii until they fit. At the top, there are 80px for 0 + 864px, so the radius becomes 80px. On the sides, there are 140px, so 60px stay straight. body now has the shape of the petal.

### 4. The shadow inside makes the band

An `inset` shadow fills the box, except for a hole. With no blur and no spread, the hole has exactly the shape of the box. With no offset, nothing would show.

`5ch` is five times the width of a 0, 40px in my Chrome. It pushes the hole to the right, and a band 40px wide is left between the edge of body and the edge of the hole. The rest of body stays empty, so the canvas shows through: that is the gap between the two shapes.

The two ends of the band are not cut by the same curve:

- at the top, the round corner of body cuts it, down to x = 160, y = 90.7;
- at the bottom, the round corner of the hole cuts it, until x = 200, y = 209.3, on the right edge of body.

### 5. The shadow outside makes the petal

The second shadow has no `inset`. It has the full shape of body, and `5em`, 80px, moves it to the right. That is exactly the width of body, so it starts where body ends, at x = 200.

An outer shadow is never painted under its own box. Here, nothing is lost. With `4em`, 64px, it would start under body: its left edge would be hidden there, it would show in the empty corner at the top right of body, and 4,010 pixels change.

### 6. Five digits for a color

Neither shadow has a color, so both take the text color. `text` is an old HTML attribute, with its own way to read colors: it does not need a `#`, and it adds zeros until the length is a multiple of three. `A34D6` becomes `A34D60`, then it is cut in three pairs: A3, 4D, 60.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| band | 120 to 200 | 80 to 220 | 80 × 140px, 40px wide between its two ends |
| petal | 200 to 280 | 80 to 220 | 80 × 140px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The `+` signs save the quotes. With spaces and quotes, the same picture takes 109 characters. With spaces and no quotes (107 characters), the style stops at `margin:80`, and nothing is drawn: 14,022 pixels change.
- `text=A34D6` leaves out the last 0. With `A34D60`, the same picture takes 108 characters. With `A34D` (106 characters), the shapes are `#a34d00`, and 14,017 pixels change.
- The color is written once for two shadows. With `#A34D60` in each of them, and no `text`, the same picture takes 110 characters.
- `bgcolor` does not need a `#`. With it, the same picture takes 108 characters.
- `50%` is as long as `200`, but the `%` separates it from the next number. With `80+200+80+120`, the same picture takes 108 characters.
- `9in` only has to be large enough. With `80px`, the same picture takes 108 characters. Without a unit, `0+80` (106 characters) is refused, body keeps its sharp corners, and 5,541 pixels change.
- `border-radius` needs its 0. With `9in` alone (105 characters), the four corners are round, and 5,676 pixels change.
- `5ch` is one character shorter than `40px`, and `5em` one shorter than `80px`. Each of these gives the same picture in 108 characters.
- `inset` comes first. Without it (101 characters), the band disappears, and 7,889 pixels change. After the lengths, as `5ch+0+inset` (107 characters), it follows a `+`, the whole `box-shadow` is refused, and 14,022 pixels change.
- The margins have no unit. With `px`, the same picture takes 113 characters.
- There is no style tag. With `<style>&{…`, the colors in CSS and nothing closed at the end, the same picture takes 109 characters.
- The last `>` is needed. Without it (106 characters), the tag never ends, and the whole canvas is white.

## If you try it at home

The target is a JPEG file, so its colors are not exactly the ones of the code. In my Chrome (version 159 when this was written), no pixel has exactly the same color as the target: the flat areas are one level away, `#d8bdc4` and `#a24d60` on the target. 252 pixels differ by more than 20 levels out of 255, and 40 by more than 40. Those 40 are all less than 1px away from a curve. The largest difference is 65.

The page must have no doctype. With one, the margins are ignored, and nothing is drawn. Adding `px` is not enough, because body no longer fills the height. With `height:140px` as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

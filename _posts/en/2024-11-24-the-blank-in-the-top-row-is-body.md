---
title: "The blank in the top row is body: two equals signs and a dash in 107 characters"
ref: 2024-11-24
permalink: /2024/11/24/the-blank-in-the-top-row-is-body/
description: "How a single body tag, hidden between two bars, draws the five bars of the November 24, 2024 CSS Battle target with its five shadows."
target: /assets/targets/2024-11-24.png
target_url: https://cssbattle.dev/play/EjcLXrFb5D13grsZK36u
colors: ["#328fc0", "#eeb850"]
player: gunnar
chars: 107
score: 744.26
match: 100
code: |
  <body bgcolor=328FC text=EEB85 style=margin:118+150+162;box-shadow:-131q+0,-131q+6ex,0+3ex,131q+0,131q+6ex>
---

The November 24 target shows five yellow-orange bars on a blue background. They are all the same size, and they look like two equals signs with a dash in between. Gunnar Bittersmann draws them with a single `<body>` tag. body is a sixth bar, in the blank of the top row, and it can't be seen. The five others are its shadows.

Use **Teaching colors** to tell the three rows apart.

{% include animations/2024-11-24.html lang=page.lang %}

## The code, spaced out

```css
<body
  bgcolor=328FC           /* blue, #328fc0: goes to the whole canvas */
  text=EEB85              /* yellow-orange, #eeb850: for the shadows */
  style=
    margin:118+150+162;   /* body: 100 × 20px, in the top row */
    box-shadow:
      -131q+0,            /* left, top row */
      -131q+6ex,          /* left, bottom row */
      0+3ex,              /* center, middle row */
      131q+0,             /* right, top row */
      131q+6ex            /* right, bottom row */
>
```

This version is only for reading. In the real code, the value of `style` has no space and no line break.

## How it works

### 1. A box the size of a bar

The value of `style` has no quotes, so a space would end it. The code uses `+` signs instead. A sign starts a new number: `118+150+162` is read as 118, +150 and +162. In Chrome, the computed margin is `118px 150px 162px`: the top, the sides, the bottom.

The page has no doctype, so it is in quirks mode. There, these numbers are read as pixels, and an empty body fills the height of the window, minus its margins.

- width: 400 − 2 × 150 = 100px;
- height: 300 − 118 − 162 = 20px.

That is the size of one bar. The box goes from x = 150 to x = 250, and from y = 118 to y = 138.

### 2. A box that can't be seen

`bgcolor` sets the background of body. html has no background, so the blue goes to the whole canvas. It is not painted a second time in the box.

To check, I gave a white background to html. The canvas turns white, and a blue rectangle of 100 × 20px shows up where body is.

### 3. Two colors with five digits

`bgcolor` and `text` are old HTML attributes, with their own way of reading colors. They don't need a `#`, and a value of five digits gets a 0 at the end:

- `328FC` becomes `#328fc0`;
- `EEB85` becomes `#eeb850`.

There is no text on the page. But a shadow with no color takes the color of the text, so all five are yellow-orange.

### 4. Five copies

With two lengths, a shadow is an exact copy of the box, with sharp edges. The first length moves it sideways, the second one moves it down.

A `q` is a quarter of a millimeter, so 131q is 123.78px. An `ex` is about the height of a lowercase x, and it depends on the font. In my Chrome, with the default font, 3ex is 21.54px and 6ex is 43.08px.

| shadow | x | y | target, x | target, y |
| --- | --- | --- | --- | --- |
| `-131q+0` | 26.22 to 126.22 | 118 to 138 | 26 to 126 | 118 to 138 |
| `-131q+6ex` | 26.22 to 126.22 | 161.08 to 181.08 | 26 to 126 | 162 to 182 |
| `0+3ex` | 150 to 250 | 139.54 to 159.54 | 150 to 250 | 140 to 160 |
| `131q+0` | 273.78 to 373.78 | 118 to 138 | 274 to 374 | 118 to 138 |
| `131q+6ex` | 273.78 to 373.78 | 161.08 to 181.08 | 274 to 374 | 162 to 182 |

### 5. Out from under the box

A shadow is never painted under its own box, even when the box can't be seen. So none of these five shadows can fill the place of body. One left right on it, `0+0`, paints nothing at all.

The shadow of the middle only moves down. With `0+10px`, I only see its lower half. The box is 20px high, and 3ex is a little more than that: the whole bar is out, 1.54px below body.

### 6. Why the top row

The target has three rows, 22px apart. There are bars at both ends of the top row and of the bottom row, and body could hide in either blank.

In the top row, the bars move down by 0, 3ex or 6ex. No shadow goes up, so no second length needs a minus sign. This matters, because `131q-6ex` is not read as two lengths: the browser takes `q-6ex` for the unit. It doesn't know that unit, and it ignores the whole list. A `+` has no such problem. The minus sign of `-131q` is fine too, because it comes right after a colon or a comma.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- body hides in the top row. In the bottom row, with `margin:162 150 118`, three shadows go up. Two of them need a space before the minus sign, so `style` needs quotes, and the code takes 110 characters.
- No quotes around `style`. With quotes, and spaces in place of the `+` signs, the same picture takes 108 characters.
- With a space in `118 150` and no quotes (107 characters too), `style` stops at `margin:118`. Only blue is left, and 10,382 pixels change.
- There is no `<style>` tag. With `<style>&{`, the two colors and the same declarations, the same picture takes 110 characters.
- `text` gives its color to five shadows. With `#EEB850` in each of them instead, the same picture takes 131 characters. With `color:EEB850` in `style`, it takes 109.
- The last digit can only be dropped in the attributes. With `color:EEB85` in `style` (108 characters), the color is ignored, the bars are black, and 10,382 pixels change.
- Each missing 0 saves one character. With `328FC0` or with `EEB850`, the same picture takes 108.
- `bgcolor` is shorter than a background in `style`. With `background:#328FC0` there, the same picture takes 112 characters.
- The two attributes do without a `#`. With both, the same picture takes 109 characters.
- `131q` is one character shorter than `124px`, and it is written four times. With the pixels, the code takes 111 characters, and 164 pixels change.
- `3ex` and `6ex` are each one character shorter than `22px` and `44px`. With the pixels, the code takes 110 characters, and 604 pixels change.
- The third margin sets the height. With `118+150` (103 characters), body and its shadows are 64px high, and 18,314 pixels change.
- The `+0` has to stay. With `-131q` and `131q` alone (103 characters), the whole list is ignored, and only blue is left.
- The margins have no unit. With `px`, the same picture takes 113 characters. The shadows need theirs: with `-124+0,-124+44,0+22,124+0,124+44` (100 characters), only blue is left.
- body is not closed. With `</body>` added, the same picture takes 114 characters.
- The last `>` is needed. Without it (106 characters), the tag is never finished, and the page stays white.

## If you try it at home

In my Chrome (version 159 when this was written), the blue is `#328fc0`, and the one of the target is `#328fc1`. This single level can't be seen. Apart from that, 760 pixels differ from the target, all on the edges of the bars.

- 160 are on the left and right edges of the four outer bars, which are 0.22px too close to the center.
- 600 are on the top and bottom edges of the three lower bars. The middle one is 0.46px too high, the two others 0.92px.

With `124px`, `22px` and `44px`, none of these 760 pixels is left. The animation ends with the bars where the target has them.

The picture depends on the default font, because of `ex`. With a default size of 20px instead of 16px, 6ex is 53.85px, and 5,644 pixels change. With 16px Arial on html, it is 49.78px, and 3,628 pixels change. With `22px` and `44px`, neither changes the picture.

The page must have no doctype. With one, the margins without a unit are ignored, body is 0px high, and only blue is left: 10,382 pixels change. Adding `px` is not enough, because body still has no height. With `height:20px` as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

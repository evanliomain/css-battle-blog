---
title: "Only the last third shows: a disc between four bars in 129 characters"
ref: 2024-12-24
permalink: /2024/12/24/only-the-last-third-shows/
description: "How an empty body tag, a border of one dot and five shadows draw the disc and the four bars of the December 24, 2024 CSS Battle target."
target: /assets/targets/2024-12-24.png
target_url: https://cssbattle.dev/play/S1Uax33qklHMkAScUYty
colors: ["#6d62ba", "#a1e6e4"]
player: scss
chars: 129
score: 716.98
match: 100
code: |
  <body text=A1E6E4 bgColor=6D62BA style=margin:105+155;box-shadow:0+0+0+32q#6D62BA,0-64q,64q+0,-64q+0,0+64q;border-top:dotted+96q>
---

The December 24 target shows a light turquoise disc on a purple background, with a bar on each of its four sides. Anton Potikha draws all of it with one empty body tag, and no `<style>`. The disc is the top border of body, a single round dot. The bars are four copies of body, made with shadows. These copies are squares, and only a third of each one can be seen: body hides a third, and a purple shadow hides another.

Use **Teaching colors** to see the purple shadow, which can't be told from the canvas.

{% include animations/2024-12-24.html lang=page.lang %}

## The code, spaced out

```css
<body
  text=A1E6E4                  /* turquoise: the dot and four shadows */
  bgColor=6D62BA               /* purple: goes to the whole canvas */
  style=
    margin:105+155;            /* body: 90 × 90px, in the center */
    box-shadow:
      0+0+0+32q#6D62BA,        /* on top: 30.24px larger on each side */
      0-64q,                   /* up, 60.47px */
      64q+0,                   /* to the right */
      -64q+0,                  /* to the left */
      0+64q;                   /* down */
    border-top:dotted+96q      /* 90px thick: the disc */
>
```

This version is only for reading. In the real code, the value of `style` has no space and no line break.

## How it works

### 1. A square in the center

`text` and `bgColor` are old HTML attributes. They set the text color and the background of body, and they don't need a `#`.

The value of `style` has no quotes, so a space would end it. The code uses `+` signs instead. A sign starts a new number: `105+155` is read as 105, then +155.

The page has no doctype, so it is in quirks mode, where these two margins are read as pixels:

- width: 400 − 2 × 155 = 90px;
- height: 300 − 2 × 105 = 90px, because an empty body fills the height of the window there, minus its margins.

html has no background, so the one of body goes to the whole canvas. The square itself paints nothing: you see the canvas in it.

### 2. A border of one dot

`96q` is 96 quarters of a millimeter, 90.71px. Chrome rounds a border down to a whole pixel, and I measure 90px. The top border is then as thick as body is wide, and it takes all of its height.

In a dotted border, a dot is as wide as the border. Here there is room for one: a disc of 90px, right in the center of the canvas. It has no color of its own, so it takes the one of the text.

### 3. Four copies

A shadow with no blur is a copy of its box. It is a full square, even if the box is empty. `64q` is 60.47px, and each of the last four shadows moves by that much: up, right, left, down. They have no color either, so they are turquoise too.

The copies are 90px long, but they only move by 60.47px. The rest, 29.53px, is still under body, and a shadow is never painted under its own box. So this first third is missing, and the corners around the dot stay purple.

### 4. A fifth shadow, in purple

What is left of each copy is 90 × 60.47px, and it touches body. The target has bars of 90 × 30px, 30px away from it.

The first shadow, `0+0+0+32q#6D62BA`, doesn't move and has no blur. Its fourth length makes it larger, by 32q = 30.24px on each side. It is a square of 150.47px, with a hole where body is: a frame around the dot, in the color of the canvas.

The first shadow of a list is painted on top of the others. So this frame covers the second third of the four copies at once.

### 5. Three thirds

Here is the copy that goes up, from bottom to top:

| part | y | height | |
| --- | --- | --- | --- |
| first third | 105 to 134.53 | 29.53px | under body, not painted |
| second third | 74.76 to 105 | 30.24px | under the purple shadow |
| last third | 44.53 to 74.76 | 30.24px | visible: the bar |

With a yellow shadow in place of the purple one, I see the frame. It covers a part of each copy, and nothing inside body.

### 6. Against the target

| | render | target |
| --- | --- | --- |
| disc, x | 155 to 245 | 155 to 245 |
| disc, y | 105 to 195 | 105 to 195 |
| lying bars, x | 155 to 245 | 155 to 245 |
| lying bars, y | 44.53 to 74.76, 225.24 to 255.47 | 45 to 75, 225 to 255 |
| standing bars, x | 94.53 to 124.76, 275.24 to 305.47 | 95 to 125, 275 to 305 |
| standing bars, y | 105 to 195 | 105 to 195 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One purple shadow trims four copies. Without it (112 characters), four blocks of 90 × 60.47px touch the box of the dot, and 11,404 pixels change.
- It has to come first. At the end of the list (129 characters too), it is under the four copies, and 11,160 pixels change.
- A purple outline can trim them too. With `outline:solid+32q#6D62BA` in place of the first shadow, the code takes 137 characters, and 604 pixels change, by 31 levels out of 255 at most.
- The third `0` is the blur. Without it (127 characters), 32q becomes the blur: the shadow is no longer larger than body, and 16,136 pixels change.
- `text` gives its color to five shapes. With `#A1E6E4` on the border and on the four shadows instead, the same picture takes 152 characters. With `color:#A1E6E4` in `style`, it takes 131.
- `bgColor` is shorter than a background in `style`. With `background:#6D62BA` there, the same picture takes 133 characters.
- The two attributes do without a `#`. With both, the same picture takes 131 characters. The shadow keeps its own: with `32q+6D62BA` (129 characters too), the whole list is ignored, the four bars are gone, and 11,404 pixels change.
- No quotes around `style`. With quotes, and spaces in place of the `+` signs, the same picture takes 131 characters.
- With a space in `105 155` and no quotes (129 characters too), `style` stops at `margin:105`. Only purple is left, and 17,905 pixels change.
- There is no `<style>` tag. With everything in a `&>*` rule, which matches body, and nothing closed at the end, the same picture takes 132 characters.
- `96q` is one character shorter than `90px`, for the same picture. With `95q`, the dot is 89px wide and 492 pixels change. With `97q`, it is 91px wide and 1,042 pixels change.
- `32q` and `64q` are each one character shorter than `30px` and `60px`. With the pixels in the five shadows, the code takes 134 characters, and 964 pixels change, by 62 levels at most.
- `dotted` makes the disc. With `solid` (128 characters), it is a square, and 1,929 pixels change.
- A `+` can start a number, not a word. With `96q+dotted` (129 characters too), the border is refused, the disc is gone, and 6,501 pixels change.
- The margins have no unit. With `px`, the same picture takes 133 characters.
- The last `>` is needed. Without it (128 characters), the tag is never finished, and the page stays white.

## If you try it at home

In my Chrome (version 159 when this was written), 1,295 pixels differ from the target.

- 720 are on the long edges of the bars. The shadows don't fall on whole pixels, and Chrome mixes turquoise and purple there. The outer edges are 0.47px off, by 62 levels out of 255. The inner ones are 0.24px off, by 31 levels.
- 244 are on the outer edge of the purple shadow, over the canvas. They are one level away, which can't be seen.
- 331 are on the edge of the disc, less than 1px from the circle.

With `30px` and `60px` in the shadows, only the 331 pixels of the disc are left. The animation ends with the bars where the target has them.

The default font changes nothing. With a 20px font or a 40px monospace font on html, I get the same picture.

The page must have no doctype. With one, the margins without a unit are ignored: body is 384px wide, its border has three dots, and 35,261 pixels change. Here, adding `px` is enough. body no longer fills the window, but its border alone makes it 90px high, and I get the same picture. The CSS Battle judge gives the official code a 100% match.

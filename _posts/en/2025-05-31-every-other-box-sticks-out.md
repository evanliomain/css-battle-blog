---
title: "Every other box sticks out: eight sun rays in 123 characters"
ref: 2025-05-31
permalink: /2025/05/31/every-other-box-sticks-out/
description: "How four nested boxes, one side border and one rotation that adds up draw the eight bars of the May 31, 2025 CSS Battle target."
target: /assets/targets/2025-05-31.png
target_url: https://cssbattle.dev/play/qYahKhYlWzf3SQ8cUIrB
colors: ["#f3ac3d", "#282828"]
player: jrojko
chars: 123
score: 723.86
match: 100
code: |
  <dl><p><style>*{border-inline:5ch solid#282828;height:20}&{background:#F3AC3D;margin:35%30%;*{rotate:45deg}>*,p{margin:0-80
---

The May 31 target shows eight small dark bars on an orange background. They stand in a ring around an empty center, like the rays of a sun. The four slanted bars are farther from the center than the four others. Juraj Rojko draws them with four boxes, one inside the other. Each box has a border on its left and on its right, so it makes two bars. Each box is also turned by 45° more than its parent, and every other box is longer.

Use **Teaching colors** to see which box makes which pair of bars.

{% include animations/2025-05-31.html lang=page.lang %}

## The code, spaced out

```css
<dl><p>                               /* html > body > dl > p */
<style>
* {                                   /* the four boxes */
  border-inline: 5ch solid#282828;    /* 40px on the left and on the right */
  height: 20                          /* 20px */
}
& {                                   /* html */
  background: #F3AC3D;                /* goes to the whole canvas */
  margin: 35%30%;                     /* 140px and 120px: 160px are left */
  * {                                 /* body, dl and p, not html */
    rotate: 45deg                     /* on top of the turn of the parent */
  }
  > *, p {                            /* body and p, not dl */
    margin: 0-80                      /* 0 and -80px: 240px instead of 80 */
```

## How it works

### 1. Four boxes, two bars each

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so four boxes are left, one inside the other: html, body, dl and p.

`*` gives them all the same rule. `border-inline` is the left border and the right border. `5ch` is five times the width of a 0: 40px in my Chrome. The height is 20px. So each box paints a 40 × 20px bar at each end, and nothing in between.

### 2. html is centered by its margins

Margins in % are a share of the width, even at the top. `35%` of 400px is 140px, and `30%` is 120px. html is 400 − 2 × 120 = 160px wide, borders included, and it goes from y = 140 to y = 160. Its center is the center of the canvas, (200, 150).

Its two borders leave 160 − 2 × 40 = 80px between them.

### 3. One box in two is longer

Inside `&{…}`, `>*` matches the child of html, which is body. `p` matches p. Both get a margin of -80px on each side, so they are 160px wider than the room they have. dl is not in the list: it takes the room it has.

| | room in the parent | side margins | width |
| --- | --- | --- | --- |
| html | 400px | 120px | 160px |
| body | 80px | -80px | 240px |
| dl | 160px | 0 | 160px |
| p | 80px | -80px | 240px |

The margins are the same on both sides, so each box stays centered on its parent. All four have the same center.

The browser gives dl a margin of 16px at the top and at the bottom. It does not move dl here: the page has no doctype, so it is in quirks mode. I checked with `margin:0` on dl, and no pixel changes.

### 4. The rotations add up

`*{rotate:45deg}` is inside `&{…}`, so it only matches what is inside html. html does not turn. The three others turn by 45° around their center, and each one takes its content along:

| | its own turn | total | bars |
| --- | --- | --- | --- |
| html | 0 | 0° | left and right |
| body | 45° | 45° | top left and bottom right |
| dl | 45° | 90° | top and bottom |
| p | 45° | 135° | top right and bottom left |

I checked each pair by giving each box its own border color.

### 5. Two distances from the center

The lengths and the angles alternate together. The 160px boxes are the horizontal one and the vertical one. Their bars go from 40px to 80px from the center. The 240px boxes are the slanted ones. Their bars go from 80px to 120px.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| left bar | 120 to 160 | 140 to 160 |
| right bar | 240 to 280 | 140 to 160 |
| top bar | 190 to 210 | 70 to 110 |
| bottom bar | 190 to 210 | 190 to 230 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `<dl><p>` adds two boxes in 7 characters. html and body are already there, and make the four other bars.
- `*{rotate:45deg}` is a rule of its own, inside `&`. With `rotate:45deg` in the first `*` rule (121 characters), html turns too. The long boxes become the horizontal one and the vertical one, and 13,464 pixels change.
- `>*,p` skips dl. With the -80px on every box inside html, `*{rotate:45deg;margin:0-80` (118 characters), dl is 320px long and p is 400px long. 6,376 pixels change.
- Without p in the list (121 characters), p is only 80px long: its two borders touch, and make a bar through the center. 3,571 pixels change.
- `>*,p` is two characters shorter than `body,p`. With `body,p`, the same picture takes 125 characters.
- The rules are nested. With `& *{` and `&>*,p{` written after the rule of html, the same picture takes 126 characters.
- `&` is html. With `html{`, the same picture takes 126 characters.
- `border-inline` is one declaration for two sides. With `border:solid#282828;border-width:0 40`, the same picture takes 130 characters.
- `5ch` is one character shorter than `40px`. With `40px`, the same picture takes 124 characters. Without a unit, `40` is not valid in `border-inline`: there is no border left, and the canvas is empty.
- `35%30%` needs no space after the `%`. With `140 120`, or with a space after the first `%`, the same picture takes 124 characters.
- `0-80` is two values: the minus sign starts the second one. With a space, the same picture takes 124 characters.
- No space before the `#` of the border. With one, the same picture takes 124 characters.
- The height and the -80 have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 127 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 133 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the background is `#f3ac3d`, as in the code. On the target, it is `#f3ac3c`: one level of blue less. With `#F3AC3C` in the code, 663 pixels still differ from the target. All of them are on the edges of the slanted bars, less than 1px away from the ideal edge. The four straight bars are identical.

The page must have no doctype. With one, the height and the -80 without a unit are ignored: only the two bars of html are left, 16px high, and 5,496 pixels change. Adding `px` is not enough: the margin of dl then pushes body, dl and p down by 16px, and 6,352 pixels change. With `margin:0` on dl too, I get the same picture again. The CSS Battle judge gives the official code a 100% match.

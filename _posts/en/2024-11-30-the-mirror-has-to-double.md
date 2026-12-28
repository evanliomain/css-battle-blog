---
title: "The mirror has to double: a barred V in 183 characters"
ref: 2024-11-30
permalink: /2024/11/30/the-mirror-has-to-double/
description: "How three nested boxes share the same two borders and the same slant to draw the barred V of the November 30, 2024 CSS Battle target."
target: /assets/targets/2024-11-30.png
target_url: https://cssbattle.dev/play/URYVfCYRUiY8WCqdtZt3
colors: ["#f5ebd3", "#8f3f4a", "#d96c7b"]
player: h_blierzt
chars: 183
score: 669.92
match: 100
code: |
  <p><stylE>*{*{*{scale:9e6.35;margin:-75 0}background:#C923;scale:-2 1;margin:-65 70.9-65-50;color:8F3F4A}border-block:solid 69q;color:D96C7B;margin:80 149 80 209;transform:skew(-20deg
---

The November 30 target shows a large V on a cream background. Its left arm is burgundy, its right arm is pink, and a burgundy bar crosses the whole canvas. H_Bliertz gives the same two borders and the same slant to html, body and an empty p. html is the pink arm. body is the burgundy one: a scale of -2 makes it lean exactly the other way. p is the bar, stretched millions of times.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2024-11-30.html lang=page.lang %}

## The code, spaced out

```css
<p>                               /* body > p, empty: the bar */
<stylE>
* {                               /* html, body and p */
  * {                             /* body and p */
    * {                           /* p only */
      scale: 9e6 .35;             /* 9,000,000 across, 0.35 down */
      margin: -75 0               /* 130px high, from y = 70 to y = 200 */
    }
    background: #C923;            /* see-through, goes to the whole canvas */
    scale: -2 1;                  /* body: twice as wide, and flipped */
    margin: -65 70.9 -65 -50;     /* body: 21.1 × 140px */
    color: 8F3F4A                 /* burgundy borders */
  }
  border-block: solid 69q;        /* top and bottom, 65px each */
  color: D96C7B;                  /* html: pink borders */
  margin: 80 149 80 209;          /* html: 42 × 140px */
  transform: skew(-20deg          /* the three boxes lean */
```

The capital E of `<stylE>` changes nothing: the name of a tag can be written in either case.

## How it works

### 1. The nested rules have to win

The browser adds html, head and body. The `<stylE>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

The first `*` matches the three boxes, the second one matches body and p, and the third one matches p only. The three rules weigh the same. So when two of them set the same thing, the order decides.

Here, the shared declarations are written after the nested rules. Up to Chrome 129, the browser moved them before the nested rules, so the nested ones won. [Since Chrome 130](https://web.dev/blog/css-nesting-cssnesteddeclarations), they stay in place, and they win over the nested ones. The target only comes out with the first reading, so it is the one I explain here.

### 2. Two borders and a gap

The page has no doctype, so it is in quirks mode: a margin without a unit is in pixels, and html and body fill the height they are given.

html is 400 − 209 − 149 = 42px wide, and 300 − 80 − 80 = 140px high. `border-block` only draws the top border and the bottom border. `69q` is 65.2px, and my Chrome paints 65px. There are 140 − 2 × 65 = 10px left between the two: this is the thin gap of the target, from y = 145 to y = 155.

The border has no color of its own, so it takes the one of `color`: pink on html, burgundy on body and p.

Here are the three boxes, before any transform:

| | x | y | size |
| --- | --- | --- | --- |
| html | 209 to 251 | 80 to 220 | 42 × 140px |
| body | 159 to 180.1 | 80 to 220 | 21.1 × 140px |
| p | 159 to 180.1 | 70 to 200 | 21.1 × 130px |

body starts 50px to the left of html, and its -65px margins put it at the same height. The two gaps are level.

### 3. html leans

`skew(-20deg)` slides each row sideways, around the center of the box. The tangent of 20° is 0.364: for each pixel further down, the row goes 0.364px to the left. html is the right arm of the V.

### 4. body leans the other way

All three boxes have the same `skew`, and a transform also applies to what is inside the box. So body leans with html, then leans again on its own. Without its `scale`, it would lean twice as much as html, on the same side.

`scale` comes on top of the `skew` of the same box. It flips the slide of body, but not the one of html. For each pixel further down:

| scale of body | its own slide | the slide of html | total |
| --- | --- | --- | --- |
| `1 1` | -0.364 | -0.364 | -0.728 |
| `-1 1` | 0.364 | -0.364 | 0 |
| `-2 1` | 0.728 | -0.364 | 0.364 |

With -1, a plain mirror, body is upright. It takes -2 to get the exact opposite of html. I checked the three cases by rendering them.

The -2 also doubles the width. This is why body is only 42 − 70.9 + 50 = 21.1px wide: once doubled, it is 42.2px, almost the same as html.

body is painted over html. At the bottom of the V, the burgundy arm passes over the pink one.

### 5. A slice of p

p is empty, so its two borders touch: it is a burgundy block of 130px. `9e6.35` holds two numbers. The exponent of `9e6` can't have decimals, so the dot starts a second number, `.35`. In my Chrome, the computed value is `9e+06 0.35`.

Down, p shrinks to 130 × 0.35 = 45.5px, around y = 135. But the bar of the target is only 20px high. The slant makes the difference.

Across, p is stretched 9,000,000 times, and twice more by body. The 400px of the canvas show less than a ten-thousandth of a pixel of it: an upright line through its center. As p leans, this line only stays inside it for a while. It goes in by one side and out by the other, 21.1 / 0.364 = 58px further down. And 58 × 0.35 = 20.3px.

So the bar goes from y = 124.9 to y = 145.1, and its edges are level. It covers the bottom of the two upper pieces of the V, and stops where the gap starts. If p does not lean, the bar goes from y = 112 to y = 158.

### 6. A see-through cream

`#C923` is the yellow `#cc9922` at 20%. html has no background, so the one of body goes to the whole canvas. Over the white of the page, it gives `#f5ebd3`. The one of p is under its borders.

### 7. On the target

| | x at the top | x at the bottom | y |
| --- | --- | --- | --- |
| burgundy arm | 123.1 to 165.6 | 174.0 to 216.6 | 80 to 220 |
| pink arm | 233.9 to 276.4 | up to 225.5 | 80 to 220 |
| bar | 0 to 400 | 0 to 400 | 125 to 145 |
| gap | | | 145 to 155 |

I measured the slanted edges from their blended pixels. They all move by 0.364px for each pixel down, the tangent of 20°.

## Golf notes

My Chrome does not render the official code like the target (see the end). So I compare with a repaired version: the nested rules are at the end, and p is painted with a background in place of its two borders. The boxes are the same. Each variant is repaired in the same way, and its length is the one it has in the order of the official code. "The same picture" means that no pixel changes.

- `transform`, `border-block` and `color` are shared by three boxes. With the three rules written one after the other, `*{`, `* *{` and `* * *{`, the same picture takes 190 characters.
- The nested rules come first, so `skew(` can stay open at the very end. With the nested rules last, the same picture takes 184 characters.
- With `scale:-1 1` (183 characters too), body is upright and half as wide, and 3,784 pixels change. Without the `scale` of body (172 characters), it leans like html, only more, and 6,789 pixels change.
- The `1` of `-2 1` is needed. With `scale:-2` (181 characters), body also doubles in height and turns upside down, and 33,784 pixels change.
- Without the `skew` (161 characters), the two arms are upright and the bar is 45px high. 15,414 pixels change.
- `9e6.35` needs no space. With one, the same picture takes 184 characters. `9e3.35` gives the same picture in 183 characters. With `9e2.35`, the bar is slightly tilted, and 730 pixels change.
- Without the `scale` of p (170 characters), p takes the `-2 1` of body. It is a wide slanted block across the V, and 14,932 pixels change.
- Without the margin of p (170 characters), p takes the margins of body and is only 0.2px wide. The bar is one pixel high, and 7,583 pixels change.
- `<p>` brings the whole bar for 3 characters. Without it (180 characters), 7,527 pixels change.
- The colors are in `color`, where quirks mode accepts a hex color without its `#`. With the two `#`, the same picture takes 185 characters. With the pink in the border, `solid 69q#D96C7B`, and `border-color:8F3F4A` for body and p, it takes 184.
- `#C923` is two characters shorter than `#F3EAD2`, the exact cream of the target. With it (185 characters), the canvas changes by 2 levels out of 255 at most.
- `69q` is one character shorter than `65px`, for the same picture. With `68q`, the borders are 64px, and 2,488 pixels change. With `70q`, they are 66px, and 2,514 pixels change.
- `70.9-65-50` needs no space: a minus sign starts a new number. With the two spaces, the same picture takes 185 characters.
- The margins have no unit. With `px`, the same picture takes 203 characters: nine units, and the two spaces are needed again.
- `skew` with one value only slides the rows sideways, like `skewX`. With `skewX`, the same picture takes 184 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 193 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the official code only draws one pink piece, on the right. 18,614 pixels differ from the target by more than 2 levels. There are two reasons.

The first one is the order of the rules. The last `margin` wins for the three boxes, and so does the pink. html is then 710px high, and only its top border is in sight. With the nested rules at the end, the V is back, with its two colors.

The second one is the bar. My Chrome doesn't paint the borders of p at this scale, and I don't know why. Only its see-through background is left, a slightly darker cream stripe, and 8,854 pixels still differ. With `200 .35` in place of `9e6.35`, in a freshly opened Chrome, the burgundy bar is back, tilted by one pixel.

In the repaired version, 454 pixels differ by more than 2 levels. All of them are less than 1px away from the slanted edges. The cream is `#f5ebd3`, and `#f3ead2` on the target.

p makes the page millions of pixels wide: my Chrome gives it a scroll width of 33,554,432px. My renders hide the scroll bars. If yours shows one that takes 15px in height, html is only 130px high, and the gap closes.

The page must have no doctype. With one, the margins without a unit and the colors without a `#` are ignored, and 101,571 pixels change in the repaired version. With `px` and the two `#`, the gap is still missing, and 2,513 pixels change. It also takes a height of 10px on html and body to get the same picture. The CSS Battle judge gives the official code a 100% match.

---
title: "One background, three colors: a green creature in 169 characters"
ref: 2025-07-20
permalink: /2025/07/20/one-background-three-colors/
description: "How body, two empty p and two empty images, all colored by one variable, draw the green creature of the July 20, 2025 CSS Battle target."
target: /assets/targets/2025-07-20.png
target_url: https://cssbattle.dev/play/ac2SNqo7qJxHBNMsyUA3
colors: ["#fade8b", "#48bf7d", "#ffffff"]
player: levito
chars: 169
score: 679.9
match: 100
code: |
  <p><p><img><img><style>*{background:var(--b,#FADE8B);*{--b:#48BF7D;margin:85 150;padding:20;border-radius:1in;*{margin:70-40-150;*{--b:#FFF;margin:-88-318 0 170;zoom:.37
---

The July 20 target shows a small green creature on a pale yellow background: a dome with two white eyes, on two rounded rolls of the same width. Veit Lehmann draws the dome with body, each roll with an empty p, and each eye with an empty image. The background is written only once: a variable gives it its color, depending on the level. A negative margin makes the second p climb over the first one.

Use **Teaching colors** to tell the boxes apart, and **Wide view** to see where the second p would be without its climb.

{% include animations/2025-07-20.html lang=page.lang %}

## The code, spaced out

```css
<p>                               /* the lower roll */
<p><img><img>                     /* the upper roll, with the two eyes inside */
<style>
* {                               /* html and everything below */
  background: var(--b,#FADE8B);   /* yellow when there is no --b */
  * {                             /* body and everything below */
    --b: #48BF7D;                 /* green */
    margin: 85 150;               /* body: 100 × 130px */
    padding: 20;
    border-radius: 1in;           /* 96px, reduced to fit each box */
    * {                           /* the two p and everything below */
      margin: 70 -40 -150;        /* 140px wide, and the second p climbs */
      * {                         /* the two img */
        --b: #FFF;                /* white */
        margin: -88 -318 0 170;
        zoom: .37                 /* for the padding and the margins */
```

## How it works

### 1. One more level at each `*`

The browser adds html, head and body. The second `<p>` closes the first one, so the two p are side by side in body. The two img and the `<style>` tag end up inside the second p. head and style are not displayed.

A `*` inside another `*` matches everything that has at least one parent. So each level of nesting drops the outermost boxes:

| rule | boxes it styles |
| --- | --- |
| `*` | html, body, p, img |
| `* *` | body, p, img |
| `* * *` | p, img |
| `* * * *` | img |

When two of these rules set the same property, the deepest one wins, because it comes last. What it does not set stays: the img keep the padding and the radius written for body.

| | x | y | size |
| --- | --- | --- | --- |
| body | 150 to 250 | 85 to 215 | 100 × 130px |
| first p | 130 to 270 | 175 to 215 | 140 × 40px |
| second p | 130 to 270 | 135 to 175 | 140 × 40px |
| first img | 212.9 to 227.7 | 122.4 to 137.2 | 14.8 × 14.8px |
| second img | 172.9 to 187.7 | 122.4 to 137.2 | 14.8 × 14.8px |

### 2. One background, three colors

`background:var(--b,#FADE8B)` means: take the color in `--b`, or the yellow if there is none.

- html has no `--b`. It takes the yellow, and its background goes to the whole canvas.
- body and the two p have `--b:#48BF7D`. They are green.
- The two img have `--b:#FFF`. They are white.

A variable goes down to the children, never up to the parent. So the green of body does not reach html.

### 3. body makes the dome

150px on each side leave 400 − 2 × 150 = 100px. For the height, the page has no doctype, so it is in quirks mode. There, body fills the height of the window, minus its margins: 300 − 2 × 85 = 130px.

`1in` is 96px. Two corners of 96px side by side would need 192px, and body is only 100px wide. The browser reduces the radius to 50px, and the top of body is a half circle. The bottom is round too, but the first p hides it.

### 4. Two empty p make the rolls

The padding of body leaves 60px for the p. Their side margins of -40px widen them to 60 + 2 × 40 = 140px, the padding included. They have no height of their own: their padding makes 20 + 20 = 40px. The radius is reduced to 20px, so each p is a pill.

The first p starts 70px below the padding of body: 85 + 20 + 70 = 175. It ends at y = 215.

The second p comes after it in the code, but it is drawn above. Two margins that touch make only one, and when one of them is negative, they add up: 70 − 150 = -80px. The second p starts at 215 − 80 = 135 and ends at y = 175, right where the first one starts.

### 5. Two empty images make the eyes

An img with no source is empty here: 0 × 0px, plus its padding. Without the zoom, that makes discs 40px wide, and the first one is at x = 320 and y = 67, outside the dome.

The images follow each other on the same line. Each one takes 170 + 40 − 318 = -108px with its margins. The total is negative, so the second image does not land on the right of the first one, but 108px to its left.

`zoom:.37` multiplies all of this by 0.37, margins included:

- the discs go down to 40 × 0.37 = 14.8px;
- the first one starts 170 × 0.37 = 62.9px after the left side of the content of p, at x = 212.9;
- the second one starts 108 × 0.37 = 39.96px to its left;
- the top margin becomes -88 × 0.37 = -32.56px. It lifts the eyes over the edge of the roll, onto the dome.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| dome | 150 to 250 | 85 to 135 | 100 × 50px |
| upper roll | 130 to 270 | 135 to 175 | 140 × 40px |
| lower roll | 130 to 270 | 175 to 215 | 140 × 40px |
| left eye | 173 to 188 | 122 to 137 | 15 × 15px |
| right eye | 213 to 228 | 122 to 137 | 15 × 15px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The variable avoids writing `background` three times. With `background:#FADE8B`, `background:#48BF7D` and `background:#FFF`, the same picture takes 174 characters.
- The rules are nested. With the four rules written side by side, `*{`, `* *{`, `p{` and `img{`, the same picture takes 173 characters.
- `zoom:.37` lets the img reuse the padding of 20px. With `margin:-33-118 0 63;padding:7.4` and no zoom, the same picture takes 171 characters.
- Without the zoom (160 characters), the discs stay 40px wide, one on the edge of the dome and one outside. 3,019 pixels change.
- The -150px carry the whole climb. With `margin:70-40` (165 characters), the second p starts at y = 285, body stretches down to follow it, and 10,712 pixels change.
- The -318px separate the eyes. With `margin:-88 0 0 170` (167 characters), the two img land on the same spot. Only the right eye is left, and 243 pixels change.
- One radius does for every box. `1in` is one character shorter than `50px`, which gives the same picture in 170 characters. Without a radius (151 characters), everything is square, and 2,188 pixels change.
- The two `<p>` are not closed. With `</p>` after the first one, the same picture takes 173 characters.
- A minus sign is enough to separate two numbers. With spaces in `70 -40 -150` and `-88 -318`, the same picture takes 172 characters.
- The margins and the padding have no unit: quirks mode reads them as pixels. With `px`, those spaces are needed again, and the same picture takes 190 characters.
- Nothing is closed at the end. With `}}}}</style>` added, the same picture takes 181 characters.

## If you try it at home

The target is a JPEG image, so its colors are slightly off in many places. To compare, I give each pixel to the closest of the three colors. In my Chrome (version 159 when this was written), 116 pixels then differ from the target: 88 along the edges of the green shapes and 28 around the eyes. All of them are less than 0.7px away from an edge.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, only a green strip is left at the top, and 21,509 pixels change. Adding `px` is not enough: body no longer fills the height, the second p gets higher, and 3,211 pixels change. The CSS Battle judge gives the official code a 100% match.

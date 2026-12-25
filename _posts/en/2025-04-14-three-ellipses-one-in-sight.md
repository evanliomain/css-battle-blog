---
title: "Three ellipses, one in sight: a typing bubble in 127 characters"
ref: 2025-04-14
permalink: /2025/04/14/three-ellipses-one-in-sight/
description: "How one radial gradient, shared by html, body and an h1, draws the speech bubble and its tail in the April 14, 2025 CSS Battle target."
target: /assets/targets/2025-04-14.png
target_url: https://cssbattle.dev/play/xXDaiGvFSCsm5mnGYLZj
colors: ["#330", "#469dba"]
player: beo
chars: 127
score: 719.23
match: 100
code: |
  <h1> <style>*{+*{margin:135 115;*{margin:8 0-45-25}border-top:dotted+32q#330}background:radial-gradient(7%19q,#469DBA,17ex,#330
---

The April 14 target shows a speech bubble, the kind that says someone is typing. On a very dark olive background, there is a large turquoise-blue ellipse with a small square tail at the bottom left, and three dark dots in a row in the middle. Beo gives the same radial gradient to html, body and an h1. On html, it draws the big ellipse. On the two others, the ellipse is larger than the box, so all that shows is flat blue: the h1 makes the tail. The dots are the top border of body.

Use **Teaching colors** to tell the three boxes apart, and **Wide view** to see the ellipses that don't fit in their box.

{% include animations/2025-04-14.html lang=page.lang %}

## The code, spaced out

```css
<h1>&nbsp;                       /* one invisible line of text */
<style>
* {                              /* html, body and h1 */
  + * {                          /* body, which follows head */
    margin: 135 115;             /* 170px wide */
    * {                          /* h1 */
      margin: 8 0-45-25          /* sticks out by 25px on the left */
    }
    border-top: dotted+32q#330   /* body: three dots of 30px */
  }
  background: radial-gradient(
    7%19q,                       /* radii; html: 28 and 18px */
    #469DBA,
    17ex,                        /* a hint; html: 122px in my Chrome */
    #330
```

## How it works

### 1. Three boxes

The browser adds html, head and body. The no-break space and the `<style>` tag end up inside the h1. head and style are not displayed, so three boxes are left: html, body and h1.

The rules are nested:

- `*` matches every element. All three boxes get the gradient.
- `+*` inside it means `* + *`, an element right after another one. body follows head, and it is the only one. It gets the margin `135 115` and the top border.
- The last `*` matches what is inside body, so the h1 (and style, which is not displayed). It gets the margin `8 0-45-25`.

The border comes after the inner rule in the code, but it still belongs to `+*`. The h1 has no border.

In my Chrome, the boxes are here:

| | x | y | size |
| --- | --- | --- | --- |
| html | 0 to 400 | 0 to 300 | 400 × 300px |
| body | 115 to 285 | 135 to 210 | 170 × 75px |
| h1 | 90 to 285 | 173 to 210 | 195 × 37px |

### 2. A small ellipse

`7%19q` gives the two radii of the ellipse. The first one is 7% of the width of the box: 28px on html. The second one is 19q, which is 17.95px. The center is the center of the box, so (200, 150) on html.

With only two colors, `radial-gradient(7%19q,#469DBA,#330` draws a small blurry spot: blue in the center, dark olive 28px further.

### 3. A hint far past the end

There is no color next to `17ex`. It is not a color stop, it is a hint: the place where the blend between the two colors is half done. `ex` is the height of a lowercase x. On html, in my Chrome, `17ex` is 122.05px.

The last color has no position. It would go at the end of the ellipse, 28px from the center. But a color stop can't come before a hint that is written earlier, so it moves out to 122.05px too. The hint and the stop are now in the same place, and there is no room left for a blend. Everything before is blue, everything after is `#330`, with a sharp edge between the two.

The big ellipse keeps the proportions of the small one: 122.05 × 17.95 / 28 = 78.2px. In my render, I measure 122 and 78.2px. On the target, the radii are 125 and 80px.

### 4. Two ellipses that don't fit

`7%` and `17ex` depend on the box, so the ellipse is not the same everywhere:

| | 7% of the width | 17ex | final radii | half of the box |
| --- | --- | --- | --- | --- |
| html | 28px | 122.05px | 122 × 78px | 200 × 150px |
| body | 11.9px | 122.05px | 122 × 184px | 85 × 22.5px |
| h1 | 13.65px | 250.48px | 250 × 329px | 97.5 × 18.5px |

For body, I count the box without its border: 170 × 45px. The h1 has a font of 32px, twice the one of body, so its `17ex` is about twice as long.

On body and on the h1, the edge of the ellipse falls outside the box. Not a single dark pixel is left: both boxes are flat blue. The gradient of body also repeats under its border, so the space between the dots is blue too.

### 5. Three dots

`32q` is 30.24px. A border is rounded down to whole pixels: 30px. The `+` is only the sign of the number.

A dotted border draws dots as wide as it is thick. 170px have room for three dots of 30px, and the browser spreads them evenly: 40px between two dots. They are centered on x = 130, 200 and 270, at y = 150, the center of the big ellipse. They are `#330`, like the canvas, and look like holes.

### 6. The tail

The h1 has a left margin of -25px. It starts at x = 90, 25px before body, and ends at x = 285 with it. The no-break space counts as text: it gives the h1 one line, 37px high in my Chrome. A normal space at the start of a block is dropped, and the h1 would be 0px high.

The h1 has the same blue as the ellipse. All that shows of it on the target is its bottom left corner, between x = 90 and the ellipse, down to y = 210.

body is even more discreet. Behind the dots and around them, its blue is the same as the one of the big ellipse. If I remove the background of body, no pixel changes.

### 7. A page of exactly 300px

The big ellipse is centered in html, so html has to be 300px high. From top to bottom, there is the margin of body (135), its border (30), then the h1 with its top margin (8 + 37). That makes 210px.

At the bottom, the margins of the h1 and of body touch and merge. A negative margin is then subtracted: 135 − 45 = 90px. The total is 300px. The 45 is the 8 + 37 of the h1, taken back.

Without the -45, html is 345px high. The center of the ellipse goes down to y = 172.5, and the dots are no longer in the middle.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| ellipse | 75 to 325 | 70 to 230 | 250 × 160px |
| tail | from 90 | down to 210 | cut by the ellipse |
| dots | 115 to 145, 185 to 215, 255 to 285 | 135 to 165 | 30px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient for the bubble and the tail. Without the backgrounds of body and of the h1, 367 pixels change: the tail is gone.
- The hint makes the sharp edge in five characters, `17ex` and its comma. Without it (122 characters), only the small blurry spot is left, and 28,429 pixels change.
- The usual way to write a sharp edge is `#469DBA 17ex,#330 0`. It gives the same picture in 129 characters. `#469DBA 17ex,#330` gives it too, in 127: there, `17ex` is a color stop.
- `17ex` is one character shorter than `125px`.
- `7%19q` is only there for the proportions. With `19q` alone (125 characters), the shape is a circle, and 16,461 pixels change. `28px 19q` gives the same picture in 130 characters.
- The no-break space is one character. Without it (126 characters), the h1 is 0px high, and 341 pixels change: the tail is gone. Written `&nbsp;`, the same picture takes 132 characters. With `height:37` on the h1 in its place, it takes 136.
- The h1 is there for its tall line. With `<p>` (126 characters), the line is 18px high, the tail stops at y = 191, and 320 pixels change.
- Without the -45, `margin:8 0 0-25` (126 characters), the big ellipse goes down, and 10,640 pixels change. Without the whole rule of the h1 (108 characters), 8,745 pixels change.
- `32q` is one character shorter than `30px`, which gives the same picture.
- The gradient comes last, so its parenthesis can stay open. With the gradient first, the same picture takes 128 characters.
- The rules are nested. Side by side, with `*+*{`, `h1{` and then `*{`, the same picture takes 129 characters.
- The border after the inner rule needs no `;` before it, because a brace comes first. With the border before the inner rule, the same picture takes 128 characters.
- No space after the `%`, before a `-` or before the `#` of the border. Each one would make 128 characters.
- The margins have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 138 characters.
- Nothing is closed at the end. With `)}</style>` added, the same picture takes 137 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the big ellipse is a bit smaller than on the target: 122 × 78px instead of 125 × 80px. If I give each pixel the closer of the two colors, 1,399 pixels differ. 1,350 of them are along the ellipse, and 49 are on the edges of the dots, less than 0.3px away. With `125px` in place of `17ex`, 187 pixels differ.

Because of this smaller ellipse, the bottom right corner of body and of the h1 also shows a little: 26 pixels stick out. The straight edges of the tail are identical to the target. The dark olive is `#333300` in my render and `#343400` on the target, one level apart.

With a doctype, the margins without a unit are ignored, and 44,586 pixels change. With a doctype and `px`, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

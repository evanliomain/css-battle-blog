---
title: "An empty image for the short stick: a big 4 in 134 characters"
ref: 2025-07-31
permalink: /2025/07/31/an-empty-image-for-the-short-stick/
description: "How html, body and an empty image, all reduced to their borders, draw the big yellow 4 of the July 31, 2025 CSS Battle target."
target: /assets/targets/2025-07-31.png
target_url: https://cssbattle.dev/play/s5JJeOyW26MkBy88YSn9
colors: ["#23384c", "#f0cd48"]
player: jrojko
chars: 134
score: 711.53
match: 100
code: |
  <img><style>*{margin:125 110;background:#23384C;border:solid 27q#F0CD48;*{margin:-130 105;border-radius:1in;*{margin:-25-155;height:99
---

The July 31 target shows a big yellow 4 on a night blue background. It has a short stick on the left, a long one on the right, and a bar between them. The top of the left stick is round, and so are both ends of the right one. Juraj Rojko gives the same thick border to html, body and an empty image. None of the three has any room left inside: each one is just its border, and each one draws one stroke of the 4.

Use **Teaching colors** to tell the three boxes apart.

{% include animations/2025-07-31.html lang=page.lang %}

## The code, spaced out

```css
<img>                         /* body > img, with nothing to show */
<style>
* {                           /* html, body and img */
  margin: 125 110;            /* html: 180 × 50px */
  background: #23384C;
  border: solid 27q#F0CD48;   /* 25px in my Chrome */
  * {                         /* body and img */
    margin: -130 105;         /* body: 50 × 260px */
    border-radius: 1in;       /* cut down to 25px */
    * {                       /* img */
      margin: -25-155;        /* up by 25px, left by 155px */
      height: 99              /* 149px with the borders */
```

## How it works

### 1. Three nested rules for three nested boxes

The browser adds html and body around img. The `<style>` tag ends up in body too, but it is not displayed. Three boxes are left, one inside the other: html, body and img.

Each `*` inside another one goes down at least one level:

- the first rule matches html, body and img;
- the second one matches body and img;
- the third one matches img.

The background and the border are written once, for everyone. body and img share the round corners. For the margins, each rule replaces the one before.

| | x | y | size |
| --- | --- | --- | --- |
| html | 110 to 290 | 125 to 175 | 180 × 50px |
| body | 240 to 290 | 20 to 280 | 50 × 260px |
| img | 110 to 160 | 20 to 169 | 50 × 149px |

### 2. A border of 27q is 25px

A `q` is a quarter of a millimeter, or 0.945px. `27q` is 25.51px. Chrome rounds a border down to a whole number of pixels, and I measure 25px. Two borders side by side make 50px, the thickness of every stroke of the 4.

### 3. html makes the bar

On the sides, 400 − 2 × 110 = 180px are left. The page has no doctype, so it is in quirks mode, and html fills the height of the window, minus its margins: 300 − 2 × 125 = 50px.

The top border and the bottom one take all of it. The inside of html is 130px wide and 0px high. The two borders touch, and the bar is solid.

### 4. body makes the long stick

The inside of html starts at x = 135. With a margin of 105px, body starts at x = 135 + 105 = 240. The inside of html is only 130px wide, less than the two margins together. The inside of body can't go below 0, so its left and right borders are all that is left: 50px.

In quirks mode, body fills the height of html too, minus its own margins. They are negative, so they add up: 0 + 2 × 130 = 260px. From y = 150, body goes up to 20 and down to 280.

### 5. The radius stops at 25px

`1in` is 96px. Two corners of 96px don't fit on a side of 50px, so the browser scales them down to 25px each. The top and the bottom of body become half discs. html doesn't get this radius: the bar keeps its square corners.

### 6. img makes the short stick

An `<img>` with no `src` has nothing to show. In my Chrome, its inside is 0px wide, and only its borders are left: 50px wide, like body.

Without a margin, img would start inside the borders of body, at x = 265 and y = 45. `margin:-25-155` moves it up by 25px and left by 155px, to x = 110 and y = 20. That is the left edge of the bar, and the top of the right stick.

The height is 25 + 99 + 25 = 149px. img stops at y = 169, inside the bar, which goes down to 175. Its round bottom end lies on the bar, in the same yellow, so it doesn't show. The square corner at the bottom left of the 4 is the corner of html.

On the target, I measure:

| | x | y | visible size |
| --- | --- | --- | --- |
| left stick, above the bar | 110 to 160 | 20 to 125 | 50 × 105px |
| bar | 110 to 290 | 125 to 175 | 180 × 50px |
| right stick | 240 to 290 | 20 to 280 | 50 × 260px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. The pixel counts leave out the changes of a single level out of 255.

- The rules are nested. Written side by side, with `*{`, `* *{` and `* * *{`, the same picture takes 140 characters.
- The background is in the shared rule. With a `&{background:#23384C}` for html only, the same picture takes 136 characters.
- `<img>` is two characters longer than `<p>`, but it doesn't stretch. With `<p>` (132 characters), the box fills the space that its negative margins open: it is 310px wide, and 17,957 pixels change. Fixing that with `margin:-25 105 0-155` gives the same picture in 138 characters.
- Without `<img>` and its rule, the code takes 102 characters. 5,016 pixels change: the left stick above the bar.
- `27q` is one character shorter than `25px`, which gives the same picture in 135 characters. With `26q`, the border is 24px and 1,995 pixels change. With `28q`, it is 26px and 2,182 pixels change.
- `1in` is one character shorter than `25px`, which gives the same picture in 135 characters. With `24px`, the ends are no longer full half discs, and 310 pixels change.
- The radius is in the second rule. In the first one (134 characters too), the bar gets round corners as well: the bottom left corner of the 4 is lost, and 163 pixels change.
- No space in `-25-155`: the minus sign is enough. With a space, the same picture takes 135 characters.
- The bottom end of img only has to stay inside the bar, so its height can have two digits. With `height:80`, no pixel changes by more than one level. With `height:106`, the round end sticks out under the bar, and 14 pixels change.
- The margins and the height have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 149 characters. The space has to come back too: Chrome rejects `-25px-155px`.
- No space before the `#` of the border. With it, the same picture takes 135 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 145 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 244 pixels differ from the target by more than one level out of 255. All of them are on the three round ends, less than 1px away from the curve. The straight edges are identical. The blue of the target image is `#23384b`, one level away from the one in the code.

The page must have no doctype. With one, the margins and the height without a unit are ignored, and 48,800 pixels change. Adding `px` is not enough: body no longer fills the height and stops at y = 173, and the 5,016 pixels of the right stick below the bar are missing. The CSS Battle judge gives the official code a 100% match.

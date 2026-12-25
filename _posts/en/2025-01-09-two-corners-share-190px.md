---
title: "Two corners share 190px: a branch symbol in 179 characters"
ref: 2025-01-09
permalink: /2025/01/09/two-corners-share-190px/
description: "How two radii that are too big for their box give the exact curve, and an empty variable the two rings, in the January 9, 2025 CSS Battle target."
target: /assets/targets/2025-01-09.png
target_url: https://cssbattle.dev/play/gexpxx48RNHOb5xUuENv
colors: ["#fade8b", "#61a74f"]
player: jrojko
chars: 179
score: 672.63
match: 100
code: |
   <p><p><style>&,p{border:solid 5ch#61A74F}*{margin:15 105 55;background:#FADE8B;border-radius:var(--x,0 7pc)2in;*{margin:-60 0;*{margin:152 120-340-80;padding:20;--x:;+*{margin:70
---

The January 9 target shows the branch symbol of version control tools, in green on a pale yellow background. A vertical stem goes down into a ring, and a quarter of a circle joins this ring to a second one, at the top right. Juraj Rojko draws the stem and the curve with the border of html. Its two bottom corners ask for more room than there is, and the browser cuts both of them down: the big one becomes the curve. The two rings are paragraphs, with the same `border-radius` line.

Use **Teaching colors** to tell html, body and the two paragraphs apart, and **Wide view** to see what goes past the canvas.

{% include animations/2025-01-09.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;                              /* a line of text in body */
<p><p>                              /* the two rings */
<style>
&, p {                              /* html and the two p */
  border: solid 5ch#61A74F          /* 5ch = 40px */
}
* {                                 /* everything */
  margin: 15 105 55;                /* html: 190 × 230px */
  background: #FADE8B;
  border-radius: var(--x,0 7pc)2in; /* three radii, or only one */
  * {                               /* body */
    margin: -60 0;                  /* body goes up */
    * {                             /* the two p */
      margin: 152 120-340-80;
      padding: 20;                  /* a hole of 40px */
      --x:;                         /* the variable is empty */
      + * {                         /* the second p */
        margin: 70
```

## How it works

### 1. Four boxes

The no-break space is text, so the browser opens body for it. The two p follow, and `<style>` ends up in the second one. head and style are not displayed. Four boxes are left: html, body, and one p below the other.

The rules are nested, and each level goes one step further down. The first `*` matches everything. The second one needs a parent: it matches body and what is in it. The third one needs two: it matches the two p. `+*` matches an element that comes right after one of those, so the second p only.

`&`, outside any other rule, is html. So html and the two p have a border, and body has none.

| | x | y | size | margins |
| --- | --- | --- | --- | --- |
| html | 105 to 295 | 15 to 245 | 190 × 230px | `15 105 55` |
| body | 145 to 255 | -5 to 195 | 110 × 200px | `-60 0` |
| first p | 65 to 185 | 165 to 285 | 120 × 120px | `152 120-340-80` |
| second p | 215 to 335 | 15 to 135 | 120 × 120px | `70` |

The page has no doctype, so it is in quirks mode. There, margins and padding can do without a unit, and html fills the height of the window, minus its margins: 300 − 15 − 55 = 230px.

### 2. Two corners for 190px

The border of html is 40px thick. Its left side is the stem. Its bottom and right sides are the curve, and the shape comes from this line:

```css
border-radius: var(--x,0 7pc)2in;
```

On html, nothing sets `--x`, so the browser uses the fallback and reads `0 7pc 2in`. With three values, the first is the top left corner, the second is both the top right and the bottom left, and the third is the bottom right.

`7pc` is 112px and `2in` is 192px. On the bottom side, the two corners ask for 112 + 192 = 304px, and html is only 190px wide. The browser then multiplies all the radii of the box by the same number, so that they fit: 190 / 304 = 0.625.

| corner | asked | given |
| --- | --- | --- |
| top left | 0 | 0 |
| top right | 112px | 70px |
| bottom right | 192px | 120px |
| bottom left | 112px | 70px |

The bottom right corner is the curve of the target: 120px outside, and 120 − 40 = 80px inside, centered on (175, 125). So the `7pc` is not only there for its own corners. It sets the share that the other one gets. With `6pc`, the big corner gets 126.7px, and 880 pixels change.

The top left corner stays square: it is the top of the stem. The two 70px corners do not show, since a ring covers each of them.

### 3. body hides the top side

The frame has a fourth side, and the target has no bar at the top. body takes care of it. The inside of html starts at y = 55. With a top margin of -60px, body starts at y = -5. It is painted after html and has the color of the background, so it covers the bar, from x = 145 to the ring.

body has the same three radii, reduced to fit its own width. Its bottom right corner gets 69.5px. This is enough to stay inside the curve. With square corners on body, it bites into the curve, and 880 pixels change.

### 4. An empty variable for the rings

The two p get the same `border-radius` line, but also `--x:;`. The variable exists, and there is nothing in it. For CSS, that is a value, so the fallback is not used. The browser reads `2in` alone: the same radius for the four corners.

Each p is empty, with 20px of padding and 40px of border on each side: 40 + 20 + 20 + 40 = 120px. `2in` is too big again, and each corner gets half of the side, 60px. The outside is a circle, and the inside has a radius of 60 − 40 = 20px: a ring.

The hole shows the background of the p. It has to be there: without it, the green border of html shows through both holes.

### 5. One margin moves two rings

The first p starts below the line of text, which is 18px high in my Chrome. Its top is at -5 + 18 + 152 = 165. Its left is at 145 − 80 = 65.

The margin of 120px on the right leaves 110 + 80 − 120 = 70px for the box, less than its padding and its border. So its content is 0px wide, and the box keeps its 120px.

Its bottom is at y = 285. Between two boxes that follow each other vertically, a negative margin and a positive one add up: -340 + 70 = -270px. The second p starts at y = 285 − 270 = 15, near the top of the canvas. Its left is at 145 + 70 = 215.

### 6. What the no-break space is for

It does two things. Its line pushes the first p down by 18px. It also separates the top margin of body from the one of the first p.

Without it, these two margins touch and merge: -60 + 152 = 92px. body starts at 55 + 92 = 147, and the first p with it. Both rings are 18px too high, the bar at the top is no longer covered, and 14,245 pixels change. With `padding-top:18` on body in its place, I get the same picture back.

### 7. Against the target

| | render | target |
| --- | --- | --- |
| stem, x | 105 to 145 | 105 to 145 |
| stem, top | 15 | 15 |
| ring at the bottom left, x | 65 to 185 | 65 to 185 |
| ring at the bottom left, y | 165 to 285 | 165 to 285 |
| ring at the top right, x | 215 to 335 | 215 to 335 |
| ring at the top right, y | 15 to 135 | 15 to 135 |
| curve, outer radius | 119.9px | 119.8px |
| curve, inner radius | 80.0px | 79.6px |

The two radii of the curve are averages, measured on the edges of each picture.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code. When I count pixels, I leave out differences of one or two levels out of 255, which cannot be seen.

- The variable saves a second radius. With `border-radius:0 7pc 2in` for all and `border-radius:2in` for the p, the same picture takes 184 characters.
- Without `--x:;` (174 characters), the p get the three radii of html, and 5,157 pixels change.
- `--x:;` has to be on the p. On html (179 characters too), everything inherits it, the curve and the top of the stem are wrong, and 3,942 pixels change.
- `7pc` and `2in` count for their ratio. To ask for the final values, it takes `0 70px` and `120px`: 182 characters for the same picture. `112px` in place of `7pc`, or `192px` in place of `2in`, takes 181.
- With `0 0` in the fallback (177 characters), the big corner no longer shares: it gets 190px, and 5,944 pixels change.
- The no-break space is one character. Without it (178 characters), or with a plain space (179 characters), 14,245 pixels change. Written `&nbsp;`, it gives the same picture in 184 characters.
- A tag would not do in its place. A `<br>` (182 characters) is an element, so the first p also comes right after one. It gets the margin of 70px too, and 30,221 pixels change.
- `padding:20` gives a width and a height at once. With `width:40;height:40`, the same picture takes 187 characters.
- `5ch` is one character shorter than `40px`, for the same picture. It needs its unit: with `40` (178 characters), the border is dropped, and 32,366 pixels change.
- The background is on all the boxes. On html and the p only, next to the border (179 characters too), body is see-through, the bar at the top shows, and 3,523 pixels change.
- `120-340-80` needs no space: a minus sign starts a new number. With spaces, the same picture takes 181 characters.
- The margins and the padding have no unit. With `px`, the spaces have to come back too, because `px-340px` would be read as a unit. The same picture then takes 201 characters.
- Nesting is shorter than separate rules. With `* *{`, `p{` and `p+p{` one after the other, the same picture takes 182 characters.
- `&` is three characters shorter than `html`. With `html,p{`, the same picture takes 182 characters.
- No space before the `#` of the border. With it, the same picture takes 180 characters.
- The p are not closed: the second one closes the first. With a `</p>` between them, the same picture takes 183 characters.
- Nothing is closed at the end. With `}}}}</style>` added, the same picture takes 191 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,295 pixels differ from the target by more than one level. All of them are on the edges of the curve and the rings, less than 0.9px away from the circles. The straight edges are identical.

Your editor may turn the no-break space into a plain one when you paste the code: check it first if a green bar shows at the top. The picture also depends on the default font, through the `5ch` and the line of text. With 16px Arial on html, the border is 44px thick, and 10,275 pixels change.

The page must have no doctype. With one, the margins and the padding without a unit are ignored, and 72,293 pixels change. Adding `px` (and the spaces) is not enough: html is only 170px high, and 9,904 pixels change. With `height:150px` on html and `height:200px` on body as well, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

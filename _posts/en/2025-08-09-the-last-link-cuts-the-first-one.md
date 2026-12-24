---
title: "The last link cuts the first one: a thick m with dark feet in 167 characters"
ref: 2025-08-09
permalink: /2025/08/09/the-last-link-cuts-the-first-one/
description: "How three empty links with the same five shadows draw the thick m of the August 9, 2025 CSS Battle target, and why the last link paints over the first one."
target: /assets/targets/2025-08-09.png
target_url: https://cssbattle.dev/play/yuLGghavS4svI2C2XqmE
colors: ["#fade8b", "#31938c", "#135853"]
player: selenit
chars: 167
score: 681.43
match: 100
code: |
  <a><a><a><style>&,a{color:FADE8B;box-shadow:0 1in,0 0 0 5ch#31938C,5ch 74q#135853,-4in 0 0 163q,inset 0 5in;*{padding:65q 30;border-radius:1in 1in 0 0;margin:65 45 0-5
---

The August 9 target shows a thick teal m on a pale yellow background. It has two whole arches, a third one cut straight on the left, and three legs with darker feet. Ilya Streltsyn puts three empty links side by side and gives each of them the same five shadows. Two shadows draw the m. The three others have the color of the background: they fill the arches, open them at the bottom, and cut the first one.

Use **Teaching colors** to see the pale shadows, and **Wide view** to see where the biggest one goes.

{% include animations/2025-08-09.html lang=page.lang %}

## The code, spaced out

```css
<a><a><a>                     /* three empty links, side by side */
<style>
&, a {                        /* html and the three links */
  color: FADE8B;              /* the color of the pale shadows */
  box-shadow:                 /* the first one is painted on top */
    0 1in,                    /* pale copy, 96px down */
    0 0 0 5ch#31938C,         /* teal ring, 40px thick in my Chrome */
    5ch 74q#135853,           /* dark copy: 40px right, 69.92px down */
    -4in 0 0 163q,            /* pale copy: 384px left, 154.02px larger */
    inset 0 5in;              /* fills the box itself */
  * {                         /* body and the links */
    padding: 65q 30;          /* 61.42px and 30px */
    border-radius: 1in 1in 0 0;  /* 30px on the links */
    margin: 65 45 0-5         /* 65px, 45px, 0 and -5px */
```

## How it works

### 1. Three links side by side

A link can't contain another link. When the browser meets a new `<a>`, it closes the one before. So the three links are not one inside the other: they are three neighbors in body. The `<style>` tag ends up in the last one, and it is not displayed.

The links are empty and they stay inline. An inline box ignores the top and bottom margins, but its padding is painted. On the sides, the padding makes them 30 + 30 = 60px wide. The margins leave 45 − 5 = 40px between two links.

`*` matches body too, with the same values:

- on the left, the first link starts at −5 + 30 − 5 = 20px;
- at the top, the margin of body gives 65px. Its padding pushes the line down by 61.42px, and the padding of the links goes back up by the same length. The links start at y = 65.

| | x | y |
| --- | --- | --- |
| link 1 | 20 to 80 | 65 to 205.81 |
| link 2 | 120 to 180 | 65 to 205.81 |
| link 3 | 220 to 280 | 65 to 205.81 |

I measured these boxes in my Chrome. The height is twice 61.42px, plus 18px for the empty text.

### 2. An inset shadow as a background

There is no `background` in the code. `inset 0 5in` is an inner shadow moved down by 480px. The boxes are less high than that, so the shadow fills them completely. It has no color of its own, so it takes the one of the text, `FADE8B`.

`&` matches html, which has the same shadows. html is 400 × 300px, the whole canvas, and its inset shadow paints the background. body has no shadow.

### 3. A ring that makes the arches

`0 0 0 5ch` does not move, but it grows by 40px on each side. It makes a teal ring around each link, 60 + 2 × 40 = 140px wide.

The gap between two links is 40px, as thick as the ring. So the right side of one ring and the left side of the next one are in the same place: two arches, one leg.

`1in` is too large for the corners. Two radii of 96px need 192px, and the box is only 60px wide. The browser shrinks them to 30px each, and the top of the box becomes a half circle. The ring follows this shape. The bottom corners are square.

### 4. The dark feet

`5ch 74q` is a dark copy of the box, moved 40px to the right and 69.92px down. It is as wide as the box, 60px, and it covers the leg on the right and 20px of the arch opening.

It comes after the ring in the list, so it is under it. The ring stops 40px below the box, the dark copy 69.92px below. What sticks out is 29.92px high.

### 5. The first shadow opens the arches

The ring also has a bottom side, which closes the arch. `0 1in` is a copy of the box in the color of the background, 96px lower. It is the first of the list, so it is painted over the ring and the dark copy. It hides the bottom of the ring, and the 20px of the dark copy that are in the opening. The feet are exactly as wide as the legs.

### 6. The last link cuts the first one

`-4in 0 0 163q` is a pale copy that goes 384px to the left and grows by 154.02px on each side. Its right edge is 384 − 154.02 = 229.98px to the left of the right edge of its link:

- for link 1, it stops at x = -149.98;
- for link 2, at x = -49.98;
- for link 3, at x = 50.02.

The first two stay out of the canvas. The third one covers all the left of the canvas, from top to bottom. The links are painted in the order of the code, so this shadow of link 3 is over link 1 and its ring. It hides everything to the left of x = 50, and the first arch loses its left leg.

On the target, I measure:

| | x | y |
| --- | --- | --- |
| legs | 80 to 120, 180 to 220, 280 to 320 | down to 245 |
| feet | the same | 245 to 275 |
| openings | 120 to 180, 220 to 280 | from 65 |
| top of the arches | | 25 |
| cut on the left | 50 | 25 to 65 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One list of shadows is enough for the three links and html. With only two links (164 characters), an arch and a foot are missing, and 18,265 pixels change.
- The links close each other. With `<b>` in place of `<a>`, and `b` in the selector (167 characters too), the boxes are one inside the other: the outer one is 260px wide, and 45,404 pixels change.
- `&` has two jobs. It gives the inset shadow to html, and it lets the `*` inside the rule reach body and the links. With `a{` alone (165 characters), all 120,000 pixels change.
- `color:FADE8B` serves three shadows. With `#FADE8B` written in each of them, the same picture takes 175 characters.
- `FADE8B` saves the `#`. With it, the same picture takes 168 characters.
- `inset 0 5in` is shorter than a background. With `background:#FADE8B` in its place, the code takes 174 characters, and 59 pixels change on the edges of the arches.
- `4in` gives the same picture as `5in` in the inset shadow. `3in` is only 288px: a part of the last 12px of the canvas stays white, 2,400 pixels.
- The order of the list matters. With the ring before `0 1in` (167 characters too), the arches stay closed at the bottom, and 6,000 pixels change. With the dark copy before the ring (167 characters too), it covers a part of the last leg, and 4,264 pixels change.
- Without `0 1in` (161 characters), 7,800 pixels change. Without the dark copy (152 characters), the 3,600 pixels of the feet are gone. Without `-4in 0 0 163q` (153 characters), the left leg is back, and 5,841 pixels change.
- `1in` is shorter than `30px`. With `30px 30px 0 0`, the same picture takes 169 characters. With `border-radius:1in` (159 characters), the bottom corners are round too, and 3,382 pixels change.
- `45` and `-5` count for the links and for body. With `40` and `0` (167 characters too), the links are still 40px apart, but the m is 10px too far to the right, and 15,470 pixels change.
- `5ch`, `1in` and `74q` are each one character shorter than `40px`, `96px` and `70px`, and `-4in` is two shorter than `-384px`. Each of these gives the same picture. `5ch` is used twice.
- The margins and the side padding have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 175 characters.
- No space before a `#`, nor before the minus sign of `0-5`. Each space would add one character, for the same picture.
- The rules are nested. With `}* *{` in place of `;*{`, the same picture takes 169 characters.
- Nothing is closed at the end. With `}}</style>` added, the same picture takes 177 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,259 pixels differ from the target:

- 242 are in two rows, y = 245 and y = 275: the feet go from 246 to 276 in my render, and from 245 to 275 in the target;
- 285 are along the cut at x = 50, with 3 levels of difference at most. The edge is at 50.02;
- 732 are around the arches, above y = 100: 518 on their edges, and 214 others with 3 levels of difference at most.

The height of the empty text makes the difference for the feet. With `padding:65q 30 64q`, the links are 0.94px less high, the feet go from 245 to 275, and 1,023 pixels differ.

The page must have no doctype. With one, the color, the padding and the margins are ignored, and 116,035 pixels change. With `#FADE8B` and the `px` written, the picture is the same again. The CSS Battle judge gives the official code a 100% match.

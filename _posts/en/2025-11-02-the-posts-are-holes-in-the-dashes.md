---
title: "The posts are holes in the dashes: two beams and three posts in 126 characters"
ref: 2025-11-02
permalink: /2025/11/02/the-posts-are-holes-in-the-dashes/
description: "How one dashed border, on three nested boxes at three scales, draws the two beams and the three posts of the November 2, 2025 CSS Battle target."
target: /assets/targets/2025-11-02.png
target_url: https://cssbattle.dev/play/oYsAGOqde8BHhH0tJA1E
colors: ["#243d83", "#f0cd48"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  <p><style>*{border:dashed 106q#243D83;scale:1.6 2;*{margin:-99-410;scale:.263.2;background:#F0CD48;*{margin:-51-146;scale:.9.5
---

The November 2 target shows two horizontal yellow beams on a navy blue background. Three posts join them, and each post is a little wider in the middle. Ilya Streltsyn starts from a yellow canvas and covers it with navy. A single dashed border does it all, on html, body and p. On html it is solid. On body and p it has gaps: the gaps are the posts and their bulges.

Use **Teaching colors** to tell the three borders apart, and **Wide view** to see how far they go past the canvas.

{% include animations/2025-11-02.html lang=page.lang %}

## The code, spaced out

```css
<p>                             /* body > p, empty */
<style>
* {                             /* html, body and p */
  border: dashed 106q#243D83;   /* 100px, navy */
  scale: 1.6 2;                 /* in the end, for html only */
  * {                           /* body and p */
    margin: -99-410;            /* body: 1020 × 298px */
    scale: .263.2;              /* .263 wide, .2 high */
    background: #F0CD48;        /* body's goes to the canvas */
    * {                         /* p */
      margin: -51-146;          /* 1112 × 200px */
      scale: .9.5               /* .9 wide, .5 high */
```

## How it works

### 1. One more star, one level deeper

The browser adds html, head and body. The `<style>` tag ends up inside p. head and style are not displayed, so three boxes are left, one inside the other: html, body and p.

- The first `*` matches everything: all three get the border.
- The `*` nested in it matches what is inside another element: body and p.
- The third one needs two levels above it: only p is left.

At each level, the new `margin` and `scale` replace the previous ones. The border is written only once and stays the same: `106q` gives 100px in my Chrome.

### 2. The scales multiply

A scaled box also scales what it contains. So body gets its own scale and the one of html, and p gets all three.

| | before | total scale | on screen |
| --- | --- | --- | --- |
| html | 400 × 300px | 1.6 and 2 | 640 × 600px |
| body | 1020 × 298px | 0.4208 and 0.4 | 429.2 × 119.2px |
| p | 1112 × 200px | 0.37872 and 0.2 | 421.1 × 40px |

`.263.2` is two numbers: a number can't have two dots, so the second dot starts a new one. The same goes for `.9.5`.

The three boxes have the same center, (200, 150), and each one is scaled from its center. So they stay centered.

### 3. A yellow canvas, a navy html

html has no background. In that case, the background of body goes to the whole canvas, and body no longer paints it itself. With a transparent border, the whole canvas is yellow.

The border of html then covers it. In my Chrome, the dashes of a 100px border are 200px long. Here, on the sides of html, they touch each other and the border is solid. It leaves a window of 200 × 100px. With the scale, this window becomes 320 × 200px, from (40, 50) to (360, 250): the outline of the two beams. The border goes past the canvas on all sides, so all the rest is navy.

### 4. The gaps of body make the posts

html has 200 × 100px left inside its borders. The margins of -410px and -99px add up on both sides: 200 + 820 = 1020px and 100 + 198 = 298px.

Over 1020px, there are four dashes of 200px. The remaining 220px make three gaps of 73.3px. Once scaled, a gap is 73.3 × 0.4208 = 30.9px wide. The yellow of the canvas shows through: these are the three posts.

In height, the top and bottom borders are 100 × 0.4 = 40px each. They make two rows of navy dashes, from y = 90.4 to y = 130.4 and from y = 169.6 to y = 209.6. Above and below, the window of html stays yellow: these are the beams.

### 5. The gaps of p make the bulges

Without p, the middle of body would be a yellow band. p comes to cut it.

p is empty: its height is only its two borders, 200px, or 40px on screen. It goes from y = 130 to y = 170. In width, 820 + 2 × 146 = 1112px. There are still four dashes of 200px, but 312px remain for the three gaps: 104px each. Once scaled, that is 104 × 0.37872 = 39.4px. The gaps are wider than the ones of body: these are the bulges.

Here, the yellow comes from p itself. Its background goes under its border and shows in the gaps.

On the target, I measure:

| | x | y | size |
| --- | --- | --- | --- |
| beams | 40 to 360 | 50 to 90, 210 to 250 | 320 × 40px each |
| posts | 70 to 100, 185 to 215, 300 to 330 | 90 to 210 | 30 × 120px each |
| bulges | 65 to 105, 180 to 220, 295 to 335 | 130 to 170 | 40 × 40px each |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The gaps do the work of the posts. With `solid` in place of `dashed` (125 characters), only the two beams are left, and 13,324 pixels change.
- The rules are nested. With `* *{` and `p{` written after the first rule, the same picture takes 128 characters.
- `106q` is one character shorter than `100px`, which gives the same picture in 127 characters.
- The scales have no space and no leading zero. With `.263 .2` and `.9 .5`, the same picture takes 128 characters.
- `-99` takes one character less than `-100`. With `-100` for body and `-50` for p (127 characters), body goes exactly from y = 90 to y = 210. With `-99`, it is 0.4px short at the top and at the bottom.
- The `-51` goes with the `-99`: p then takes 200 − 102 = 98px, exactly the room inside body. With `-50` alone (126 characters too), body and html grow by 2px before scaling, and 2,196 pixels change.
- The third digit of `.263` counts. With `.26` (125 characters), the left post starts at x = 71.04 instead of 69.55, for a target edge at 70. 1,754 pixels change.
- The rule of p takes 28 characters. Without it (98 characters), p keeps the margins and the scale of the rule before, it is much smaller, the middle of body stays yellow around it, and 8,658 pixels change.
- The minus signs separate the margins, and there is no unit: quirks mode reads them as pixels. With `px`, spaces are needed too, and the same picture takes 136 characters.
- No space before the `#` of the border. With it, the same picture takes 127 characters.
- Nothing is closed at the end. With `}}}</style>` added, the same picture takes 137 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 1,564 pixels differ from the target. 396 of them differ by 2 levels out of 255 at most. All of them are on the edges of the borders of body and p. Where these edges show, they are less than half a pixel away from the ones of the target. The outline of the beams is identical.

The page must have no doctype. With one, the margins without a unit are ignored, and 60,532 pixels change. With `px`, the picture is the same with or without a doctype. The CSS Battle judge gives the official code a 100% match.

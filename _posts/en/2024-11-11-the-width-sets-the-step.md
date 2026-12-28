---
title: "The width sets the step: a scalloped column in 82 characters"
ref: 2024-11-11
permalink: /2024/11/11/the-width-sets-the-step/
description: "How half an ellipse, shrunk to fit a width and repeated by border-image, draws the scalloped column of the November 11, 2024 CSS Battle target."
target: /assets/targets/2024-11-11.png
target_url: https://cssbattle.dev/play/uW5AdLWTjGniqNWjsfOP
colors: ["#ffffff", "#328fc1"]
player: selenit
chars: 82
score: 783.08
match: 100
code: |
  <style>&{border-image:radial-gradient(7%8%,#fff 104%,#328FC1)42.15%198/0 42%repeat
---

The November 11 target shows a white column on a blue background, from the top edge to the bottom edge. Its two sides are scalloped: a rounded bump every 40px. Ilya Streltsyn draws it with one `border-image` on html, and a single white ellipse. Each side of the frame gets half of the ellipse, and repeats it down the page. The 40px are not in the code. They come from the width of the sides: the piece shrinks to fit it, and its height follows.

Use **Teaching colors** to tell the two sides from the middle, where nothing is painted.

{% include animations/2024-11-11.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                      /* html, 400 × 300px, with no border */
  border-image:
    radial-gradient(
      7% 8%,             /* the two radii: 28 and 24px */
      #fff 104%,         /* white, up to 29.1 and 25px */
      #328FC1            /* blue right after */
    )
    42.15% 198 /         /* cuts: 126.45px top and bottom, 198px on the sides */
    0 42%                /* widths: 0 top and bottom, 168px on the sides */
    repeat               /* keep the proportions, and repeat */
```

## How it works

### 1. One box, no border

Outside any other rule, `&` matches html. The page has no doctype, so it is in quirks mode, where html fills the window: 400 × 300px. body is inside, but nothing is painted on it: with `body{display:none}`, the picture is the same.

html has no border: in my Chrome, its border style is `none` and its border width is 0. The border image is painted all the same, because the code gives it its own widths, after the `/`.

### 2. One ellipse in the center

The gradient has the size of html. `7%8%` gives the two radii of an ellipse: 7% of 400 is 28px, and 8% of 300 is 24px. The white goes a little further, to `104%`: 29.12px across and 24.96px down.

The blue has no position, so it would be at 100%. That is before 104%, so the browser moves it to 104% too. Both colors meet at the same place, and the edge is sharp.

The image is a white ellipse of 58.2 × 49.9px, with its center at (200, 150), on plain blue.

### 3. A strip 47.1px high

`42.15%198` says where the image is cut:

- `42.15%` from the top and from the bottom: 126.45px each. Between them, 300 − 2 × 126.45 = 47.1px are left. The ellipse is 49.9px high, so the strip cuts off its top and its bottom, 1.4px each;
- `198` from the left and from the right, in pixels. Each side stops 2px before the center of the ellipse. It holds almost half of it.

So each side has a piece of 198 × 47.1px: blue, with half an ellipse at its inner end.

### 4. The width sets the height

`0 42%` gives the widths of the border: 0 at the top and at the bottom, 42% of 400 = 168px on the sides. With 0 at the top and at the bottom, there are no corners. The two sides take the full height, 300px.

The piece is 198px wide, and it has to fit in 168px. With `repeat`, it keeps its proportions, so everything shrinks by 168 ÷ 198 = 0.848:

| | in the image | on the canvas |
| --- | --- | --- |
| width of the piece | 198px | 168px |
| height of the piece | 47.1px | 39.96px |
| radii of the ellipse | 29.12 × 24.96px | 24.7 × 21.2px |
| end of the ellipse, from the edge | 170.88px | 145px |

The piece is now 40px high, give or take 0.04px. That is the step of the bumps.

To check it, I only changed the width of the sides, and measured the distance between two hollows:

| width | on the canvas | computed step | measured in my render |
| --- | --- | --- | --- |
| `41%` | 164px | 39.01px | 39px |
| `42%` | 168px | 39.96px | 40px |
| `43%` | 172px | 40.92px | 40.9px |

### 5. Seven copies and two ends

`repeat` puts one copy in the middle of the side, from y = 130 to y = 170. The others follow, upward and downward. 300 ÷ 39.96 = 7.5: there are seven whole copies, and 10px are left at each end. There, the copy is cut by the edge of the canvas.

Two neighbors meet where the ellipse is cut. This is the hollow between two bumps: the white is at its narrowest there, but the blue does not reach the middle.

The missing 0.04px do not show. In a render eight times bigger, I find the hollows at y = 10, 50, 90 and 130, then 170, 210, 250 and 290, to the nearest 0.125px.

### 6. A middle that is not painted

168px on each side leave 400 − 2 × 168 = 64px. This place belongs to the middle piece, which is only painted with the word `fill`. With a red background on html, 19,200 pixels turn red: a rectangle of 64 × 300px, from x = 168 to x = 232.

So the column is made of two whites. The bumps are the white of the gradient, and the middle is the white of the page. The code has no `background`.

### 7. Against the target

I measured the left edge of the white, row by row, around the bump in the middle. The numbers are averages over a row 1px high:

| row | target | render, eight times bigger |
| --- | --- | --- |
| y = 149, the widest | 145 | 145 |
| y = 144 | 145.4 | 145.8 |
| y = 139 | 147.6 | 148.3 |
| y = 134 | 151.9 | 152.9 |
| y = 131 | 156.5 | 157.7 |
| y = 129, the narrowest on the target | 161.8 | 160 |

The two curves are not quite the same, but they stay close. On both, the bumps go from x = 145 to x = 255.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- `repeat` costs 6 characters and makes all the bumps. Without it (76 characters), the strip is stretched over the 300px: the column becomes a single long barrel, and 3,032 pixels change.
- `round` (81 characters) adjusts the height to fit whole copies. There are eight of them, 37.5px high, and 4,412 pixels change. `space` (81 characters) keeps seven whole copies and leaves white lines between them: 11,346 pixels change.
- The width of the sides changes the step. With `41%` in place of `42%`, same length, 2,632 pixels change. With `43%`, 2,648.
- The decimals of `42.15%` bring the step to 40px. With `42%` (79 characters), the strip is 48px high, the step goes to 40.7px, and the bumps drift apart: 1,384 pixels change.
- The `%` keeps these decimals. `126.45` in place of `42.15%` (83 characters, with the space it needs) gives the same picture as `42%`: my Chrome reads it as 126.
- `198` places the edge of the bumps. With `200` (82 characters too), the piece would stop right at the center of the ellipse. But it shrinks more: the bumps start at x = 143.5, their step is 39.6px, and 1,424 pixels change.
- Without `198` (79 characters), the sides are cut at 42.15% of the width too, 168.6px. They stop before the ellipse, and the column has straight edges: 11,156 pixels change.
- `104%` grows the ellipse without a decimal in its radii. With `100%` (82 characters too), the column is 2px narrower, and 1,260 pixels change. With nothing (77 characters), the white fades into the blue, and 11,156 pixels change.
- `7%8%` needs no space, thanks to the `%`. With `28px 24px`, the same picture takes 87 characters. With `29.12px 24.96px` and `100%`, it takes 93.
- The `0` of the widths costs 2 characters. Without it (80 characters), the top and the bottom are 126px high. The sides have only 48px left, the column is reduced to its center, and 25,456 pixels change.
- The widths are needed. With `42.15%198 repeat` (77 characters), nothing is painted: the page is white, and 90,112 pixels change.
- `42%` is shorter than `168px`, which also needs a space before `repeat`: the same picture takes 85 characters.
- The last color needs no position. With `#328FC1 0`, the same picture takes 84 characters.
- The middle does not have to be painted. With `fill`, the same picture takes 87 characters.
- `&` is three characters shorter than `html`, which gives the same picture in 85. `*` is as short as `&`, but body gets the image too, on a smaller box, and 3,480 pixels change.
- No space is needed after a `%` or after the `)`. With these four spaces, the same picture takes 86 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 91 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 836 pixels differ from the target. All of them are on the edges of the bumps: each one touches the edge of the white on the target. The rest is identical.

The page must have no doctype. With one, html is only 8px high, and 87,744 pixels change. With `height:300px` on html as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

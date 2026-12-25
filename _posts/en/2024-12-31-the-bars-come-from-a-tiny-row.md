---
title: "The bars come from a 0.16px row: two hanging bars in 84 characters"
ref: 2024-12-31
permalink: /2024/12/31/the-bars-come-from-a-tiny-row/
description: "How one ellipse, squeezed twice by border-image, and a row of 0.16px stretched over 250px draw the two hanging bars of the December 31, 2024 CSS Battle target."
target: /assets/targets/2024-12-31.png
target_url: https://cssbattle.dev/play/VTah1lccNS8b4Evv0KFJ
colors: ["#fade8b", "#328fc1"]
player: zpiboo
chars: 84
score: 779.62
match: 100
code: |
  <style>&{border-image:radial-gradient(6%5%,#FADE8B,50vh,#328FC1)200 500/0 93%70%/53q
---

The December 31 target shows two wide, pale yellow bars on a blue background. They hang from the top edge, one against the left side and one against the right side, and each ends in a half disc. Zpiboo draws everything with one `border-image` on html. The bottom half of an ellipse is painted twice, and gives the half discs. The straight bars come from a row only 0.16px high, left between two cuts and stretched over 250px.

Use **Teaching colors** to tell the bottom half from that row, and **Wide view** to see the image go past the canvas.

{% include animations/2024-12-31.html lang=page.lang %}

## The code, spaced out

```css
<style>
& {                      /* html, 400 × 300px, with no border */
  border-image:
    radial-gradient(
      6% 5%,             /* a small ellipse: radii of 30 and 20px */
      #FADE8B,           /* yellow from the center… */
      50vh,              /* …up to 150px */
      #328FC1            /* blue right after */
    )
    200 500 /            /* cuts: 200px top and bottom, full width on the sides */
    0 93% 70% /          /* widths: nothing at the top, too much on the sides */
    53q                  /* the image goes 50.08px past html */
```

## How it works

### 1. A frame larger than html

Outside any other rule, `&` matches html. The page has no doctype, so it is in quirks mode, where html fills the canvas: 400 × 300px. body is inside, but nothing is painted on it: with `body{display:none}`, the picture is the same.

html has no border: in my Chrome, its border style is `none` and its border width is 0. The border image is painted all the same, because the code gives it its own widths.

`53q` is the outset. A `q` is a quarter of a millimeter, so 53q is 50.08px. The area of the image grows by that much on every side: 500.16 × 400.16px, from x = -50 to 450 and from y = -50 to 350. The page does not scroll for it.

### 2. A small ellipse, pushed outward

The gradient has the size of that area. `6%5%` gives the two radii of an ellipse: 6% of 500.16 is 30px, and 5% of 400.16 is 20px.

`50vh` stands alone between the two colors. A length without a color says where the blend is halfway. Here it is 150px, far outside the ellipse. The blue has no position, so it would be at the end of the ellipse, at 30px. But it can't come before `50vh`: the browser moves it to 150px too. No room is left for a blend. It is yellow up to 150px, then blue.

These 150px count across. The ellipse keeps its proportions, 3 to 2, so down it is 100px. The yellow shape is 300 × 200px, in the middle of the image.

### 3. Two cuts of 200px

`200 500` says where the image is cut, in pixels: 200px from the top and from the bottom, 500px from the left and from the right.

- In height, 2 × 200 = 400px, and the image is 400.16px high. A row of 0.16px is left between the two cuts, right through the center of the ellipse.
- In width, 500px is the whole image, give or take 0.16px. So each piece on the left holds the full width, and so does each piece on the right.

### 4. Widths that don't fit

`0 93%70%` gives the widths of the border: 0 at the top, 93% on the two sides, 70% at the bottom. With 0 at the top, the top half of the image is not painted.

Twice 93% is far too wide. In that case, the browser shrinks all the widths by the same factor: 100 / 186 = 0.54.

| | written | in px | shrunk |
| --- | --- | --- | --- |
| each side | 93% of 500.16px | 465.1px | 250.1px |
| bottom | 70% of 400.16px | 280.1px | 150.6px |

The two sides share the width equally. They meet at x = 200, and nothing is left between them. The bottom ends at y = 350. In my Chrome, it is painted from y = 200: 150px high.

### 5. The ellipse becomes a circle, twice

Each bottom corner shows the bottom half of the image, 500 × 200px, in a place of 250 × 150px:

- across, it is squeezed to a half: 150 × 0.5 = 75px;
- down, to three quarters: 100 × 0.75 = 75px.

Both radii are now the same. The half ellipse has become a half disc, and there is one in each corner. Their centers are in the middle of the pieces, at x = 75 and x = 325, on the line y = 200.

### 6. A row of 0.16px makes the bars

Above the corners, on each side, there is one piece left. It goes from y = -50 to y = 200, and its picture is the row between the two cuts: 0.16px stretched over 250px, about 1,600 times.

The row crosses the ellipse at its widest: blue, 300px of yellow, blue. Squeezed to a half in width, the yellow is 150px wide, as wide as the half disc below. That is the bar.

With `50px` in place of `53q`, the image is 400px high. The two cuts take all of it, and no row is left. My Chrome paints nothing above y = 200: the page stays white there, and only the half discs remain.

### 7. Against the target

| | x | y |
| --- | --- | --- |
| straight bars | 0 to 150, 250 to 400 | 0 to 200 |
| half discs, radius 75px | 0 to 150, 250 to 400 | 200 to 275 |

The four pieces cover the whole canvas. The blue is the end of the gradient: there is no `background`.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- What matters in `53q` is its last 0.08px. `52q` (84 characters too) makes the image less than 400px high: the bars are gone, and 80,134 pixels change. `50px` (85 characters) does the same with 80,036 pixels. `50.08px` gives the same picture in 88 characters.
- The cut has to be a little less than half. With `201 500` (84 characters too), no row is left, and 80,128 pixels change. With `50%500` (83 characters), it is exactly half, and 80,016 pixels change.
- The `500` is what puts the whole ellipse in each corner. With `200` alone (80 characters), the pieces on the sides only hold 200px of the image, and 69,708 pixels change.
- The widths don't fit, and it saves characters. The sides end up at 50%, and the bottom at 37.6%. Written directly, `50%37.5%` gives the same picture in 86 characters. `250px 150px` gives it in 89.
- Other pairs work, as only the proportion counts: `92%69%` gives the same picture in 84 characters.
- The `0` at the top costs 2 characters. Without it (82 characters), the top half of the image is painted too, and 76,116 pixels change.
- `6%5%` needs no space, thanks to the `%`. With `30px 20px`, the code takes 89 characters, and 2 pixels change.
- The size sets the proportions of the ellipse. Without `6%5%,` (79 characters), the ellipse is much larger, `50vh` falls inside it, and yellow fades into blue over the whole canvas: all 120,000 pixels change.
- Without `,50vh` (79 characters), the yellow is a small blur in the image, with radii of 30 and 20px, and 77,656 pixels change.
- `50vh` is one character shorter than `150px`, which gives the same picture in 85 characters.
- `&` is shorter than `html`, which gives the same picture in 87 characters. `*` is as short, but body gets the image too, and 1,212 pixels change.
- No space after a `%` or after the `)`. With these three spaces, the same picture takes 87 characters.
- Nothing is closed at the end. With `}</style>` added, the same picture takes 93 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 254 pixels differ from the target. All of them are on the curves of the two half discs, less than 0.6px away. My Chrome draws these curves without smoothing, and those of the target are smooth. The straight edges are identical.

The default font changes nothing: with a 40px monospace font on html, I get the same picture.

The page must have no doctype. With one, html is only 8px high, and 111,268 pixels change. With `height:300px` on html as well, I get the same picture. The CSS Battle judge gives the official code a 100% match.

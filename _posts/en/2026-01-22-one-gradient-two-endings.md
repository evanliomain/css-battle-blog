---
title: "One gradient, two endings: a ball and its shadow in 104 characters"
ref: 2026-01-22
permalink: /2026/01/22/one-gradient-two-endings/
description: "How one radial gradient, finished by a variable, draws a gray disc and its flat shadow in the January 22, 2026 CSS Battle target."
target: /assets/targets/2026-01-22.png
target_url: https://cssbattle.dev/play/mPx3LYeNmrzJB983ygKc
colors: ["#c7b46d", "#8b7e4c", "#38373a"]
player: gunnar
chars: 104
score: 748.45
match: 100
code: |
  <style>*{*{--g:,#38373A 5em,#0000}background:radial-gradient(4q var(--g,1q at 30%70%,#8B7E4C 5em,#C7B46D
---

The January 22 target shows a large charcoal gray disc in the center of an ochre background. At the bottom left, a flat brown ellipse goes behind it, like a shadow on the ground. Gunnar Bittersmann writes the start of a single radial gradient, and a variable writes the end. On html, the gradient ends as the shadow and the background. On body, it ends as the disc.

Part of the shadow is behind the disc. Step 7 of the animation shows its outline.

{% include animations/2026-01-22.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                          /* html and body */
  * {                        /* body only */
    --g: , #38373A 5em,      /* starts with a comma, then the gray */
         #0000               /* then transparent */
  }
  background:
    radial-gradient(
      4q                     /* the start, the same for both */
      var(--g,               /* body: the end is in --g */
        1q at 30% 70%,       /* html: an ellipse and its center */
        #8B7E4C 5em,         /* the brown of the shadow */
        #C7B46D              /* the ochre of the background */
```

## How it works

### 1. Two rules for two boxes

The page only holds html, head, body and `<style>`. Head and `<style>` are not displayed, so html and body are the only boxes.

The outer `*` matches both: they get the same `background`. The nested `*` matches everything inside another element, so body but not html. Among the two boxes, only body gets `--g`.

### 2. One gradient, two endings

The gradient starts with `4q`. Then `var(--g,…` writes the rest.

- On html, `--g` is not set. `var()` gives its fallback, which is everything after the first comma, other commas included. The gradient becomes `4q 1q at 30%70%,#8B7E4C 5em,#C7B46D`.
- On body, `--g` is `,#38373A 5em,#0000`. The value of a variable can start with a comma. The gradient becomes `4q ,#38373A 5em,#0000`.

So `4q` has two meanings. With `1q` after it, it is the horizontal radius of an ellipse. With a comma after it, it is the radius of a circle.

### 3. On html, a tiny ellipse

1q is a quarter of a millimeter, or 0.945px. The ellipse has a horizontal radius of 4q, or 3.78px, and a vertical radius of 0.945px. It is four times as wide as it is high.

The background of html covers the whole canvas. `30%70%` puts the center at 30% of 400 and 70% of 300: (120, 210).

### 4. 5em, far past the ellipse

The size of the ellipse does not limit the colors. A color can be placed much further, and the distance is measured to the right, along the horizontal radius.

The font size is 16px, so `5em` is 80px. The brown goes up to 80px on the right. In the other directions, the gradient keeps the shape of the ellipse: a quarter of 80px, or 20px, up and down.

This gives a brown ellipse with radii of 80px and 20px. It goes from x = 40 to 200 and from y = 190 to 230.

### 5. A sharp edge without a second position

`#C7B46D` has no position. The last color then goes to the end of the gradient, which is the edge of the tiny ellipse, at 3.78px. This is before the 80px of the brown, so the browser raises it to 80px.

The two colors are now at the same place, and no room is left for a blend. The brown stops, and the ochre fills the rest of the canvas.

### 6. On body, a disc

body has the default margin of 8px. There is no doctype, so it fills the height of html: its box is 384 × 284px, at (8, 8).

This time, the gradient has no `at`. Its center is the center of the box: (200, 150), which is also the center of the canvas.

The gray goes up to 5em, so the disc has a radius of 80px. `#0000` is transparent and has no position either: another sharp edge, and html shows around the disc. The whole disc fits in the box, and the gradient needs no copy.

### 7. The disc over the shadow

body is painted over html. In my render, the ellipse alone covers 5,028 pixels. The disc hides 1,403 of them, on the right, and 3,625 are left.

| Shape | On the target |
| --- | --- |
| Disc | center (200, 150), from x = 120 to 280 and from y = 70 to 230 |
| Shadow | left end at x = 40, from y = 190 to 230 |

The disc and the shadow both end at y = 230.

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One gradient for two boxes. With a full `background` for html and another for body, and no variable, the same picture takes 120 characters, even with `3%1%`, a shorter way to write the size of the ellipse here.
- With the two full gradients in a single `background`, on html only, and `3%1%` again, it takes 107 characters.
- The comma at the start of `--g` is needed. Without it (103 characters), the gradient of body is not valid: the disc is gone, and 20,108 pixels change.
- The nested rule comes first, so nothing has to be closed after the `background`. With the nested rule at the end, the same picture takes 106 characters.
- Without nesting, html gets `--g` too. With `--g` directly in the outer rule (102 characters), the disc is alone on a white page, and 99,892 pixels change.
- The `1q` flattens the shadow. Without it (101 characters), html draws a second disc instead of an ellipse, and 11,261 pixels change.
- `4q` and `1q` are so small that the last colors need no position. With `4in` and `1in`, which are longer than 5em or 20px (106 characters), the edges become blurred, and 93,652 pixels change.
- `q` is one character shorter than `px`. With `4px` and `1px`, the same picture takes 106 characters.
- `5em` is one character shorter than `80px`, and it is written twice. With `80px`, the same picture takes 106 characters.
- `30%70%` is shorter than `120px 210px`, which takes 109 characters for the same picture. The space after the first `%` is not needed either.
- `#0000` is six characters shorter than `transparent`.
- With `&>*` in place of the nested `*`, the same picture takes 106 characters.
- Nothing is closed at the end. With `))}</style>`, the same picture takes 115 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the shapes are where the target puts them. The three colors are one unit apart in green: the ochre is `#c7b46d` in my render and `#c7b56d` on the target. You can't see it.

2,247 pixels differ from the target by more than 8 in one channel. They are all less than 9px from the edge of a shape. The target is a JPEG image: its edges are smooth, with small variations of color around them. In my render, there are only three colors, and the edges have small steps.

With a doctype, body has a height of 0 and html is only 8px high. The disc is gone. The gradient of html repeats every 8px, and the shadow turns into a brown vertical band. The CSS Battle judge gives the official code a 100% match.

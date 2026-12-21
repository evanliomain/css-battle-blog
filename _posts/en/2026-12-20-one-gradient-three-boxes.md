---
title: "One gradient, three boxes: a keyhole in 178 characters"
lang: en
ref: 2026-12-20
permalink: /2026/12/20/one-gradient-three-boxes/
description: "How one radial gradient, shared by html, the body and a paragraph, and one clip-path draw the December 20, 2026 CSS Battle target: a keyhole in an orange plate on beige."
target: /assets/targets/2026-12-20.png
target_url: https://cssbattle.dev/play/EkqK5O8ib8XFhXJg5KSH
colors: ["#001219", "#ca6702", "#e9d8a6"]
player: koda_pig
chars: 178
score: 673.33
match: 100
code: |2
   <p> <style>*{background:radial-gradient(1q,#001219 5vh,#CA6702 0 2cm,#E9D8A6)0-5vh;*{border-radius:11q;margin:25 60;zoom:2;*{margin:37%0 0;clip-path:polygon(50%-28q,69%20q,0 99q
---

The December 20 target is a keyhole: an orange plate of 160 × 200 with rounded corners on a beige background, and in it a dark round hole with a straight-sided neck below it. koda_pig draws it with a single radial gradient that every element reads at its own size, and one `clip-path` for the neck.

**Teaching colors** tell `html`, the `body` and the `p` apart.

{% include animations/2026-12-20.html lang=page.lang %}

## The code, spaced out

```css
<p>                                   /* an empty paragraph: the third box */
<style>
* {                                   /* html, the body and the p */
  background: radial-gradient(
    1Q,                               /* a circle: only the stop lengths matter */
    #001219 5vh,                      /* dark up to 5vh */
    #ca6702 0 2cm,                    /* orange up to 2cm */
    #e9d8a6                           /* beige beyond */
  ) 0 -5vh;                           /* center moved up by 5vh */
  * {                                 /* the body and the p */
    border-radius: 11Q;
    margin: 25 60;
    zoom: 2;                          /* doubles every length of the body, 4 times on the p */
    * {                               /* the p only */
      margin: 37% 0 0;
      clip-path: polygon(50% -28Q, 69% 20Q, 0 99Q);
    }
  }
}
```

## How it works

### 1. One gradient, three sizes

`*` gives the same `radial-gradient` to every element. Its first value, `1Q`, is the size of a circle, so only the lengths of the stops matter: dark up to `5vh`, orange from there to `2cm`, beige after. `#CA6702 0 2cm` starts at 0, which is before the previous stop, so the edge of the dark disc is sharp. `html` has the gradient too, and a background on `html` goes to the canvas: the canvas is beige. Its own dark and orange discs are hidden by the plate.

### 2. The body is the plate

The nested rule `* *` reaches the `body`. `zoom:2` doubles every length: `margin:25 60` becomes 50 and 120px, and `border-radius:11Q` (10.39px, measured in Chrome) becomes 20.8px. The page has no doctype, so the `body` fills the height that is left. In the target the plate is 160 × 200, from x 120 to 280 and y 50 to 250. The gradient of the `body` is orange from its center to `2cm` × 2 = 151px, farther than its corners (128px): the plate is orange everywhere.

### 3. The round hole is the first stop

The same gradient, on the `body`, is read with the zoom: `5vh` is 30px, and the offset `0 -5vh` is 30px up. The center of the plate is (200, 150), so the dark disc is centered on (200, 120), with a radius of 30. I measured it on the target: y from 90 to 150, and x from 170 to 229 on its widest row.

### 4. The paragraph draws the neck

`<p>` is the third box, and `* * *` reaches only it. It has the gradient too, and a zoom of 2 × 2 = 4. `clip-path:polygon(50% -28Q,69% 20Q,0 99Q)` is computed as −26.46px, 18.90px and 93.54px: with the zoom, they are 4 times bigger on screen. The clip cuts the dark disc of the `p` into the neck. In the target I measure it 35 wide at y 148 (x from 182 to 217) and 60 wide at its foot, y 219 (x from 170 to 229).

## Golf notes

- One `background` for three boxes: the background, the plate and the hole are the three stops of the same gradient.
- The size of the circle, `1Q`, can be any short length: the stops are absolute lengths, so it does not change the picture.
- `#CA6702 0 2cm` is one stop with two positions: the orange comes right after the dark, with no gap to write.
- `zoom:2` is on the `body` and the `p` at once: one rule sizes the margins, the radius and the gradient.
- No `</style>` and no closing braces: the code ends in the polygon.

## If you try it at home

I could not reproduce the picture of the site in my local Chrome (159). The official code gives the same disc and the same orange plate, but the plate is 9px too low (its top is at y 59.19, and its height 190.8), and the neck is not drawn. In that Chrome the `p` is 0 high, and its top margin, 37% × 4 = 59.19px, is bigger than the 50px of the `body`: the two margins collapse and push the plate down. The score of 100% is the one shown by the site.

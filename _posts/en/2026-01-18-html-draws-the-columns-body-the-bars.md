---
title: "html draws the columns, body the bars: the letters AI in 136 characters"
ref: 2026-01-18
permalink: /2026/01/18/html-draws-the-columns-body-the-bars/
description: "How two boxes, one shared shadow list and a variable with a fallback draw the January 18, 2026 CSS Battle target."
target: /assets/targets/2026-01-18.png
target_url: https://cssbattle.dev/play/aTyZceqlnFulxyPo3EsC
colors: ["#668884", "#eed9d9"]
player: emohdaziz
chars: 136
score: 709.43
match: 100
code: |
  <style>*{background:#668884;margin:30 363 30-3;color:EED9D9;*{margin:0-15 200;--j:8em 0,8em 25vw}box-shadow:310q 0,var(--j,73px 0,61vh 0
---

The January 18 target shows the letters A and I, large and made of rectangles, in pale pink on a gray-green background. Mohamed Ali uses two boxes, html and body, with three shadows each. The tall shadows of html are the columns of the letters, and the wide shadows of body are their bars. The two boxes share one `box-shadow`, and a variable with a fallback gives each one its own end of the list.

Turn on **Teaching colors** to see the two boxes, which have the same color as the canvas.

{% include animations/2026-01-18.html lang=page.lang %}

## The code, spaced out

```css
<style>
* {                            /* html and body */
  background: #668884;
  margin: 30 363 30 -3;        /* html: 40 × 240px */
  color: EED9D9;               /* the color of the shadows */
  * {                          /* body */
    margin: 0 -15 200;         /* body: 70 × 40px */
    --j: 8em 0, 8em 25vw;      /* the bars of the A */
  }
  box-shadow:
    310q 0,                    /* the I: its column and its bar */
    var(--j,                   /* body has --j */
      73px 0, 61vh 0);         /* html doesn't: the legs of the A */
}
```

## How it works

### 1. Two rules, two elements

`*` reaches html and body. The nested `*` means "an element inside another element": it matches body, but not html. The two rules have the same weight, and the nested one comes later, so its margins win on body.

The rules also reach head and style, but these are not displayed.

### 2. html: 40 × 240px

`30 363 30-3` is read as four values: 30 at the top, 363 on the right, 30 at the bottom, -3 on the left. A minus sign can start a new number without a space.

The canvas is 400 × 300px. html is 400 − 363 + 3 = 40px wide and 300 − 30 − 30 = 240px high. It goes from x = -3 to 37 and from y = 30 to 270.

### 3. body: 70 × 40px

`0-15 200` is three values: 0 at the top, -15 on the sides, 200 at the bottom. body is 15px wider than html on each side: 40 + 30 = 70px, from x = -18 to 52.

There is no doctype, so the page is in quirks mode, and body fills the height that the margins leave: 300 − 60 − 200 = 40px, from y = 30 to 70. Quirks mode is also why the margins work without a unit, and `EED9D9` without its `#`.

### 4. The first shadow: the I

`310q 0` is the same for the two boxes. It is 292.91px to the right, with no blur, so each box gives a copy of itself:

- html gives a column of 40 × 240px.
- body gives a bar of 70 × 40px, at the top of the column. It sticks out by 15px on each side.

### 5. A fallback for html: the legs of the A

`var(--j,73px 0,61vh 0` has a name, `--j`, and a fallback: everything after the first comma. The fallback can hold commas too.

`--j` is only set in the nested rule, so html doesn't have it. It uses the fallback, which adds two shadows: one at 73px, and one at `61vh`, 61% of 300px, so 183px. They are the two legs of the A.

### 6. A variable for body: the bars of the A

On body, `--j` is set to `8em 0,8em 25vw`, and the fallback is ignored. The font size is 16px, so `8em` is 128px. `25vw` is 100px.

The two copies of body go 128px to the right, exactly between the legs: from x = 110 to 180. The second one is 100px lower. Nothing cuts the hole of the A: it is the space left between the legs and the bars, 70 × 60px.

### 7. The boxes themselves

The shadows have no color in the code, so they take the one of the text, `EED9D9`.

The background of html goes to the whole canvas. body has the same color, in its own box. With a red background on body, I see a rectangle of 52 × 40px at the left edge. It touches no letter: the leg of the A starts at x = 70.

| Shape | Drawn by | On the target |
| --- | --- | --- |
| Left leg of the A | html, `73px 0` | x = 70 to 110, y = 30 to 270 |
| Right leg of the A | html, `61vh 0` | x = 180 to 220, y = 30 to 270 |
| Top bar of the A | body, `8em 0` | x = 110 to 180, y = 30 to 70 |
| Middle bar of the A | body, `8em 25vw` | x = 110 to 180, y = 130 to 170 |
| Column of the I | html, `310q 0` | x = 290 to 330, y = 30 to 270 |
| Bar of the I | body, `310q 0` | x = 275 to 345, y = 30 to 70 |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- One `box-shadow` serves the two boxes. With a full list of three shadows in each rule, and no variable, the same picture takes 142 characters.
- The fallback saves a declaration. With `--j:73px 0,61vh 0` set in the first rule, and `var(--j` without a fallback, the same picture takes 140 characters.
- `box-shadow` comes last, so its parenthesis stays open. Placed before the nested rule, it needs `);`, and the same picture takes 137 characters.
- `color` gives the pink once. Written in each of the five shadows instead, with its `#`, the same picture takes 158 characters.
- `EED9D9` has no `#`. With it, the same picture takes 137 characters.
- `8em` replaces `128px`. With `128px` in both places, the same picture takes 140 characters.
- `61vh` and `25vw` are one character shorter than `183px` and `100px`. With either one in px, the same picture takes 137 characters.
- `310q` is one character shorter than `293px`, and 0.09px away from it.
- No space before a minus sign. With `30 -3` and `0 -15`, the same picture takes 138 characters.
- No unit in the margins. With px, the same picture takes 149 characters.
- `*` is shorter than `body`. With `body` for the nested rule, the same picture takes 139 characters.
- Nothing is closed at the end. With `)}</style>`, the same picture takes 146 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 480 pixels differ from the target, all on the left and right edges of the I. `310q` is 292.91px, so these edges fall 0.09px before a whole pixel, and Chrome blends the two colors there. With `293px`, no pixel differs.

The page must have no doctype. With one, and with the units and the `#` written, body has a height of 0 and html is 200px high. 11,720 pixels change: three columns are left, without any bar. The CSS Battle judge gives the official code a 100% match.

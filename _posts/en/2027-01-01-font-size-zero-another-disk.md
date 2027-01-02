---
title: "Font size zero, another disk: two sliced circles in 115 characters"
lang: en
ref: 2027-01-01
permalink: /2027/01/01/font-size-zero-another-disk/
description: "How one gradient, read at 16px and then at a font size of 0, draws the two sliced disks of the January 1, 2027 CSS Battle target."
target: /assets/targets/2027-01-01.png
target_url: https://cssbattle.dev/play/MskL3ZGjGP6iItRH5qUB
colors: ["#e8463c", "#14304d", "#ade"]
player: evanliomain
chars: 115
score: 733.67
match: 100
code: |
  <p>x<p>x<style>*{background:radial-gradient(1q,#e8463c,6.25em,#14304d 2lh,#ade)5ch/90%fixed;p{margin:50;font:0/53q'
---

The January 1 target shows two disks, a navy one and a red one 40px to its right, cut into four horizontal bands that take turns. I draw both with a single gradient. The page reads it with the normal font size and shows the whole red disk. Two paragraphs are placed on top like windows. Their font size is 0, and this is enough to move the disk to the left and to turn it navy.

In **Teaching colors**, two strips show the gradient from the center to the edge, one for the page and one for the paragraphs.

{% include animations/2027-01-01.html lang=page.lang %}

## The code, spaced out

```css
<p>x
<p>x
<style>
* {                     /* html, body and the two p */
  background:
    radial-gradient(
      1q,
      #e8463c,          /* red */
      6.25em,           /* where the mix is half done */
      #14304d 2lh,      /* navy */
      #ade              /* sky blue */
    )
    5ch / 90%           /* position / tile size */
    fixed;
  p {
    margin: 50;
    font: 0 / 53q '     /* font size 0, lines of 50px */
```

## How it works

### 1. A length alone between two colors

In a gradient, a length with no color is a hint: it says where the mix between its two neighbors is half done. Here, `6.25em` sets the middle of the mix between red and navy.

On the page, the font is 16px, so `6.25em` is 100px. And `2lh`, two line heights, is only 36px in my Chrome. Navy should stop before the middle of the mix, which makes no sense. In this case, the browser pushes the late position to the largest one before it: navy moves to 100px too. Sky blue has no position of its own, and the gradient is only `1q` long, about 1px, so it is pushed to 100px as well.

The result: red up to 100px, then sky blue. There is no room left for navy.

### 2. 40px to the right

`90%` makes a tile 360px wide, with the center of the disk at 180px. `5ch` is the width of five zeros, 40px with the default font. It shifts the tile, and the center goes to 220px. This is the red disk of the target.

### 3. Two windows

The `*` also gives this background to the paragraphs. `fixed` attaches it to the screen and not to the box of each one. So with the same font, a paragraph repaints what is behind it.

I checked without `fixed`: each paragraph draws its own disk, centered on itself, and the bands no longer line up.

The line height is `53q`, which is 50.08px. The letter `x` is there to create a line: without it, the paragraphs are 0px high and the whole red disk comes back. With the 50px margins, which merge between the two paragraphs, the bands start at 50px and at 150.08px.

### 4. Font size 0

Here is the same list, read by the page and by a paragraph:

| | Page, font 16px | Paragraph, font 0 |
| --- | --- | --- |
| `5ch` | 40px | 0 |
| `6.25em` | 100px | 0 |
| `2lh` | 36px | 100.16px |
| Disk | red, center at 220px | navy, center at 180px |

`5ch` is 0: the disk goes back to the center of the tile, 180px. `6.25em` is 0: the middle of the mix is at the center of the disk, so everything after it is navy.

`lh` does not follow the font size here, because the line height is written in `q`. `2lh` is 100.16px, and it gives the navy disk its radius.

It also hides the two letters, for free.

### 5. It has to be exactly 0

I tried `font:1q/53q`, a font of less than 1px. The hint is then at 6px, and a red glow spreads over the center of the navy disk. At 0, the change is clean.

## Golf notes

- Two colors, two positions, one property: no variable is needed to tell the two disks apart.
- The radius is written once for each disk, but never as a radius: `6.25em` for the red one, `2lh` for the navy one.
- `53q` is one character shorter than `50px`, for 0.08px more.
- `#ade` replaces `#a9dcef`. It is one level off on each channel, and the site gives 100%.
- `font` wants a font name after the size. A quote that is never closed gives an empty name, and the end of the file closes everything.
- No space after `%`: `90%fixed`.
- `<p>` needs no closing tag, and `margin:50` needs no unit in this old rendering mode.

---
title: "A 1ch that drops to zero: two cut rings in 142 characters"
ref: 2026-02-11
permalink: /2026/02/11/a-1ch-that-drops-to-zero/
description: "How one gradient on every element, with a radius that depends on the font, draws two rings and their slits in the February 11, 2026 CSS Battle target."
target: /assets/targets/2026-02-11.png
target_url: https://cssbattle.dev/play/J1qyZi2qKqGTVFz0TIm7
colors: ["#49c85b", "#30230a", "#ffffff"]
player: emohdaziz
chars: 142
score: 703.34
match: 100
code: |
  <p> <style>*{background:radial-gradient(1ch,#49c85b 32Q,#fff 0 53Q,#49c85b 0 74Q,#30230a 0 5lh,#49c85b);+*{margin:140;*{scale:16%9}font:0/5vw"
---

The February 11 target shows a brown ring and a smaller white ring on a green background. A vertical slit cuts both rings, and a horizontal slit cuts only the white one. Mohamed Ali gives the same gradient to every element. On html, it draws the two rings. On body and on a p, its radius drops to zero, so it is plain green. These two green boxes are the slits.

With **Teaching colors**, body and the p get their own colors, so you can see which one makes each slit.

{% include animations/2026-02-11.html lang=page.lang %}

## The code, spaced out

```css
<p>
&nbsp;                    /* a real no-break space: 1 character */
<style>
* {                       /* html, body, p */
  background:
    radial-gradient(
      1ch,                /* 8px on html, 0 on body and p */
      #49c85b 32Q,        /* green up to 30px */
      #fff 0 53Q,         /* white up to 50px */
      #49c85b 0 74Q,      /* green up to 70px */
      #30230a 0 5lh,      /* brown up to 90px */
      #49c85b             /* green everywhere else */
    );
  + * {                   /* body */
    margin: 140;          /* a 120 × 20px box is left */
    * {                   /* p */
      scale: 16% 9;       /* 19.2 × 180px */
    }
    /* size 0, lines of 20px, and an empty font name */
    font: 0/5vw"
```

## How it works

### 1. Two rings on html

CSS Battle pages have no doctype, so they are in quirks mode, and html fills the whole canvas. The center of its gradient is at (200, 150). The stops give the radii:

- `#49c85b 32Q` is green up to 30.24px (`1Q` is 0.945px).
- `#fff 0 53Q` is white up to 50.08px. Its `0` can't go back before 30.24px, so the white starts sharply there.
- `#49c85b 0 74Q` is green up to 69.92px.
- `#30230a 0 5lh` is brown up to 90px. `1lh` is the line height of html, 18px in my Chrome.

The last `#49c85b` has no position, so it is at the end of the radius. `1ch` is only 8px. That is before 90px, so this stop moves to 90px too, and the rest of the canvas is green.

### 2. A small box in the middle

`+*` inside `*` means `*+*`: an element that comes right after another one, with the same parent. Here, that is only body, which comes after head. The p is alone in body, and `<style>` is alone in the p.

body gets a margin of 140px on every side. In quirks mode, it fills the height that is left. So it is 400 - 2 × 140 = 120px wide and 300 - 2 × 140 = 20px tall, from (140, 140) to (260, 160). Its center is also (200, 150).

### 3. The radius drops to zero

body has the same gradient as html, around the same center. If `1ch` were still 8px, body would draw the same rings again, and you wouldn't see it.

But `font:0/5vw"` sets the font size of body to 0. In a font of size 0, `1ch` is 0 too. With a radius of 0, Chrome paints the whole box in the last color, and the other stops are not used. I checked with a separate box: a radius of `.01px` still gives rings, `0px` gives a plain color.

So body is a plain green bar, 120 × 20px. The white ring is 100px across, so the bar cuts it on both sides. The brown ring starts 70px from the center, and body stops at 60px. It stays whole there.

### 4. What the no-break space does

The p inherits the font of body: size 0, and lines of `5vw`, which is 5% of 400px, or 20px. A line keeps this height even when its text has no size.

But there must be a line. A no-break space is not white space for the HTML parser, and CSS doesn't collapse it. It stays in the p as one line of text, and the p is 120 × 20px, exactly like body. You can't see this text: at size 0, even a letter doesn't show.

Without the no-break space, or with a plain space, the p is 0px tall. Whatever the scale, it stays at 0.

The default margins of a p are `1em`, so they are 0 here too. The p sits right on top of body.

### 5. A vertical slit

The `*` inside `+*` is any element inside body: the p, and `<style>`, which isn't displayed.

`scale:16%9` cuts the width down to 16% and makes the height 9 times bigger, around the center. The p is now 19.2 × 180px. It goes from y = 60 to y = 240, the diameter of the brown ring. Its `1ch` is 0 as well, so it is plain green, and it cuts both rings from top to bottom.

### 6. A quote with nothing after it

`font` needs a font name. The `"` opens one, and the code ends there. At the end of a file, CSS closes the quote by itself. The name is an empty text, and the declaration is valid.

This line comes after the `}` of the inner rule, so it still belongs to body.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- One gradient for three elements. The green of the slits is the last color of the gradient, so body and the p need no background of their own.
- `1ch` is what turns the rings off. `1q` is one character shorter (141 characters), but it doesn't follow the font: body and the p draw rings too, and 1,884 pixels change.
- `font` does three jobs with one declaration: the radius of 0, the height of the p, and its margins of 0. With `font-size:0;line-height:5vw`, the same picture takes 158 characters.
- The final `"` is the shortest font name. Without it (141 characters), the whole `font` line is dropped, and 2,132 pixels change. With a one-letter name, `font:0/5vw a`, the same picture takes 143 characters.
- `font` comes last so that the quote can stay open. With `font:0/5vw"";margin:140;*{scale:16%9`, the same picture takes 143 characters.
- The no-break space costs one character. Without it (141 characters), the vertical slit is gone, and 1,608 pixels change. A plain space (142 characters) gives the same result. Written `&nbsp;`, the same picture takes 147 characters.
- `+*` picks body and leaves the p out. With `;*{` instead of `;+*{` (141 characters), the p gets the margins too. Its width falls to 0, and 1,608 pixels change. With `}body{`, the same picture takes 144 characters.
- A stop at `0` starts where the last one ends. With the positions written twice, as in `#fff 32Q 53Q`, the same picture takes 148 characters.
- `5vw` is one character shorter than `20px`, and `5lh` one shorter than `90px`. Each of these takes 143 characters for the same picture.
- A `%` needs no space after it. With `.16 9`, the same picture takes 143 characters.
- In quirks mode, the margin needs no unit. With `140px`, the same picture takes 144 characters.
- Nothing is closed at the end. With `"}}</style>`, the same picture takes 153 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 859 pixels differ from the target, with the same rule as in the golf notes.

- 160 of them are on the edges of the vertical slit. It is 19.2px wide in the code and 20px wide in the target. On my render, the columns at x = 190 and x = 209 are a mix of green and ring color. With `scale:calc(1/6)9`, the p is exactly 20px wide, and these 160 pixels match.
- The other 699 are less than 1px from the curved edge of a ring. On my render, the color changes there in one step, while the target has mixed colors.

The straight edges of the horizontal slit are exact. The CSS Battle judge gives the official code a 100% match.

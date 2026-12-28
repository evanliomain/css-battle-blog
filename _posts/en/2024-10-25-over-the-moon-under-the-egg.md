---
title: "Over the moon, under the egg: two yellow ellipses in 103 characters"
ref: 2024-10-25
permalink: /2024/10/25/over-the-moon-under-the-egg/
description: "How a middle dot, stretched 53 times, and two of its shadows draw the bitten ellipse and the whole one of the October 25, 2024 CSS Battle target."
target: /assets/targets/2024-10-25.png
target_url: https://cssbattle.dev/play/U6jnytK2S70tvGlRINya
colors: ["#623070", "#62306d", "#f7ec80"]
player: beo
chars: 103
score: 749.87
match: 100
code: |
  ·<body bgcolor=62307 text=F7EC8 style=margin:49%211q;scale:53+42.4;text-shadow:-1.44q+0#62306D,-.9vh+0>
---

The October 25 target shows two pale yellow ellipses side by side, on a purple background. The left one has a bite missing on its right, like a moon. The right one is whole, like an egg. Beo types a single middle dot, 2px wide, and stretches it until it becomes the egg. A yellow shadow makes the moon. A second shadow, purple, sits between the two. It overlaps both, but it only bites the moon: it goes over one and under the other.

Use **Teaching colors** to see the purple shadow, which has almost the same color as the background.

{% include animations/2024-10-25.html lang=page.lang %}

## The code, spaced out

```css
·                              /* the only thing drawn: a middle dot */
<body
  bgcolor=62307                /* read as #623070: the canvas */
  text=F7EC8                   /* read as #F7EC80: the dot, and one shadow */
  style=
    margin:49%211q;            /* 196px at the top, 199.37px on the sides */
    scale:53+42.4;             /* 53 times wider, 42.4 times taller */
    text-shadow:
      -1.44q+0#62306D,         /* purple: 1.36px to the left, before the scale */
      -.9vh+0                  /* yellow: 2.7px to the left, before the scale */
>
```

This version is only for reading. In the real code, the value of `style` has no space and no line break.

## How it works

The drawing depends on the font, and the code names none. My Chrome then uses Times. With Liberation Serif, a free font, the ellipses have the size of the target, but they are not in the right place. I come back to this at the end. I measured the sizes below with that font, and the animation puts the shapes where the target has them.

### 1. A dot, then a body

The code starts with the dot. The browser opens body by itself to put it in. When it reads `<body …>` just after, body already exists: it only adds the attributes to it. I checked in the page: there is one body, with the three attributes, and the dot is inside.

There is nothing else on the page.

### 2. A dot stretched into an ellipse

The text has the default size, 16px. In Liberation Serif, the middle dot is then a disc 1.89px wide.

`scale:53+42.4` takes two numbers, one for the width and one for the height:

- 53 × 1.89 = 100px wide;
- 42.4 × 1.89 = 80px high.

53 / 42.4 is exactly 1.25, like 100 / 80. The disc becomes an ellipse with the proportions of the target.

### 3. The shadows are stretched too

The scale applies to everything body paints, once the text and its shadows are in place. So the small offsets of the shadows are also multiplied by 53:

| shadow | in the code | before the scale | on the canvas |
| --- | --- | --- | --- |
| yellow | `-.9vh` | 2.7px to the left | 143.1px to the left |
| purple | `-1.44q` | 1.36px to the left | 72.1px to the left |

`1vh` is 1% of the height of the canvas, so 3px. `1q` is a quarter of a millimeter, about 0.945px.

On the target, the two yellow ellipses are 144px apart, and the edge of the bite is 72px to the right of the left edge of the moon. So the purple copy is halfway between the other two.

### 4. Over one, under the other

The ellipses are 100px wide, and there are only 72px from one copy to the next. The purple one overlaps the moon on its left and the egg on its right, by 28px each time. Yet the target only has one bite.

It is a matter of order:

- in a list of shadows, the first one is painted on top. The purple is written first, so it covers the yellow shadow;
- the text is painted over all its shadows. So the dot covers the purple.

To check, I turned the purple shadow red. It cuts the moon, and stops at the edge of the egg. With the two shadows written the other way round, the bite is gone.

### 5. A body of 1.28px

`scale` stretches body around its own center. Everything depends on how far the dot is from this center.

The page is 400px wide, and `211q` is 199.37px on each side. Only 1.28px are left for body, centered on x = 200. The line of text starts at its left edge, and the dot sticks out on the right.

On the target, the center of the egg is at x = 272, so 72px to the right of the center of body. Before the scale, that is 72 / 53 = 1.36px.

So the side margins have to be precise. They move the start of the line, but not the center of body, and the gap between the two is multiplied by 53. With `210q`, the margins lose 0.94px, and the shapes move by 49.8px.

The top margin is quieter. `49%` is counted on the width of the page, even at the top: 196px. body is one line high, 18px, so its center is at y = 205. When this margin changes, the dot and the center of body move together. With `48%`, 4px less, the shapes only go up by 4px.

### 6. Two purples

`bgcolor` and `text` are old attributes. They need no `#`, and they add a 0 when the last digit is missing: `62307` becomes `#623070`, and `F7EC8` becomes `#F7EC80`. The colors of the target are `#62306d` and `#f7ec7d`: three levels of blue away.

In a shadow, there is no such trick. A color with a `#` needs 3, 4, 6 or 8 digits, so `#62306D` is written in full. It is the exact purple of the target, but not the one of the canvas. In my render, 5,119 pixels of the purple shadow are three levels of blue away from the background around them. I can't see it with my eyes.

## Golf notes

I made these renders with Liberation Serif. "The same picture" means that no pixel changes, compared with the official code. Otherwise, a pixel counts as changed when one of its channels moves by more than 8.

- Without the purple shadow (87 characters), the moon is a whole ellipse, and 1,217 pixels change. That is the size of the bite. With the two shadows swapped (103 characters too), I get the same 1,217 pixels.
- Without the yellow shadow (95 characters), the moon is gone, and 5,323 pixels change.
- The yellow shadow has no color. With `#F7EC80` written there too, the same picture takes 110 characters.
- The purple one needs its own. Without `#62306D` (96 characters), it is yellow, the three ellipses merge, and 5,385 pixels change.
- The `+` signs save the quotes around `style`. A `+` starts a new number, where a space would end the attribute. With spaces and quotes, the same picture takes 105 characters. With spaces and no quotes (103 characters), the style stops at `scale:53`: there are no shadows, the egg is 100px high, and 7,197 pixels change.
- The `+0` is needed. A shadow has two offsets, and without one of them (101 characters), the whole list is ignored: 5,322 pixels change.
- No space after a `%`, so `49%211q` holds together. With `196+211q`, the same picture takes 104 characters.
- `211q` is hard to replace. With `199` (102 characters), the shapes are 18.8px too far to the left, and 6,487 pixels change. With `199.37px`, the same picture takes 107 characters.
- `-.9vh` is one character shorter than `-2.7px`, which gives the same picture. `-1.44q` is one shorter than `-1.36px`: with this one, 27 pixels change.
- `scale` takes the two numbers directly. With `transform:scale(53,42.4)`, the same picture takes 114 characters. With a single number, `scale:53` (98 characters), the ellipses become discs, and 3,687 pixels change.
- The color of the text is shorter as an attribute. With `color:F7EC80;` in `style`, the same picture takes 105 characters.
- The attributes do without their last 0 and their `#`. With both zeros, the same picture takes 105 characters. With a `#` in front of both, it takes 105 too.
- The attributes replace a style sheet. With `<style>&>*{`, spaces, the same colors in CSS and nothing closed at the end, the same picture takes 108 characters.
- The dot is one character. Written `&middot;`, the same picture takes 110. With a period (103 characters too), nothing is left on the canvas: the period sits lower in the line, and the scale sends it below the canvas.
- body is never closed. With `</body>`, the same picture takes 110 characters. But the last `>` is needed: without it (102 characters), the tag is never finished, and the whole canvas is white.

## If you try it at home

I count a pixel as different from the target when a channel is more than 20 away.

In my Chrome (version 159 when this was written, on a Mac), the official code uses Times, and 15,247 pixels differ. The picture has the right shapes, but the dot makes ellipses of 98 × 78px. The egg is at x = 210 to 308 and y = 153 to 231. On the target, it is at x = 222 to 322 and y = 110 to 190.

With Liberation Serif, the ellipses are 100 × 80px, like on the target. But they are about 35px too far to the right and 42px too low, and 18,081 pixels differ. At this scale, that is very little: before it, the dot is only 0.66px too far to the right and 1px too low.

To check, I moved the dot by these two lengths, inside the scale. This is what I get:

| | my render, moved | target |
| --- | --- | --- |
| moon, left edge | x = 78.6 | x = 78 |
| bite, at y = 150 | x = 149.5 | x = 150 |
| egg | x = 221.7 to 321.9 | x = 222 to 322 |
| top and bottom | y = 110 and 190 | y = 110 and 190 |

469 pixels still differ, all of them less than 2px away from an edge. The dot of the font is not a perfect disc, but it is very close.

A doctype changes nothing here: every length has its unit, and I get the same picture. The CSS Battle judge gives the official code a 100% match.

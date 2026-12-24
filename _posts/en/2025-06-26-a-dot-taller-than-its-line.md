---
title: "A dot taller than its line: two lobed discs and two small ones in 148 characters"
ref: 2025-06-26
permalink: /2025/06/26/a-dot-taller-than-its-line/
description: "How one dotted border, at three sizes, and six no-break spaces draw the two lobed shapes and the two small discs of the June 26, 2025 CSS Battle target."
target: /assets/targets/2025-06-26.png
target_url: https://cssbattle.dev/play/i4qDcCUHlv4Ru78Bq6z9
colors: ["#243d84", "#d9d9d9"]
player: jrojko
chars: 148
score: 697.6
match: 100
code: |
   <p> <p> <p> <p> <p> <style>&{margin:19%30;background:#243D84;*{border-inline:dotted 26vw#D9D9D9;*{margin:21%98;zoom:.2;+*{margin:-54-59%52;zoom:.66
---

The June 26 target shows two big gray shapes on a navy blue background, one the mirror of the other. Each is a disc with a round lobe at the bottom, on the inner side. Two small gray discs sit between them. Juraj Rojko draws everything with one dotted border, given to body and to five p. Each dot is a disc. `zoom` gives the dots their three sizes, and a no-break space, which nobody sees, gives each p its height.

Use **Teaching colors** to tell the dots of body, of the first p and of the other four p apart.

{% include animations/2025-06-26.html lang=page.lang %}

## The code, spaced out

```css
&nbsp;<p>&nbsp;<p>&nbsp;<p>&nbsp;<p>&nbsp;<p>&nbsp;    /* a line in body, then five p of one line */
<style>
& {                                    /* html */
  margin: 19%30;                       /* 76px and 30px */
  background: #243D84;                 /* the canvas */
  * {                                  /* body and the p */
    border-inline: dotted 26vw#D9D9D9; /* 104px, on the left and on the right */
    * {                                /* the five p */
      margin: 21%98;
      zoom: .2;                        /* dots of 20px */
      + * {                            /* the last four p */
        margin: -54-59%52;             /* back over the dots of body */
        zoom: .66                      /* dots of 68px */
```

## How it works

### 1. Each level changes the previous one

The browser adds html, head and body. The `<style>` tag ends up inside the last p. head and style are not displayed.

- `&` matches html;
- the first `*` matches everything inside html: body and the five p. They all get the border;
- the second `*` matches what is inside one of those elements. body is out, so only the five p are left;
- `+*` matches the ones that come right after another. The first p has no element before it, so the last four are left.

### 2. body draws the big discs

The vertical margin of html is a percentage of the width: 19% of 400 is 76px. body keeps its default margin of 8px. It starts at x = 30 + 8 = 38 and y = 76 + 8 = 84. The page has no doctype, so it is in quirks mode, and body fills the height of html. In my Chrome, it is 324px wide and 105.7px high.

`26vw` is 26% of 400: 104px. In a dotted border, a dot is as wide as the border is thick. At 105.7px high, body only has room for one dot on each side. These are the two big discs, 104px wide.

### 3. The first p draws the small discs

`zoom:.2` divides the lengths of p by five: 104 × 0.2 = 20.8px for the border, which my Chrome rounds down to 20px. The text shrinks too: in my Chrome, the line is 3px high.

The percentages do not shrink. They are still taken from the inside of body, which is 324 − 2 × 104 = 116px wide. So the margins of p are 21% of 116 = 24.4px at the top, and 98 × 0.2 = 19.6px on the sides.

The first no-break space, before the first `<p>`, makes a line of text in body, 18px high. p comes after it: 84 + 18 + 24.4 = 126.4. Its dots go from y = 126 to y = 146.

### 4. The other four p draw the lobes

For these, `zoom:.66` replaces `zoom:.2`. The two do not multiply, because the p are side by side in the page and not one inside the other. The border is 104 × 0.66 = 68.64px, and my Chrome paints 68px dots.

The margins are negative:

- `-59%` of 116 is -68.44px on each side, about the thickness of the border. The dots of p go over the ones of body;
- `-54` is -35.6px at the top. It moves the second p up, above the first one;
- `52` is 34.3px at the bottom. Between two p, 34.3 − 35.6 leaves -1.3px: the lines are almost against each other.

### 5. The dot sticks out of its box

A p is only as high as its line: 13px for the last four in my Chrome. The dot is 68px high. The browser does not shrink it and does not cut it. The dot starts at the top of the box and sticks out at the bottom.

So the four dots overlap, each one a little lower than the one before. Together, they look like one dot dragged down. Between two dots 12px apart, the edge only goes in by about 0.5px, so it looks straight.

This edge is at x = 74 + 68 = 142, and the right edge of the big disc is at 38 + 104 = 142. The two line up, and the inner side of the shape goes straight down.

On the target, I measure these discs, on the left half:

| | x | y | width |
| --- | --- | --- | --- |
| big disc | 38 to 142 | from 84 | 104px |
| lobe | 74 to 142 | down to 216 | 68px |
| small disc | 162 to 182 | 126 to 146 | 20px |

## Golf notes

Below, "the same picture" means that no pixel changes, compared with my render of the official code.

- The no-break spaces are the only content. Without them (142 characters), every p has a height of 0 and draws nothing: only the two big discs are left, 9px higher, and 9,886 pixels change. With plain spaces (148 characters), the result is the same as with nothing.
- Without the very first one (147 characters), the margin of the first p goes out of body and pushes it down: the big discs start at y = 100, and 8,080 pixels change.
- The number of p sets the length of the lobe. With one `<p>` and its no-break space less (144 characters), the lobe ends 12px higher and 1,875 pixels change.
- The rules are nested, and `+*` is enough for the last four p. With the rules of p written side by side in html, `p{` and `p+p{`, the same picture takes 149 characters.
- Without the `+*` rule (119 characters), there are five pairs of small dots, one under the other, and 7,675 pixels change.
- `border-inline` keeps the left and right borders only. With `border` (141 characters), every box also gets one at the top and one at the bottom, body grows to 908px, and 14,717 pixels change.
- `26vw` is one character shorter than `104px`: the same picture then takes 149 characters.
- A minus sign and a percent sign separate two values. With a space in `-54 -59%52`, the same picture takes 149 characters. It also takes 149 with a space before the `#` of the border.
- The lengths have no unit: quirks mode reads them as pixels. With `px`, the same picture takes 157 characters, one of them for the space that `-54px -59%` needs.
- Nothing is closed at the end. With `}}}}</style>` added, the same picture takes 160 characters.

## If you try it at home

In my Chrome (version 159 when this was written), the lobes are too long: they end at y = 221, and at y = 216 on the target. In all, 1,538 pixels differ from the target by more than 5 levels out of 255.

The height of the lines makes this gap. With `line-height:17px` added to the last four p, their lines go from 13px to 11.2px and the lobes end at y = 216. There are 881 different pixels left, all on the edges of the shapes. The animation uses these 11.2px lines.

The page must have no doctype. With one, the margins without a unit are ignored, and 44,455 pixels change. The CSS Battle judge gives the official code a 100% match.

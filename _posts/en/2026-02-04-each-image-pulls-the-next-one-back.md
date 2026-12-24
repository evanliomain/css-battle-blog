---
title: "Each image pulls the next one 400px back: five frames and a line in 162 characters"
ref: 2026-02-04
permalink: /2026/02/04/each-image-pulls-the-next-one-back/
description: "How four empty images, a paragraph and the borders of html draw the rounded frames and the line of the February 4, 2026 CSS Battle target."
target: /assets/targets/2026-02-04.png
target_url: https://cssbattle.dev/play/Ea6uilvzcx1TUyrd1u1J
colors: ["#ffffff", "#ac778b"]
player: gunnar
chars: 162
score: 685.41
match: 100
code: |
  <img><img></p><img><img><style>&{&,* *{outline:5vw solid#FFF;border:32q solid#AC778B}* *{border-radius:11q;margin:32-632 32 172}border-width:0 190}p{margin:-12-28
---

The February 4 target shows a white vertical line in the middle of a mauve background, with a rounded white frame at the center. Four more frames, two on each side, are cut in half by the edges of the canvas. Gunnar Bittersmann draws the frames with four empty images and a paragraph. The margins of each image pull the next one 400px back, from the right edge to the left one. The line is a strip of bare page between the two borders of html.

**Wide view** shows the halves of the frames that are outside the canvas. With **Teaching colors**, html, the images, the paragraph and the outlines have different colors.

{% include animations/2026-02-04.html lang=page.lang %}

## The code, spaced out

```css
<img><img></p><img><img>          /* </p> alone creates an empty p */
<style>
& {                               /* html */
  &, * * {                        /* html, the images and p, not body */
    outline: 5vw solid #FFF;      /* 20px */
    border: 32q solid #AC778B;    /* 30px */
  }
  * * {                           /* the images and p */
    border-radius: 11q;           /* 10.4px */
    margin: 32 -632 32 172;       /* not for p, see the end */
  }
  border-width: 0 190             /* html: only left and right */
}
p {
  margin: -12 -28                 /* wins over the margin above */
```

## How it works

### 1. The rules skip body

At the top level, `&` is html. Inside it, `* *` means an element inside another element, itself inside html. That leaves out html, head and body. The four images and the paragraph are matched. The `<style>` is matched too, but it is not displayed.

So the first rule, `&,* *`, gives the outline and the border to html, the images and the paragraph. body gets nothing, and keeps the 8px margin that the browser gives it.

### 2. html: two borders and a strip of page

`32q` is 30.2px, and Chrome rounds a border down to a whole pixel: 30px. For html, `border-width:0 190` comes after the first rule and replaces that thickness: 0 at the top and bottom, 190px on the left and right.

html is 400px wide, so 400 - 190 - 190 = 20px are left in the middle, from x = 190 to x = 210. Nothing in the code has a background. The white of the vertical line is the color of the empty page.

html also has the white outline. An outline is drawn around the box, and html fills the canvas, so this one is outside.

### 3. An empty image is a square

An `<img>` without a file is 0 × 0px here. With 30px of border on each side, it becomes a solid mauve square of 60 × 60px, rounded by 10.4px.

The outline adds 20px all around: `5vw` is 5% of 400px. It follows the rounded corners, and its outer edge has a radius of a little over 30px. The result is a white frame of 100 × 100px around a mauve square.

### 4. 400px back

body is a narrow column: 20 - 8 - 8 = 4px wide, from x = 198. The four values of the images' margin are 32px at the top, -632px on the right, 32px at the bottom and 172px on the left.

- The first image starts at 198 + 172 = 370. It is 60px wide, so its center is on the right edge of the canvas.
- The next one is shifted by 172 + 60 - 632 = -400px. It starts at x = -30, and its center is on the left edge.

As each image moves the line back instead of making it longer, the second one stays on the same line, even in a column of 4px.

Down, the line starts at y = 8 and is 32 + 60 + 32 = 124px tall. The images go from y = 40 to 100, and their frames from y = 20 to 120.

### 5. A closing tag that opens a paragraph

There is no `<p>` for the `</p>` to close. In that case the browser creates an empty paragraph. It is a block: it ends the first line of images, and the last two images go on a second line, below it.

The paragraph matches `* *` too, but `p{margin:-12-28` wins for the margin. `&` and `*` weigh nothing at the top level, and `p` is a tag name. I checked by moving this rule to the front of the `<style>`: the picture is the same.

### 6. The frame at the center

The paragraph has the same border and the same outline as the images. Its margins put it in place:

- -28px on the left and right: its width is 4 + 28 + 28 = 60px, from x = 170 to 230. That is exactly the room its two borders take.
- -12px at the top: the first line ends at y = 132, so the paragraph goes from y = 120 to 180.
- -12px at the bottom: the second line starts at 180 - 12 = 168.

Its frame goes from (150, 100) to (250, 200). The paragraph is in front of html, so its mauve square interrupts the line.

The images of the second line are at 168 + 32 = 200, 160px below the first ones. Their frames go from y = 180 to 280.

## Golf notes

Below, a pixel counts as changed when one of its channels moves by more than 8, compared with my render of the official code.

- `</p>` is an empty paragraph in 4 characters. With `<p>` (161 characters), the paragraph stays open, the last two images end up inside it, and 13,935 pixels change. With `<p></p>`, the same picture takes 165 characters. With `<hr>`, the tag is as short, but the last rule has to say `hr`: 163 characters.
- No width and no height is written. The borders make the squares.
- One margin places the four images. With `0` instead of `-632` (160 characters), each image is on its own line at the right edge, and 20,701 pixels change. With `-631` or `-633`, the two frames on the left move by 1px, and 544 pixels change.
- `&,* *` leaves body out. With `&,*` (160 characters), body gets a border too, and 37,863 pixels change.
- The outer `&{` pays for itself. Without nesting, with `&,* * *{`, `* * *{` and `&{border-width:0 190}`, the same picture takes 166 characters.
- `border-width` has to come after the border it changes. At the start of the block (163 characters, with one more `;`), html keeps 30px on its four sides, and 67,162 pixels change.
- The radius is in the second rule for a reason. In the first one, the code is also 162 characters long, but html gets rounded corners: the white page shows in the four corners of the canvas, and 134 pixels change.
- `5vw` and `32q` are each one character shorter than `20px` and `30px`. With either of these, the same picture takes 163 characters.
- `11q` is 10.4px. With `10px` (163 characters), 593 pixels change in the corners. A radius needs a unit: with `10`, the corners are square, and 3,081 pixels change.
- The minus sign and the `#` need no space before them. With `32 -632`, `-12 -28` or `solid #FFF`, the same picture takes 163 characters.
- The page has no doctype, so it is in quirks mode, and margins and border widths need no unit. With `32px -632px 32px 172px`, `0 190px` and `-12px -28px`, the same picture takes 178 characters. With these units and a doctype, each line of images is 4px taller, the shapes below the first one move down, and 2,850 pixels change.
- Nothing is closed at the end. With `}</style>`, the same picture takes 171 characters.

## If you try it at home

In my Chrome (version 159 when this was written), 684 pixels differ from the target, with the same rule as in the golf notes. They are all at the rounded corners of the five frames. The straight edges and the two colors are identical.

The images on the right stick out of the canvas, so the page is 430px wide. If your browser shows scroll bars that take some room, html is narrower: with bars of 15px, the vertical line is only 5px wide, from x = 190 to 195. The CSS Battle judge gives the official code a 100% match.

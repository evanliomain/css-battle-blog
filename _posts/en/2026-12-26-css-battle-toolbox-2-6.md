---
title: "CSS Battle Toolbox 2.6: film your battle for a Short"
layout: article
kicker: CSS Battle Toolbox
ref: toolbox-2-6
permalink: /2026/12/26/css-battle-toolbox-2-6/
description: "CSS Battle Toolbox 2.6 adds a Shorts mode: your code, the DOM tree, the output and the target on a 9:16 stage, every button beside it, your webcam and your channel's signature. And the tools are back in Versus battles."
cover: /assets/toolbox/2.6/cover.webp
---

A battle is hard to film for a Short. The page is wide, the video is tall. You have to crop, zoom, then follow the code and the output, each on its own side of the screen. And once it is online, YouTube puts its buttons on top.

[CSS Battle Toolbox](https://chromewebstore.google.com/detail/css-battle-toolbox/emdpbenabkkocjldgifjkciijdmcflin) 2.6 adds a Shorts mode, which lays the battle out for the camera. And the tools are back in Versus battles.

## A stage in the middle of the screen

Open the Toolbox menu, above the editor, and pick "Toggle Shorts mode".

<figure class="shot">
  <img src="{{ '/assets/toolbox/2.6/menu.webp' | relative_url }}" alt="The Toolbox menu open above the editor, with three entries: Toggle increment mode, Toggle Shorts mode and Configure CSS Battle Toolbox" width="1120" height="320" loading="lazy">
</figure>

The page rearranges itself around a 9:16 stage, the shape of a Short. What the audience watches is on it: the name of the battle, the number of characters, your code, the DOM tree, the output and the target. Everything you need to play stays beside it: the output tools and the leaderboard on the left, Minify, Submit, the colors and the units on the right.

<figure class="shot">
  <img src="{{ '/assets/toolbox/2.6/stage.webp' | relative_url }}" alt="The Simply Square battle in Shorts mode. In the middle, between two yellow lines, the vertical stage: the title and {93}, the code, the html, body, p tree, then the output and the target side by side. On the left, the output tools, the scores, the leaderboard and the Exit Shorts, Channel and Webcam buttons. On the right, Prettify, Minify, Submit, the colors and the units" width="1440" height="810" loading="lazy">
  <figcaption>The stage in the middle, the buttons on each side.</figcaption>
</figure>

It is still the real page. You type in the same editor, and the output follows. The DOM tree grows upwards as you add tags. Past eight, it scrolls, to leave room for the code.

## Nothing important under YouTube's buttons

YouTube shows its icons at the top of a Short, the name of the channel at the bottom, and the like and comment buttons on the right. I measured these areas on a phone. The title starts below the icons, the code stays above the buttons, and the bottom of the stage is empty on purpose: that is where YouTube writes.

## The score shows once you earned it

When you submit your code, the score shows above the output. As soon as you change the code, it goes away, until the next submission. So an old score never sits next to new code.

## Your webcam in place of the target

Press "Webcam", at the bottom left. Your picture takes the place of the target on the stage. The target moves to the right of the stage: you still see it, and the audience sees you.

<figure class="shot">
  <img src="{{ '/assets/toolbox/2.6/webcam.webp' | relative_url }}" alt="The same page with the webcam: on the stage, a drawn character with glasses next to the output. The target is now in the right column. The Webcam button is outlined in yellow, with a list to pick the webcam" width="1440" height="810" loading="lazy">
  <figcaption>The webcam on the stage, the target in the right column. Here, a drawn character plays my part.</figcaption>
</figure>

Several webcams? Pick one in the list next to the button, the extension remembers your choice. It shows the picture and nothing else: it does not record it, does not send it anywhere, and leaves the microphone alone.

## Sign your Shorts

The "Channel" button opens a small panel: the name of your channel, a link, a color and a logo. The signature sits to the right of the DOM tree. The color goes to the link, the number of characters and the score.

<figure class="shot">
  <img src="{{ '/assets/toolbox/2.6/channel.webp' | relative_url }}" alt="The Channel panel open on the left of the stage, with the Name, Link, Color and Logo fields filled in. On the stage, to the right of the DOM tree: @your-channel, your-site.com in orange and the logo" width="1440" height="585" loading="lazy">
  <figcaption>What you fill in on the left shows on the stage right away.</figcaption>
</figure>

You only do it once: it is kept on your computer for the next battles.

## To film it

The extension sets the picture up, it does not record the video. Use your usual software, such as OBS, and crop to the stage. The thin line around it is drawn on the outside: an exact 9:16 crop leaves it out.

The stage takes the full height of the window. Put Chrome in full screen to get the sharpest picture.

## The tools are back in Versus

Version 2.5 did not get its own post, so here it is. In a Versus battle, the tools are there again, next to the editor, the output and the target. They touch neither the timer nor your opponent's preview.

And if you refresh the page in the middle of a game, you get back the code cssbattle kept. Before, the starting template could overwrite it.

## Good to know

- Shorts mode works on battles and daily targets, not in Versus.
- It stays on when you refresh the page or go to another target, but only in that tab.
- To leave it, press "Exit Shorts", at the bottom left, or use the menu again.
- The 📷 button and the rulers on the target work in this mode too. The screenshot then takes the output alone, without the DOM tree.

## Get it

The update comes through the [Chrome Web Store](https://chromewebstore.google.com/detail/css-battle-toolbox/emdpbenabkkocjldgifjkciijdmcflin), and Chrome installs it by itself. The code and the full changelog are on [GitHub](https://github.com/evanliomain/css-battle-toolbox). A bug or an idea? Open an issue there. And if you film a Short with it, send me the link!

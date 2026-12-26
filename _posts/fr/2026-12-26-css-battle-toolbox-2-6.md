---
title: "CSS Battle Toolbox 2.6 : filmez votre battle pour un Short"
layout: article
kicker: CSS Battle Toolbox
ref: toolbox-2-6
permalink: /fr/2026/12/26/css-battle-toolbox-2-6/
description: "CSS Battle Toolbox 2.6 ajoute un mode Shorts : votre code, l'arbre du DOM, le rendu et la cible sur une scène 9:16, tous les boutons à côté, votre webcam et la signature de votre chaîne. Et les outils reviennent dans les battles Versus."
cover: /assets/toolbox/2.6/cover.webp
---

Une battle se filme mal pour un Short. La page est large, la vidéo est haute. Il faut recadrer, zoomer, puis suivre le code et le rendu, qui sont chacun d'un côté de l'écran. Et une fois en ligne, YouTube pose ses boutons par-dessus.

[CSS Battle Toolbox](https://chromewebstore.google.com/detail/css-battle-toolbox/emdpbenabkkocjldgifjkciijdmcflin) 2.6 ajoute un mode Shorts, qui range la battle pour la caméra. Et les outils reviennent dans les battles Versus.

## Une scène au milieu de l'écran

Ouvrez le menu de la Toolbox, au-dessus de l'éditeur, et choisissez « Toggle Shorts mode ».

<figure class="shot">
  <img src="{{ '/assets/toolbox/2.6/menu.webp' | relative_url }}" alt="Le menu de la Toolbox ouvert au-dessus de l'éditeur, avec trois entrées : Toggle increment mode, Toggle Shorts mode et Configure CSS Battle Toolbox" width="1120" height="320" loading="lazy">
</figure>

La page se réorganise autour d'une scène 9:16, le format d'un Short. Ce que le public regarde est dessus : le nom de la battle, le nombre de caractères, votre code, l'arbre du DOM, le rendu et la cible. Tout ce qui vous sert à jouer reste à côté : les outils de rendu et le classement à gauche, Minify, Submit, les couleurs et les unités à droite.

<figure class="shot">
  <img src="{{ '/assets/toolbox/2.6/stage.webp' | relative_url }}" alt="La battle Simply Square en mode Shorts. Au milieu, entre deux lignes jaunes, la scène verticale : le titre et {93}, le code, l'arbre html, body, p, puis le rendu et la cible côte à côte. À gauche, les outils de rendu, les scores, le classement et les boutons Exit Shorts, Channel et Webcam. À droite, Prettify, Minify, Submit, les couleurs et les unités" width="1440" height="810" loading="lazy">
  <figcaption>La scène au milieu, les boutons de chaque côté.</figcaption>
</figure>

C'est toujours la vraie page. Vous tapez dans le même éditeur, et le rendu suit. L'arbre du DOM grandit vers le haut à mesure que vous ajoutez des balises. Au-delà de huit, il défile, pour laisser de la place au code.

## Rien d'important sous les boutons de YouTube

YouTube affiche ses icônes en haut d'un Short, le nom de la chaîne en bas et les boutons « J'aime » et commentaires à droite. J'ai mesuré ces zones sur un téléphone. Le titre commence sous les icônes, le code reste au-dessus des boutons, et le bas de la scène est vide exprès : c'est là que YouTube écrit.

## Le score arrive quand vous l'avez gagné

Quand vous envoyez votre code, le score s'affiche au-dessus du rendu. Dès que vous retouchez le code, il disparaît, jusqu'à l'envoi suivant. Un ancien score ne traîne donc jamais à côté d'un nouveau code.

## Votre webcam à la place de la cible

Appuyez sur « Webcam », en bas à gauche. Votre image prend la place de la cible sur la scène. La cible, elle, passe à droite de la scène : vous la voyez toujours, et le public vous voit.

<figure class="shot">
  <img src="{{ '/assets/toolbox/2.6/webcam.webp' | relative_url }}" alt="La même page avec la webcam : sur la scène, un personnage dessiné, avec des lunettes, à côté du rendu. La cible est maintenant dans la colonne de droite. Le bouton Webcam est entouré de jaune, avec une liste pour choisir la webcam" width="1440" height="810" loading="lazy">
  <figcaption>La webcam sur la scène, la cible dans la colonne de droite. Ici, un personnage dessiné joue mon rôle.</figcaption>
</figure>

Vous avez plusieurs webcams ? Choisissez dans la liste à côté du bouton, l'extension retient votre choix. Elle affiche l'image et rien d'autre : elle ne l'enregistre pas, ne l'envoie nulle part, et ne touche pas au micro.

## Signez vos Shorts

Le bouton « Channel » ouvre un petit panneau : le nom de votre chaîne, un lien, une couleur et un logo. La signature se place à droite de l'arbre du DOM. La couleur s'applique au lien, au nombre de caractères et au score.

<figure class="shot">
  <img src="{{ '/assets/toolbox/2.6/channel.webp' | relative_url }}" alt="Le panneau Channel ouvert à gauche de la scène, avec les champs Name, Link, Color et Logo remplis. Sur la scène, à droite de l'arbre du DOM : @your-channel, your-site.com en orange et le logo" width="1440" height="585" loading="lazy">
  <figcaption>Ce que vous remplissez à gauche s'affiche aussitôt sur la scène.</figcaption>
</figure>

Vous ne le faites qu'une fois : c'est gardé sur votre ordinateur pour les prochaines battles.

## Pour filmer

L'extension prépare l'image, elle n'enregistre pas la vidéo. Utilisez votre logiciel habituel, comme OBS, et recadrez sur la scène. La fine ligne autour est dessinée à l'extérieur : un cadrage 9:16 exact la laisse dehors.

La scène prend toute la hauteur de la fenêtre. Passez Chrome en plein écran pour avoir l'image la plus nette.

## Les outils de retour en Versus

La version 2.5 n'avait pas eu son article, alors la voici. Dans une battle Versus, les outils sont de nouveau là, à côté de l'éditeur, du rendu et de la cible. Ils ne touchent ni au chronomètre ni à l'aperçu de votre adversaire.

Et si vous rafraîchissez la page en pleine partie, vous retrouvez le code que cssbattle a gardé. Avant, le modèle de départ pouvait l'écraser.

## Bon à savoir

- Le mode Shorts marche sur les battles et les cibles du jour, pas en Versus.
- Il reste actif si vous rafraîchissez la page ou passez à une autre cible, mais seulement dans cet onglet.
- Pour en sortir, appuyez sur « Exit Shorts », en bas à gauche, ou repassez par le menu.
- Le bouton 📷 et les règles sur la cible marchent aussi dans ce mode. La capture prend alors le rendu seul, sans l'arbre du DOM.

## L'installer

La mise à jour arrive par le [Chrome Web Store](https://chromewebstore.google.com/detail/css-battle-toolbox/emdpbenabkkocjldgifjkciijdmcflin), et Chrome l'installe tout seul. Le code et le changelog complet sont sur [GitHub](https://github.com/evanliomain/css-battle-toolbox). Un bug ou une idée ? Ouvrez une issue là-bas. Et si vous filmez un Short avec, envoyez-moi le lien !

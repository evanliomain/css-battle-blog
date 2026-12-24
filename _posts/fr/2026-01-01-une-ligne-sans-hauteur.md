---
title: "Une ligne sans hauteur : deux X percés en 142 caractères"
ref: 2026-01-01
permalink: /fr/2026/01/01/une-ligne-sans-hauteur/
description: "Comment quatre images vides sur deux lignes, avec une marge négative qui pose une ligne sur l'autre, dessinent la cible CSS Battle du 1er janvier 2026."
target: /assets/targets/2026-01-01.png
target_url: https://cssbattle.dev/play/2KupYkcntZudnUXHlLq1
colors: ["#f7cb70", "#7c3219"]
player: gunnar
chars: 142
score: 703.34
match: 100
code: |
  <body bgcolor=F7CB7><img><img><img><img><style>img{padding:20;border-block:64q solid#7C3219;rotate:45deg;margin:62 28-60%92;+*+*{rotate:-45deg
---

La cible du 1er janvier montre deux X bruns côte à côte, sur un fond jaune ocre. Chacun est fait de quatre rectangles autour d'un petit losange vide. Gunnar Bittersmann les dessine avec quatre images vides, deux par ligne. Une marge négative retire la hauteur de la première ligne : la seconde paire tombe donc exactement sur la première. Ensuite, les deux paires tournent en sens inverse.

Les **Couleurs pédagogiques** permettent de distinguer les deux paires, et la **Vue large** montre où serait la seconde ligne sans la marge négative.

{% include animations/2026-01-01.html lang=page.lang %}

## Le code, aéré

```css
<body bgcolor=F7CB7>                 /* #f7cb70 */
<img><img><img><img>                 /* deux par ligne */
<style>
img {
  padding: 20;                       /* un carré vide de 40 × 40 */
  border-block: 64q solid #7C3219;   /* une barre au-dessus, une en dessous */
  rotate: 45deg;
  margin: 62 28 -60% 92;             /* haut, droite, bas, gauche */
  + * + * {                          /* les images 3 et 4 */
    rotate: -45deg
```

## Comment ça marche

### 1. Une image vide, deux barres

Un `<img>` sans fichier n'a pas de contenu : je mesure 0 × 0. Il se place quand même sur une ligne de texte, et garde son padding, ses bordures et ses marges. `padding:20` met 20px de chaque côté : cela fait un carré vide de 40 × 40.

`border-block` ne règle que les bordures du haut et du bas. `64q` vaut 60,47px, et Chrome dessine 60px. Chaque image fait donc 40px de large et 160px de haut : une barre de 40 × 60, un trou de 40 × 40, et une autre barre de 40 × 60.

### 2. Deux images par ligne

body garde sa marge par défaut de 8px. Ses lignes vont donc de x = 8 à x = 392, soit 384px. Avec ses marges de gauche et de droite, une image prend 92 + 40 + 28 = 160px. Deux images prennent 320px. Il en faudrait 480 pour trois : la troisième passe donc à la ligne suivante. Il n'y a pas d'espace entre les balises, donc pas d'écart entre les images.

Avant toute rotation, je mesure :

| | x | y | centre |
| --- | --- | --- | --- |
| images 1 et 3 | 100 à 140 | 70 à 230 | (120 ; 150) |
| images 2 et 4 | 260 à 300 | 70 à 230 | (280 ; 150) |

Le haut est à 70 : 8px pour body, et 62px de marge.

### 3. Une ligne sans hauteur

Les images 3 et 4 sont sur la seconde ligne, mais à la même hauteur que les deux premières. C'est l'effet de `-60%`, la marge du bas. Une marge en pourcentage est une part de la largeur du parent, même en haut et en bas. Ici, c'est 60 % de 384px : −230,39px.

De la marge du haut à la bordure du bas, une image prend 62 + 160 = 222px. La marge du bas en retire davantage. Il ne reste rien pour la première ligne, et la seconde commence au même y.

La valeur exacte ne compte pas, du moment qu'elle est assez grande. Avec `-58%` ou `-99%`, aucun pixel ne change. Avec `-57%`, la marge est de −218,88px : les images 3 et 4 sont 3px plus bas, et 2 778 pixels changent.

### 4. Une paire tourne dans l'autre sens

`rotate` fait tourner chaque image autour de son centre. Les images 1 et 2 tournent de 45° dans le sens des aiguilles d'une montre : leurs barres vont en haut à droite et en bas à gauche.

Dans la règle imbriquée, `+*+*` veut dire `img+*+*` : un élément placé juste après un autre, lui-même placé juste après une image. C'est le cas des images 3 et 4. L'élément `<style>` est visé aussi, mais il n'est pas affiché. Les images 3 et 4 tournent de 45° dans l'autre sens, et donnent les deux autres branches.

### 5. Un losange vide au milieu

Les deux images d'un X ont le même centre : une fois tournés, leurs carrés vides se recouvrent donc exactement. Ce carré est posé sur un coin : c'est un losange, de 56,57px de large et de haut. Les barres partent de ses bords, et les quatre rectangles ne se touchent que par les coins. Rien n'y cache le fond : les images n'ont pas de fond à elles.

Chaque X fait 141,42px de large et de haut. Le premier va de x = 49,29 à x = 190,71, le second de x = 209,29 à x = 350,71. Les deux vont de y = 79,29 à y = 220,71.

### 6. Cinq chiffres pour une couleur

`bgcolor` est un vieil attribut, qui accepte presque n'importe quoi comme couleur. `F7CB7` n'a que cinq chiffres : Chrome ajoute un zéro à la fin, et je mesure `#f7cb70`. Le fond de la cible est `#f7cb71`, à un niveau de bleu près.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `F7CB7` économise le dernier chiffre de la couleur. Avec `F7CB71` (143 caractères), 100 821 pixels changent, d'un seul niveau.
- `padding:20` donne à l'image sa taille et son trou en une seule déclaration. Avec `width:40;height:40` à la place (150 caractères), Chrome dessine un contour gris clair autour du carré vide, et 867 pixels changent.
- `border-block` ne touche pas aux côtés. Avec `border` (136 caractères), chaque image fait 160px de large, et il n'en tient qu'une par ligne. Les quatre tombent au même endroit, et donnent un seul cadre penché : 25 496 pixels changent. Avec `border:solid#7C3219;border-width:64q 0`, la même image prend 151 caractères.
- `64q` prend un caractère de moins que `60px`, pour la même image.
- Sans la marge négative (`62 28 0 92`, 141 caractères), les images 3 et 4 sont 222px plus bas, et chaque X perd deux de ses branches. 10 509 pixels changent. Avec `-50%` (142 caractères), elles sont 30px plus bas, et 13 710 pixels changent.
- Le signe `%` se passe d'espace après lui. Avec `-240`, la même image prend 143 caractères, car il faut un espace avant `92`.
- Pas d'espace avant le signe moins, dans `28-60%`. Avec un espace, la même image prend 143 caractères.
- Pas d'unité dans le padding ni dans les marges : le mode quirks l'accepte. Avec `padding:20px`, la même image prend 144 caractères. Avec `margin:62px 28px -60%92px`, elle en prend 149.
- `+*+*` saute les deux premières images. Avec `+*` (140 caractères), l'image 2 tourne aussi dans l'autre sens, et le second X ne garde qu'une de ses deux diagonales : 5 682 pixels changent. Avec `&:nth-child(n+3)`, la même image prend 154 caractères.
- La seconde règle est imbriquée. Avec `}img+*+*{` à la place de `;+*+*{`, la même image prend 145 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 152 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les formes sont au même endroit que dans la cible. 101 736 pixels diffèrent, mais 99 502 d'un seul niveau : c'est le bleu du fond. Seuls 1 346 pixels diffèrent de plus de 10 niveaux, tous le long des bords en biais.

La page ne doit pas avoir de doctype. Avec un doctype, le padding et les marges sont ignorés, et les images font 0px de large : il ne reste que le fond. Avec les `px` en plus, 25 212 pixels changent encore, car la hauteur du texte compte alors dans chaque ligne. Avec aussi `line-height:0` sur body et `vertical-align:top` sur les images, l'image est de nouveau la même que la mienne. Le juge de CSS Battle donne 100 % au code officiel.

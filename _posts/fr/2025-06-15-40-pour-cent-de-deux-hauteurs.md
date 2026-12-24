---
title: "40 % de deux hauteurs : deux bandes entre des bords en damier en 97 caractères"
ref: 2025-06-15
permalink: /fr/2025/06/15/40-pour-cent-de-deux-hauteurs/
description: "Comment un seul fond en damier, dimensionné en pourcentages sur html et sur body, dessine les deux bandes et les blocs des bords de la cible CSS Battle du 15 juin 2025."
target: /assets/targets/2025-06-15.png
target_url: https://cssbattle.dev/play/Qx1UkyqCHWB3kxPMHxHq
colors: ["#334f9f", "#97ae41"]
player: h_blierzt
chars: 97
score: 758.69
match: 100
code: |
  <stylE>*{*{margin:50 0}background:42q 0/160%40%repeating-conic-gradient(#334F9F,25%,#97AE41 0 50%
---

La cible du 15 juin montre deux bandes bleues horizontales sur un fond vert olive. Le long des bords gauche et droit, des blocs bleus et verts alternent, et les couleurs y sont inversées : bleu là où le centre est vert, vert là où le centre est bleu. H_Bliertz donne le même fond en damier à html et à body. La hauteur de sa tuile fait 40 % de celle de la boîte. Les deux boîtes n'ont pas la même hauteur : le même code fait donc des rangées de 60px sur l'une et de 40px sur l'autre.

Les **Couleurs pédagogiques** permettent de distinguer les deux damiers, et la **Vue large** montre la tuile qui sort du canevas.

{% include animations/2025-06-15.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  * {                           /* body, à l'intérieur de html */
    margin: 50 0                /* 200px de haut, dès y = 50 */
  }
  background:
    42q 0                       /* première tuile à x = 39,69px */
    / 160% 40%                  /* 640 × 120px, puis 640 × 80px */
    repeating-conic-gradient(
      #334F9F,                  /* bleu, depuis 0 */
      25%,                      /* un repère, sans couleur à lui */
      #97AE41 0 50%             /* vert, de 25 % à 50 % */
```

## Comment ça marche

### 1. Deux boîtes, deux hauteurs

`*` vise html, head et body. head n'est pas affiché, deux boîtes reçoivent donc le fond.

La règle à l'intérieur, `*{margin:50 0}`, ne vise que les éléments contenus dans un autre. html n'a pas de parent, il garde donc une marge de 0. body reçoit 50px en haut et en bas, et 0 sur les côtés.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la fenêtre, et body remplit html, moins ses marges. Dans mon Chrome, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 0 à 400 | 50 à 250 | 400 × 200px |

### 2. Les mêmes pourcentages, deux tuiles

Dans `background`, la position vient avant la barre oblique et la taille après. La taille `160%40%` est une part de la boîte qui porte le fond :

| | largeur de la tuile | hauteur de la tuile |
| --- | --- | --- |
| html | 160 % de 400 = 640px | 40 % de 300 = 120px |
| body | 160 % de 400 = 640px | 40 % de 200 = 80px |

`42q` fait 42 quarts de millimètre. 1q fait environ 0,945px, les tuiles commencent donc à x = 39,69px, sur les deux boîtes. Le `0` les fait partir du haut de la boîte : y = 0 pour html, y = 50 pour body.

### 3. Quatre cases dans une tuile

Un dégradé conique tourne autour d'un point, dans le sens des aiguilles d'une montre, en partant du haut. Aucun point n'est donné ici, c'est donc le centre de la tuile. Chaque quart de tour remplit un quart de la tuile :

| quart | partie de la tuile | couleur |
| --- | --- | --- |
| 0 à 25 % | en haut à droite | bleu |
| 25 à 50 % | en bas à droite | vert |
| 50 à 75 % | en bas à gauche | bleu |
| 75 à 100 % | en haut à gauche | vert |

La liste de couleurs s'arrête à 50 %. `repeating-` la reprend pour l'autre moitié du tour. La tuile est un petit damier. Ses cases font 320 × 60px sur html, et 320 × 40px sur body.

### 4. Le 25% tout seul

`25%` est entre deux virgules, sans couleur. C'est un repère de transition : il déplace le milieu du fondu entre le bleu et le vert.

Le vert a un `0`. Une position ne peut pas être plus petite que celle qui la précède, ce `0` devient donc 25 %. Le repère et le début du vert sont au même endroit, et il ne reste aucune place pour un fondu. Le bord est net.

### 5. Trois colonnes

La moitié gauche de la tuile va de x = 39,69 à x = 359,69. C'est le centre de l'image, large de 320px. Vient ensuite la moitié droite, dont le canevas ne montre que les 40 premiers pixels. À gauche, les 40 premiers pixels du canevas sont la fin de la tuile précédente, donc un morceau de moitié droite aussi. C'est pour cela que les deux bords ont les mêmes couleurs.

### 6. Là où les deux damiers se rejoignent

body est peint par-dessus html et cache son milieu. Il ne reste que deux bandeaux de html, de 50px chacun, en haut et en bas.

- Celui du haut est un morceau de la première rangée de html (y = 0 à 60) : bleu sur les bords, vert au centre. La première rangée de body (y = 50 à 90) a les mêmes couleurs.
- Celui du bas est un morceau de la cinquième rangée de html (y = 240 à 300), encore avec les mêmes couleurs. La cinquième rangée de body (y = 210 à 250) les a aussi.

Rien ne se voit donc aux raccords, et les blocs des quatre angles font 50 + 40 = 90px de haut. Les trois autres rangées de body sont les rangées de 40px de l'image. Sur la cible, je mesure :

| | x | y | couleur |
| --- | --- | --- | --- |
| bandes | 40 à 360 | 90 à 130, 170 à 210 | bleu |
| grands blocs des bords | 0 à 40, 360 à 400 | 0 à 90, 210 à 300 | bleu |
| petits blocs des bords | 0 à 40, 360 à 400 | 130 à 170 | bleu |
| petits blocs des bords | 0 à 40, 360 à 400 | 90 à 130, 170 à 210 | vert |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les pourcentages font l'essentiel du travail. Avec une hauteur identique sur les deux boîtes, `160%40vh` et l'espace qu'il faut alors ajouter (99 caractères), les rangées de body font aussi 60px de haut, et 48 000 pixels changent.
- Sans la règle imbriquée (83 caractères), body n'a que la marge de 8px du navigateur. Il fait 284px de haut, et 30 952 pixels changent.
- Le `*` imbriqué prend trois caractères de moins qu'une règle à part. Avec `body{margin:50 0}` avant `*{`, la même image prend 100 caractères.
- La règle imbriquée vient en premier. Placée après le fond, elle peut perdre son `}`, mais il faut alors un `)` et un `;` après le fond. La même image prend 98 caractères.
- Avec `margin:50 0;` directement dans la première règle (95 caractères), html reçoit aussi la marge. Il ne fait plus que 200px de haut, body 100px, et 56 000 pixels changent.
- La deuxième valeur de la marge garde body aussi large que html. Avec `margin:50` (95 caractères), body fait 300px de large, ses colonnes se déplacent, et 20 200 pixels changent.
- Le repère économise deux caractères. Avec `#334F9F 0 25%`, qui donne au bleu ses deux positions, la même image prend 99 caractères. Avec `#334F9F 25%` (97 caractères aussi), le motif commence à 25 %, il ne reste plus de place pour le bleu, et tout le canevas est vert dans mon Chrome.
- Le `0` de `#97AE41 0 50%` rend le bord net. Sans lui (95 caractères), le bleu se fond dans le vert, et 119 870 pixels changent.
- `repeating-` prend dix caractères. Avec un simple `conic-gradient` et les couleurs écrites une seconde fois, `,#334F9F 0 75%,#97AE41 0`, la même image prend 111 caractères. Sans l'un ni l'autre (87 caractères), la case en bas à gauche de chaque tuile devient verte, les deux bandes disparaissent, et 25 680 pixels changent.
- `42q 0` a besoin de son `0`. Avec `42q` seul (95 caractères), les tuiles sont centrées en hauteur dans chaque boîte, et 60 000 pixels changent.
- La taille est dans le raccourci `background`. Avec un `background-size:160%40%` à part, la même image prend 115 caractères.
- Pas d'espace après un `%` : `160%40%repeating-` est lu comme trois valeurs. Avec `160% 40%`, la même image prend 98 caractères.
- La marge n'a pas d'unité : le mode quirks la lit en pixels. Avec `50px`, la même image prend 99 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 107 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 600 pixels diffèrent de la cible : les deux colonnes de pixels à x = 39 et x = 359, de haut en bas. `42q` fait 39,69px, un peu moins que 40, ces pixels sont donc un mélange du bleu et du vert. Chacun a au plus 33 niveaux d'écart sur 255 avec la cible. Avec `40px` à la place de `42q` (98 caractères), aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, html ne fait que 8px de haut, et 88 400 pixels changent. Ajouter `px` ne suffit pas : html fait 50px de haut, body n'a plus de hauteur, et 60 000 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

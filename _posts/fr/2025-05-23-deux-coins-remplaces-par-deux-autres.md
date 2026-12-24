---
title: "Deux coins remplacés par deux autres : quatre L verts en 126 caractères"
ref: 2025-05-23
permalink: /fr/2025/05/23/deux-coins-remplaces-par-deux-autres/
description: "Comment une seule bordure en tirets sur html, body et p dessine les quatre L verts de la cible CSS Battle du 23 mai 2025."
target: /assets/targets/2025-05-23.png
target_url: https://cssbattle.dev/play/qm1K1YMTq2lxmoVHc6C1
colors: ["#bfe33a", "#5a9f48"]
player: evan_combs
chars: 126
score: 720.37
match: 100
code: |
  <p><style>p{margin:280-360}*{margin:30 80;width:160;height:160;background:#BFE33A;border:#5A9F48 40px dashed;*{margin:-200 120
---

La cible du 23 mai montre quatre L verts sur un fond vert acide, aux quatre coins d'un carré. Deux d'entre eux suivent les coins du carré, comme le ferait un cadre. Les deux autres sont tournés d'un demi-tour. Evan donne la même bordure en tirets à html, body et p. Sur html, elle dessine quatre L, mais deux sont dans le mauvais sens. body et p en recouvrent alors un chacun, avec un de leurs propres coins.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre jusqu'où body et p dépassent du canevas.

{% include animations/2025-05-23.html lang=page.lang %}

## Le code, aéré

```css
<p>                               /* la troisième boîte */
<style>
p { margin: 280-360 }             /* vers le bas et la gauche */
* {                               /* html, body et p */
  margin: 30 80;                  /* html : au centre */
  width: 160;
  height: 160;
  background: #BFE33A;            /* le canevas, et la couleur qui cache */
  border: #5A9F48 40px dashed;    /* quatre L */
  * {                             /* body */
    margin: -200 120              /* vers le haut et la droite */
```

## Comment ça marche

### 1. Trois boîtes de la même taille

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste donc trois boîtes, l'une dans l'autre : html, body et p.

`*` vise les trois. Chacune fait 160px de large et de haut, plus 40px de bordure de chaque côté : 160 + 2 × 40 = 240px.

| | x | y |
| --- | --- | --- |
| html | 80 à 320 | 30 à 270 |
| body | 240 à 480 | -130 à 110 |
| p | -80 à 160 | 190 à 430 |

Les marges de html, 80px à gauche et 30px en haut, le placent au centre du canevas : 80 + 240 + 80 = 400, et 30 + 240 + 30 = 300.

### 2. Deux tirets par côté

Dans mon Chrome, chaque tiret fait 80px de long, deux fois l'épaisseur de la bordure. Un côté commence par un tiret et finit par un tiret. Sur 240px, il y a la place pour deux, et il reste 80px pour le trou du milieu.

J'ai mesuré le côté du haut de boîtes d'autres largeurs, avec la même bordure :

| côté | tirets | trous |
| --- | --- | --- |
| 160px | tout le côté | aucun |
| 200px | 2 × 80px | 40px |
| **240px** | **2 × 80px** | **80px** |
| 280px | 3 × 80px | 2 × 20px |

Donc 240px donne exactement ce qu'il faut pour la cible : 80px de vert, 80px de vide, 80px de vert.

### 3. Les tirets se rejoignent aux coins

Deux côtés se rejoignent à chaque coin, et tous les deux y ont un tiret. Celui de l'horizontale fait 80 × 40px, celui de la verticale 40 × 80px, et ils partagent le carré de 40 × 40px du coin. Ensemble, ils font un L. Quand je donne une couleur à chaque côté, les deux tirets se partagent ce carré le long de sa diagonale.

html seul donne quatre L, un par coin. Sur la cible, je mesure aussi quatre L de 80 × 80px, aux mêmes endroits :

| | x | y | coin d'une boîte |
| --- | --- | --- | --- |
| en haut à gauche | 80 à 160 | 30 à 110 | en haut à gauche, de html |
| en haut à droite | 240 à 320 | 30 à 110 | **en bas à gauche**, de body |
| en bas à gauche | 80 à 160 | 190 à 270 | **en haut à droite**, de p |
| en bas à droite | 240 à 320 | 190 à 270 | en bas à droite, de html |

### 4. body recouvre le coin en haut à droite

Le `*` imbriqué a besoin d'un élément dans un autre : il vise body, pas html. Ses marges remplacent `30 80`.

À l'intérieur de la bordure de html, le contenu commence en (120 ; 70). La marge de 120px amène body à x = 120 + 120 = 240, et celle de -200px l'amène à y = 70 − 200 = -130. Le coin en bas à gauche de body tombe pile sur le coin en haut à droite de html.

body est peint après html. Sa bordure dessine le nouveau L. Dans le creux de ce L, son fond cache ce qui reste du L de html.

### 5. p recouvre le coin en bas à gauche

p est dans body, il part donc du contenu de body, en (280 ; -90). Il doit traverser toute l'image : 280px vers le bas et 360px vers la gauche. Il arrive à x = 280 − 360 = -80 et y = -90 + 280 = 190. Son coin en haut à droite tombe sur le coin en bas à gauche de html.

Le `*` imbriqué vise aussi p. Mais `p` est un nom de balise, et il compte plus que `*`. C'est donc `p{margin:280-360}` qui gagne, même écrit en premier.

### 6. Les six autres coins restent dehors

body et p ont chacun trois autres coins, et aucun ne doit se voir. body s'arrête à x = 480, ses deux coins de droite commencent donc à x = 480 − 80 = 400, le bord droit du canevas. Son coin en haut à gauche s'arrête à y = -130 + 80 = -50. À l'opposé, les coins de gauche de p s'arrêtent à x = -80 + 80 = 0, le bord gauche. Son coin en bas à droite commence à y = 430 − 80 = 350.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La taille, le fond et la bordure sont écrits une seule fois, pour trois boîtes. body et p ne changent que leurs marges.
- Il faut les trois boîtes. Sans la règle de p (109 caractères), p reçoit les marges de body et sort du canevas. Le L de html en bas à gauche revient, et 3 200 pixels changent. Sans la règle imbriquée (108 caractères), body garde `30 80`, body et p tombent ailleurs, et 18 800 pixels changent.
- Le fond a deux rôles : il peint le canevas, et il cache deux coins. Avec le fond sur html seulement, `&{background:#BFE33A}*{…` (128 caractères), les L de html se voient dans le creux des deux autres. Les coins en haut à droite et en bas à gauche deviennent des carrés pleins, et 3 200 pixels changent.
- `dashed` prend un caractère de plus que `solid`, mais il ouvre les côtés. Avec `solid` (125 caractères), 21 600 pixels changent.
- La couleur vient en premier dans la bordure, il lui faut donc un espace derrière. Dans `#5A9F4840px` (125 caractères), Chrome ne trouve pas de couleur : toute la bordure est perdue, et avec elle les 19 200 pixels des quatre L.
- La largeur et la hauteur gardent les tirets en place. Sans la largeur (116 caractères), 15 680 pixels changent. Sans la hauteur (115 caractères), 17 600 pixels changent.
- Les règles sont imbriquées. Avec `}*>*{` pour body, la même image prend 128 caractères. Avec `}body{`, elle en prend 129.
- Pas d'espace dans `280-360` : le signe moins suffit. Avec un espace, la même image prend 127 caractères.
- Les tailles et les marges n'ont pas d'unité : la page n'a pas de doctype, elle est donc en mode quirks, qui les lit en pixels. Avec `px`, la même image prend 143 caractères. L'espace doit revenir dans `280px -360px`.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont légèrement décalées : son fond est surtout `#bfe33b` au lieu de `#bfe33a`. Dans mon Chrome (version 159 au moment d'écrire), les 120 000 pixels diffèrent donc tous, mais aucun de plus de 10 niveaux sur 255. Quand je donne à chaque pixel de la cible la plus proche des deux couleurs, aucun pixel ne diffère : tous les bords sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles et les marges sans unité sont ignorées, et 75 450 pixels changent. Avec `px` partout, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

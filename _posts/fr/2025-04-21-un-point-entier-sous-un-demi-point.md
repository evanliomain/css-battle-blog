---
title: "Un point entier sous un demi-point : un disque bicolore et deux escaliers en 161 caractères"
ref: 2025-04-21
permalink: /fr/2025/04/21/un-point-entier-sous-un-demi-point/
description: "Comment une seule règle partagée par html et body, avec une bordure en pointillés et deux ombres, dessine le disque bicolore et les deux escaliers de la cible CSS Battle du 21 avril 2025."
target: /assets/targets/2025-04-21.png
target_url: https://cssbattle.dev/play/2bjxfcxW3YM3oVfceAZu
colors: ["#4c455b", "#d96c7b", "#8ab8b6"]
player: selenit
chars: 161
score: 686.23
match: 100
code: |
  .<style>*{background:#4C455B;color:D96C7B;border-right:40vw dotted;margin:70 30%150;box-shadow:-64q 0,-50vh -53q 0-11q;*{margin:80 0-80;scale:-1-1 2;color:8AB8B6
---

La cible du 21 avril montre un disque coupé en deux sur un fond gris-violet foncé : rose en haut, bleu-vert clair en bas. Un bloc rose en forme d'escalier le touche à gauche. Le même bloc, bleu-vert et retourné d'un demi-tour, le touche à droite. Ilya Streltsyn donne la même règle à html et à body : une bordure en pointillés si épaisse qu'elle ne contient qu'un seul point rond, et deux ombres pour l'escalier. body fait ensuite un demi-tour, et son demi-point couvre le bas du point de html.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres, et la **Vue large** montre où elles dépassent du canevas.

{% include animations/2025-04-21.html lang=page.lang %}

## Le code, aéré

```css
.                               /* un point de texte, pour que body ne soit pas vide */
<style>
* {                             /* html et body */
  background: #4C455B;          /* le canevas */
  color: D96C7B;                /* rose, pour la bordure et les ombres */
  border-right: 40vw dotted;    /* 160px : un seul point rond */
  margin: 70 30%150;            /* html : 160 × 80px */
  box-shadow:
    -64q 0,                     /* la marche du bas : 60,5px à gauche */
    -50vh -53q 0-11q;           /* la marche du haut : plus loin, plus haut, plus petite */
  * {                           /* body */
    margin: 80 0-80;            /* la taille de html, juste en dessous */
    scale: -1-1 2;              /* un demi-tour */
    color: 8AB8B6               /* bleu-vert */
```

## Comment ça marche

### 1. Une règle, deux boîtes

Le code commence par un point de texte. Le navigateur le met dans body, avec la balise `<style>` qui le suit. head et style ne sont pas affichés, il reste donc deux boîtes : html et body.

- Le premier `*` vise tous les éléments.
- Le deuxième, à l'intérieur, vise les éléments placés dans un autre. Il vise body, mais pas html.

body reçoit les deux règles. Celle de l'intérieur vient en dernier, c'est donc sa marge et sa couleur qui gagnent. La bordure et les ombres restent les mêmes.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, et une couleur peut perdre son `#`. html remplit aussi la hauteur de la fenêtre, moins ses marges.

- html : `30%` fait 120px de chaque côté. Il reste 400 − 2 × 120 = 160px de large, et 300 − 70 − 150 = 80px de haut.
- body : `80 0-80` le place 80px plus bas. Les -80px du bas annulent les 80px du haut, html garde donc sa hauteur : 80 + 80 − 80 = 80px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 120 à 280 | 70 à 150 | 160 × 80px |
| body | 120 à 280 | 150 à 230 | 160 × 80px |

La bordure de droite fait `40vw`, soit 160px. Elle prend toute la largeur : le contenu des deux boîtes fait 0px de large.

### 2. Une bordure d'un seul point

Les points d'une bordure `dotted` sont aussi larges que la bordure. Ici, cela fait 160px. La bordure n'a que 80px de long, et Chrome n'y dessine qu'un seul point. Il commence en haut de la boîte, son centre est donc 80px plus bas, sur le bord inférieur de html : (200 ; 150).

Le point est deux fois plus haut que html, et rien ne le coupe à cet endroit. Quand je cache body, je vois un disque rose entier, de y = 70 à y = 230. C'est le disque de la cible, d'une seule couleur.

### 3. Deux ombres font l'escalier

Une ombre est une copie de la boîte, pas du point. Sans couleur, elle prend celle du texte, comme la bordure.

- `-64q 0` décale la première de 60,5px vers la gauche. 1q est un quart de millimètre, soit 0,945px.
- `-50vh -53q 0-11q` contient quatre valeurs : 150px vers la gauche, 50,1px vers le haut, pas de flou, et une étendue de -10,4px. La deuxième ombre perd 10,4px de chaque côté, et fait 139,2 × 59,2px.

| | x | y |
| --- | --- | --- |
| 1re ombre, partie visible | 59,5 à 120 | 70 à 150 |
| 2e ombre | -19,6 à 119,6 | 30,3 à 89,5 |

Une ombre n'est jamais peinte sous sa propre boîte. La première s'arrête à x = 120, le bord gauche de html, et les coins autour du disque gardent donc la couleur du fond. À elles deux, les ombres forment l'escalier.

### 4. body fait pareil, puis se retourne

body a la même bordure et les mêmes ombres, 80px plus bas, en bleu-vert. Son point a son centre en (200 ; 230).

`scale:-1-1` retourne body sur les deux axes, ce qui revient à un demi-tour. body tourne autour de son propre centre, (200 ; 190) :

- la boîte reste en place ;
- l'escalier passe de gauche à droite ;
- le centre du point passe de (200 ; 230) à (200 ; 150), le même que celui de html.

La troisième valeur, `2`, est pour l'axe z. body est plat, rien ne bouge donc sur cet axe. Dans mon Chrome, elle a quand même un effet sur le point. Sans le demi-tour, `scale:1 1 2` le coupe au bord inférieur de body, à y = 230, alors que `scale:1` le laisse descendre jusqu'à y = 255. Avec le demi-tour, le point est coupé au bord de body avec une troisième valeur de 1 aussi. Seul le lissage de la courbe est un peu différent : 239 pixels changent, de 30 niveaux sur 255 au plus.

### 5. Rose en haut, bleu-vert en bas

Les deux points ont donc le même centre, mais pas la même hauteur. Celui de html est entier. De celui de body, seule la moitié qui est dans sa boîte est peinte, de y = 150 à y = 230.

body est peint après html. Son demi-point couvre exactement le bas du point rose, et le haut reste rose. Le fond de body cache ce qui reste de rose au bord de la courbe. Avec un body transparent, 306 pixels changent, presque tous sur cette courbe.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disque | 120 à 280 | 70 à 230, coupé à 150 |
| escalier rose, marche du haut | 0 à 120 | 30 à 90 |
| escalier rose, marche du bas | 60 à 120 | 90 à 150 |
| escalier bleu-vert, marche du haut | 280 à 340 | 150 à 210 |
| escalier bleu-vert, marche du bas | 280 à 400 | 210 à 270 |

### 6. À quoi sert le point de texte

Sans le point de texte, body est vide. Dans mon Chrome, body reste en place, mais html passe à 160px de haut, comme si les -80px ne comptaient plus. Les ombres de html suivent : l'escalier rose descend 80px plus bas.

Le point de texte lui-même est visible dans mon Chrome. body le retourne avec tout le reste, et il se retrouve en bas à droite de sa boîte, vers (277 ; 216). Il est bleu-vert, et occupe 7 pixels.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le point de texte prend un caractère. Sans lui (160 caractères), html fait 160px de haut, et 9 802 pixels changent. Avec la lettre `a` à sa place (161 caractères aussi), html garde sa hauteur, mais la lettre est plus grande et 48 pixels changent.
- Une seule règle dessine les deux moitiés. Il ne manque à body qu'une marge, un demi-tour et une couleur.
- Un seul `color` peint la bordure et les deux ombres. Sans le deuxième (148 caractères), la moitié du bas et l'escalier de droite sont roses, et 21 039 pixels changent.
- `dotted` donne la forme ronde. Avec `solid` (160 caractères), le disque est un rectangle, et 5 842 pixels changent.
- L'étendue raccourcit la deuxième ombre. Sans `0-11q` (155 caractères), elle va au-delà du bord gauche de html, et 5 298 pixels changent.
- Chaque ombre fait sa marche. Sans la première (154 caractères), 7 518 pixels changent. Sans la deuxième (144 caractères), 12 000 pixels changent.
- Sans le demi-tour (148 caractères), l'escalier bleu-vert reste à gauche, le demi-point est dans le mauvais sens, et 30 357 pixels changent. Avec `rotate:180deg` (162 caractères), les formes sont au même endroit, et 239 pixels changent légèrement, sur la courbe et sur le point de texte.
- La dernière valeur de `margin:70 30%150` fixe la hauteur. Avec `70 30%` (158 caractères), html et body font 160px de haut, et 27 883 pixels changent.
- Les -80px de body empêchent html de grandir. Avec `margin:80 0` (158 caractères), html fait 178px de haut, body seulement 18px, et 30 726 pixels changent.
- `40vw`, `30%` et `-50vh` prennent un caractère de moins que `160px`, `120` suivi de son espace, et `-150px`. Chacune de ces valeurs donne la même image en 162 caractères.
- `64q`, `53q` et `11q` prennent chacun un caractère de moins que `60px`, `50px` et `10px`. Avec les quatre valeurs des ombres en `px`, le code prend 165 caractères, les bords tombent sur des pixels entiers, et 596 pixels changent.
- Pas d'espace avant un `-`, ni après un `%`. Avec un espace dans `0 -11q`, `0 -80`, `-1 -1` ou `30% 150`, la même image prend 162 caractères à chaque fois.
- Les deux règles sont imbriquées. Écrites côte à côte, avec `* *{`, la même image prend 163 caractères.
- Les marges n'ont pas d'unité : avec `px`, la même image prend 169 caractères. Les deux couleurs de texte n'ont pas de `#` : avec, la même image prend 163 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 171 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 192 pixels diffèrent de la cible :

- 596 sont sur les bords rectilignes des escaliers. Les valeurs en q les placent à moins de 0,5px de ceux de la cible ;
- 589 sont sur la courbe du disque, à moins de 1px ;
- 7 sont le point de texte, que la cible n'a pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et les couleurs sans `#` sont ignorées, et 62 723 pixels changent. Ajouter `px` et `#` ne suffit pas : html et body ne remplissent plus la hauteur, ils ne font que 18px de haut, et 28 551 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

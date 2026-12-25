---
title: "Presque 26 tours pour une pente : un H penché en 99 caractères"
ref: 2025-03-10
permalink: /fr/2025/03/10/presque-26-tours-pour-une-pente/
description: "Comment les bordures de html et de body, et un angle de 163 radians, dessinent le H penché de la cible CSS Battle du 10 mars 2025."
target: /assets/targets/2025-03-10.png
target_url: https://cssbattle.dev/play/Vq8RqscShb7Qn91nq12z
colors: ["#f58220", "#ffffff"]
player: h_blierzt
chars: 99
score: 755.69
match: 100
code: |
  <stylE>&{border:solid 35vw#F58220;*{margin:-70-30;border-inline:solid 64q#fff;transform:skew(163rad
---

La cible du 10 mars montre un grand H blanc sur un fond orange. Ses deux montants épais penchent vers la droite. Une fine barre horizontale les relie au milieu. H_Bliertz le dessine uniquement avec des bordures. Celle de html est si épaisse qu'elle ne laisse que la barre. Les deux de body sont les montants. Un angle de 163 radians, presque 26 tours complets, les fait pencher.

Les **Couleurs pédagogiques** permettent de distinguer html de body.

{% include animations/2025-03-10.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
& {                                 /* html */
  border: solid 35vw#F58220;        /* 140px, laisse 120 × 20px */
  * {                               /* body */
    margin: -70 -30;                /* 180 × 160px */
    border-inline: solid 64q#fff;   /* deux montants de 60px */
    transform: skew(163rad          /* la même pente que -20,8° */
```

Le E majuscule de `<stylE>` ne change rien : le nom d'une balise peut s'écrire en majuscules ou en minuscules.

## Comment ça marche

### 1. Deux boîtes

Le code n'a qu'une balise style. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

En dehors de toute autre règle, `&` vise html. Le `*` est dans cette règle : il vise ce qui est dans html. Des deux boîtes, c'est seulement body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| intérieur de html | 140 à 260 | 140 à 160 | 120 × 20px |
| body, avant `skew` | 110 à 290 | 70 à 230 | 180 × 160px |
| intérieur de body, avant `skew` | 170 à 230 | 70 à 230 | 60 × 160px |

### 2. La barre est ce que html laisse

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur du canevas : 400 × 300px.

`35vw` fait 35 % des 400px du canevas : 140px. Avec 140px de chaque côté, il reste 400 − 2 × 140 = 120px de large et 300 − 2 × 140 = 20px de haut.

Aucune boîte n'a de fond. Dans ce petit rectangle, on voit le blanc de la page. C'est la barre du H.

### 3. Les montants sont les bordures de body

body est dans html, dans les 120 × 20px. En mode quirks, il remplit aussi cette hauteur. Ses marges sont négatives, elles l'agrandissent donc :

- 120 + 2 × 30 = 180px de large ;
- 20 + 2 × 70 = 160px de haut.

`border-inline` ne lui donne qu'une bordure à gauche et une à droite. `64q` font 60,47px, car 1q est un quart de millimètre, environ 0,945px. Mon Chrome arrondit la bordure à 60px. Les deux montants font 60px de large, et il reste 180 − 2 × 60 = 60px entre eux.

body n'a pas de fond non plus. Entre les montants, on voit la bordure orange de html et la barre.

### 4. 163 radians, ou -20,8°

Un tour complet fait 2π radians, environ 6,283. 163 radians font donc 25,94 tours. 26 tours feraient 163,363 radians : il manque 0,363 radian, soit 20,8°.

Une pente redevient la même après chaque tour complet. `skew(163rad)` fait la même chose qu'un `skew` de -20,8°.

Tout part du centre de body, à (200 ; 150), qui est aussi le centre du canevas. Les lignes de body glissent sur le côté, d'autant plus qu'elles sont loin du centre :

- le haut est 80px au-dessus du centre, et part de 80 × tan(20,8°) = 30,4px vers la droite ;
- le bas part des mêmes 30,4px vers la gauche ;
- le milieu reste en place.

Le haut de body va de x = 140,4 à x = 320,4, et le bas de x = 79,6 à x = 259,6. Les hauteurs ne changent pas.

### 5. La barre ne penche pas

Seul body a le `skew`. La barre est à html : ses bouts sont verticaux, à x = 140 et x = 260.

On ne les voit pas. body est peint par-dessus html, et ses montants couvrent les deux bouts. De y = 140 à y = 160, le montant de gauche couvre au moins de x = 113,8 à x = 166,2, et celui de droite de x = 233,8 à x = 286,2. La barre ne dépasse jamais de l'autre côté. À chaque hauteur, on en voit 60px, coupés selon la pente des montants.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| montants, en y | 70 à 230 | 70 à 230 |
| barre, en y | 140 à 160 | 140 à 160 |
| bord gauche du H, en haut | x = 140,4 | x = 139,6 |
| bord gauche du H, en bas | x = 79,6 | x = 79,6 |

J'ai mesuré les bords penchés d'après leurs pixels mélangés. Sur la cible, ce bord se décale de 60,0px entre le haut et le bas. Dans mon rendu, il se décale de 60,7px. Les trois autres bords penchés montrent la même chose.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'angle prend six caractères, unité comprise. `-21deg` a la même longueur, mais décale le haut de 30,7px, et 831 pixels changent. La cible le décale de 30,0px : 163 radians sont donc plus proches.
- J'ai essayé tous les angles de six caractères, en degrés, en grades, en tours et en radians. Seuls `518rad` et `873rad` sont plus proches de 30px, de moins de 0,01px. `97rad` fait gagner un caractère, mais décale le haut de 32,8px, et 1 538 pixels changent.
- Sans `skew` (77 caractères), le H est droit, et 10 019 pixels changent.
- Le `skew` doit être sur body. Sur html (100 caractères), le H est toujours penché, mais la bordure orange penche aussi : deux coins du canevas deviennent blancs, et 8 846 pixels changent.
- Le `;*{` imbriqué est le plus court pour viser body. Avec `}* *{` ou `}&>*{`, la même image prend 101 caractères. Avec `;body{`, elle en prend 102.
- `&` garde la première bordure sur html. Avec `*` à sa place (99 caractères aussi), body reçoit des bordures orange en haut et en bas, et 23 839 pixels changent.
- Sans les -70px, avec `margin:0-30` (97 caractères), body ne fait que 20px de haut, et 17 136 pixels changent. Sans les -30px, avec `margin:-70 0` (98 caractères), les deux montants se touchent, et 18 534 pixels changent.
- `border-inline` ne dessine que les deux côtés. Avec `border` (92 caractères), body reçoit aussi un haut et un bas, et 7 717 pixels changent.
- `35vw` prend un caractère de moins que `140px`, et `64q` un de moins que `60px`. Chacune de ces deux valeurs donne la même image en 100 caractères.
- `-70-30` se passe d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 100 caractères.
- Ces marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `-70px -30px`, la même image prend 104 caractères.
- Il n'y a pas d'espace avant les deux `#`. Chacun des deux fait gagner un caractère.
- Rien n'est fermé à la fin, pas même la parenthèse. Avec `)}}</style>` en plus, la même image prend 110 caractères. Avec `}}</style>` seulement, la parenthèse reste ouverte, le `skew` est perdu, et 10 019 pixels changent.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 805 pixels diffèrent de la cible. Ils sont tous sur les bords penchés des montants, à moins de 1px du bord. Les bords horizontaux et les couleurs sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body n'a plus de hauteur, le H disparaît, et 24 596 pixels changent. Avec `px` sur les marges et `height:160px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

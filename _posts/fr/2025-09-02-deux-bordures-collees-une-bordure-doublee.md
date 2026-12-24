---
title: "Deux bordures collées, une bordure doublée : une barre entre parenthèses en 126 caractères"
ref: 2025-09-02
permalink: /fr/2025/09/02/deux-bordures-collees-une-bordure-doublee/
description: "Comment une seule bordure de 25px, posée sur html et zoomée sur body, dessine la barre et les deux parenthèses de la cible CSS Battle du 2 septembre 2025."
target: /assets/targets/2025-09-02.png
target_url: https://cssbattle.dev/play/XYRTS1X3AQZbscxt5sSv
colors: ["#ffc", "#5dbcf9"]
player: h_blierzt
chars: 126
score: 720.37
match: 100
code: |
  <stylE>*{border:solid 25px#FFC;margin:60 175;*{background:#5DBCF9;margin:-52-70;zoom:2;border-radius:50%;clip-path:inset(42q 0
---

La cible du 2 septembre montre trois formes jaune pâle sur un fond bleu ciel : une barre verticale au centre, entre deux parenthèses courbes. Les trois sont coupées net à la même hauteur. H_Bliertz les dessine avec une seule bordure de 25px. Sur html, les bordures gauche et droite se touchent et font la barre. Sur body, `zoom:2` double la bordure, qui devient un anneau ovale. Une découpe retire ensuite le haut et le bas de l'anneau, et il reste deux parenthèses.

Les **Couleurs pédagogiques** permettent de distinguer html, body et le fond, et la **Vue large** montre l'anneau qui dépasse du canevas.

{% include animations/2025-09-02.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html, et body pour la bordure */
  border: solid 25px#FFC;
  margin: 60 175;               /* html : 50 × 180px, tout en bordure sur les côtés */
  * {                           /* body */
    background: #5DBCF9;        /* part sur le canevas */
    margin: -52-70;             /* deux valeurs : -52 et -70 */
    zoom: 2;                    /* bordure : 50px, marges : -104 et -140 */
    border-radius: 50%;         /* un anneau ovale */
    clip-path: inset(42q 0      /* coupe le haut et le bas */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

`*` vise les deux. Le `*` imbriqué vise tout ce qui est dans un autre élément, donc body mais pas html. body garde la bordure de la première règle, et remplace ses marges.

### 2. html est tout en bordure

175px de chaque côté laissent 400 − 2 × 175 = 50px. Les bordures gauche et droite prennent 25px chacune, il ne reste donc rien entre les deux. html est une barre pleine.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 60 = 180px. L'intérieur de html fait 0px de large et 130px de haut.

### 3. body grandit autour

body vit dans cet espace de 0 × 130px, mais ses marges sont négatives, elles s'ajoutent donc. `zoom:2` les double, et la bordure aussi :

| | dans le code | après le zoom |
| --- | --- | --- |
| bordure | 25px | 50px |
| marges du haut et du bas | -52px | -104px |
| marges de gauche et de droite | -70px | -140px |
| découpe | 42q = 39,69px | 79,37px |

La largeur est de 0 + 2 × 140 = 280px. En mode quirks, body remplit aussi la hauteur de html : 130 + 2 × 104 = 338px. L'espace à remplir n'est pas doublé, seules les valeurs écrites dans le code le sont.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 175 à 225 | 60 à 240 | 50 × 180px |
| body | 60 à 340 | -19 à 319 | 280 × 338px |

body dépasse du canevas de 19px, en haut et en bas.

La bordure de body fait maintenant 50px d'épaisseur. C'est la largeur de la barre : deux bordures de 25px d'un côté, une bordure de 25px doublée de l'autre.

### 4. D'un cadre à deux parenthèses

`border-radius:50%` prend la moitié de chaque côté de la boîte : 140px en largeur et 169px en hauteur. L'extérieur de body est une ellipse. À l'intérieur, les rayons perdent les 50px de la bordure : 90px et 119px. body est un anneau ovale.

`inset(42q 0` retire 79,37px en haut et en bas, et rien sur les côtés. Ce qui reste va de y = 60,37 à y = 239,63. Le haut et le bas de l'anneau sont partis, il n'en reste que les deux côtés.

### 5. Un fond qui ne cache pas la barre

body est peint après html, et la barre est à l'intérieur de l'anneau. Un fond sur body devrait la couvrir. Mais html n'a pas de fond à lui. Dans ce cas, le canevas prend le fond de body, et body ne le peint pas lui-même. L'intérieur de l'anneau reste transparent, et la barre se voit.

La découpe ne coupe pas ce fond non plus : il remplit tout le canevas.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| parenthèse gauche, à mi-hauteur | 60 à 110 | 60 à 240 |
| barre | 175 à 225 | 60 à 240 |
| parenthèse droite, à mi-hauteur | 290 à 340 | 60 à 240 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `zoom:2` prend 6 caractères, et change la bordure de 25px sans en écrire une deuxième. Sans le zoom, avec `border-width:50`, `margin:-104-140` et `inset(84q 0`, la même image prend 137 caractères.
- La deuxième règle est imbriquée dans la première. Écrite après elle, avec `*>*{`, la même image prend 128 caractères.
- Le fond doit être dans la règle imbriquée. Placé dans la première (126 caractères aussi), il est également sur html. body peint alors son propre fond par-dessus la barre, et 9 140 pixels changent.
- `42q` prend un caractère de moins que `40px`, et tombe plus près des bords de la cible, à 60 et 240. Avec `40px` (127 caractères), les coupes sont à y = 61 et y = 239, et 919 pixels changent.
- Le `0` de la découpe est nécessaire. Avec `inset(42q` (124 caractères), les côtés sont coupés aussi, et 19 294 pixels changent.
- Sans le rayon (108 caractères), les parenthèses sont deux barres droites, et 6 369 pixels changent.
- `-52-70` se passe d'espace : le signe moins commence une nouvelle valeur. Avec un espace, la même image prend 127 caractères. C'est pareil pour l'espace avant le `#` de la bordure : 127 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 135 caractères.
- `#FFC` vaut `#ffffcc`. Sur la cible, je mesure `#ffffcd`, à un cran près dans le bleu. Écrire la couleur exacte prend 129 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 137 caractères.
- Le E majuscule de `<stylE>` ne fait rien gagner : `<style>` donne la même image, en 126 caractères aussi.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 28 316 pixels diffèrent de la cible. 27 314 d'entre eux sont en jaune uni, et la seule différence est le `#ffffcc` du code face au `#ffffcd` de la cible. L'œil ne peut pas la voir.

Les 1 002 autres sont sur les bords des parenthèses. 241 sont dans la première et la dernière rangée, y = 60 et y = 239, que la découpe laisse en partie bleues. 761 sont le long des courbes, qui se décalent de moins de 1,5px sur le côté. Les bords de la barre sont à la bonne place.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 47 367 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 50px de haut, body que 100px, et 25 795 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

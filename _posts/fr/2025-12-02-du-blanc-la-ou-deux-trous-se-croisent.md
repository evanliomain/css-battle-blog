---
title: "Du blanc là où deux trous se croisent : deux anneaux superposés en 118 caractères"
ref: 2025-12-02
permalink: /fr/2025/12/02/du-blanc-la-ou-deux-trous-se-croisent/
description: "Comment html et body, avec le même contour et la même ombre géante, dessinent les deux anneaux noirs et l'amande blanche de la cible CSS Battle du 2 décembre 2025."
target: /assets/targets/2025-12-02.png
target_url: https://cssbattle.dev/play/LWqFTze8i9gxWunWBC2s
colors: ["#696448", "#222222", "#ffffff"]
player: glo_www
chars: 118
score: 729.91
match: 100
code: |
  <style>*{outline:solid 32q#222;margin:110 130 110 190;border-radius:9in;box-shadow:0 0 0 9in#696448;*{margin:0 60 0-60
---

La cible du 2 décembre montre deux gros anneaux noirs sur un fond vert olive. Ils sont côte à côte et se chevauchent. Au centre, il reste une petite amande blanche. glo_www dessine le tout avec deux boîtes, html et body, qui partagent le même contour et la même ombre géante. Une ombre laisse un trou à la place de sa propre boîte. La page ne reste blanche que là où les deux trous se croisent.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres et les deux contours.

{% include animations/2025-12-02.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  outline: solid 32q#222;       /* un anneau de 30px autour de la boîte */
  margin: 110 130 110 190;      /* html : 80 × 80px */
  border-radius: 9in;           /* largement assez pour un disque */
  box-shadow: 0 0 0 9in#696448; /* 864px d'olive autour de la boîte */
  * {                           /* body seulement */
    margin: 0 60 0-60           /* même taille, 60px plus à gauche */
```

## Comment ça marche

### 1. Deux boîtes de la même taille

Le navigateur ajoute html, head et body. Le style se retrouve dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le `*` imbriqué vise ce qui est à l'intérieur d'un autre élément, donc body mais pas html. Les deux règles donnent une marge à body : la règle imbriquée vient après, c'est donc elle qui gagne.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, et html remplit la hauteur de la fenêtre, moins ses marges :

- largeur de html : 400 − 190 − 130 = 80px ;
- hauteur de html : 300 − 2 × 110 = 80px.

`0 60 0-60` contient quatre valeurs : 0, 60, 0 et -60. body a 60px à droite et -60px à gauche. Les deux s'annulent : body est aussi large que html, mais commence 60px plus à gauche. Il remplit aussi la hauteur de html.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 190 à 270 | 110 à 190 | 80 × 80px |
| body | 130 à 210 | 110 à 190 | 80 × 80px |

`9in` fait 9 × 96 = 864px. Ce rayon est bien trop grand pour la boîte, le navigateur le ramène donc à la moitié du côté, 40px. Les deux boîtes sont des disques.

### 2. Une ombre avec un trou

`box-shadow:0 0 0 9in#696448` n'a ni décalage ni flou, seulement un étalement de 864px. C'est un disque olive qui dépasse la boîte de 864px de chaque côté, et il couvre tout le canevas.

Une ombre extérieure n'est jamais peinte sous sa propre boîte. Les boîtes n'ont pas de fond, chaque ombre a donc un trou rond, de 80px de large, à la place de sa boîte.

### 3. Deux trous, une amande

L'ombre de html est peinte d'abord, avec un trou à la place du disque de html. Puis l'ombre de body est peinte par-dessus, avec un trou à la place du disque de body. Selon l'endroit :

- dans le disque de html seulement, l'ombre de body rebouche le trou : olive ;
- dans le disque de body seulement, l'ombre de html se voit à travers le trou : olive ;
- dans les deux disques, il n'y a aucune ombre : le blanc de la page.

Je l'ai vérifié en retirant une ombre à la fois. Sans l'ombre de body, le reste du disque de html devient blanc, et 2 280 pixels changent. Sans l'ombre de html, le reste du disque de body devient blanc, et 2 190 pixels changent.

Les centres des deux disques sont à 60px l'un de l'autre, et leur rayon est de 40px. L'amande fait donc 2 × 40 − 60 = 20px de large. Sa hauteur est de 2 × √(40² − 30²), soit 52,9px. Rien ne la peint : avec un fond rose sur html, l'amande devient rose, et rien d'autre ne change.

### 4. Les anneaux passent au-dessus

`32q` fait 32 quarts de millimètre, soit 30,24px. Mon Chrome arrondit le contour à 30px, vers le bas. Un contour suit les coins arrondis, se dessine autour de la boîte et ne prend pas de place. Chaque disque de 80px reçoit un anneau, de 140px de large en tout.

Les contours sont peints après les ombres. C'est important pour html : son anneau reste entier, alors que l'ombre de body est peinte après celle de html. Avec `position:relative` sur body, l'ombre de body passe par-dessus l'anneau de html, et 6 607 pixels changent.

Les deux anneaux se chevauchent aussi. Avec deux couleurs différentes, je vois l'anneau de html au-dessus de celui de body. Avec une seule couleur, cela ne change rien.

Chaque anneau commence à 40px de son centre, et l'amande est à moins de 40px des deux centres. Les anneaux ne la couvrent donc pas, ils touchent ses bords.

### 5. Ce qui reste sur la cible

| | x | y | taille visible |
| --- | --- | --- | --- |
| anneau de gauche | 100 à 240 | 80 à 220 | 140 × 140px, 30px d'épaisseur |
| anneau de droite | 160 à 300 | 80 à 220 | 140 × 140px, 30px d'épaisseur |
| amande blanche | 190 à 210 | 124 à 176 | 20 × 52px |

Dans chaque anneau, il reste un croissant olive. Sur la ligne du milieu, y = 150, les deux font 30px de large : de x = 130 à 160 et de x = 240 à 270.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le contour, le rayon et l'ombre sont écrits une seule fois, pour deux boîtes. La règle imbriquée ne fait que déplacer body, en 19 caractères. Sans elle (99 caractères), body reçoit aussi les grandes marges et n'a plus aucune taille. 18 283 pixels changent.
- Les -60px et les 60px vont ensemble. Avec `margin:0` dans la règle imbriquée (110 caractères), body tombe sur html : un seul anneau autour d'un disque blanc, et 11 262 pixels changent.
- L'anneau pourrait être une deuxième ombre, `box-shadow:0 0 0 32q#222,0 0 0 9in#696448`, sans le contour. Cela ne prend que 110 caractères, mais l'olive de body couvre alors une grande partie de l'anneau de html, et 7 438 pixels changent.
- Un contour ne prend pas de place. Avec `border` à la place (117 caractères), html passe à 80 × 120px et body à 60 × 60px. Il ne reste qu'un disque sombre de 60px, et 18 089 pixels changent.
- Aucun fond n'est écrit : le blanc est celui de la page.
- `9in` est une façon courte d'écrire une grande longueur. Avec `864px` pour l'ombre, la même image prend 120 caractères. Pour le rayon, `40px` donne la même image en 119 caractères.
- `32q` prend un caractère de moins que `30px`, qui donne la même image en 119 caractères. `31q` donne 29px, et 1 635 pixels changent.
- Pas d'espace avant un `#` : avec un espace après `32q`, la même image prend 119 caractères. Pas d'espace non plus avant le signe moins : avec `0 -60`, 119 caractères aussi.
- `#222` est l'écriture courte de `#222222`, qui donne la même image en 121 caractères.
- La deuxième règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 120 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 130 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 128 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les anneaux, les croissants et l'amande tombent au même endroit que dans la cible. Le fichier de la cible que j'ai est un JPEG, ses couleurs varient donc un peu : son olive est surtout (105 ; 100 ; 71), et le mien est (105 ; 100 ; 72). En tout, 106 278 pixels diffèrent de mon rendu, mais 189 seulement de plus de 30 niveaux sur un canal. Ceux-là sont tous sur le bord d'un cercle, à moins de 1px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 35 246 pixels changent. Ajouter `px` ne suffit pas : html et body n'ont plus de hauteur, et 15 582 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

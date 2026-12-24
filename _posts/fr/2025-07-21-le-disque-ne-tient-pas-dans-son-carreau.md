---
title: "Le disque ne tient pas dans son carreau : une batterie presque vide en 173 caractères"
ref: 2025-07-21
permalink: /fr/2025/07/21/le-disque-ne-tient-pas-dans-son-carreau/
description: "Comment un disque coupé par le bord de son carreau de fond et trois ombres de body dessinent la batterie de la cible CSS Battle du 21 juillet 2025."
target: /assets/targets/2025-07-21.png
target_url: https://cssbattle.dev/play/SYYHh3iEq1fLX3reqRCU
colors: ["#bbbbbb", "#423f36", "#ec2f28"]
player: saschaadams
chars: 173
score: 676.91
match: 100
code: |
  <style>&{background:radial-gradient(1q at 50%323q,#BBB 27q,#423F36)0 53q;*{margin:80 160;border-radius:11q;box-shadow:0 0 0 11q#423F36,0 0 0 21q#BBB,inset 0-7ch 0-2lh#EC2F28
---

La cible du 21 juillet montre une batterie presque vide sur un fond gris foncé : un contour gris clair arrondi, un plot arrondi au-dessus, et une petite barre rouge en bas. Sascha Adams dessine le plot avec le fond de html : un disque placé si bas que le bord de son carreau le coupe. Les trois ombres de body font tout le reste.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres, et la **Vue large** montre le deuxième morceau de disque, sous le canevas.

{% include animations/2025-07-21.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                                       /* html */
  background:
    radial-gradient(
      1q at 50%323q,                      /* centre à y = 305,20px, dans un carreau de 300px */
      #BBB 27q,#423F36)                   /* un disque de 25,51px de rayon */
    0 53q;                                /* le tout descend de 50,08px */
  * {                                     /* body */
    margin: 80 160;                       /* 80 × 140px */
    border-radius: 11q;                   /* 10,39px */
    box-shadow:
      0 0 0 11q#423F36,                   /* au-dessus : foncée, 10,39px autour de body */
      0 0 0 21q#BBB,                      /* dessous : claire, 19,84px autour de body */
      inset 0-7ch 0-2lh#EC2F28            /* dans body : la barre rouge */
```

## Comment ça marche

### 1. Un disque trop bas

En dehors de toute autre règle, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit le canevas. Son fond est un carreau de 400 × 300px.

Le dégradé a un rayon de `1q`, mais sa première couleur s'arrête à `27q`. La deuxième ne peut pas venir avant la première, le passage est donc net : un disque gris clair sur du gris foncé. 1Q fait 0,945px, le rayon est donc de 25,51px.

Le centre est à `323q`, soit 305,20px. C'est 5,20px sous le bord du carreau, qui ne fait que 300px de haut. Le carreau coupe le disque à cet endroit : il reste le morceau du haut, de 20,31px, un peu moins que la moitié du disque.

### 2. Le carreau du dessus apporte le plot

`0 53q` descend le fond de 50,08px. Un fond se répète par défaut, le carreau du dessus entre donc par le haut du canevas. Son bord bas est à y = 50,08, et son morceau de disque est posé juste dessus, de y = 29,76 à y = 50,08. C'est le plot de la batterie.

L'autre moitié n'est pas cachée par une forme : elle n'a jamais été peinte. Le carreau suivant commence juste là, avec son gris foncé. Lui aussi a un morceau de disque, mais il commence à y = 329,76, sous le canevas.

### 3. Deux ombres pour le contour

Le `*` placé dans `&` vise body. Ses marges laissent 400 − 2 × 160 = 80px de large et 300 − 2 × 80 = 140px de haut. Il va de x = 160 à 240 et de y = 80 à 220. Il n'a pas de fond.

Les deux premières ombres n'ont ni décalage ni flou, seulement une quatrième longueur, qui les agrandit de chaque côté :

| ombre | couleur | dépasse de | x | y |
| --- | --- | --- | --- | --- |
| première | gris foncé | 10,39px | 149,61 à 250,39 | 69,61 à 230,39 |
| deuxième | gris clair | 19,84px | 140,16 à 259,84 | 60,16 à 239,84 |

La première ombre d'une liste est peinte au-dessus. La foncée couvre donc l'intérieur de la claire, et il reste un contour de 9,45px. Une ombre extérieure n'est jamais peinte sous sa propre boîte : à l'intérieur de body, on voit le fond de html.

### 4. Une ombre pour la barre rouge

Avec `inset`, l'ombre est peinte à l'intérieur de la boîte, autour d'un trou. Au départ, le trou a la forme de body. Dans mon Chrome, `7ch` fait 56px et `2lh` fait 36px.

- `-7ch` monte le trou de 56px. Du rouge apparaît en bas, de y = 164 à y = 220. Le trou a des coins ronds, le rouge monte donc aussi en pointe le long de chaque côté de body.
- `-2lh` est la quatrième longueur. Dans une ombre intérieure, une valeur négative agrandit le trou : 36px de plus de chaque côté. Il fait alors 152 × 212px, de x = 124 à 276 et de y = -12 à 200.

Le bord bas du trou est maintenant à y = 200, la barre fait donc 20px de haut. Les coins ronds du trou sont sortis de la boîte, le haut de la barre est donc droit. Ses deux coins du bas sont ceux de body.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| plot | 175 à 224 | 30 à 50 |
| contour, extérieur | 140 à 260 | 60 à 240 |
| contour, intérieur | 150 à 250 | 70 à 230 |
| barre rouge | 160 à 240 | 200 à 220 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le bord du carreau coupe le disque gratuitement. Avec un disque entier déjà en place, `50%59q` et plus de `0 53q` (167 caractères), le bas du disque se voit entre le plot et le contour, plus un mince trait dans body : 616 pixels changent.
- Sans le décalage (168 caractères), le morceau de disque reste en bas du canevas, et 1 562 pixels changent.
- `1q` fait un cercle sans écrire le mot. Il place aussi la deuxième couleur avant la première, elle n'a donc pas besoin de position. Avec `circle at` et `#423F36 0`, la même image prend 179 caractères.
- L'ordre des ombres compte. Avec la claire en premier (173 caractères aussi), elle cache la foncée : le contour devient deux fois plus épais, et 5 050 pixels changent.
- Sans le `-2lh` (167 caractères), la barre rouge fait 56px de haut, avec ses deux pointes, et 2 948 pixels changent.
- `7ch` prend un caractère de moins que `56px`, et `2lh` un de moins que `36px`. Chacune de ces deux valeurs en px donne la même image en 174 caractères.
- Un seul `border-radius` arrondit tout : les deux ombres extérieures et la barre rouge suivent les coins de body. Sans lui (155 caractères), 2 090 pixels changent.
- Les longueurs en `q` prennent chacune un caractère de moins qu'en px. Avec `25px`, `305px`, `50px`, `10px` deux fois et `20px` (179 caractères), 1 360 pixels changent, sur les bords du plot et du contour.
- Les signes moins, les `#` et certains nombres sont collés à ce qui précède. Avec un espace à chacun de ces sept endroits, la même image prend 180 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 177 caractères.
- Les règles sont imbriquées. Côte à côte, avec `&{` et `* *{`, la même image prend 175 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 183 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont un peu décalées : le rouge est `#ec2f29` au lieu de `#ec2f28`. Dans mon Chrome (version 159 au moment d'écrire), 10 643 pixels diffèrent, mais seulement 1 668 d'entre eux de plus de 10 niveaux sur 255.

Une partie vient des bords en `q`, qui ne tombent pas sur des pixels entiers. Avec les valeurs en px ci-dessus, 924 pixels ont encore plus de 10 niveaux d'écart.

Je vois aussi une ligne très fine le long des quatre coins arrondis de body : 68 pixels, avec 33 niveaux d'écart au maximum. Elle disparaît sans l'ombre gris clair.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body fait 0px de haut, et 11 746 pixels changent. Ajouter `px` ne suffit pas : body fait toujours 0px de haut, et 7 940 pixels changent. Avec aussi `height:140px` sur body, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

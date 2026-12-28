---
title: "Un côté plein et un côté pointillé : une rangée de bonbons en 155 caractères"
ref: 2024-10-08
permalink: /fr/2024/10/08/un-cote-plein-et-un-cote-pointille/
description: "Comment trois img vides, avec chacun une bordure pleine et une bordure pointillée, dessinent les six formes de la cible CSS Battle du 8 octobre 2024."
target: /assets/targets/2024-10-08.png
target_url: https://cssbattle.dev/play/bvhRcaK2uJHQI62uqTSa
colors: ["#8ab8b6", "#f3ead2", "#d96c7b"]
player: underdude
chars: 155
score: 691.3
match: 100
code: |
  <img><img><img><style>&{background:#8AB8B6;margin:28%12;img{height:60;border-left:64q solid#F3EAD2;border-right:64q dotted#D96C7B;border-radius:1in 0 0 1in
---

La cible du 8 octobre montre une rangée de six formes sur un fond gris-vert, comme des bonbons sur un fil. Un bloc crème au côté gauche arrondi est suivi d'un disque rose, trois fois de suite. Janne Ala-Äijälä dessine le tout avec trois img vides. Un img n'a rien à l'intérieur, pas même une largeur : il n'a que ses deux bordures de côté. Celle de gauche est pleine et fait le bloc. Celle de droite est en pointillés, juste assez haute pour un seul point, et fait le disque.

Les **Couleurs pédagogiques** montrent quelles formes appartiennent au même img.

{% include animations/2024-10-08.html lang=page.lang %}

## Le code, aéré

```css
<img><img><img>                       /* sans src : trois boîtes vides */
<style>
& {                                   /* html */
  background: #8AB8B6;                /* le canevas */
  margin: 28% 12;                     /* 112px en haut, 12px sur les côtés */
  img {
    height: 60;                       /* la hauteur, mais pas de largeur */
    border-left: 64q solid#F3EAD2;    /* le bloc, 60px dans mon Chrome */
    border-right: 64q dotted#D96C7B;  /* le disque, 60px aussi */
    border-radius: 1in 0 0 1in        /* seulement les deux coins de gauche */
```

## Comment ça marche

### 1. Une bande de 360px

Ici, `&` vise html. Son fond va à tout le canevas.

Une marge en % se compte sur la largeur, même en haut : 28 % de 400 = 112px. body ajoute sa propre marge de 8px, que personne n'a retirée. La rangée commence donc à 112 + 8 = 120px du haut.

Sur les côtés, 12 + 8 = 20px sont pris à gauche et à droite. body fait 400 − 2 × 20 = 360px de large.

### 2. Un img sans largeur

Les img n'ont pas de `src`, il n'y a donc pas d'image à montrer. Le code leur donne une hauteur, 60px, et pas de largeur. Dans mon Chrome, leur contenu fait 0 × 60px. Sans les bordures, les trois sont au même endroit, à x = 20, et rien ne se voit.

### 3. Le côté plein

`1q` fait un quart de millimètre, environ 0,945px. `64q` fait donc 60,47px. Mon Chrome arrondit une bordure au pixel entier du dessous : je mesure 60px.

La bordure gauche est un rectangle crème de 60 × 60px.

### 4. Le côté pointillé

La bordure droite a la même épaisseur, mais elle est en pointillés. Un point est aussi large que la bordure est épaisse : 60px. Le côté fait 60px de haut, il y a donc la place pour un seul point. C'est un disque de 60px de diamètre. Avec `height:180`, j'en obtiens deux.

Le contenu fait 0px de large, les deux bordures se touchent donc. Le crème s'arrête à x = 80, et le disque commence là. Autour du point, la bordure ne peint rien. Le canevas se voit dans les coins.

### 5. Trois img remplissent la ligne

Chaque img fait 60 + 60 = 120px de large. Ils se suivent sur la ligne comme les mots d'un texte, sans espace entre eux. 3 × 120 = 360px : body est plein, au pixel près.

Voici les boîtes que je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 12 à 388 | 112 à 188 | 376 × 76px |
| body | 20 à 380 | 120 à 180 | 360 × 60px |
| premier img | 20 à 140 | 120 à 180 | 120 × 60px |
| deuxième img | 140 à 260 | 120 à 180 | 120 × 60px |
| troisième img | 260 à 380 | 120 à 180 | 120 × 60px |

L'arrondi compte. Avec `65q`, mon Chrome donne 61px. Il faut alors 366px pour trois img, le troisième passe à la ligne, et 13 779 pixels changent.

### 6. Un rayon de 96px dans 60px

`1in` fait 96px. Les deux coins de gauche demandent 96 + 96 = 192px, sur un côté de 60px. Le navigateur réduit tous les coins dans la même proportion, jusqu'à ce qu'ils tiennent : 30px chacun. Les deux quarts de cercle se rejoignent au milieu du côté, et le bloc commence par un demi-disque.

Les deux `0` sont pour les coins de droite. Ils restent carrés, mais cela ne se voit pas : le point est rond sans aucun rayon.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| blocs crème | 20 à 80, 140 à 200, 260 à 320 | 120 à 180 |
| disques roses | 80 à 140, 200 à 260, 320 à 380 | 120 à 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un img prend 5 caractères et donne deux formes. Avec deux img (150 caractères), le dernier bloc et le dernier disque manquent, et 6 163 pixels changent.
- Un img reste sur la ligne, et il accepte une hauteur. Avec trois p (147 caractères), chacun est un bloc de 360px de large, avec son côté crème à gauche et son disque à l'autre bout. Ils sont l'un sous l'autre, et 21 334 pixels changent.
- La hauteur est nécessaire. Sans elle (145 caractères), les img font 0px de haut, et les six formes disparaissent : 18 490 pixels changent.
- Les deux `0` et le second `1in` coûtent 8 caractères, espaces compris. Avec `border-radius:1in` (147 caractères), les coins de droite sont arrondis aussi. Les blocs crème ne changent pas, mais mon Chrome ne dessine plus de disques entiers : 5 976 pixels changent.
- La quatrième valeur est nécessaire aussi. Avec `1in 0 0` (151 caractères), le coin en bas à gauche copie celui en haut à droite et reste carré. Le coin en haut à gauche passe à 60px, et 2 454 pixels changent.
- Sans aucun rayon (129 caractères), les blocs sont des carrés, et 1 460 pixels changent.
- `1in` prend un caractère de moins que `30px`, et le navigateur fait le reste. Avec `30px 0 0 30px`, la même image prend 157 caractères.
- Un % économiserait un espace, mais il se compte sur la largeur de l'img dans un sens et sur sa hauteur dans l'autre. Avec `50%0 0 50%` (154 caractères), les coins font 60px de large et 30px de haut, et 1 526 pixels changent.
- `64q` prend un caractère de moins que `60px`. Avec deux fois `60px`, la même image prend 157 caractères. Avec deux fois `63q` (155 caractères), les bordures font 59px d'épaisseur, et 2 678 pixels changent.
- Le % de la marge économise l'espace qui le suit. Avec `112 12`, la même image prend 156 caractères.
- La marge des côtés est au plus juste. Avec `28%13` (155 caractères aussi), body fait 358px de large, le troisième img passe à la ligne, et 13 358 pixels changent.
- Il n'y a pas d'espace entre les img. Avec un espace entre les deux premiers (156 caractères), la ligne est trop longue aussi, et 13 418 pixels changent.
- `&` vise html. Avec `html` en toutes lettres, la même image prend 158 caractères.
- La marge et la hauteur n'ont pas d'unité. Avec `px`, la même image prend 159 caractères.
- Pas d'espace avant le `#` des bordures. Avec ces deux espaces, la même image prend 157 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 165 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 954 pixels diffèrent de la cible. Ils sont tous sur les bords des formes rondes, à moins de 1px de la courbe. Les bords rectilignes sont identiques. Avec `60px` à la place de `64q`, ou `30px` à la place de `1in`, le compte est le même.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et la hauteur sans unité sont ignorées. Les img font 0px de haut, et toutes les formes disparaissent : 18 490 pixels changent. Avec un doctype et `px`, les img retrouvent leur place, et 36 pixels changent légèrement, sur les bords des courbes. Le juge de CSS Battle donne 100 % au code officiel.

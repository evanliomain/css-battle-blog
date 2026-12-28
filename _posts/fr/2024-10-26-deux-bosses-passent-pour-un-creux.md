---
title: "Deux bosses passent pour un creux : deux L rouges en 161 caractères"
ref: 2024-10-26
permalink: /fr/2024/10/26/deux-bosses-passent-pour-un-creux/
description: "Comment html et body forment un signe plus, et comment six ombres en font deux gros L rouges à l'angle intérieur arrondi, dans la cible CSS Battle du 26 octobre 2024."
target: /assets/targets/2024-10-26.png
target_url: https://cssbattle.dev/play/QC3obmsXgIyidQHq1f5O
colors: ["#191210", "#84271c"]
player: gabriele19
chars: 161
score: 686.23
match: 100
code: |
  <style>*{background:#191210;color:84271C;border-radius:1in;margin:0 65%225-265;box-shadow:25vw 75vh,-31q 231q,-60q 2in,425px 0,590q 9q,615q 33q;*{margin:-125 165
---

La cible du 26 octobre montre deux gros L rouge sombre sur un fond presque noir, l'un en bas à gauche, l'autre en haut à droite. Le second est le premier, retourné d'un demi-tour. Leurs bouts sont ronds, et leur angle intérieur est adouci par une petite courbe creuse. Gabriele croise html et body pour former un signe plus, et le copie deux fois avec une ombre. Pour la courbe creuse, rien n'est creusé : quatre autres ombres glissent les bouts ronds de html dans les deux angles.

La **Vue large** montre le signe plus, presque entièrement hors du canevas, et les **Couleurs pédagogiques** permettent de distinguer les ombres.

{% include animations/2024-10-26.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html, puis body */
  background: #191210;         /* le canevas */
  color: 84271C;               /* la couleur des ombres */
  border-radius: 1in;          /* 96px, ramenés à 37,5px */
  margin: 0 65%225-265;        /* html : 405 × 75px */
  box-shadow:
    25vw 75vh,                 /* 100px, 225px : le L en bas à gauche */
    -31q 231q,                 /* une bosse dans son angle */
    -60q 2in,                  /* une autre */
    425px 0,                   /* le L en haut à droite */
    590q 9q,                   /* une bosse dans son angle */
    615q 33q;                  /* une autre */
  * {                          /* body */
    margin: -125 165           /* 75 × 325px */
```

## Comment ça marche

### 1. Deux boîtes de même centre

Le premier `*` vise tous les éléments, html en premier. Le `*` imbriqué ne vise que les éléments placés dans un autre. head et style ne sont pas affichés, il est donc là pour body.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité est en pixels, et une couleur sans son `#` est acceptée dans `color`. html remplit la hauteur de la fenêtre moins ses marges, et body fait de même dans html.

`0 65%225-265`, ce sont quatre valeurs : haut, droite, bas, gauche. `65%`, c'est 65 % des 400px du canevas, donc 260px.

- html : 400 − 260 + 265 = 405px de large, 300 − 225 = 75px de haut ;
- body : 405 − 2 × 165 = 75px de large, 75 + 2 × 125 = 325px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -265 à 140 | 0 à 75 | 405 × 75px |
| body | -100 à -25 | -125 à 200 | 75 × 325px |

body a la même marge en haut et en bas, et la même à gauche et à droite. Il reste donc centré sur html. L'un est couché, l'autre debout : ensemble, ils forment un +. Son centre est en (-62,5 ; 37,5).

Personne ne voit ce +. Le fond de html va à tout le canevas, de la même couleur que la boîte. body a aussi ce fond, et il est de toute façon hors du canevas.

### 2. Des bouts ronds

`1in`, c'est 96px. Deux coins de 96px ne tiennent pas dans une épaisseur de 75px. Le navigateur réduit alors les rayons jusqu'à ce qu'ils tiennent : 37,5px. Les quatre bouts du + sont des demi-cercles.

### 3. Une ombre pour chaque L

Une ombre a la forme de sa boîte. html et body lisent la même liste, chaque ombre déplace donc tout le + :

| ombre | décalage | centre du + |
| --- | --- | --- |
| `25vw 75vh` | 100px ; 225px | (37,5 ; 262,5) |
| `425px 0` | 425px ; 0 | (362,5 ; 37,5) |

Les deux centres sont à 37,5px de deux bords du canevas. C'est la moitié de l'épaisseur, les barres touchent donc les bords. Deux bras du + sortent du canevas, et les deux autres font un L.

En bas à gauche, il reste le bras droit et le bras du haut. En haut à droite, c'est le bras gauche et le bras du bas. Un + est le même après un demi-tour. Le second L est donc retourné, mais rien ne tourne dans le code.

### 4. Deux bosses dans chaque angle

Sur la cible, l'angle intérieur de chaque L est rempli par une petite courbe creuse. Je l'ai comparée à des quarts de cercle de 23 à 27px : le plus proche a un rayon de 25px. Ici, les ombres sont des pilules : leurs bouts sont bombés, jamais creux. Gabriele y met donc deux de ces bouts.

C'est le rôle des quatre autres ombres, avec html seulement. Le bout de html dépasse à peine des deux barres :

| ombre | décalage | bout de html | y |
| --- | --- | --- | --- |
| `-31q 231q` | -29,3px ; 218,3px | le droit, à x = 110,7 | 218,3 à 293,3 |
| `-60q 2in` | -56,7px ; 192px | le droit, à x = 83,3 | 192 à 267 |
| `590q 9q` | 557,5px ; 8,5px | le gauche, à x = 292,5 | 8,5 à 83,5 |
| `615q 33q` | 581,1px ; 31,2px | le gauche, à x = 316,1 | 31,2 à 106,2 |

Dans l'angle en bas à gauche, les barres s'arrêtent à x = 75 et y = 225. La première bosse monte 6,7px au-dessus de la barre horizontale. La deuxième dépasse de 8,3px de la barre verticale. Entre les deux, il y a un petit creux. Le contour reste à 1,5px au plus de la courbe de 25px.

Ces bosses sont petites. À elles quatre, ces ombres changent 298 pixels, sur un canevas de 120 000.

Les quatre mêmes ombres existent pour body, mais elles tombent toutes hors du canevas. Avec une seconde liste pour body, qui n'a que les deux ombres des L, aucun pixel ne change.

### 5. Face à la cible

Je mesure les mêmes bords sur la cible et dans mon rendu :

| | x | y |
| --- | --- | --- |
| L en bas à gauche, barre verticale | 0 à 75 | à partir de 100 |
| L en bas à gauche, barre horizontale | 0 à 240 | 225 à 300 |
| L en haut à droite, barre horizontale | 160 à 400 | 0 à 75 |
| L en haut à droite, barre verticale | 325 à 400 | jusqu'à 200 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste sert à deux boîtes. Avec une seconde liste pour body, `box-shadow:25vw 75vh,425px 0`, la même image prend 190 caractères.
- Les bosses coûtent 36 caractères. Sans elles (125 caractères), les deux angles intérieurs sont vifs, et 298 pixels changent.
- Chaque bosse compte. Sans `-31q 231q` (151 caractères), 59 pixels changent. Sans `-60q 2in` (152), 61. Sans `590q 9q` (153), 60. Sans `615q 33q` (152), 45.
- `q`, c'est un quart de millimètre, 0,945px. Il prend un caractère de moins que `px`. Avec les pixels entiers les plus proches, `-29px 218px`, `-57px 2in`, `557px 9px` et `581px 31px`, le code prend 168 caractères, et 93 pixels changent.
- `25vw` prend un caractère de moins que `100px`, et `75vh` un de moins que `225px`. Chacune de ces deux valeurs donne la même image en 162 caractères. `2in` en prend deux de moins que `192px` : la même image prend 163 caractères.
- `1in` doit seulement dépasser 37,5px. Avec `38px`, la même image prend 162 caractères. `50%` est aussi court (161 caractères), mais il suit la largeur et la hauteur de chaque boîte. Les barres deviennent des ellipses, et 10 643 pixels changent.
- Sans le rayon (143 caractères), les bouts et les bosses sont carrés, et 3 520 pixels changent.
- `65%` se passe d'espace après lui. Avec `260 225`, la même image prend 162 caractères.
- Pas d'espace avant le moins de `-265`. Avec un espace, la même image prend 162 caractères.
- Les marges de body tiennent en deux valeurs, parce qu'il reste centré sur html.
- Le rouge est écrit une seule fois, dans `color`. Avec `#84271C` à la fin de chacune des six ombres et sans `color`, la même image prend 190 caractères. Sans aucune couleur (148 caractères), les L sont noirs, et 52 831 pixels changent.
- `color:84271C` n'a pas de `#`. Avec lui, la même image prend 162 caractères. Le fond garde le sien : sans lui (160 caractères), la déclaration est ignorée, le canevas est blanc, et 67 761 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 170 caractères.
- La seconde règle est imbriquée. Avec `}*>*{`, la même image prend 163 caractères. Avec `}body{`, elle en prend 164.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 171 caractères.

## Si vous l'essayez chez vous

Les couleurs de l'image cible varient un peu près des bords. Je ne compte donc un pixel comme différent que si un canal s'écarte de plus de 30 niveaux. Dans mon Chrome (version 159 au moment d'écrire), 218 pixels diffèrent. 53 sont dans les deux angles intérieurs, et les 165 autres le long des autres bords. Tous sont à 1px au plus d'un bord.

J'ai aussi dessiné les deux L avec de vraies courbes de 25px dans les angles. Il y a alors 173 pixels différents : 8 dans les deux angles, et 165 ailleurs.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées. Le rouge disparaît, et 58 378 pixels changent. Ajouter `px` et le `#` ne suffit pas : html et body ne remplissent plus la hauteur, ils font 0px de haut, et tout le canevas est sombre. Le juge de CSS Battle donne 100 % au code officiel.

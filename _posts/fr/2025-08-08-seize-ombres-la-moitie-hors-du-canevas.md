---
title: "Seize ombres, la moitié hors du canevas : deux blocs et six barres en 147 caractères"
ref: 2025-08-08
permalink: /fr/2025/08/08/seize-ombres-la-moitie-hors-du-canevas/
description: "Comment html et body partagent une liste de huit ombres, et comment chaque boîte ne garde que les siennes sur le canevas, dans la cible CSS Battle du 8 août 2025."
target: /assets/targets/2025-08-08.png
target_url: https://cssbattle.dev/play/sgBf5laOGhuIRqqtieFL
colors: ["#3a335a", "#fade8b"]
player: eguiluz
chars: 147
score: 698.53
match: 100
code: |
  <style>*{background:#3a335a;margin:30%190;color:fade8b;box-shadow:5lh 0,138Q 0,180Q 0,-5lh 0,-138Q -1q,-180Q 0,4in 0,502q 0;*{margin:-50 404-50-454
---

La cible du 8 août montre deux grands blocs jaune pâle sur un fond violet foncé, séparés par une fente. Une barre plus basse prolonge chaque bloc vers l'extérieur, et deux petites barres isolées se dressent de chaque côté. David Eguiluz donne les huit mêmes ombres à html et à body. Six ombres de html font les barres. Deux ombres de body font les blocs. Les huit autres tombent hors du canevas.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html et celles de body, et la **Vue large** montre où vont les ombres perdues.

{% include animations/2025-08-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  background: #3a335a;          /* le canevas */
  margin: 30% 190;              /* html : 20 × 60px, au milieu */
  color: fade8b;                /* la couleur des ombres */
  box-shadow:
    5lh 0,                      /* html : barre contre le bloc de droite */
    138Q 0,                     /* html : barre isolée */
    180Q 0,                     /* html : barre isolée */
    -5lh 0,                     /* html : barre contre le bloc de gauche */
    -138Q -1q,                  /* html : barre isolée, 1px plus haut */
    -180Q 0,                    /* html : barre isolée */
    4in 0,                      /* body : bloc de gauche */
    502q 0;                     /* body : bloc de droite */
  * {                           /* body */
    margin: -50 404 -50 -454    /* 70 × 160px, garé à gauche */
```

## Comment ça marche

### 1. Une petite boîte au milieu

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

Sur html, `margin:30%190` laisse 400 − 2 × 190 = 20px sur les côtés. Une marge en pourcentage se calcule sur la largeur, même en haut et en bas : 30 % de 400 font 120px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 120 = 60px.

La boîte de html a la taille d'une barre. Elle a la couleur du fond, et elle se trouve dans la fente entre les deux blocs : elle ne se voit pas.

### 2. Six copies de html

Une ombre sans flou et sans étalement est une copie de la boîte. Sans couleur, elle prend celle du texte : `color:fade8b`.

1q est un quart de millimètre, environ 0,945px. `Q` et `q` sont la même unité. 1lh est la hauteur d'une ligne, 18px dans mon Chrome. La boîte de html va de x = 190 à x = 210, et ses copies vont ici :

| ombre | décalage | copie de html, x |
| --- | --- | --- |
| `5lh 0` | 90px | 280 à 300 |
| `138Q 0` | 130,39px | 320,39 à 340,39 |
| `180Q 0` | 170,08px | 360,08 à 380,08 |
| `-5lh 0` | -90px | 100 à 120 |
| `-138Q -1q` | -130,39px | 59,61 à 79,61 |
| `-180Q 0` | -170,08px | 19,92 à 39,92 |
| `4in 0` | 384px | 574 à 594, dehors |
| `502q 0` | 474,33px | 664,33 à 684,33, dehors |

### 3. Une barre est 1px plus haut

Sur la cible, cinq des barres vont de y = 120 à y = 180. La deuxième en partant de la gauche va de y = 119 à y = 179. Le `-1q` est là pour elle : il monte l'ombre de 0,94px.

### 4. body est garé à gauche

Le `*` imbriqué a besoin d'un parent, il laisse donc html de côté. Il ne change que les marges de body.

- Sur les côtés, 20 + 454 − 404 = 70px : la largeur d'un bloc.
- En mode quirks, body remplit la hauteur de html, moins ses propres marges. Elles sont négatives, elles s'ajoutent donc : 60 + 2 × 50 = 160px, la hauteur d'un bloc.
- body commence à x = 190 − 454 = -264. Il s'arrête à x = -194, hors du canevas.

### 5. Deux ombres le ramènent

body a les huit mêmes ombres. Les six premières sont trop courtes pour atteindre le canevas, ou partent du mauvais côté. La plus proche est `180Q` : elle s'arrête à x = -264 + 170,08 + 70 = -23,92.

Les deux dernières vont assez loin :

- `4in` pose une copie de body de x = 120 à x = 190 ;
- `502q` en pose une autre de x = 210,33 à x = 280,33.

Chaque boîte se sert donc de la partie de la liste que l'autre envoie dehors. Sur les seize ombres, huit sont sur le canevas.

Elles s'y recouvrent à peine. À gauche, la barre de html s'arrête à x = 120, juste là où commence le bloc de body. À droite, le bloc couvre 0,33px de la barre. body est peint par-dessus html, et les deux ont la même couleur : chaque barre et son bloc forment une seule pièce.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| blocs | 120 à 190, 210 à 280 | 70 à 230 |
| barres contre les blocs | 100 à 120, 280 à 300 | 120 à 180 |
| barres isolées de gauche | 20 à 40 | 120 à 180 |
| | 60 à 80 | 119 à 179 |
| barres isolées de droite | 320 à 340, 360 à 380 | 120 à 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste sert à deux boîtes. Avec les deux dernières ombres dans un second `box-shadow`, sur body seulement, la même image prend 158 caractères.
- body n'apporte que les deux blocs. Sans sa règle (123 caractères), body prend les marges latérales de `*`, qui lui laissent 0px de large : les blocs disparaissent, et 22 560 pixels changent.
- Les `-50` donnent leur hauteur aux blocs. Avec `margin:0 404 0-454` (144 caractères), ils ne sont pas plus hauts que les barres, et 14 100 pixels changent.
- Le `404` leur donne leur largeur. Avec `0` à la place (145 caractères), body fait 474px de large, et 30 961 pixels changent.
- `30%190` se passe d'espace après le `%`. Avec `120 190`, la même image prend 148 caractères.
- `5lh` prend un caractère de moins que `90px`. Avec `90px` et `-90px`, la même image prend 149 caractères.
- `4in` prend deux caractères de moins que `384px` : avec `384px`, la même image prend 149 caractères.
- `502q` prend un caractère de moins que `474px`, mais les deux ne sont pas égaux : avec `474px` (148 caractères), 320 pixels changent, sur les bords gauche et droit du bloc de droite.
- Le `-1q` coûte deux caractères de plus qu'un `0`. Avec `0` (145 caractères), la barre redescend, et 42 pixels changent, sur les lignes y = 119 et y = 179.
- La couleur est écrite une seule fois, dans `color`, pour toutes les ombres. Le mode quirks l'accepte sans `#`. Avec `#fade8b`, la même image prend 148 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 159 caractères.
- La règle de body est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 149 caractères.
- Pas d'espace avant un signe moins qui suit un nombre. Avec les deux espaces de `404 -50 -454`, la même image prend 149 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 157 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 840 pixels diffèrent de la cible, tous sur les bords des formes :

- 320 sont sur les bords gauche et droit du bloc de droite ;
- 480 sont sur les bords gauche et droit des quatre barres isolées ;
- 40 sont sur les bords haut et bas de la barre placée 1px plus haut.

Ils viennent des décalages en `q`, qui ne tombent pas sur des pixels entiers. Le plus grand écart est de 0,39px. Avec les huit ombres en pixels, `90px 0,130px 0,170px 0,-90px 0,-130px -1px,-170px 0,384px 0,474px 0`, le code prend 157 caractères et aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur telles qu'elles sont écrites sont ignorées, et tout le canevas est violet : 29 961 pixels changent. Ajouter `px` et `#` ne suffit pas : le canevas reste tout violet. Le juge de CSS Battle donne 100 % au code officiel.

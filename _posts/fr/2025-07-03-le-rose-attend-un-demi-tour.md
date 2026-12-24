---
title: "Le rose attend un demi-tour : huit carrés en 127 caractères"
ref: 2025-07-03
permalink: /fr/2025/07/03/le-rose-attend-un-demi-tour/
description: "Comment une tuile de deux couleurs, peinte par html puis par body une demi-tuile plus loin, dessine les carrés roses et rouges de la cible CSS Battle du 3 juillet 2025."
target: /assets/targets/2025-07-03.png
target_url: https://cssbattle.dev/play/PotoXFjM1AAznqipNoIy
colors: ["#b44141", "#f7bed9", "#ce636f"]
player: ludvig
chars: 127
score: 719.23
match: 100
code: |
  <STYLE>*{height:80;background:conic-gradient(#B44141,50%,#F7BED9 0)repeat-x 0/40vw#CE636F;*{margin:80;border-radius:0 0 5ch 5ch
---

La cible du 3 juillet montre huit carrés dans le haut d'un fond vieux rose. Cinq d'entre eux, rose pâle et rouge brique en alternance, forment une rangée le long du bord du haut. Les trois autres forment un bloc juste dessous, avec les couleurs inversées et deux coins arrondis en bas. Ludvig dessine tout avec un seul fond, donné à html et à body. C'est une tuile coupée en deux par un dégradé conique, et elle ne se répète que sur le côté.

Les **Couleurs pédagogiques** montrent les contours de html et de body, et la **Vue large** montre la tuile qui dépasse du canevas.

{% include animations/2025-07-03.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {                             /* html et body */
  height: 80;                   /* aussi la hauteur de la tuile */
  background:
    conic-gradient(
      #B44141,                  /* du rouge à partir du haut */
      50%,                      /* pas de rose avant un demi-tour */
      #F7BED9 0                 /* puis du rose */
    )
    repeat-x                    /* sur le côté seulement */
    0/40vw                      /* tuiles de 160px, depuis le bord gauche */
    #CE636F;                    /* le canevas */
  * {                           /* body */
    margin: 80;                 /* de (80 ; 80) à (320 ; 160) */
    border-radius: 0 0 5ch 5ch  /* 40px dans mon Chrome, coins du bas */
```

## Comment ça marche

### 1. Une règle pour deux boîtes

`*` vise tous les éléments. À l'intérieur, le deuxième `*` veut dire « un élément dans un autre » : il vise donc body, mais pas html. Le navigateur ajoute aussi head, et la balise `<STYLE>` se retrouve dedans, mais aucun des deux n'est affiché.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 80 | 400 × 80px |
| body | 80 à 320 | 80 à 160 | 240 × 80px |

Les deux boîtes ont la même hauteur. body a une marge de 80px, il fait donc 400 − 2 × 80 = 240px de large, et il commence juste là où html s'arrête.

### 2. Le 50 % pousse le rose

Un dégradé conique tourne autour du centre de la tuile, dans le sens des aiguilles d'une montre, en partant du haut. Celui-ci a deux couleurs, et un `50%` tout seul entre les deux. C'est une position sans couleur, qui sert à régler le mélange (un « color hint »).

Le rose est écrit avec une position de 0. Mais dans un dégradé, une position ne peut pas être plus petite que celles d'avant. Le rose est donc repoussé jusqu'au `50%`. Les deux sont alors au même endroit, et il n'y a plus de place pour un mélange : le rouge reste uni jusque-là, et le rose prend le reste. Un demi-tour depuis le haut, c'est la moitié droite de la tuile. Le rouge est donc à droite, et le rose à gauche.

J'ai vérifié avec d'autres valeurs :

- avec `25%`, le rose commence à un quart de tour, et le quart en bas à droite de chaque tuile devient rose ;
- sans cette position, avec `conic-gradient(#B44141,#F7BED9 0)`, le rose commence à 0 et il ne reste plus de rouge ;
- sans le 0 du rose, le rouge se fond dans le rose tout autour de la tuile.

### 3. Une tuile aussi haute que sa boîte

Dans `0/40vw`, le 0 est la position et `40vw` la largeur de la tuile : 40 % de 400px, soit 160px. La hauteur n'est pas donnée. Un dégradé n'a pas de taille à lui, il prend donc la hauteur de la boîte : 80px. Chaque moitié de la tuile est un carré de 80 × 80px.

Dans 400px, il y a la place pour deux tuiles et demie. Cela fait cinq carrés : rose, rouge, rose, rouge, rose.

### 4. Un fond plus grand que html

html est la racine de la page, son fond est donc peint sur tout le canevas, et pas seulement sur ses 80px. Mais la tuile se mesure toujours sur html : elle garde ses 80px de haut.

Par défaut, les tuiles se répéteraient aussi vers le bas, et rempliraient le canevas de colonnes. `repeat-x` ne les répète que sur le côté. Il y a une seule rangée, en haut, et `#CE636F` remplit les 220px du dessous.

### 5. body commence une demi-tuile plus loin

body a le même fond, mais ses tuiles partent de son propre bord gauche, à x = 80. C'est une demi-tuile plus loin que celles de html. Le rose de body tombe donc sous un carré rouge, et son rouge sous un carré rose. body a la place pour une tuile et demie : rose, rouge, rose.

La couleur `#CE636F` est aussi derrière les tuiles de body, mais elles la cachent. Je l'ai mise en vert, sur body seulement : aucun pixel ne change.

### 6. Deux coins ronds

`border-radius:0 0 5ch 5ch` fait le tour de la boîte à partir du coin en haut à gauche. Les deux coins du haut restent carrés, et les deux du bas prennent `5ch`. `ch` est la largeur d'un 0. Dans mon Chrome, `5ch` fait 40px, la moitié de la hauteur de body. Le fond de html se voit dans les coins coupés : c'est encore `#CE636F`.

Sur la cible, les bords verticaux sont à x = 80, 160, 240 et 320, et les bords horizontaux à y = 80 et y = 160.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un dégradé conique coupe la tuile en deux sans angle à écrire. Avec `linear-gradient(90deg,#F7BED9 50%,#B44141 0)`, la même image prend 134 caractères.
- Le 0 du rose coûte deux caractères avec son espace. Sans lui (125 caractères), les couleurs se mélangent, et 50 418 pixels changent.
- La hauteur est écrite une seule fois, pour html, body et la tuile. Sans elle (117 caractères), html remplit les 300px de la page, et sa tuile aussi. body devient plus haut également, et 69 578 pixels changent.
- La tuile n'a qu'une largeur. Avec `40vw 80px`, la même image prend 132 caractères.
- `repeat-x` et son espace prennent 9 caractères. Sans eux (118 caractères), les tuiles descendent jusqu'en bas, et 69 572 pixels changent.
- Un seul 0 suffit avant la barre oblique. Avec `0 0/40vw`, la même image prend 129 caractères.
- La couleur vient en dernier, car un `#` n'a pas besoin d'un espace avant lui. Avec la couleur juste après le dégradé, `#CE636F repeat-x 0/40vw`, la même image prend 128 caractères.
- `40vw` prend un caractère de moins que `160px` : avec `160px`, la même image prend 128 caractères. Avec `40px` à la place de chaque `5ch`, elle en prend 129.
- Les deux zéros des coins sont nécessaires. Avec `border-radius:5ch` (119 caractères), les coins du haut de body sont ronds aussi, et 772 pixels changent.
- La deuxième règle est imbriquée dans la première. Avec les deux règles côte à côte, `*{…}* *{…`, la même image prend 129 caractères.
- La hauteur et la marge n'ont pas d'unité : sans doctype, le navigateur les lit en pixels. Avec `px`, la même image prend 131 caractères.
- Rien n'est fermé à la fin. Avec `}}</STYLE>` en plus, la même image prend 137 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son fond est `#ce626f`, et non `#ce636f`. Pour comparer, je donne à chaque pixel la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), 23 pixels diffèrent alors de la cible. Ils sont tous sur les deux coins arrondis, à moins de 0,5px de la courbe. Les bords rectilignes sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, la hauteur et la marge sans unité sont ignorées : il ne reste que 8px de la rangée en haut, et 47 362 pixels changent. Avec `px` ajouté aux deux, l'image est la même avec ou sans doctype. Le juge de CSS Battle donne 100 % au code officiel.

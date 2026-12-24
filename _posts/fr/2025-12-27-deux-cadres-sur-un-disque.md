---
title: "Deux cadres sur un disque : deux quarts et deux carrés en 134 caractères"
ref: 2025-12-27
permalink: /fr/2025/12/27/deux-cadres-sur-un-disque/
description: "Comment deux bordures épaisses cachent deux quarts d'un disque et encadrent deux carrés dans la cible CSS Battle du 27 décembre 2025, avec un seul dégradé sur html, body et p."
target: /assets/targets/2025-12-27.png
target_url: https://cssbattle.dev/play/O47azlJODGEJJ1RdNUfo
colors: ["#f9ddc6", "#594c94"]
player: emohdaziz
chars: 134
score: 711.53
match: 100
code: |
  <p><stYle>*{border:5vw solid#f9ddc6;*{margin:36%50%30 80;padding:30;*{margin:-150 50}}background:radial-gradient(1Q,#594c94 60px,#e955
---

La cible du 27 décembre montre deux quarts de disque violets et deux carrés violets sur un fond pêche. Les deux quarts se touchent au centre du canevas. Mohamed Ali met le même dégradé, un disque, sur html, body et un paragraphe. html montre le disque. body et p en cachent chacun un quart avec une bordure épaisse de la couleur du fond, et montrent un carré au milieu.

Les **Couleurs pédagogiques** font voir les deux cadres : dans la vraie image, ils se fondent dans le fond.

{% include animations/2025-12-27.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* un paragraphe vide */
<stYle>
* {                                 /* html, body et p */
  border: 5vw solid #f9ddc6;        /* 20px, le pêche du fond */
  * {                               /* body et p */
    margin: 36% 50% 30 80;          /* place body */
    padding: 30;                    /* un carré de 60px au milieu */
    * {                             /* p seulement */
      margin: -150 50;              /* place p */
    }
  }
  background: radial-gradient(1Q, #594c94 60px, #e955
                                    /* un disque de 60px de rayon */
```

## Comment ça marche

### 1. Trois boîtes, un style

La page affiche trois éléments : html, body, et un p dans body. La balise `<stYle>` se retrouve dans le p, mais elle n'est pas affichée. HTML ne tient pas compte des majuscules dans les noms de balises : c'est donc une balise `<style>` normale.

Les règles sont imbriquées, et chaque niveau demande un parent de plus :

- le `*` extérieur vise html, body et p. Il leur donne la bordure et le fond ;
- le deuxième `*` vise body et p. Il leur donne le padding et une marge ;
- le troisième `*` ne vise que p. Sa marge remplace celle du niveau d'avant.

Le fond est écrit après les règles imbriquées. Il appartient quand même au `*` extérieur : j'ai vérifié que les trois boîtes le reçoivent.

Je mesure ces boîtes :

| | x | y | avec la bordure | dans la bordure |
| --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300 | 360 × 260 |
| body | 100 à 200 | 149,6 à 250 | 100 × 100,4 | 60 × 60,4 |
| p | 200 à 300 | 49,6 à 149,6 | 100 × 100 | 60 × 60 |

À l'écran, les bords tombent sur des pixels entiers : 149,6 est dessiné à 150, et 49,6 à 50.

### 2. Un disque avec un dégradé minuscule

`radial-gradient(1Q,…)` est un cercle de 1Q de rayon, moins d'un pixel. Le violet va jusqu'à `60px`, bien au-delà de cette taille. La seconde couleur n'a pas de position : elle devrait donc arriver au bout du cercle, à 1Q. Mais un arrêt ne peut pas venir avant le précédent, et elle est repoussée à 60px aussi. Les deux couleurs se rejoignent au même endroit, et le bord est net : un disque de 60px de rayon.

Le dégradé est centré dans la boîte, à l'intérieur de la bordure. Pour html, le centre est à x = 200, y = 150 : le milieu du canevas.

### 3. body cache le quart en bas à gauche

body se place dans la bordure de html, dans un espace de 360 × 260px qui commence à x = 20, y = 20. Les pourcentages des marges se comptent sur la largeur, 360px, même pour la marge du haut.

- En haut, `36%` vaut 129,6px : body commence à 20 + 129,6 = 149,6.
- À gauche, `80` met son bord à 20 + 80 = 100.
- À droite, `50%` vaut 180px : son bord est à 380 − 180 = 200.
- En bas, `30` met son bord à 280 − 30 = 250. La page n'a pas de doctype, et dans ce mode body remplit la hauteur de html.

Le coin en haut à droite de body est donc au centre du disque. Sa bordure pêche de 20px d'épaisseur cache le quart en bas à gauche.

### 4. Pourquoi les carrés sont pleins

body a le même dégradé, il y a donc aussi un disque en son milieu. Mais il ne reste qu'un carré de 60px à l'intérieur de la bordure. Ses coins sont à moins de 43px de son centre, et le disque va jusqu'à 60px. Tout le carré est violet.

### 5. p cache le quart en haut à droite

La bordure et le padding prennent toute la place dans body. Il ne reste rien pour son contenu : un point à x = 150, et p part de là, à y = 199,6.

- La marge du haut de -150 tire p jusqu'à y = 49,6.
- La marge de gauche de 50 le pousse à x = 200.
- Sa largeur se réduit à sa bordure et à son padding : 2 × (20 + 30) = 100px.

p va de (200 ; 49,6) à (300 ; 149,6). Son coin en bas à gauche est lui aussi au centre du disque. Il cache le quart en haut à droite, et il a son propre carré violet.

Il reste deux quarts du premier disque : celui en haut à gauche et celui en bas à droite.

### 6. Un pêche translucide

Autour du disque, le dégradé de html peint `#e955`. C'est l'orange `#ee9955` avec une opacité d'un tiers. Le fond de html couvre tout le canevas, et il n'y a que du blanc dessous. Un tiers d'orange sur du blanc donne le même pêche que la bordure.

Dans body et p, cette couleur ne se voit jamais : le disque remplit tout l'intérieur de la bordure.

## Notes de golf

Ci-dessous, un pixel « change » quand une de ses composantes de couleur bouge de plus de 8 niveaux, par rapport à mon rendu du code officiel. « La même image » veut dire que rien ne bouge du tout.

- Un seul paragraphe suffit, car html et body sont gratuits. Sans `<p>` (131 caractères), le second carré disparaît, le quart en haut à droite revient, et 4 686 pixels changent.
- `1Q` fait deux choses : il rend le dégradé rond, et il rend le bord net. Avec `circle` et `#e955 0`, la même image prend 140 caractères. Avec `#e955 0` et aucune taille (133 caractères), le disque de html devient une ellipse aplatie, et 1 572 pixels changent.
- `#e955` prend deux caractères de moins que `#f9ddc6`. Avec `#f9ddc6` deux fois, le code prend 136 caractères, et aucun pixel ne bouge de plus d'un niveau. Avec `#e95`, qui est opaque (133 caractères), le fond devient orange à l'intérieur de la bordure de html, et 67 948 pixels changent.
- `36%50%30 80` n'a besoin que d'un espace, car il n'en faut pas après un `%`. Avec `130 180 30 80`, la même image prend 136 caractères.
- `padding:30` fait les carrés sans largeur ni hauteur. Avec `margin:36%80 0;width:60;height:60` pour body et `margin:-120 80` pour p, la même image prend 138 caractères.
- Sans le padding (123 caractères), p se réduit à sa bordure, fait 40px de large et tombe au mauvais endroit. Le second carré manque, le quart en haut à droite revient, et 4 686 pixels changent.
- `5vw` prend un caractère de moins que `20px`. Avec `20px`, la même image prend 135 caractères.
- Pas d'unité dans les autres marges ni dans le padding : sans doctype, ces nombres sont lus en pixels. Avec `px`, la même image prend 144 caractères.
- Les règles sont imbriquées. Avec trois règles séparées, `*>*{…}p{…}*{…`, la même image prend 135 caractères.
- Le dégradé vient en dernier : rien n'est fermé à la fin, pas même sa parenthèse. Avec `)}</style>` en plus, la même image prend 144 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords droits tombent sur les mêmes pixels que dans la cible. Mais le fichier de la cible que j'ai est un JPEG, avec du bruit autour des formes. Son fond est `#f9ddc7`, à un niveau de la couleur du code. En tout, 109 799 pixels diffèrent de mon rendu, mais 1 375 seulement diffèrent de plus de 8 niveaux, et tous sont à moins de 9px d'un bord. Le plus grand écart est de 163 niveaux, sur le bord courbe du quart en haut à gauche : ce bord est adouci dans la cible, et en escalier net dans mon rendu.

La page ne doit pas avoir de doctype. Avec un doctype, les nombres sans unité sont ignorés, et 23 762 pixels changent. Avec les `px` en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

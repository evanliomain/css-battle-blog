---
title: "Les mêmes points, deux couleurs de texte : un carré percé et deux disques en 161 caractères"
ref: 2026-01-15
permalink: /fr/2026/01/15/les-memes-points-deux-couleurs-de-texte/
description: "Comment une seule bordure en points, partagée par html et body, dessine la cible CSS Battle du 15 janvier 2026."
target: /assets/targets/2026-01-15.png
target_url: https://cssbattle.dev/play/43bs10FqWbsJuzqotnbQ
colors: ["#5aa4b7", "#2b2a4a"]
player: h_blierzt
chars: 161
score: 686.23
match: 100
code: |
  <style>&{box-shadow:0 0 0 11q#2B2A4A,0 0 0 9in}*{border-inline:dotted 53q;color:5AA4B7;margin:85 135;*{background:#2B2A4A;color:2B2A4A;margin:40-127;rotate:20deg
---

La cible du 15 janvier montre un carré violet sombre percé de quatre trous ronds, sur un fond bleu-vert. Un disque violet est posé en haut à gauche du carré, et un autre en bas à droite. H_Bliertz écrit une seule bordure en points pour html et body. Sur html, elle donne quatre points bleu-vert : les trous. Sur body, elle donne deux points violets, et une rotation les met en place.

En vraies couleurs, les trous ont l'air de trous. Les **Couleurs pédagogiques** montrent que ce sont des points, et séparent les deux ombres de html.

{% include animations/2026-01-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                              /* html */
  box-shadow:
    0 0 0 11q #2B2A4A,           /* un cadre violet */
    0 0 0 9in;                   /* le fond bleu-vert */
}
* {                              /* html et body */
  border-inline: dotted 53q;     /* les six disques */
  color: 5AA4B7;                 /* html : bleu-vert */
  margin: 85 135;                /* html : 130 × 130px */
  * {                            /* body */
    background: #2B2A4A;         /* va au canevas */
    color: 2B2A4A;               /* body : violet */
    margin: 40 -127;             /* body : 284 × 50px */
    rotate: 20deg;
  }
}
```

## Comment ça marche

### 1. Trois règles, deux éléments

`&`, en dehors de toute autre règle, est la racine de la page : html. `*` touche html et body. Le `*` imbriqué veut dire « un élément dans un autre élément » : il touche body, mais pas html.

body reçoit les deux règles `*`. Elles ont le même poids, et la règle imbriquée vient après : sa couleur et ses marges gagnent. Elle ne dit rien de la bordure, body garde donc celle de la première règle.

Les règles `*` touchent aussi head et style, mais ils ne sont pas affichés.

### 2. html : un carré de 130px

- Largeur : 400 − 2 × 135 = 130px, de x = 135 à 265.
- Hauteur : il n'y a pas de doctype, la page est donc en mode quirks, et html remplit la hauteur de la fenêtre, moins ses marges. 300 − 2 × 85 = 130px, de y = 85 à 215.

### 3. Deux bordures en points : les quatre trous

`border-inline` désigne la bordure de gauche et celle de droite. `53q` vaut 50,09px, et mon Chrome l'arrondit à 50px.

Les points d'une bordure `dotted` ont la largeur de la bordure : ici, des disques de 50px. Sur un côté de 130px, mon Chrome en met deux, un à chaque bout, avec un écart de 30px : 50 + 30 + 50.

La bordure n'a pas de couleur écrite, elle prend donc celle du texte, `5AA4B7`. Une couleur sans son `#` n'est valable ici que parce que la page est en mode quirks.

Sur la cible, les trous font 50px de large. Leurs centres sont en (160 ; 110), (240 ; 110), (160 ; 190) et (240 ; 190).

### 4. Le violet vient de body

html n'a pas de fond, le canevas prend donc celui de body, `#2B2A4A`. body ne peint alors plus rien dans sa propre boîte. À ce stade, tout le canevas est violet.

### 5. Une ombre de 9in : le fond bleu-vert

`0 0 0 9in` est une ombre sans décalage, sans flou, avec une étendue de 9in, soit 864px de chaque côté. Elle couvre tout le canevas. Elle n'a pas non plus de couleur écrite, elle prend donc la couleur du texte de html : le bleu-vert.

Mais une ombre n'est pas peinte sous sa propre boîte, même quand cette boîte est transparente. Dans le carré de 130px de html, le violet du canevas se voit encore, autour des quatre points.

### 6. Une ombre de 11q : le bord du carré

Les points de html touchent les bords de sa boîte. La cible a une marge de 10px autour d'eux. C'est le rôle de l'autre ombre : `11q` vaut 10,39px, dans le même violet. La première ombre d'une liste est peinte par-dessus les suivantes, ce cadre couvre donc le bleu-vert.

Le carré violet fait alors 150,79px de large dans mon Chrome. Sur la cible, il fait 150px de large, de (125 ; 75) à (275 ; 225).

### 7. body : un point de chaque côté

Le contenu de html est entre ses deux bordures : 30px de large, de x = 185 à 215, et 130px de haut.

- Largeur : les deux marges de -127 rendent body plus large que son parent. 30 + 2 × 127 = 284px, de x = 58 à 342.
- Hauteur : en mode quirks, body remplit la hauteur de html, moins ses propres marges. 130 − 2 × 40 = 50px, de y = 125 à 175.

La hauteur de body est égale à la largeur de sa bordure, chaque côté n'a donc qu'un seul point. Les deux disques sont centrés en (83 ; 150) et (317 ; 150). Ils prennent la couleur du texte de body, `2B2A4A`.

### 8. Une rotation de 20°

body tourne autour de son centre, (200 ; 150), qui est aussi le centre du canevas. Le centre de chaque disque en est à 117px. Après 20°, il en est à 109,94px en largeur et à 40,02px en hauteur.

Les disques arrivent en (90,06 ; 109,98) et (309,94 ; 190,02). Sur la cible, ils font aussi 50px de large, et leurs centres sont en (90 ; 110) et (310 ; 190) : aux mêmes hauteurs que les deux rangées de trous. Ils ne touchent pas le carré : il reste 10px entre eux.

La boîte de body tourne avec eux, mais elle est transparente : seuls les disques se voient.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est écrite une fois pour deux boîtes. Avec tout ce qui concerne html dans la règle `&`, et la bordure écrite à nouveau pour body, la même image prend 184 caractères.
- La couleur du texte de html colore à la fois sa bordure et sa grande ombre. Avec `#5AA4B7` écrit aux deux endroits, et `border-color` pour body, la même image prend 169 caractères.
- `color:5AA4B7` et `color:2B2A4A` se passent du `#`. Avec lui, la même image prend 163 caractères. Le fond en a besoin : avec `background:2B2A4A` (160 caractères), la déclaration est ignorée, et 9 488 pixels changent.
- Le fond est dans la règle imbriquée. La longueur est la même dans le premier `*`, mais le canevas prend alors celui de html, et body peint une barre violette par-dessus les trous. 5 160 pixels changent.
- Les ombres ont besoin de leur propre règle. Avec tout dans le premier `*` (159 caractères), body les reçoit aussi, et couvre presque tout le canevas de violet. 97 433 pixels changent.
- `-inline` coûte 7 caractères. Avec `border` seul (154 caractères), html fait 280px de haut, body fait 100px de haut, et 27 688 pixels changent.
- `rotate:20deg` déplace les deux disques d'un coup. Sans cette déclaration (148 caractères), ils restent à la hauteur du centre, et 7 423 pixels changent.
- `9in` est court, et assez grand. Une étendue de 135px atteint les bords gauche et droit du canevas. `2in`, soit 192px, donne la même image, en 161 caractères aussi. Avec `1in`, 23 400 pixels changent.
- `53q` a un caractère de moins que `50px`, et il est arrondi à la même largeur. Avec `50px`, la même image prend 162 caractères.
- `11q` a un caractère de moins que `10px`, à 0,39px près. Avec `10px`, le code prend 162 caractères.
- Pas d'espace avant un `#` ni avant un signe moins. Avec un espace dans `11q#2B2A4A` et un autre dans `40-127`, la même image prend 163 caractères.
- Pas d'unité dans les marges. Avec des px, la même image prend 170 caractères : `40px-127px` ne marche pas, il faut donc aussi remettre un espace.
- `&` est plus court que `html`. Avec `html`, la même image prend 164 caractères.
- Le `*` imbriqué est plus court qu'une règle `body`. Avec `}body{`, la même image prend 164 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 171 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 325 pixels diffèrent de la cible de plus de 8 niveaux sur un canal. 604 d'entre eux forment une ligne d'un pixel de large autour du carré violet : avec `11q`, ses bords tombent entre deux pixels, et Chrome y mélange les deux couleurs. Avec `10px`, cette ligne disparaît. Les 721 autres sont sur les contours des six disques. Les deux couleurs sont exactement celles de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, et avec les unités et les deux `#` écrits, html ne fait plus que 40px de haut et body a une hauteur de 0 : les deux disques violets disparaissent, et il ne reste que deux trous. Le juge de CSS Battle donne 100 % au code officiel.

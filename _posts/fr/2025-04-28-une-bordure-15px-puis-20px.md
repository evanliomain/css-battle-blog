---
title: "Une bordure, 15px puis 20px : un anneau et trois bandes en 125 caractères"
ref: 2025-04-28
permalink: /fr/2025/04/28/une-bordure-15px-puis-20px/
description: "Comment une seule bordure sur html, body et p, un zoom sur body et un fond qui va au canevas dessinent la cible CSS Battle du 28 avril 2025."
target: /assets/targets/2025-04-28.png
target_url: https://cssbattle.dev/play/uyVa0X1zsI3rVFTC1h7B
colors: ["#4c4c6b", "#66dbb8"]
player: levito
chars: 125
score: 721.52
match: 100
code: |
  <p><style>*{margin:50 150;border:16q solid#4C4C6B;border-radius:1in;+*{zoom:1.33;margin:26-160;background:#66DBB8;*{margin:8q
---

La cible du 28 avril montre trois bandes violet gris foncé sur un fond vert menthe. Elles vont d'un bord à l'autre, une épaisse entre deux fines. Au centre, un anneau vertical en forme de pilule a la même couleur foncée. Veit Lehmann donne la même bordure à html, à body et à p. html est l'anneau, body fait les deux bandes fines, et p fait la bande épaisse. Un zoom sur body transforme la bordure de 15px en bordure de 20px.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre les bouts ronds des bandes, hors du canevas.

{% include animations/2025-04-28.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide : la bande épaisse */
<style>
* {                             /* tous les éléments */
  margin: 50 150;               /* pour html : 100 × 200px */
  border: 16q solid#4C4C6B;     /* 15,12px, dessinés sur 15px pour html */
  border-radius: 1in;           /* 96px, réduits pour tenir dans chaque boîte */
  + * {                         /* body, qui suit head */
    zoom: 1.33;                 /* pour body et son contenu : bordures de 20px */
    margin: 26-160;             /* 34,58px et -212,8px avec le zoom */
    background: #66DBB8;        /* va au canevas */
    * {                         /* p */
      margin: 8q                /* 10,05px avec le zoom */
```

## Comment ça marche

### 1. Trois boîtes, trois règles

Le navigateur ajoute html, head et body. `<p>` ouvre body, et la balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et p.

- `*` vise tous les éléments. Il donne aux trois boîtes leur bordure et leurs coins ronds. Seul html garde ses marges.
- `+*`, imbriqué dedans, se lit `*+*` : un élément qui vient juste après un frère. html n'a pas de frère, head est le premier enfant de html, p est le premier enfant de body et style le premier enfant de p. Seul body correspond.
- Le dernier `*` se lit `*+* *` : ce qui est dans body. Il vise p et style.

`*` n'ajoute pas de spécificité, les trois règles ont donc le même poids. Quand deux d'entre elles fixent la même propriété, c'est la dernière qui gagne.

La page n'a pas de doctype, elle est donc en mode quirks : les nombres sans unité sont lus en pixels, et html et body remplissent la hauteur disponible.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 150 à 250 | 50 à 250 | 100 × 200px |
| body | -47,8 à 447,8 | 99,58 à 200,42 | 495,59 × 100,84px |
| p | -17,75 à 417,75 | 129,63 à 169,63 | 435,5 × 40px |

### 2. html est l'anneau

Les marges laissent 400 − 2 × 150 = 100px de large, et 300 − 2 × 50 = 200px de haut. `16q` fait 15,12px, et mon Chrome arrondit une bordure au nombre entier de pixels inférieur : 15px.

`1in` fait 96px. Deux coins de 96px ne tiennent pas côte à côte dans 100px, le navigateur réduit donc le rayon à 100 / 2 = 50px. Les deux bouts sont des demi-cercles. L'intérieur a un rayon de 50 − 15 = 35px.

### 3. Le zoom épaissit la bordure

`zoom:1.33` multiplie toutes les longueurs de body, avant l'arrondi. La bordure fait 15,12 × 1,33 = 20,11px, arrondis à 20px. Les marges grandissent aussi : 26 devient 34,58px, et -160 devient -212,8px.

L'intérieur de html fait 70 × 170px. Pour body, cela donne :

- une largeur de 70 + 2 × 212,8 = 495,6px, plus grande que le canevas ;
- une hauteur de 170 − 2 × 34,58 = 100,84px.

Les bordures du haut et du bas de body sont les deux bandes fines. Ses bordures gauche et droite sont hors du canevas. body a aussi des bouts ronds : `1in` est réduit à la moitié de sa hauteur, 50,42px.

p est dans body, il est donc agrandi lui aussi, par 1,33 et non deux fois par 1,33 : sa bordure fait 20px également.

### 4. Un p vide fait la bande épaisse

p n'a pas de texte, sa hauteur est donc de 0. Sa bordure du haut et celle du bas se touchent : 20 + 20 = 40px. C'est la bande épaisse.

`8q` font 7,56px, et 10,05px avec le zoom. C'est l'écart entre la bande fine du haut et la bande épaisse. Les fractions de pixel ne se voient pas : mon Chrome peint les bandes sur des pixels entiers. Les écarts font 10px de haut des deux côtés.

Sur la cible, je mesure :

| | y | hauteur |
| --- | --- | --- |
| bande du haut | 100 à 120 | 20px |
| bande épaisse | 130 à 170 | 40px |
| bande du bas | 180 à 200 | 20px |

L'anneau va de x = 150 à 250 et de y = 50 à 250, et il fait 15px d'épaisseur.

### 5. Le fond va au canevas

Le vert menthe est écrit sur body. Mais html n'a pas de fond, et dans ce cas le navigateur prend celui de body pour tout le canevas. body lui-même n'est pas rempli.

C'est ce qui permet de voir l'anneau entre les bandes. body est peint après html, un body rempli le cacherait donc à cet endroit. Avec `background:red` ajouté sur html, le canevas devient rouge, body garde son vert menthe, et l'anneau disparaît entre les bandes.

### 6. Les croisements

Les bandes sont peintes par-dessus l'anneau. Si je mets les bordures de body en rouge, les bandes fines restent rouges d'un bord à l'autre. Dans le code officiel, tout a la même couleur, les croisements ne se voient donc pas. Ils cachent 2 400 des 7 320 pixels de l'anneau.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `+*` prend deux caractères de moins que `body`, qui donne la même image en 127 caractères.
- Le `+` compte. Avec `*` seul (124 caractères), la règle vise aussi p, et le zoom s'applique deux fois : la bordure de p fait 26px, body devient plus haut, et 19 434 pixels changent.
- Le zoom épaissit deux bordures d'un coup. Sans zoom, avec `&,*{border-width:5vw}` dans la règle de body, `margin:35-213` et `margin:10`, la même image prend 136 caractères.
- Sans `zoom:1.33;` et sans rien à la place (115 caractères), les bandes font 15px d'épaisseur, body s'arrête à 5px des bords, et 26 563 pixels changent.
- `1.33` a besoin de ses deux décimales. Avec `1.3` (124 caractères), la bordure fait 19,66px, arrondis à 19px, et 4 457 pixels changent.
- `16q` prend un caractère de moins que `15px`, et ce n'est pas la même longueur. 15 × 1,33 = 19,95px, arrondis à 19px : avec `15px` (126 caractères), 2 225 pixels changent.
- Le rayon doit faire au moins 50px. `1in` prend un caractère de moins que `50px`, qui donne la même image. Sans le rayon (107 caractères), l'anneau a des coins carrés, et 3 533 pixels changent.
- La place du fond compte. Sur le premier `*` (125 caractères aussi), html et body le reçoivent tous les deux. body est alors rempli et cache l'anneau entre les bandes : 600 pixels changent.
- Avec `margin:8` pour p (124 caractères), ses marges font 10,64px. p et ses marges font alors 61,28px de haut, et il n'y a que 60,84px dans body. body devient un peu plus haut, et 757 pixels changent.
- Sans `<p>` (122 caractères), la balise `<style>` va dans head et body est vide. La bande épaisse manque, et 14 800 pixels changent.
- `-160` sert à pousser dehors les bouts ronds des bandes. Avec `-99` (124 caractères), ils reviennent sur le canevas, et 9 581 pixels changent.
- `26-160` n'a pas besoin d'espace, car le signe moins commence un nouveau nombre. Avec un espace, la même image prend 126 caractères.
- Avec `px` sur les marges, l'espace redevient nécessaire : `26px-160px` serait un seul nombre avec une unité inconnue. La même image prend 134 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 126 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 613 pixels diffèrent de la cible :

- 605 sont sur les bords des bouts ronds de l'anneau, à moins de 1px de la courbe ;
- 8 sont au bord droit du canevas, sur les deux dernières colonnes. Les bouts ronds de body et de p commencent juste avant le bord. Avec `-200` à la place de `-160`, ces 8 pixels sont identiques à la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 53 009 pixels changent. Avec un doctype et `px`, html fait 199,25px de haut au lieu de 200px, et 471 pixels changent, tous dans le bout du bas de l'anneau. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Quatre boîtes faites seulement de bordures : un trident en pixels en 117 caractères"
ref: 2025-04-24
permalink: /fr/2025/04/24/quatre-boites-faites-seulement-de-bordures/
description: "Comment html, body et deux p vides, avec une bordure commune et aucune place pour un contenu, dessinent la cible CSS Battle du 24 avril 2025."
target: /assets/targets/2025-04-24.png
target_url: https://cssbattle.dev/play/PHnkz4ZENzF6RCnZTJ6B
colors: ["#6255aa", "#5dcba3"]
player: jrojko
chars: 117
score: 731.15
match: 100
code: |
  <p><p><style>*{margin:125 25;background:#6255AA;border:solid 27q#5DCBA3;*{margin:-75 30-75 225;*{margin:125-75-375 25
---

La cible du 24 avril montre une forme vert menthe sur un fond violet, comme un trident en pixel art. Une longue barre horizontale traverse le canevas. Vers la droite, un carré est posé au-dessus et un autre en dessous. Deux autres carrés sont plus loin, en diagonale, près du bord droit du canevas, en haut et en bas. Juraj Rojko la dessine avec quatre boîtes : html, body et deux p. Elles ont toutes la même bordure de 25px, et aucune place pour un contenu. Chaque boîte est un bloc plein, fait seulement de ses bordures.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes.

{% include animations/2025-04-24.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                          /* deux p vides, l'un après l'autre */
<style>
* {                             /* toutes les boîtes */
  margin: 125 25;               /* html : 350 × 50px, la barre */
  background: #6255AA;          /* le canevas */
  border: solid 27q#5DCBA3;     /* 25px dans mon Chrome */
  * {                           /* body */
    margin: -75 30-75 225;      /* 50 × 150px, traverse la barre */
    * {                         /* les deux p */
      margin: 125-75-375 25     /* 50 × 50px chacun */
```

## Comment ça marche

### 1. Quatre boîtes, trois niveaux

Le navigateur ajoute html, head et body. Le deuxième `<p>` ferme le premier : les deux p sont donc côte à côte dans body. La balise `<style>` se retrouve dans le deuxième p. head et style ne sont pas affichés. Il reste quatre boîtes : html, body et les deux p.

Chaque `*` descend d'un niveau :

- le premier vise tous les éléments ;
- le deuxième vise les éléments placés dans un autre, donc pas html ;
- le troisième vise les éléments placés au moins deux niveaux plus bas : les deux p, et style.

Les trois ont le même poids, c'est donc le dernier qui s'applique qui gagne. html, body et les p ont chacun leur marge. La bordure et le fond ne sont écrits qu'une fois, les quatre boîtes les partagent donc.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité y est lue en pixels.

### 2. Un bloc fait de bordures

`27q` fait 27 quarts de millimètre, soit 25,51px. Mon Chrome arrondit à 25px, vers le bas.

Quand le contenu d'une boîte n'a pas de hauteur, sa bordure du haut touche celle du bas : 25 + 25 = 50px de couleur pleine. C'est pareil pour la largeur. Voici ce que cela donne ici :

| | x | y | taille | contenu |
| --- | --- | --- | --- | --- |
| html | 25 à 375 | 125 à 175 | 350 × 50px | 300 × 0px |
| body | 275 à 325 | 75 à 225 | 50 × 150px | 0 × 100px |
| premier p | 325 à 375 | 225 à 275 | 50 × 50px | 0 × 0px |
| deuxième p | 325 à 375 | 25 à 75 | 50 × 50px | 0 × 0px |

### 3. html est la barre

Sur les côtés, 400 − 2 × 25 = 350px. En mode quirks, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 125 = 50px. Les deux bordures prennent toute la place.

### 4. body traverse la barre

Les quatre valeurs d'une marge se lisent dans cet ordre : haut, droite, bas, gauche. Pour body, cela fait -75, 30, -75 et 225.

- Largeur : le contenu de html fait 300px de large. 225px à gauche et 30px à droite laissent 45px, mais les deux bordures demandent 50px. body fait donc 50px de large, et son contenu n'a aucune largeur. C'est la marge de gauche qui fixe sa place : 50 + 225 = 275.
- Hauteur : en mode quirks, body remplit html aussi. Le contenu de html fait 0px de haut, à y = 150. Les deux marges négatives s'ajoutent : 0 + 2 × 75 = 150px.

body est un bloc vertical de 50 × 150px. Son milieu est posé sur la barre, dans la même couleur. Ses deux bouts sont les carrés au-dessus et en dessous de la barre.

### 5. Le premier p va en bas

Le contenu de body commence à x = 300 et y = 100. Le p a 25px à sa gauche et 125px au-dessus de lui, il arrive donc à x = 325 et y = 225. body a une bordure en haut, la marge du p reste donc à l'intérieur de body.

Le contenu de body n'a aucune largeur. La marge de gauche de 25px et celle de droite de -75px laissent 0 − 25 + 75 = 50px au p, juste assez pour ses deux bordures. Le p est vide, il n'a donc pas de hauteur non plus. C'est un carré de 50px.

### 6. Le deuxième p va en haut

Entre les deux p, la marge du bas du premier et la marge du haut du deuxième fusionnent. Avec une marge négative et une marge positive, elles s'additionnent : -375 + 125 = -250px.

Le premier p finit à y = 275, le deuxième commence donc à 275 − 250 = 25. Celui qui vient en deuxième dans le code est le carré du haut.

### 7. Un seul fond se voit

Le fond de html va à tout le canevas. Les trois autres boîtes ont le même, mais leurs bordures le couvrent en entier. Avec le fond sur html seulement, aucun pixel ne change.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre | 25 à 375 | 125 à 175 |
| carré au-dessus de la barre | 275 à 325 | 75 à 125 |
| carré en dessous de la barre | 275 à 325 | 175 à 225 |
| carré en haut à droite | 325 à 375 | 25 à 75 |
| carré en bas à droite | 325 à 375 | 225 à 275 |

Les carrés extérieurs ne touchent les autres que par un coin.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `27q` prend un caractère de moins que `25px`, qui donne la même image. Il faut bien 27 : avec `26q`, mon Chrome trace 24px et 2 156 pixels changent. Avec `28q`, il trace 26px et 2 463 pixels changent.
- Le deuxième `<p>` coûte trois caractères. Sans lui (114 caractères), le carré en haut à droite disparaît, et 2 500 pixels changent.
- `-375` fait remonter le deuxième p. Avec 0 à la place, `125-75 0 25` (115 caractères), ce p commence à y = 400, html fait 300px de haut, et 17 500 pixels changent.
- Les marges négatives de body lui donnent sa hauteur. Avec `0 30 0 225` (114 caractères), body ne fait que 50px de haut, html en fait 100, et 23 750 pixels changent.
- Le fond est dans la règle de toutes les boîtes. Avec une règle pour html seulement, `&{background:#6255AA}`, la même image prend 119 caractères.
- Les règles sont imbriquées. Avec `}* *{` à la place du premier `;*{`, et `}p{` à la place du deuxième, la même image prend 119 caractères.
- `30-75` et `125-75-375` se passent d'espaces : le signe moins commence un nouveau nombre. Avec les trois espaces, la même image prend 120 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 140 caractères. Les espaces avant les signes moins sont alors nécessaires : `30px-75px` n'est pas valide.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 118 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 128 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : 0 pixel diffère.

C'est avec un pixel d'écran par pixel CSS. Avec deux, Chrome arrondit `27q` à 25,5px, et les blocs font 51px d'épaisseur. J'ai comparé ce rendu à la cible agrandie deux fois : 4 963 pixels diffèrent, sur 480 000. Avec `25px`, aucun ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 71 532 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 50px de haut, le carré en dessous de la barre disparaît, et 2 500 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

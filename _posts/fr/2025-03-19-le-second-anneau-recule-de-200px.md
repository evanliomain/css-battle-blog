---
title: "Le second anneau recule de 200px : un H à deux anneaux en 143 caractères"
ref: 2025-03-19
permalink: /fr/2025/03/19/le-second-anneau-recule-de-200px/
description: "Comment une seule bordure sur html, body et deux img vides, avec une marge de -445px, dessine les trois barres et les deux anneaux de la cible CSS Battle du 19 mars 2025."
target: /assets/targets/2025-03-19.png
target_url: https://cssbattle.dev/play/JTTHq39YUTnR0Wl9hDjF
colors: ["#66dbb8", "#1a353c"]
player: selenit
chars: 143
score: 702.36
match: 100
code: |
  <img><img><style>*{background:#66DBB8;border:solid 32q#1A353C;margin:-8%85;*{margin:137-30;*{padding:30;border-radius:1in;margin:-75-445 90%125
---

La cible du 19 mars montre deux anneaux bleu pétrole foncé sur un fond vert menthe. Une barre horizontale les relie. Du haut et du bas de chaque anneau, une barre verticale va jusqu'au bord du canevas. Ilya Streltsyn donne la même bordure à quatre boîtes. html et body font les barres, et deux img vides font les anneaux. Les deux img ont les mêmes marges, et une marge de -445px fait reculer le second de 200px.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** montre les bordures qui finissent hors du canevas.

{% include animations/2025-03-19.html lang=page.lang %}

## Le code, aéré

```css
<img><img>                      /* sans src : deux boîtes vides sur une ligne */
<style>
* {                             /* html, body et les deux img */
  background: #66DBB8;          /* le canevas, et la couleur qui cache */
  border: solid 32q#1A353C;     /* 30,24px, peints sur 30px */
  margin: -8% 85;               /* html : -32px et 85px */
  * {                           /* body et les deux img */
    margin: 137 -30;            /* body : par-dessus les côtés de html */
    * {                         /* les deux img */
      padding: 30;              /* 120 × 120px avec la bordure */
      border-radius: 1in;       /* 96px : largement assez pour un cercle */
      margin: -75 -445 90% 125  /* haut, droite, bas, gauche */
```

## Comment ça marche

### 1. Trois étoiles imbriquées, quatre boîtes

Le navigateur ajoute html, head et body. Les deux img et la balise `<style>` vont dans body, côte à côte. head et style ne sont pas affichés. Il reste quatre boîtes : html, body et les deux img.

Chaque `*` est imbriqué dans le précédent :

- le premier `*` vise tout ;
- le deuxième vise ce qui est dans un autre élément : body et les img, pas html ;
- le troisième descend d'un niveau : les img, pas body.

Le fond et la bordure sont écrits une fois, pour les quatre boîtes. La marge est réécrite à chaque niveau, et la règle la plus profonde gagne.

Voici les boîtes que je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 85 à 315 | -32 à 560 | 230 × 592px |
| body | 85 à 315 | 135 à 393 | 230 × 258px |
| premier img | 240 à 360 | 90 à 210 | 120 × 120px |
| second img | 40 à 160 | 90 à 210 | 120 × 120px |

### 2. html fait les barres verticales

Avec 85px de chaque côté, html fait 400 − 2 × 85 = 230px de large. Sa bordure gauche va de x = 85 à x = 115, et sa bordure droite de x = 285 à x = 315.

Une marge verticale en pourcentage se mesure aussi sur la largeur : -8 % de 400 font -32px. html commence 32px au-dessus du canevas, et sa bordure du haut, épaisse de 30px, ne se voit pas. Celle du bas est bien plus bas, de y = 530 à y = 560.

### 3. body fait la barre horizontale

Il y a 170px entre les deux côtés de html. Avec -30px de chaque côté, body passe à 170 + 2 × 30 = 230px. Ses bordures de côté se posent exactement sur celles de html.

La bordure du haut de body fait la barre qui relie les anneaux. L'intérieur de html commence à y = -32 + 30 = -2. Avec 137px de plus, la barre commence à y = 135 et finit à y = 165.

### 4. Un img sans image fait un anneau

Les img n'ont pas de `src`. Leur contenu fait 0 × 0px, mais le padding et la bordure comptent quand même : 2 × 30 + 2 × 30 = 120px, dans les deux sens.

`1in` fait 96px, plus que la moitié de 120px. Le navigateur réduit le rayon à 60px, et la boîte devient un cercle. Le trou a un rayon de 60 − 30 = 30px.

Les img sont peints après html et body. Leur fond a la couleur du canevas, les deux trous restent donc verts. Avec des img transparents, les barres se voient dans les trous, et 4 349 pixels changent.

### 5. Le premier anneau fait reculer le second

L'intérieur de body commence à x = 115 et y = 165. Le premier img a 125px à sa gauche et -75px en haut. Il commence à x = 115 + 125 = 240 et y = 165 − 75 = 90. C'est l'anneau de droite.

Les deux img sont sur une ligne de texte, comme deux mots. Le suivant commence là où le précédent finit, marges comprises. Le premier prend 125 + 120 − 445 = -200px. Le second, avec les mêmes marges, commence donc 200px plus à gauche : 240 − 200 = 40.

Cette largeur négative a un autre effet. Dans body, la ligne ne fait que 170px de large. Avec `0` à la place de `-445`, chaque img demande 245px : le second passe à la ligne suivante, à x = 240 lui aussi, et presque entièrement sous le canevas.

### 6. La marge du bas pousse une bordure dehors

body a aussi une bordure en bas, et la cible ne la montre pas. Sans marge sous les img, elle va de y = 210 à y = 240, et elle dessine une seconde barre horizontale.

`90%` se mesure sur l'intérieur de body : 90 % de 170 font 153px. Cette marge agrandit la ligne, et body avec elle. La bordure du bas va maintenant de y = 210 + 153 = 363 à y = 393, sous le canevas.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barres verticales | 85 à 115, 285 à 315 | 0 à 300, derrière les anneaux |
| barre horizontale | entre les anneaux | 135 à 165 |
| anneau de gauche | 40 à 160 | 90 à 210 |
| anneau de droite | 240 à 360 | 90 à 210 |
| trous | 70 à 130, 270 à 330 | 120 à 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule marge suffit pour les deux anneaux, grâce à `-445`. Le code le plus court que j'ai écrit avec une autre marge pour le second img, `margin:-75;+*{margin:-75 125 90%`, donne la même image en 154 caractères.
- Les deux img sont collés. Un espace entre eux (144 caractères) est un espace de texte : le second anneau va 4px plus à droite, et 1 971 pixels changent.
- `img` n'a besoin ni de `src` ni de balise fermante, et il reste sur la ligne. Avec deux p (139 caractères), chacun est un bloc sur sa propre rangée, large de 490px, et 15 380 pixels changent.
- Le `%` économise un espace : le nombre suivant peut le toucher. `-8%85` prend un caractère de moins que `-32 85`, qui donne la même image en 144 caractères.
- `-8%` cache la bordure du haut de html. Avec `-7%`, et `133` pour garder la barre en place (143 caractères aussi), 2 rangées de cette bordure se voient en haut, et 340 pixels changent.
- `90%` cache la bordure du bas de body. Avec `0` (142 caractères), cette bordure se voit, et 5 316 pixels changent.
- Les signes moins économisent aussi des espaces : `137-30` et `-75-445` sont lus chacun comme deux valeurs.
- `32q` fait 30,24px, et prend un caractère de moins que `30px`, qui donne la même image en 144 caractères.
- `1in` prend un caractère de moins que `60px`, qui donne la même image en 144 caractères.
- Les règles sont imbriquées. Côte à côte, avec `* *{` et `img{`, la même image prend 147 caractères.
- Les marges et le padding n'ont pas d'unité : sans doctype, la page est en mode quirks, qui les lit en pixels. Avec `px`, la même image prend 159 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 144 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 154 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159, sur macOS, au moment d'écrire), 1 290 pixels diffèrent de la cible. Ils sont tous sur les bords des anneaux et de leurs trous, à moins de 1px de la courbe. Les bords rectilignes des barres sont identiques. Un Chrome 134 sans interface, de mars 2025, me donne 1 253 pixels différents.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 56 137 pixels changent. Avec `px` et un doctype, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Une couleur de moins pour body : cinq triangles en 105 caractères"
ref: 2025-05-07
permalink: /fr/2025/05/07/une-couleur-de-moins-pour-body/
description: "Comment une seule bordure épaisse sur html et body, et une variable CSS vide, dessinent les cinq triangles de la cible CSS Battle du 7 mai 2025."
target: /assets/targets/2025-05-07.png
target_url: https://cssbattle.dev/play/f8tqJI4rjQfoAL8kQrLW
colors: ["#c0d6e7", "#2d3464", "#5aa4b7"]
player: ludvig
chars: 105
score: 747.04
match: 100
code: |
  <STYLE>*{border:solid;border-width:149 99;border-color:C0D6E7 var(--c,2D3464)5AA4B7;*{margin:0 0-300;--c:
---

La cible du 7 mai est découpée en cinq triangles. Un grand, bleu pâle, pointe vers le bas, du bord du haut jusqu'au milieu du bord du bas. Il y en a un bleu nuit de chaque côté, et deux bleu-vert qui pointent vers le haut, en bas. Ludvig donne la même bordure épaisse à html et à body. Une variable vide retire ensuite une couleur à la bordure de body, et les triangles se rejoignent.

Les **Couleurs pédagogiques** montrent quelle boîte peint quoi, et la **Vue large** montre ce qui passe sous le canevas.

{% include animations/2025-05-07.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {                             /* html, puis body */
  border: solid;
  border-width: 149 99;         /* haut et bas 149px, côtés 99px */
  border-color: C0D6E7          /* haut */
    var(--c,2D3464)             /* côtés : bleu nuit, sauf si --c existe */
    5AA4B7;                     /* bas */
  * {                           /* body seulement */
    margin: 0 0-300;            /* haut 0, côtés 0, bas -300px */
    --c:                        /* existe, mais vide */
```

## Comment ça marche

### 1. Une bordure qui remplit html

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre : 400 × 300px. Sa bordure fait 149px en haut et en bas, et 99px sur les côtés. Au milieu, il reste 400 − 2 × 99 = 202px sur 300 − 2 × 149 = 2px.

`border-color` a ici trois valeurs : le haut, les côtés, le bas. Là où deux bordures se touchent, le navigateur coupe le coin en biais, du coin extérieur au coin intérieur. En haut à gauche, cette ligne va de (0 ; 0) à (99 ; 149). À lui seul, html donne un trapèze pâle en haut, un trapèze bleu-vert en bas, et une forme bleu nuit de chaque côté.

### 2. La même bordure sur body

`*` vise aussi body. Le `*` imbriqué ne vise que ce qui est dans html : head et style ne sont pas affichés, seul body compte donc.

body commence au coin intérieur de html, en (99 ; 149), et fait 202px de large. Ses bordures de côté prennent 2 × 99 = 198px, il ne reste donc que 4px entre elles. Les lignes en biais de son sommet ont la même pente que celles de html, puisque la bordure est la même. La ligne partie de (0 ; 0) continue jusqu'à (198 ; 298), et celle de droite va de (400 ; 0) à (202 ; 298). La bordure du haut de body est la partie basse du grand triangle pâle.

### 3. La marge de -300px

body fait au moins 298px de haut, à cause de ses deux bordures. Avec `margin:0`, html s'allonge pour le contenir : 149 + 298 + 149 = 596px, et son bas bleu-vert sort du canevas.

Avec une marge de -300px en bas, il se passe deux choses :

- body remplit html, moins ses marges. La marge est négative, elle s'ajoute donc : 2 + 300 = 302px de haut.
- Dans html, body n'occupe que 302 − 300 = 2px. html garde ses 300px de haut.

body va de y = 149 à y = 451. Sa propre bordure du bas commence à y = 302, sous le canevas.

### 4. Une variable vide retire une couleur

`var(--c,2D3464)` veut dire : la valeur de `--c`, ou le bleu nuit si `--c` n'existe pas. Sur html, elle n'existe pas, et les côtés sont bleu nuit.

Sur body, `--c:` termine le code, sans rien après les deux-points. La variable existe, et sa valeur est vide. Le repli ne sert pas, et `var()` est remplacé par rien. La liste n'a alors plus que deux couleurs : `C0D6E7 5AA4B7`. Avec deux valeurs, la première va en haut et en bas, la seconde sur les côtés. Les côtés de body deviennent bleu-vert. J'ai vérifié les couleurs calculées dans Chrome :

| | haut | côtés | bas |
| --- | --- | --- | --- |
| html | `#c0d6e7` | `#2d3464` | `#5aa4b7` |
| body | `#c0d6e7` | `#5aa4b7` | `#c0d6e7` |

### 5. Deux boîtes, cinq triangles

Chaque triangle bleu-vert est en deux morceaux. La bordure du bas de html peint le morceau extérieur, jusqu'à x = 99 à gauche et à partir de x = 301 à droite. Un côté de body peint le morceau intérieur.

La pointe du triangle pâle s'arrête à y = 298, où elle fait 4px de large. À cet endroit, body n'a rien en son milieu, ni fond : le bleu-vert de html se voit au travers, sur 4 × 2px.

Sur la cible, le triangle pâle va de (0 ; 0) et (400 ; 0) à (200 ; 300). Les deux triangles bleu-vert ont leur sommet en (100 ; 150) et (300 ; 150), et leur base fait 200px de large chacune.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable vide change les couleurs de body sans seconde liste. Avec `2D3464` écrit directement dans la première liste et `border-color:C0D6E7 5AA4B7` dans la règle de body, la même image prend 119 caractères.
- Sans variable du tout (92 caractères), les côtés de body restent bleu nuit, et 15 368 pixels changent.
- `149 99` prend un caractère de moins que `150 100`. Avec `150 100` (106 caractères), 1 450 pixels changent, tous à moins de 1px d'une des lignes en biais.
- `border:solid` remet aussi l'épaisseur à sa valeur par défaut, il doit donc venir avant `border-width`. Placé après (105 caractères aussi), les bordures ne font que 3px, et 114 684 pixels changent.
- `border:solid` est plus court que `border-style:solid`, qui donne la même image en 111 caractères.
- Sans les -300px, avec `margin:0` (99 caractères), html fait 596px de haut, et 15 109 pixels changent.
- Les deux zéros de la marge retirent la marge de 8px que body a par défaut. Avec `margin-bottom:-300` (109 caractères), body commence en (107 ; 157), et 4 944 pixels changent.
- Les couleurs n'ont pas de `#` : le mode quirks l'accepte dans `border-color`, même à l'intérieur de `var()`. Avec les trois `#`, la même image prend 108 caractères.
- Les épaisseurs et la marge n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 111 caractères.
- Pas d'espace après la parenthèse fermante de `var()`, ni avant `-300`. Chacun de ces espaces coûterait un caractère, pour la même image en 106.
- Rien n'est fermé à la fin, et une valeur vide n'a besoin de rien après ses deux-points. Avec `}}</STYLE>` en plus, la même image prend 115 caractères.

`<STYLE>` en majuscules ne change rien : en minuscules, j'obtiens la même image, en 105 caractères aussi.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 420 pixels diffèrent de la cible. Ils sont tous à moins de 1px d'une des lignes en biais.

La page ne doit pas avoir de doctype. Avec un doctype, les épaisseurs, les couleurs et la marge sont ignorées, et les 120 000 pixels changent. Avec `px` et `#` en plus, html et body font tous les deux 298px de haut au lieu de 300 et 302, et 1 242 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

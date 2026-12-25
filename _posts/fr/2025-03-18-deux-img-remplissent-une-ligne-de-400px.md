---
title: "Deux img remplissent une ligne de 400px : cinq cadres carrés en 122 caractères"
ref: 2025-03-18
permalink: /fr/2025/03/18/deux-img-remplissent-une-ligne-de-400px/
description: "Comment une seule bordure sur html et quatre img vides, rangés deux par ligne dans un body très agrandi, dessine les cinq cadres carrés de la cible CSS Battle du 18 mars 2025."
target: /assets/targets/2025-03-18.png
target_url: https://cssbattle.dev/play/qM6qiIkZq9FFXmk2DTuu
colors: ["#51a499", "#eac049"]
player: underdude
chars: 122
score: 725.05
match: 100
code: |
  <img><img><img><img><style>*{border:5vw solid#51A499;margin:60 110;*{background:#EAC049;margin:-150;*{padding:10;margin:70
---

La cible du 18 mars montre un grand cadre carré turquoise sur un fond jaune doré. Un cadre carré plus petit, avec un trou jaune, est posé sur chacun de ses quatre coins. Janne Ala-Äijälä donne la même bordure à toutes les boîtes. html fait le grand cadre, et quatre img vides font les petits. body est agrandi jusqu'à ce que ses lignes fassent 400px de large : deux img remplissent une ligne, et les quatre img se rangent deux par deux.

Les **Couleurs pédagogiques** permettent de distinguer html, body et les img, et la **Vue large** montre la bordure de body, hors du canevas.

{% include animations/2025-03-18.html lang=page.lang %}

## Le code, aéré

```css
<img><img><img><img>          /* sans src : quatre boîtes vides */
<style>
* {                           /* html, body et les quatre img */
  border: 5vw solid#51A499;   /* 20px */
  margin: 60 110;             /* html : 180 × 180px */
  * {                         /* body et les quatre img */
    background: #EAC049;      /* celui de body va au canevas */
    margin: -150;             /* body : 440 × 440px, 400px à l'intérieur */
    * {                       /* les quatre img */
      padding: 10;            /* 60 × 60px avec la bordure */
      margin: 70              /* 200 × 200px avec la marge */
```

## Comment ça marche

### 1. Trois étoiles imbriquées, six boîtes

Le navigateur ajoute html, head et body. Les quatre img et la balise `<style>` vont dans body. head et style ne sont pas affichés. Il reste six boîtes : html, body et les quatre img.

Chaque `*` est imbriqué dans le précédent :

- le premier `*` vise tout ;
- le deuxième vise ce qui est dans un autre élément : body et les img, pas html ;
- le troisième descend d'un niveau : les img, pas body.

La bordure est écrite une fois, pour les six boîtes. La marge est réécrite à chaque niveau, et la règle la plus profonde gagne.

Voici les boîtes que je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 110 à 290 | 60 à 240 | 180 × 180px |
| body | -20 à 420 | -70 à 370 | 440 × 440px |
| premier img | 70 à 130 | 20 à 80 | 60 × 60px |
| deuxième img | 270 à 330 | 20 à 80 | 60 × 60px |
| troisième img | 70 à 130 | 220 à 280 | 60 × 60px |
| quatrième img | 270 à 330 | 220 à 280 | 60 × 60px |

### 2. html fait le grand cadre

`5vw` fait 5 % des 400px du canevas : 20px.

Avec 110px de chaque côté, html fait 400 − 2 × 110 = 180px de large. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 60 = 180px. C'est un carré.

### 3. body sort du canevas

Il y a 180 − 2 × 20 = 140px à l'intérieur de html. Avec une marge de -150px de chaque côté, body passe à 140 + 2 × 150 = 440px, dans les deux sens.

body a aussi la bordure de 20px, et la cible ne la montre pas. Elle est entièrement hors du canevas : à gauche elle va de x = -20 à x = 0, et à droite de x = 400 à x = 420. En haut et en bas, elle est encore plus loin.

À l'intérieur de cette bordure, il reste 400px pour les img.

### 4. Le jaune va au canevas

body est peint par-dessus html, et il est plus grand. Un body jaune devrait cacher le grand cadre. Mais html n'a pas de fond. Dans ce cas, le navigateur prend celui de body et le peint sur tout le canevas, derrière tout le reste. body lui-même reste transparent.

C'est pour cela que `background` est dans le deuxième `*`. Dans le premier, html a son propre fond, body garde le sien, et le grand cadre disparaît : 11 200 pixels changent.

### 5. Un img sans image fait un cadre

Les img n'ont pas de `src`. Leur contenu fait 0 × 0px, mais le padding et la bordure comptent quand même : 2 × 10 + 2 × 20 = 60px, dans les deux sens. Le padding fait le trou, de 20 × 20px.

### 6. Deux img par ligne

Avec sa marge de 70px, chaque img prend 70 + 60 + 70 = 200px sur la ligne, comme un mot dans un texte. L'intérieur de body fait 400px de large : deux img le remplissent exactement. Le troisième va à la ligne suivante.

Chaque ligne fait aussi 200px de haut. L'intérieur de body commence à x = 0 et y = -50. Le premier img commence 70px plus loin, à x = 70 et y = 20. Les autres sont 200px plus à droite, 200px plus bas, ou les deux.

Tout se joue au pixel près. Avec `-149` à la place de `-150`, il n'y a que 398px à l'intérieur de body. Il n'y a de la place que pour un img par ligne, les quatre se retrouvent en colonne, et 9 514 pixels changent.

### 7. Un coin sur chaque coin

Chaque petit cadre recouvre un coin du grand, sur 20 × 20px. Les deux bordures ont la même couleur, donc rien ne se voit. Les trous sont hors du grand cadre, et le touchent en un seul point.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| grand cadre | 110 à 290 | 60 à 240 |
| petits cadres | 70 à 130, 270 à 330 | 20 à 80, 220 à 280 |
| trous | 90 à 110, 290 à 310 | 40 à 60, 240 à 260 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule marge place les quatre img, car les lignes font le reste. Aucun img n'a de règle à lui.
- `img` n'a besoin ni de `src` ni de balise fermante, et il reste sur la ligne. Avec quatre p (114 caractères), chacun est un bloc de 260px de large, seul sur sa rangée, et 26 000 pixels changent.
- Les quatre img sont collés. Avec un espace entre eux (125 caractères), deux img et un espace demandent plus de 400px : il n'y a plus qu'un img par ligne, et 8 400 pixels changent.
- `padding:10` fait le trou en une déclaration. Avec `width:20;height:20` (130 caractères), mon Chrome dessine un fin contour gris dans chaque trou, et 304 pixels changent.
- Sans le padding (111 caractères), les img font 40 × 40px, sans trou, et ils sont plus proches les uns des autres. 10 800 pixels changent.
- Sans la marge des img (112 caractères), ils gardent les -150px du deuxième `*`. Tous les quatre sortent du canevas, et 11 200 pixels changent.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image en 123 caractères.
- Les règles sont imbriquées. Côte à côte, avec `* *{` et `img{`, la même image prend 126 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 132 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 123 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159, sur macOS, au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 51 760 pixels changent. Ajouter `px` ne suffit pas : les deux img du bas descendent de 4px, et 3 360 pixels changent. Un img est posé sur une ligne de texte, et avec un doctype cette ligne garde un peu de place pour les lettres en dessous. Avec `vertical-align:top` en plus sur les img, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

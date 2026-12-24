---
title: "Une hauteur et une couleur dans une seule variable : un bloc sur deux barres en 122 caractères"
ref: 2026-01-04
permalink: /fr/2026/01/04/une-hauteur-et-une-couleur-dans-une-variable/
description: "Comment html et body partagent un dégradé conique, et une variable qui contient une longueur et une couleur, pour dessiner la cible CSS Battle du 4 janvier 2026."
target: /assets/targets/2026-01-04.png
target_url: https://cssbattle.dev/play/j9uSZ9BT1SQoSv0nT1XH
colors: ["#4c455b", "#f3ead2", "#8ab8b6"]
player: eguiluz
chars: 122
score: 725.05
match: 100
code: |
  <style>*{background:conic-gradient(at 60px var(--y,30ch,#4c455b)75%,#F3EAD2 0)200%32Q/45vw;*{margin:50 60;--y:35vw,#8ab8b6
---

La cible du 4 janvier montre un grand rectangle bleu-vert sur un fond violet foncé. Deux barres crème sont dressées à l'intérieur, et quatre petites languettes crème dépassent en haut et en bas, dans l'alignement des barres. David Eguiluz dessine tout avec un seul dégradé conique, partagé par html et body. Une seule variable change à la fois sa hauteur et sa couleur d'une boîte à l'autre.

La **Vue large** montre où va la première tuile de html : hors du canevas. Les **Couleurs pédagogiques** séparent html de body.

{% include animations/2026-01-04.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  background:
    conic-gradient(
      at 60px                /* le centre, en x */
      var(--y, 30ch, #4c455b)   /* le centre, en y, et la première couleur */
      75%,                   /* la première couleur remplit 3/4 du tour */
      #F3EAD2 0              /* du crème pour le dernier quart */
    )
    200% 32Q                 /* la position */
    / 45vw;                  /* la tuile : 180px de large */
  * {                        /* body */
    margin: 50 60;           /* 280 × 200px, en (60 ; 50) */
    --y: 35vw, #8ab8b6       /* une autre hauteur, une autre couleur */
```

## Comment ça marche

### 1. Deux boîtes

La balise `<style>` va dans head, et head n'est pas affiché. Seuls html et body le sont. Le `*` extérieur les vise tous les deux : les deux ont donc le dégradé. Le `*` imbriqué demande un élément placé dans un autre : il vise body, mais pas html.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, `50` et `60` se passent d'unité, et body remplit la hauteur que ses marges laissent. Je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300 |
| body | 60 à 340 | 50 à 250 | 280 × 200 |

Le fond de html couvre tout le canevas. Celui de body reste dans sa boîte, par-dessus.

### 2. Une virgule dans la valeur de repli

`var(--y,30ch,#4c455b)` a deux virgules. Seule la première sépare le nom de la valeur de repli. Tout ce qui suit est la valeur de repli : `30ch,#4c455b`, virgule comprise.

html n'a pas de `--y`, il prend donc la valeur de repli. body a sa propre valeur, avec une virgule elle aussi : `35vw,#8ab8b6`. Le texte prend la place de `var()`, et le dégradé lit ceci :

- html : `at 60px 30ch,#4c455b 75%,#F3EAD2 0`
- body : `at 60px 35vw,#8ab8b6 75%,#F3EAD2 0`

La fin du centre et la première couleur se suivent dans le code. C'est pour cela qu'une seule variable peut contenir les deux.

### 3. Trois quarts, puis un

Un dégradé conique tourne autour de son centre, dans le sens des aiguilles d'une montre, en partant du haut. La première couleur remplit 75 % du tour. Le crème commence à `0`, moins que 75 %. Le navigateur le remonte donc à 75 % : la limite est nette.

Le dernier quart est en haut à gauche du centre. C'est un rectangle de 60px de large, aussi haut que le centre :

| | hauteur du centre | crème dans la tuile |
| --- | --- | --- |
| html | 30ch = 240px | 60 × 240px |
| body | 35vw = 140px | 60 × 140px |

### 4. La tuile

`45vw` vaut 180px, la largeur d'une tuile. La hauteur n'est pas donnée, et un dégradé n'a pas de taille à lui. La tuile est donc aussi haute que la boîte : 300px pour html, 200px pour body.

### 5. 200 % vers la droite

Une position en % est une part de l'espace qui reste à côté de la tuile. À 200 %, c'est deux fois cet espace :

| | espace restant | la tuile commence à | copies à |
| --- | --- | --- | --- |
| html | 400 - 180 = 220px | 440 | 260 et 80 |
| body | 280 - 180 = 100px | 60 + 200 = 260 | 80 |

La première tuile de html est entièrement hors du canevas. Mais un fond se répète, ici tous les 180px, et ses copies reviennent dans l'image. Dans les deux boîtes, une tuile commence à x = 80 et une autre à x = 260. Les barres crème vont de là jusqu'à x = 140 et x = 320.

### 6. 32Q vers le bas

`32Q` descend les tuiles de 30,24px. Le fond se répète aussi vers le haut : au-dessus de la tuile, on voit le bas d'une autre copie, qui n'a pas de crème. Une bande unie reste donc en haut de chaque boîte.

Sur la cible, le crème est ici :

| | y |
| --- | --- |
| barres de html | 30 à 270 |
| cachées par body | 50 à 250 |
| ce qu'il en reste | 30 à 50, et 250 à 270 |
| barres de body | 80 à 220 |

Les quatre languettes sont les bouts des barres de html. Elles font 60 × 20px chacune. Les deux barres de body font 60 × 140px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé pour deux boîtes. Avec un deuxième dégradé pour body, `background-image:conic-gradient(at 60px 35vw,#8ab8b6 75%,#F3EAD2 0`, et sans variable, la même image prend 164 caractères.
- Une seule variable pour deux valeurs. Avec `var(--y,30ch),var(--c,#4c455b)` et `--y:35vw;--c:#8ab8b6`, la même image prend 135 caractères.
- Les deux valeurs doivent changer. Avec la couleur seule dans la variable (117 caractères), les barres de body vont du haut au bas du rectangle, et 7 320 pixels changent. Avec la hauteur seule (115 caractères), body est violet comme html, et 39 320 pixels changent.
- La valeur de repli économise une déclaration. Avec `--y:30ch,#4c455b;` dans la règle extérieure et `var(--y)`, la même image prend 126 caractères.
- `200%` convient aux deux boîtes. Avec `5em`, qui vaut 80px, le code a la même longueur. Les barres de html restent en place, mais celles de body bougent, et 28 200 pixels changent.
- `32Q` est nécessaire. Sans lui (119 caractères), les barres partent du haut de chaque boîte, et 13 680 pixels changent.
- Seule la largeur de la tuile est donnée. Avec `45vw 100%`, la même image prend 127 caractères.
- Le `0` du crème rend la limite nette. Sans lui (120 caractères), la première couleur se fond dans le crème, et 21 630 pixels changent. Avec `75%` à sa place, la même image prend 124 caractères.
- `30ch`, `35vw` et `45vw` prennent chacun un caractère de moins que `240px`, `140px` et `180px`, pour la même image. `32Q` prend un caractère de moins que `30px`, et tombe à 0,24px de cette valeur.
- La règle est imbriquée. Avec `}*>*{` à la place de `;*{`, la même image prend 124 caractères.
- Pas d'unité dans la marge. Avec `px`, la même image prend 126 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 132 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), quatre lignes sont mélangées aux bouts des barres crème : y = 30, 80, 220 et 270. `32Q` ne fait pas un nombre entier de pixels. Ces lignes mêlent donc le crème et la couleur voisine. 480 pixels diffèrent de la cible, de 39 niveaux au plus. Avec `30px` à la place de `32Q` (123 caractères), aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, l'image se réduit à deux barres crème, du haut au bas du canevas, et 46 640 pixels changent. Avec des `px` dans la marge, `height:300px` sur html et `height:200px` sur body, l'image est de nouveau la même que la mienne. Le juge de CSS Battle donne 100 % au code officiel.

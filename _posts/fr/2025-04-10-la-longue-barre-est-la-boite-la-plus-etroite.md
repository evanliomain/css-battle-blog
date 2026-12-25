---
title: "La longue barre est la boîte la plus étroite : trois blocs et une barre en 90 caractères"
ref: 2025-04-10
permalink: /fr/2025/04/10/la-longue-barre-est-la-boite-la-plus-etroite/
description: "Comment une seule bordure en tirets sur html et body, et deux scale, dessinent les trois rectangles et la barre de la cible CSS Battle du 10 avril 2025."
target: /assets/targets/2025-04-10.png
target_url: https://cssbattle.dev/play/pnTtq23rhOq5sIQIoVCg
colors: ["#ffffff", "#bfc8d1"]
player: selenit
chars: 90
score: 769.64
match: 100
code: |
  <style>*{border:dashed 11q#1354;margin:28%166 190;scale:5 7;*{margin:3 14-58%;scale:3.4.21
---

La cible du 10 avril montre trois rectangles gris-bleu côte à côte sur un fond blanc. En dessous, une longue barre de la même couleur a la même largeur totale. Ilya Streltsyn donne la même bordure en tirets à html et à body. html est tout petit, et chacun de ses longs côtés reçoit trois tirets : une fois agrandis, ce sont les trois rectangles. body est encore plus étroit, trop petit pour que ses tirets aient un trou : une fois étiré, c'est la barre pleine.

Les **Couleurs pédagogiques** permettent de distinguer html et body, et la **Vue large** montre body qui dépasse en bas du canevas avant d'être aplati.

{% include animations/2025-04-10.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                            /* html et body */
  border: dashed 11q#1354;     /* 10px, opaque à 27 % */
  margin: 28%166 190;          /* html : 68 × 20px, tout en bordure */
  scale: 5 7;                  /* html : 340 × 140px */
  * {                          /* body */
    margin: 3 14-58%;          /* 20 × 24,8px, tout en bordure */
    scale: 3.4.21              /* fois 5 7 : 340 × 36,5px */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Le code n'a qu'une balise `<style>`. Le navigateur la met dans head, et aucun des deux n'est affiché. Il reste html et body.

- Le premier `*` vise les deux. Ils partagent la bordure.
- Le `*` imbriqué vise ce qui est dans html, donc body mais pas html. Il vient après : sa marge et son `scale` gagnent sur body.

`11q` fait 11 × 0,945 = 10,39px. Chrome arrondit une bordure au pixel entier du dessous : elle fait 10px d'épaisseur.

### 2. html n'a pas d'intérieur

`28%166 190` donne trois valeurs : 28 % en haut, 166 de chaque côté, 190 en bas. Une marge en pourcentage se compte sur la largeur de la page : 28 % de 400, c'est 112px.

- En largeur, 400 − 2 × 166 = 68px.
- En hauteur, la page n'a pas de doctype, elle est donc en mode quirks, et html remplit la hauteur de la fenêtre moins ses marges : 300 − 112 − 190 = -2px. Les bordures prennent 20px à elles seules, html fait donc 20px de haut.

Sa bordure du haut et celle du bas se touchent. html est une bande de 68 × 20px.

### 3. body ne prend pas de place dans html

`3 14-58%` donne aussi trois valeurs : 3 en haut, 14 de chaque côté, -58 % en bas.

Entre les bordures de html, il reste 48px de large. 48 − 2 × 14 = 20px : c'est juste assez pour les bordures gauche et droite de body, qui se touchent.

58 % de ces 48px, c'est 27,8px. Cette marge négative fait deux choses :

- body remplit html en hauteur, moins ses marges : 0 − 3 + 27,8 = 24,8px. Sans elle, body ne ferait que 20px de haut.
- Les 3px, les 24,8px et les -27,8px font 0 en tout. body ne prend pas de place, et html reste fermé. Avec `3 14 0`, body l'ouvre jusqu'à 43px.

### 4. Trois tirets, ou aucun trou

Un tiret d'une bordure de 10px fait 20px de long dans mon Chrome. Les trous s'adaptent, pour que chaque côté commence et finisse par un tiret. J'ai mesuré ce que reçoit un côté, selon sa longueur :

| longueur du côté | ce que Chrome dessine |
| --- | --- |
| jusqu'à 40px | un trait plein |
| 50px | 2 tirets, un trou de 10px |
| 60px | 2 tirets, un trou de 20px |
| 68px | 3 tirets, deux trous de 4px |

Le haut et le bas de html font 68px de long : 3 × 20 + 2 × 4 = 68. Les tirets des deux bordures sont l'un au-dessus de l'autre, et forment trois carrés de 20 × 20px.

Les côtés gauche et droit de html ne font que 20px de long, ils sont donc pleins. Ils tombent dans le premier et le dernier carré, et les trous restent vides.

Les côtés de body font 20px et 24,8px de long. Aucun n'a de trou. Les quatre bordures remplissent toute la boîte, et body est un bloc plein.

### 5. Deux scale

`scale:5 7` agrandit html autour de son centre, en (200 ; 122) : 5 fois en largeur, 7 fois en hauteur. Les carrés deviennent des rectangles de 100 × 140px, et les trous de 4px passent à 20px.

body est dans html, son propre `scale` multiplie donc celui de html. `3.4.21` donne deux nombres, 3,4 et 0,21 :

- en largeur, 5 × 3,4 = 17, et 17 × 20 = 340px ;
- en hauteur, 7 × 0,21 = 1,47, et 1,47 × 24,8 = 36,5px.

La barre a exactement la largeur des trois rectangles.

| | x | y | taille |
| --- | --- | --- | --- |
| html, avant `scale` | 166 à 234 | 112 à 132 | 68 × 20px |
| html, après `scale` | 30 à 370 | 52 à 192 | 340 × 140px |
| body, avant tout `scale` | 190 à 210 | 125 à 149,83 | 20 × 24,83px |
| body, après les deux | 30 à 370 | 211,65 à 248,15 | 340 × 36,5px |

### 6. Une couleur transparente

`#1354`, c'est `#113355` avec une opacité de 4/15, soit 27 %. Sur du blanc, cela donne `#bfc8d1`.

Avec une couleur transparente, deux couches superposées seraient plus foncées. Ici, les quatre bordures d'une boîte se rejoignent sans se superposer, et la barre est bien en dessous des rectangles. La couleur est la même partout.

### 7. Sur la cible

| | x | y | taille |
| --- | --- | --- | --- |
| rectangles | 30 à 130, 150 à 250, 270 à 370 | 52 à 192 | 100 × 140px chacun |
| barre | 30 à 370 | 212 à 248 | 340 × 36px |

Les rectangles tombent exactement en place. La barre commence 0,35px trop haut et finit 0,15px trop bas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure sert à deux boîtes. Pas de fond, pas de largeur, pas de hauteur : les trois rectangles et la barre ne sont faits que de bordures.
- `dashed` coupe html en trois. Avec `solid` (89 caractères), les deux trous, soit 5 600 pixels, sont remplis.
- Les deux `scale` se multiplient. Sans `scale:3.4.21` (77 caractères), body reçoit `5 7` une deuxième fois et couvre tout le canevas : 107 760 pixels changent. Sans `scale:5 7` (80 caractères), tout reste minuscule, et 53 380 pixels changent.
- `28%166` n'a pas besoin d'espace : le `%` termine la première valeur. Avec `112 166`, la même image prend 91 caractères.
- `14-58%` et `3.4.21` n'en ont pas besoin non plus. Un signe moins commence un nouveau nombre, et un deuxième point aussi. Avec un espace, chacun donne la même image en 91 caractères.
- `-58%` permet une fraction de pixel. Avec `-28` (89 caractères), la barre va de 212,1 à 248,9 : son bord du bas est 0,9px trop bas, et 1 020 pixels changent.
- Le 3 du haut règle la place et la hauteur de la barre. Avec un 0 (90 caractères aussi), la barre va de 198,9 à 239,9, et 7 480 pixels changent.
- `11q` prend un caractère de moins que `10px`, qui donne la même image. Avec `10q` (90 caractères aussi), la bordure ne fait que 9px d'épaisseur. html et body ne sont plus remplis exactement, un trou apparaît dans la barre, et 12 468 pixels changent.
- `#1354` prend deux caractères de moins que `#BDC8D1`, la couleur de la cible. Avec `#BDC8D1`, le code prend 92 caractères.
- `scale` est une propriété à part entière. Avec `transform:scale(5,7)` et `transform:scale(3.4,.21`, la même image prend 112 caractères.
- La règle de body est imbriquée. Côte à côte, avec `* *{`, la même image prend 92 caractères. Avec `body` à la place du `*` imbriqué, elle en prend 93.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 99 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 100 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les quatre formes sortent en `#bfc8d1`, et la cible est en `#bdc8d1` : le rouge est décalé de 2 sur 255. À part cela, 680 pixels diffèrent, sur deux lignes : y = 211 et y = 248, le long des bords du haut et du bas de la barre. Avec `#BDC8D1` dans le code, seuls ces 680 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 62 496 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus html en hauteur, la barre ne fait que 29,4px de haut, et 12 240 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

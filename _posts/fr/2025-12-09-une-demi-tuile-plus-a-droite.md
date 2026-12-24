---
title: "Une demi-tuile plus à droite : quatre disques et trois traits en 106 caractères"
ref: 2025-12-09
permalink: /fr/2025/12/09/une-demi-tuile-plus-a-droite/
description: "Comment un seul dégradé répété sur html et body, décalé d'une demi-tuile, dessine les quatre disques et les trois traits de la cible CSS Battle du 9 décembre 2025."
target: /assets/targets/2025-12-09.png
target_url: https://cssbattle.dev/play/3RYACXy9MNuT3xQuDLK4
colors: ["#eed9d9", "#668884"]
player: emohdaziz
chars: 106
score: 745.65
match: 100
code: |
  <stYle>*{*{margin:145 55;--y:25px,#0000}background:5lh/15ex radial-gradient(1Q,#eed9d9,var(--y,5vw,#668884
---

La cible du 9 décembre montre quatre disques rose pâle alignés sur un fond gris-vert. Un trait horizontal court se trouve entre deux disques voisins, sans les toucher. Mohamed Ali écrit un seul dégradé pour html et body, et il se répète en tuiles. html peint les disques. body commence une demi-tuile plus à droite : ses propres disques tombent donc entre les autres, et body est si mince qu'il ne reste qu'un trait de chacun.

Les **Couleurs pédagogiques** permettent de distinguer html et body, et la **Vue large** montre les tuiles et les traits qui dépassent du canevas.

{% include animations/2025-12-09.html lang=page.lang %}

## Le code, aéré

```css
<stYle>
* {                         /* html et body */
  * {                       /* body */
    margin: 145 55;         /* une bande de 290 × 10px */
    --y: 25px, #0000        /* une autre fin pour le dégradé */
  }
  background: 5lh / 15ex    /* décalage / largeur d'une tuile */
    radial-gradient(
      1Q, #eed9d9,          /* rose à partir du centre */
      var(--y, 5vw, #668884 /* html n'a pas de --y : 20px, puis vert */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head n'est pas affiché, il reste donc deux boîtes. Le `*` du dehors vise les deux, le `*` imbriqué vise body.

Les marges n'ont pas d'unité : sans doctype, la page est en mode quirks, et elles sont lues en pixels. Dans ce mode, body remplit aussi la hauteur de html, moins ses marges. body fait donc 400 − 2 × 55 = 290px de large et 300 − 2 × 145 = 10px de haut. Il va de x = 55 à x = 345, et de y = 145 à y = 155. html n'a pas de marge et prend tout le canevas.

### 2. Une tuile de 110px de large

Dans `5lh/15ex`, la première valeur est la position du fond, la seconde est sa taille.

- `15ex` est la largeur d'une tuile. Un ex dépend de la police : cela donne 107,7px dans mon Chrome. Sur la cible, il y a un disque tous les 110px, les nombres ci-dessous partent donc de 110px.
- La hauteur n'est pas donnée. Un dégradé n'a pas de hauteur à lui, la tuile prend donc toute la hauteur de la boîte : 300px sur html, 10px sur body.
- `5lh` fait cinq hauteurs de ligne : 90px dans mon Chrome. C'est la position horizontale. La position verticale n'est pas donnée, elle vaut donc `center`.

Sur html, une tuile commence à x = 90 et finit à x = 200. Le fond se répète des deux côtés, d'autres tuiles commencent donc à -20, 200 et 310. Les centres de ces quatre tuiles sont à x = 35, 145, 255 et 365.

### 3. Un bord net grâce à un indice

Sur html, `--y` n'existe pas. `var()` prend sa valeur de repli, c'est-à-dire tout ce qui suit la première virgule, et le dégradé devient :

```css
radial-gradient(1Q, #eed9d9, 5vw, #668884)
```

Une longueur seule entre deux couleurs est un indice : elle dit où placer le milieu du changement de couleur. `5vw` fait 20px. Mais le dégradé s'arrête à un rayon de `1Q`, soit 0,945px. La dernière couleur devrait être là, avant l'indice. Les arrêts ne peuvent pas reculer, elle est donc repoussée à 20px, comme l'indice. Il ne reste plus de place pour un passage progressif : c'est rose jusqu'à 20px, puis vert d'un coup.

Chaque tuile de html reçoit ainsi un disque de 20px de rayon.

### 4. body commence une demi-tuile plus loin

body reçoit le même fond, avec la même position de 90px. Mais cette position se compte depuis le bord de body, à x = 55. La tuile commence à 55 + 90 = 145 au lieu de 90.

55px, c'est la moitié de 110px. Les centres des tuiles de body sont à x = 90, 200 et 310, juste au milieu entre deux disques.

### 5. Un disque plus grand, vu par une fente

Sur body, `--y` contient `25px,#0000`. L'indice et la dernière couleur sont remplacés tous les deux :

```css
radial-gradient(1Q, #eed9d9, 25px, #0000)
```

Le bord est maintenant à 25px du centre, et au-delà le dégradé est transparent. Cela ferait un disque de 50px de large, mais body n'a que 10px de haut. Il reste un trait de 50 × 10px. Ses bouts sont des arcs d'un grand cercle, mais sur cette hauteur ils ne se courbent que de 0,5px.

body est peint par-dessus html. Ses parties transparentes laissent voir les disques de html.

### 6. Pourquoi la rangée finit par des disques

Les tuiles suivantes auraient des traits centrés à x = -20 et x = 420. On en verrait 5px sur chaque bord du canevas. Mais body s'arrête à x = 55 et x = 345, ils ne sont donc pas peints. Quand j'élargis body à tout le canevas en gardant les tuiles en place, ces deux bouts de 5 × 10px apparaissent.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| disques | 15 à 55, 125 à 165, 235 à 275, 345 à 385 | 130 à 170 | 40 × 40px chacun |
| traits | 65 à 115, 175 à 225, 285 à 335 | 145 à 155 | 50 × 10px chacun |

Il y a 10px entre un disque et un trait.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé est écrit pour deux boîtes. Avec un second dégradé dans un `background-image` sur body, et sans variable, la même image prend 139 caractères.
- La variable contient une virgule, elle remplace donc une longueur et une couleur d'un coup. Sans `--y` (91 caractères), body peint le dégradé de html : son vert couvre le milieu des disques, les traits ne font que 40px de long, et 1 260 pixels changent.
- La fin du dégradé doit être transparente sur body. Avec `#668884` à la place de `#0000` (108 caractères), body coupe une bande dans les disques, et 900 pixels changent.
- C'est la marge de 55px qui fait le décalage. Avec `margin:145 0` (105 caractères), les traits sont centrés sur les disques et dépassent des deux côtés. 2 010 pixels changent.
- C'est `1Q,` qui rend les bords nets. Sans lui (103 caractères), le dégradé va jusqu'au coin de la tuile et les couleurs se fondent lentement. 119 992 pixels changent.
- La position est nécessaire aussi. Avec `0` à la place de `5lh` (104 caractères), la rangée part vers la droite, body coupe le dernier trait, et 5 844 pixels changent.
- `15ex` prend un caractère de moins que `110px`. `5lh` en prend un de moins que `90px`, et `5vw` un de moins que `20px` : ces deux dernières valeurs donnent la même image en 107 caractères.
- La règle imbriquée vient en premier, et le dégradé en dernier. Dans l'autre sens, il faut fermer les deux parenthèses du dégradé et ajouter un point-virgule, et la même image prend 108 caractères.
- `*{*{` est plus court que deux règles séparées. Avec `body{` et `*{` côte à côte, la même image prend 109 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 110 caractères.
- Rien n'est fermé à la fin. Avec `))}</style>` en plus, la même image prend 117 caractères.
- `<stYle>` contient une majuscule, mais HTML ne tient pas compte de la casse des balises. `<style>` donne la même image, en 106 caractères aussi.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), la rangée est un peu trop serrée : 15ex y fait 107,7px, alors que la cible a un disque tous les 110px. 1 368 pixels diffèrent de la cible. Avec `110px` à la place de `15ex`, les traits sont identiques à la cible et il reste 280 pixels différents, tous sur les bords des disques, à moins de 1px du cercle.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et les disques deviennent des bandes verticales : 45 738 pixels changent. Ajouter `px` ne suffit pas : html fait alors 145px de haut, body n'a aucune hauteur, il y a deux rangées de disques et aucun trait, et 17 090 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

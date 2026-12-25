---
title: "body, une bordure écrasée à plat : deux anneaux coupés en 135 caractères"
ref: 2025-03-12
permalink: /fr/2025/03/12/body-une-bordure-ecrasee-a-plat/
description: "Comment une seule bordure sur html et body, écrasée par scale sur body, coupe les deux anneaux de la cible CSS Battle du 12 mars 2025."
target: /assets/targets/2025-03-12.png
target_url: https://cssbattle.dev/play/ArHpZSqmCgf7UeYqmnaz
colors: ["#bfe33a", "#5a9f48"]
player: pindaros
chars: 135
score: 710.47
match: 100
code: |
  <style>*{background:radial-gradient(1q,#BFE33A 5pc,#5A9F48 0 30vw,#BFE33A)90q/118%;border:32q solid#BFE33A;margin:-30 85;*{scale:8 .085
---

La cible du 12 mars montre deux anneaux vert foncé sur un fond vert acide. Ils sont côte à côte, comme deux maillons d'une chaîne, et dépassent à gauche et à droite. Une fente verticale et une fente horizontale coupent chaque anneau en quatre. Pindaros dessine les anneaux avec un dégradé répété. Les fentes sont les bordures de html et de body, de la couleur du fond. Celle de body est étirée et écrasée, pour se coucher en travers du canevas.

Les **Couleurs pédagogiques** font voir les bordures, et la **Vue large** montre jusqu'où elles dépassent du canevas.

{% include animations/2025-03-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body à l'intérieur */
  background:
    radial-gradient(
      1q,                       /* un cercle, et des bords nets */
      #BFE33A 5pc,              /* le trou : 80px */
      #5A9F48 0 30vw,           /* l'anneau, jusqu'à 120px */
      #BFE33A                   /* vert acide tout autour */
    )
    90q/118%;                   /* 85px à droite, 200,6px de large */
  border: 32q solid#BFE33A;     /* 30px, la couleur du fond */
  margin: -30 85;
  * {                           /* body */
    scale: 8 .085               /* 8 fois plus large, et écrasé */
```

## Comment ça marche

### 1. Deux boîtes, la même règle

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Elles reçoivent le même fond, la même bordure et les mêmes marges. Le second `*` est dans le premier : il vise ce qui est à l'intérieur d'un autre élément. Des deux boîtes, c'est seulement body. body est donc déformé par `scale`, et html ne l'est pas.

`32q` fait 30,24px, et le navigateur dessine une bordure de 30px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 85 à 315 | -30 à 330 | 230 × 360px |
| intérieur de html | 115 à 285 | 0 à 300 | 170 × 300px |
| body, avant `scale` | 200 à 260 | -30 à 330 | 60 × 360px |
| body, après `scale` | -10 à 470 | 134,7 à 165,3 | 480 × 30,6px |

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html et body remplissent la hauteur, moins leurs marges. Ici elles sont négatives, html est donc plus haut que le canevas : 300 + 2 × 30 = 360px.

### 2. Une image, un anneau

Le dégradé est un cercle aux bords nets :

- vert acide jusqu'à `5pc`, soit 80px ;
- vert foncé jusqu'à `30vw`, soit 30 % de 400px : 120px ;
- vert acide ensuite.

`1q` est le rayon du dégradé, environ 0,9px. Une seule longueur donne un cercle. Elle décide aussi de la place de la dernière couleur. Cette couleur n'a pas de position, elle serait donc à 100 %, à 0,9px. C'est avant 120px : elle est repoussée à 120px, et le bord est net.

### 3. L'image se répète tous les 200,6px

`118%` est la largeur de l'image : 118 % de l'intérieur de html, soit 200,6px. La hauteur n'est pas donnée, et l'image prend les 300px. Le centre de l'anneau est à y = 150.

`90q` fait 85,04px, comptés depuis l'intérieur de la bordure, à x = 115. L'image commence à x = 200, au milieu du canevas.

Le fond de html va à tout le canevas, et l'image se répète. La copie de gauche va de x = -0,6 à x = 200. Deux images couvrent les 400px.

Il faut 240px pour un anneau, et son image ne fait que 200,6px de large. Les deux côtés de chaque anneau sont coupés. Les deux anneaux se rejoignent à x = 200, avec un V en haut et un autre en bas, vers y = 84 et y = 216.

### 4. html coupe les fentes verticales

La bordure a la couleur du fond. Le côté gauche de html va de x = 85 à x = 115, et le côté droit de x = 285 à x = 315. Chacun passe au milieu d'un anneau. Le haut et le bas de la bordure sont hors du canevas.

### 5. body coupe la fente horizontale

L'intérieur de html fait 170px de large, et les marges de body prennent 2 × 85 = 170px. Il ne reste rien pour l'intérieur de body. Sa bordure gauche et sa bordure droite se touchent, et font une bande de 60px de large. Son propre dégradé est caché dessous.

Cette bande est verticale, et son centre est à (230 ; 150). `scale:8 .085` agit à partir du centre : la largeur passe à 60 × 8 = 480px, et la hauteur à 360 × 0,085 = 30,6px. La bande est maintenant couchée en travers du canevas, de x = -10 à x = 470.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| fentes verticales | 85 à 115, 285 à 315 | 85 à 115, 285 à 315 |
| fente horizontale | 134,7 à 165,3 | 135 à 165 |
| centres des anneaux, en x | 99,7 et 300,3 | 99,7 et 299,7 |
| rayons des anneaux | 80 et 120 | 80,2 et 120,2 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle fait les trois fentes. `*{` pour body prend trois caractères de moins que `body{`, qui donne la même image en 138 caractères. Avec `}* *{` après la première règle, la même image prend 137 caractères.
- `scale` doit être sur body seulement. Avec `scale` sur html aussi (133 caractères), les fentes verticales disparaissent, et 11 666 pixels changent. Sans aucun `scale` (120 caractères), body reste une bande verticale entre x = 200 et x = 260, et 9 544 pixels changent.
- Le 8 sert à atteindre le bord gauche. Avec `scale:7 .085` (135 caractères), body commence à x = 20, et 640 pixels changent.
- `1q,` joue deux rôles en trois caractères. Sans lui (132 caractères), le dégradé est une ellipse, et le dernier bord est flou : 49 174 pixels changent. Avec `circle,` (139 caractères), les anneaux sont ronds, mais toujours flous à l'extérieur, et 33 246 pixels changent.
- Le vert foncé est écrit une seule fois, avec deux positions, et `0` veut dire « là où s'arrête la couleur d'avant ». Avec `#5A9F48 5pc 30vw`, la même image prend 137 caractères.
- Les -30px donnent à l'image la hauteur du canevas. Avec `margin:0 85` (133 caractères), l'image ne fait que 240px de haut, d'autres anneaux entrent dans les coins, et 7 096 pixels changent.
- Sans `/118%` (130 caractères), l'image fait 170px de large, les anneaux sont trop serrés, et 17 156 pixels changent.
- `5pc` prend un caractère de moins que `80px`, `30vw` un de moins que `120px`, et `32q` un de moins que `30px`. Chacune de ces valeurs donne la même image en 136 caractères.
- `90q` prend un caractère de moins que `85px`, et `118%` un de moins que `200px`. Ces deux-là ne sont pas exacts : avec `85px`, 952 pixels changent, et avec `200px`, 1 354. Ils sont tous sur les bords des anneaux.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 139 caractères.
- `.085` n'a pas de 0 avant le point, et il n'y a pas d'espace avant le `#` de la bordure. Chacun des deux fait gagner un caractère.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 060 pixels diffèrent de la cible, dont 649 d'un seul niveau sur 255. 800 sont sur les deux lignes au bord de la fente horizontale, trop épaisse de 0,3px de chaque côté. Les 1 260 autres sont sur les courbes des anneaux, à moins de 1px. Les fentes verticales sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 40 545 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 60px de haut, et presque tout le canevas est blanc. Avec `margin:-30px 85px;height:300px`, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

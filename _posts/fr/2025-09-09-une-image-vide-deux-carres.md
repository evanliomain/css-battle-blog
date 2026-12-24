---
title: "Une image vide, deux carrés : un QR code en 137 caractères"
ref: 2025-09-09
permalink: /fr/2025/09/09/une-image-vide-deux-carres/
description: "Comment une bordure double sur trois images vides, et une seule ombre de html, dessinent le QR code de la cible CSS Battle du 9 septembre 2025."
target: /assets/targets/2025-09-09.png
target_url: https://cssbattle.dev/play/Gk3nzMSKdjcAWWyWXq7d
colors: ["#142032", "#00b1d4"]
player: gunnar
chars: 137
score: 708.39
match: 100
code: |
  <img><img><img><style>&{background:#142032;color:0B1D4;margin:30%30%70 170;box-shadow:32q 32q;*{margin:-130;*{border:32q double;margin:50
---

La cible du 9 septembre ressemble à un petit QR code, en cyan sur un fond bleu nuit. Un cadre avec un carré au milieu occupe trois coins, et un L épais remplit le quatrième, en bas à droite. Gunnar Bittersmann met trois images vides dans la page. Une bordure double sur chacune dessine à la fois le cadre et le carré. Le L est l'ombre de html, à laquelle il manque un coin, celui que html occupe.

Les **Couleurs pédagogiques** permettent de distinguer html, body, les images et l'ombre, et la **Vue large** montre les boîtes qui dépassent du canevas.

{% include animations/2025-09-09.html lang=page.lang %}

## Le code, aéré

```css
<img><img><img>                 /* trois images sans source : 0 × 0px */
<style>
& {                             /* html */
  background: #142032;          /* le canevas */
  color: 0B1D4;                 /* #00b1d4, pour les bordures et l'ombre */
  margin: 30%30%70 170;         /* 110 × 110px */
  box-shadow: 32q 32q;          /* le L */
  * {                           /* body */
    margin: -130;               /* 370 × 370px : deux images par ligne */
    * {                         /* les images */
      border: 32q double;       /* 30px : trait, vide, trait */
      margin: 50                /* 160px d'une image à la suivante */
```

## Comment ça marche

### 1. Une bordure, deux carrés

Les images n'ont pas de source, leur contenu fait donc 0 × 0px. Il ne reste que la bordure. `32q` fait 30,24px, et dans mon Chrome la bordure fait 30px d'épaisseur. Chaque image est un carré de 2 × 30 = 60px.

`double` coupe ces 30px en trois : un trait de 10px, un vide de 10px, un trait de 10px. Les traits extérieurs font le cadre. Les traits intérieurs entourent un contenu sans taille : ils se touchent et remplissent un carré de 20 × 20px. Le vide laisse voir le fond.

### 2. Une couleur à 5 chiffres

La bordure et l'ombre n'ont pas de couleur à elles, elles prennent donc celle du texte, `0B1D4`. La page n'a pas de doctype, elle est en mode quirks, où `color` accepte une couleur hexadécimale sans son `#`. Celle-ci n'a que 5 chiffres. Dans mon Chrome, la couleur calculée est `rgb(0, 177, 212)`, c'est-à-dire `#00b1d4` : le 0 manquant est ajouté au début.

### 3. html est une petite boîte au milieu

En dehors de toute autre règle, `&` vise html. Une marge en % se compte sur la largeur, même en haut : 30 % de 400, cela fait 120px. Les marges laissent :

- 400 − 170 − 120 = 110px en largeur ;
- 300 − 120 − 70 = 110px en hauteur, car en mode quirks html remplit la hauteur de la fenêtre, moins ses marges.

### 4. body fait passer les images à la ligne

En mode quirks, body remplit aussi html, moins ses propres marges. Elles sont négatives, body s'agrandit donc de 130px de chaque côté : 110 + 2 × 130 = 370px.

Avec ses marges, une image prend 50 + 60 + 50 = 160px. Deux images tiennent dans 370px, pas trois. La troisième passe à la ligne, 160px plus bas. La place au bout de cette ligne reste vide, et c'est là que va le L.

Les -130px fixent aussi la position. body commence à 170 − 130 = 40px de la gauche et à 120 − 130 = -10px du haut. Avec la marge de 50px, la première image est en (90 ; 40).

| | x | y | taille |
| --- | --- | --- | --- |
| html | 170 à 280 | 120 à 230 | 110 × 110px |
| body | 40 à 410 | -10 à 360 | 370 × 370px |
| image 1 | 90 à 150 | 40 à 100 | 60 × 60px |
| image 2 | 250 à 310 | 40 à 100 | 60 × 60px |
| image 3 | 90 à 150 | 200 à 260 | 60 × 60px |

### 5. L'ombre de html est le L

`32q 32q` pose une copie nette de html 30,24px plus à droite et 30,24px plus bas. Une ombre n'est pas dessinée sous sa propre boîte. La partie de la copie qui est derrière html manque donc, et il ne reste qu'une bande à droite et une bande en bas.

Ce n'est pas le fond qui cache cette partie. Sans le fond, le canevas devient blanc, et l'intérieur de html est blanc aussi, pas cyan.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bande droite du L | 280 à 310 | 150 à 260 | 30 × 110px |
| bande basse du L | 200 à 310 | 230 à 260 | 110 × 30px |

Le L s'arrête à x = 310, comme la deuxième image, et à y = 260, comme la troisième.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `double` dessine le cadre et le carré d'un seul coup. Avec `solid` (136 caractères), les vides sont remplis, et 3 600 pixels changent.
- `0B1D4` prend un caractère de moins que `00B1D4`, et deux de moins que `#00B1D4`, pour la même image. Avec un `#`, cinq chiffres ne marchent pas : avec `#0B1D4` (138 caractères), les formes sont noires, et 13 121 pixels changent.
- `background` a besoin de son `#`. Sans lui (136 caractères), le canevas est blanc, et 107 160 pixels changent.
- Le cyan est écrit une seule fois, pour les bordures et l'ombre. Avec `#00B1D4` dans les deux, et plus de `color`, la même image prend 139 caractères.
- `<img>` est plus long que `<a>`, mais ses marges poussent les voisins dans toutes les directions. Avec trois `<a>` (131 caractères), les boîtes font 78px de haut, la troisième reste sur la première ligne, hors du canevas, et 10 240 pixels changent.
- `30%30%` se passe des espaces dont `120 120` a besoin. Avec `120 120 70 170`, la même image prend 139 caractères.
- Les deux dernières marges de html sont nécessaires. Avec `margin:30%30%` (131 caractères), html fait 160 × 60px, plus rien n'est à sa place, et 18 891 pixels changent.
- Sans la marge de body (125 caractères), body ne fait que 94px de large. Les images sont l'une sous l'autre, et 12 008 pixels changent.
- Dans la bordure, `32q` prend un caractère de moins que `30px`, pour la même image.
- Les règles sont imbriquées. Avec `*{`, `img{` et `&{` côte à côte, dans cet ordre, la même image prend 139 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 145 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 148 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 281 pixels diffèrent de la cible. Ils sont tous sur les bords extérieurs du L : 30,24px n'est pas un nombre entier de pixels, ces bords sont donc un peu fondus. Avec `30px 30px` pour l'ombre (139 caractères), mon rendu est identique à la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 29 471 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne fait que 68px de haut, la troisième image est 4px plus bas, et 7 253 pixels changent. Avec en plus une hauteur de 110px sur html et un `line-height:0` sur body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

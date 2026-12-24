---
title: "Un trou sur html, aucun sur body : cinq rectangles gris en 95 caractères"
ref: 2025-10-29
permalink: /fr/2025/10/29/un-trou-sur-html-aucun-sur-body/
description: "Comment une seule bordure épaisse en tirets, avec des trous sur html et aucun sur body, dessine les cinq rectangles gris de la cible CSS Battle du 29 octobre 2025."
target: /assets/targets/2025-10-29.png
target_url: https://cssbattle.dev/play/vfpXSL1MXAQjK5o4cXRa
colors: ["#4763b1", "#d9d9d9"]
player: h_blierzt
chars: 95
score: 761.74
match: 100
code: |
  <stylE>*{border:dashed 30vw#4763B1;margin:0-370;*{background:#CCCB;margin:-142 299;scale:.66.29
---

La cible du 29 octobre montre cinq rectangles gris clair sur du bleu : un en haut, un en bas, un à gauche, un à droite, et un petit au centre. H_Bliertz fait l'inverse : le gris est le canevas, et tout le bleu est de la bordure. html et body partagent une seule bordure en tirets, très épaisse. Sur html, elle a des trous. Sur body, bien plus petit, elle n'en a aucun.

Les **Couleurs pédagogiques** permettent de distinguer html et body, et la **Vue large** montre jusqu'où html dépasse du canevas.

{% include animations/2025-10-29.html lang=page.lang %}

## Le code, aéré

```css
<stylE>                            /* se retrouve dans head */
* {                                /* html et body */
  border: dashed 30vw#4763B1;      /* 120px, tirets de 240px */
  margin: 0-370;                   /* html : 1140 × 300px */
  * {                              /* body */
    background: #CCCB;             /* va au canevas */
    margin: -142 299;              /* 302 × 344px */
    scale: .66.29                  /* 199,3 × 99,8px à l'écran */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

La page n'a aucune balise visible. Le `<style>` se retrouve dans head, qui n'est pas affiché. Il ne reste que html et body.

Le `*` extérieur vise les deux, qui reçoivent donc la bordure. `30vw` fait 30 % des 400px du canevas : 120px. Le `*` imbriqué vise ce qui est dans un autre élément : body, mais pas html. Il donne à body sa propre marge, un fond et un `scale`.

### 2. Le gris est le canevas

html n'a pas de fond. Dans ce cas, celui de body va à tout le canevas, et body ne le peint plus dans sa propre boîte.

`#CCCB` est le raccourci de `#CCCCCCBB` : un gris clair, opaque à 73 %. Il est peint une seule fois, sur le blanc de la page. Le résultat est un gris clair opaque, `#d9d9d9` sur la cible.

### 3. html : quatre tirets, trois trous

Les marges de -370px s'ajoutent des deux côtés : html fait 400 + 2 × 370 = 1140px de large, de x = -370 à x = 770. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit les 300px de la hauteur.

Dans mon Chrome, les tirets d'une bordure de 120px font 240px de long, deux fois l'épaisseur. Sur 1140px, il y en a quatre. Les 180px qui restent font trois trous de 60px. Je les ai mesurés en décalant html sur le côté :

| | x |
| --- | --- |
| premier tiret | -370 à -130 |
| trou | -130 à -70 |
| deuxième tiret | -70 à 170 |
| trou | 170 à 230 |
| troisième tiret | 230 à 470 |
| trou | 470 à 530 |
| quatrième tiret | 530 à 770 |

Seul le trou du milieu est sur le canevas. Les bordures du haut et du bas l'ont toutes les deux : ce sont les rectangles du haut et du bas.

Entre ces deux bordures, il reste 300 − 2 × 120 = 60px, de y = 120 à y = 180. Les bordures gauche et droite de html sont hors du canevas, on y voit donc le canevas d'un bord à l'autre. body va couper cette bande en deux.

### 4. body : aucun trou

Entre les bordures de html, il reste 900 × 60px. Pour body :

- la largeur est de 900 − 2 × 299 = 302px ;
- en mode quirks, body remplit la hauteur de html, et ses marges négatives s'ajoutent : 60 + 2 × 142 = 344px.

body a la même bordure en tirets, mais ses côtés sont trop courts pour un trou. Dans mes essais avec une bordure de 120px, un côté de 480px est plein, et le trou apparaît à 481px. La bordure de body a donc l'air pleine. À l'intérieur, il reste une fente de 62 × 104px.

### 5. Le scale met tout à la bonne taille

`.66.29`, ce sont deux nombres : un nombre ne peut pas avoir deux points, le second point en commence donc un autre. body rétrécit autour de son centre, qui est celui du canevas, (200 ; 150).

| | avant | après | x | y |
| --- | --- | --- | --- | --- |
| body | 302 × 344px | 199,3 × 99,8px | 100,3 à 299,7 | 100,1 à 199,9 |
| fente | 62 × 104px | 40,9 × 30,2px | 179,5 à 220,5 | 134,9 à 165,1 |

La fente était plus haute que large. C'est maintenant un petit rectangle couché.

### 6. Cinq vues du même canevas

body est peint par-dessus html, dans le même bleu. Il couvre le centre de la bande horizontale, et le bout des deux trous. Le canevas se voit à cinq endroits. Sur la cible, je mesure :

| | ce que c'est | x | y | taille |
| --- | --- | --- | --- | --- |
| haut | un trou de html | 170 à 230 | 0 à 100 | 60 × 100px |
| bas | un trou de html | 170 à 230 | 200 à 300 | 60 × 100px |
| gauche | l'intérieur de html | 0 à 100 | 120 à 180 | 100 × 60px |
| droite | l'intérieur de html | 300 à 400 | 120 à 180 | 100 × 60px |
| centre | l'intérieur de body | 180 à 220 | 135 à 165 | 40 × 30px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure, écrite une fois, fait tout le bleu. Le gris n'a besoin d'aucune forme : c'est ce que la bordure laisse.
- `dashed` ne compte que pour html. Avec `solid` (94 caractères), les rectangles du haut et du bas sont remplis, et 12 775 pixels changent : ces 12 000 pixels, et quelques autres sur les bords de body.
- Le -370 fixe le nombre de tirets. Avec `0-300` (95 caractères aussi), html fait 1000px de large : il a trois tirets et deux trous de 140px, avec un tiret au centre. 56 760 pixels changent.
- Sans cette marge (82 caractères), html ne fait que 400px de large, sa bordure est pleine, et body se retrouve hors du canevas. 32 640 pixels changent.
- Sans le `scale` (82 caractères), body est plus haut que le canevas, et 23 000 pixels changent.
- Les deux valeurs de `scale` comptent. Avec `.66` seul (92 caractères), body fait 227px de haut, et 9 972 pixels changent. Avec `.66.3` (94 caractères), il fait 103,2px de haut au lieu de 99,8px, et 612 pixels changent.
- Le -142 agrandit en hauteur body et sa fente en même temps. Avec `0 299` (92 caractères), body n'a plus de hauteur entre ses bordures, html passe à 480px, et 48 856 pixels changent.
- `#CCCB` donne le gris en 5 caractères. `#D9D9D9` en prend 7, pour un code de 97 caractères. Le `#CCC` à trois chiffres (94 caractères) est plus foncé, et 25 380 pixels changent.
- Le fond est dans la règle imbriquée. Dans la règle extérieure, le code est aussi long, mais html a un fond aussi. body peint alors le sien : une deuxième couche translucide assombrit le rectangle du centre, et 1 460 pixels changent.
- `30vw` prend un caractère de moins que `120px`, qui donne la même image en 96 caractères.
- `.66.29` et `0-370` se passent d'espace. Avec un espace dans l'un des deux, la même image prend 96 caractères. C'est pareil avec un espace avant le `#` de la bordure.
- Les règles sont imbriquées. Avec `}* *{` pour body, la même image prend 97 caractères. Avec `}body{`, elle en prend 98.
- Pas d'unité dans les marges : le mode quirks les lit en pixels. Avec `px`, la même image prend 101 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 105 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le gris sort en `#dadada`, à un niveau sur 255 de la cible, sur les 25 200 pixels des cinq rectangles. Avec `#D9D9D9` dans le code, seuls 330 pixels diffèrent. Ils sont tous dans quatre colonnes de pixels, sur les bords gauche et droit de body et de sa fente, qui sont à moins d'un demi-pixel de ceux de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 61 420 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, et 38 010 pixels changent. Avec en plus `height:60px` pour html et `height:104px` pour body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

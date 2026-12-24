---
title: "Une boîte qui tient dans le rond sombre : une serrure en 104 caractères"
ref: 2025-06-02
permalink: /fr/2025/06/02/une-boite-qui-tient-dans-le-rond-sombre/
description: "Comment un même dégradé radial, entier sur html et réduit à son centre sur body, dessine la serrure de la cible CSS Battle du 2 juin 2025."
target: /assets/targets/2025-06-02.png
target_url: https://cssbattle.dev/play/RMgZxsd0PkWq3vozkyPx
colors: ["#23384b", "#d36354", "#d9d9d9"]
player: levito
chars: 104
score: 748.45
match: 100
code: |
   <style>*{*{margin:42%185 80}background:radial-gradient(1q,#23384B 32q,#D36354 0 53q,#CCCB 0 74q,#23384B
---

La cible du 2 juin montre un disque gris clair sur un fond bleu nuit. À l'intérieur, il y a un anneau rouge orangé, puis un rond bleu nuit au centre. Une fente du même bleu descend du rond jusqu'en bas du disque, comme un trou de serrure. Veit Lehmann donne le même dégradé radial à html et à body. Sur html, il dessine le disque, l'anneau et le rond. body est une boîte si petite qu'elle ne reçoit que le centre bleu du dégradé : c'est la fente.

Les **Couleurs pédagogiques** permettent de distinguer le centre des deux dégradés : dans les vraies couleurs, les deux sont du même bleu.

{% include animations/2025-06-02.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                      /* du texte, pour que body ne soit pas vide */
<style>
* {                         /* html et body */
  * {                       /* body */
    margin: 42% 185 80      /* 168px, 185px, 80px : une boîte de 30 × 52px */
  }
  background: radial-gradient(
    1q,                     /* un cercle, pas une ellipse */
    #23384B 32q,            /* le rond : 30,24px */
    #D36354 0 53q,          /* l'anneau : jusqu'à 50,08px */
    #CCCB 0 74q,            /* le disque : jusqu'à 69,92px */
    #23384B                 /* tout ce qui est plus loin */
```

## Comment ça marche

### 1. Quatre couleurs, trois rayons

`*` vise html et body, et les deux reçoivent le dégradé. `q` est un quart de millimètre : 0,945px. En partant du centre, le dégradé passe par :

| couleur | jusqu'à |
| --- | --- |
| bleu nuit | `32q` = 30,24px |
| rouge orangé | `53q` = 50,08px |
| gris clair | `74q` = 69,92px |
| bleu nuit | partout ailleurs |

Un arrêt ne peut pas commencer avant le précédent. Le `0` de `#D36354 0 53q` est donc repoussé à `32q`, là où finit la première couleur, et le bord est net. C'est pareil pour le gris.

html remplit le canevas, ses cercles sont donc centrés en (200 ; 150). Sur la cible, le disque, l'anneau et le rond ont des rayons de 70, 50 et 30px.

### 2. Ce que fait `1q`

`1q` est la taille du dégradé. Avec une seule longueur, le dégradé est un cercle. Elle place aussi la fin du dégradé à 0,945px du centre. La dernière couleur n'a pas de position, elle va donc à cette fin. Mais c'est avant `74q` : elle est repoussée à `74q`, et le dernier bord est net lui aussi.

### 3. Un gris qui laisse passer la page

`#CCCB` est la forme courte de `#CCCCCCBB` : le gris `#CCC`, opaque à 73 %. Derrière html, il n'y a que la page blanche. Le mélange donne 0,733 × 204 + 0,267 × 255 = 217,6. Le gris de la cible, `#d9d9d9`, vaut 217. Dans mon Chrome, le disque est un mélange de pixels `#d9d9d9` et `#dadada`.

### 4. Une boîte de 30 × 52px

Le `*` imbriqué vise ce qui est dans html, donc body, mais pas html lui-même. `margin:42%185 80` laisse cette boîte :

- en haut, 42 %. Une marge en pourcentage compte à partir de la largeur, même en haut : 0,42 × 400 = 168px ;
- sur les côtés, 185px : il reste 400 − 2 × 185 = 30px de large ;
- en bas, 80px. La page n'a pas de doctype, elle est donc en mode quirks, et body remplit la hauteur : 300 − 168 − 80 = 52px.

body va de x = 185 à 215 et de y = 168 à 220. Sur la cible, la fente va aussi de x = 185 à 215.

### 5. body ne reçoit que du bleu

Le dégradé de body est centré sur body, en (200 ; 194). Il y dessinerait une deuxième série d'anneaux. Mais les coins de body sont à √(15² + 26²) = 30,02px de son centre, et le bleu va jusqu'à 30,24px. Toute la boîte tient dans le rond bleu. L'orangé n'y entre pas.

La boîte commence à y = 168, dans le rond de html, qui descend jusqu'à y = 180. Elle finit à y = 220, juste là où finit le disque gris. Entre les deux, elle coupe l'anneau et le disque. Sans le fond de body, 1 214 pixels changent : c'est la partie visible de la fente.

### 6. Un espace qui tient la page

Le code commence par un espace insécable (U+00A0). Il ne dessine rien, mais c'est du texte, donc body n'est pas vide. Sans lui, je mesure la même boîte pour body, mais html passe à 388px de haut : 168 + 52 + 168.

Le centre de html est alors à y = 194, exactement comme celui de body. Les anneaux descendent de 44px, body se retrouve au milieu du rond, et la fente disparaît.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'espace insécable prend un caractère. Sans lui (103 caractères), 17 530 pixels changent. Avec un espace normal (104 caractères aussi), le résultat est le même que sans rien. Avec une lettre `a`, html garde ses 300px, mais la lettre se voit dans la fente, et 50 pixels changent.
- Le dégradé n'est écrit qu'une fois, pour deux éléments.
- `42%` est aussi long que `168`, mais il ne faut pas d'espace après un `%`. `168 185` donne la même image en 105 caractères.
- `42%` laisse peu de marge de manœuvre. Avec `40%` (104 caractères aussi), body fait 60px de haut, ses coins sortent du bleu, et 60 pixels deviennent rouge orangé.
- Sans `1q,` (101 caractères), les cercles sont des ellipses, la dernière couleur arrive en fondu jusqu'aux coins du canevas, et 109 874 pixels changent. Avec `circle,` à la place, et un `0` après la dernière couleur, la même image prend 110 caractères.
- Chaque `0` évite de réécrire l'arrêt précédent. Avec `32q 53q` et `53q 74q`, la même image prend 108 caractères.
- `32q`, `53q` et `74q` prennent chacun un caractère de moins que `30px`, `50px` et `70px`. Avec ces trois valeurs (107 caractères), 76 pixels changent.
- `#CCCB` prend deux caractères de moins que `#D9D9D9`. Avec le gris opaque (106 caractères), 4 081 pixels changent, d'un seul niveau sur 255. `#CCC` prend un caractère de moins (103 caractères), mais il est trop foncé : 6 876 pixels changent, de 14 niveaux au plus.
- La marge vient en premier, dans une règle imbriquée. Son `}` suffit à la séparer du fond, et la fin du code reste ouverte. Avec le fond en premier, il faut une `)` et un `;` avant la règle imbriquée, et la même image prend 105 caractères.
- L'imbrication évite aussi de répéter le sélecteur. Avec `* *{…}*{…`, la même image prend 106 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 108 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 114 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 449 pixels diffèrent de la cible de plus d'un niveau sur 255. Ils sont tous à moins de 1px du bord d'un des trois cercles. Les côtés de la fente sont identiques. Dans le gris, 4 002 autres pixels diffèrent d'un seul niveau : ce sont des pixels `#dadada`.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 34px de haut, ses anneaux se répètent de haut en bas, et 23 203 pixels changent. Ajouter `px` ne suffit pas : html fait 266px de haut, body seulement 18px, et 9 448 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

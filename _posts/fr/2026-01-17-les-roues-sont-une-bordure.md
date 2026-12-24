---
title: "Les roues sont une bordure : une voiture en 131 caractères"
ref: 2026-01-17
permalink: /fr/2026/01/17/les-roues-sont-une-bordure/
description: "Comment une ombre partagée par deux boîtes et une bordure en points dessinent la cible CSS Battle du 17 janvier 2026."
target: /assets/targets/2026-01-17.png
target_url: https://cssbattle.dev/play/hvq7iWY2n3YgoSQGHn0Y
colors: ["#f4da64", "#50a8c1", "#2b2a4a"]
player: emohdaziz
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:70%60-30%0;box-shadow:32Q -40vw 0-32Q#F4DA64;*{background:#18ab;border-inline:64Q dotted#2b2a4a;margin:-80 30-99 90
---

La cible du 17 janvier montre une voiture jaune sur un fond bleu-vert, avec deux roues rondes bleu nuit. Mohamed Ali écrit une seule ombre pour deux boîtes, html et body. L'ombre de html est la carrosserie, et l'ombre de body est la cabine. Les roues sont les bordures gauche et droite de body, en points très épais.

Les deux boîtes sont transparentes, et une grande partie se trouve sous le canevas. Les **Couleurs pédagogiques** et la **Vue large** les montrent.

{% include animations/2026-01-17.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  margin: 70% 60 -30% 0;         /* html : 340 × 140px */
  box-shadow:                    /* pour les deux boîtes */
    32Q -40vw 0 -32Q #F4DA64;
  * {                            /* body */
    background: #18ab;           /* va au canevas */
    border-inline:
      64Q dotted #2b2a4a;        /* les roues */
    margin: -80 30 -99 90;       /* body : 220 × 319px */
  }
}
```

## Comment ça marche

### 1. Deux règles, deux éléments

`*` touche html et body. Le `*` imbriqué veut dire « un élément dans un autre élément » : il touche body, mais pas html. Les deux règles ont le même poids, et la règle imbriquée vient après : ses marges gagnent donc sur body. L'ombre n'est que dans la première règle, body la garde donc aussi.

Les règles touchent aussi head et style, mais ils ne sont pas affichés.

### 2. html : 340 × 140px, presque tout sous le canevas

`70%60-30%0` est lu comme quatre valeurs : 70 % en haut, 60 à droite, -30 % en bas, 0 à gauche. Un `%` termine un nombre, et un signe moins en commence un nouveau : aucun espace n'est nécessaire.

Une marge en % est toujours une part de la largeur, même en haut et en bas. Le canevas fait 400px de large : 70 % donne 280px, et -30 % donne -120px.

- Largeur : 400 − 60 = 340px, de x = 0 à 340.
- Hauteur : il n'y a pas de doctype, la page est donc en mode quirks, et html remplit la hauteur de la fenêtre, moins ses marges. 300 − 280 + 120 = 140px, de y = 280 à 420.

### 3. L'ombre de html : la carrosserie

`32Q -40vw 0-32Q` donne quatre longueurs :

- `32Q` vers la droite : 30,24px.
- `-40vw`, donc 160px vers le haut.
- `0` : pas de flou.
- `-32Q` : une étendue négative. L'ombre perd 30,24px sur chacun de ses quatre côtés.

À droite, le décalage et l'étendue s'annulent : le bord reste à x = 340. À gauche, ils s'ajoutent : le bord passe de 0 à 60,47. En hauteur, 30,24px sont perdus en haut et en bas : l'ombre va donc de y = 150,24 à 229,76.

C'est la carrosserie. Sur la cible, elle fait 280 × 80px, de (60 ; 150) à (340 ; 230).

### 4. body : 220 × 319px

`-80 30-99 90` donne aussi quatre valeurs. En mode quirks, body remplit la hauteur de html, et ses marges négatives l'agrandissent.

- Largeur : 340 − 90 − 30 = 220px, de x = 90 à 310.
- Hauteur : 140 + 80 + 99 = 319px, de y = 200 à 519.

### 5. La même ombre sur body : la cabine

Le même décalage et la même étendue donnent une ombre de x = 150,47 à 310, et de y = 70,24 à 328,76. Mais une ombre n'est pas peinte sous sa propre boîte, même quand cette boîte est transparente. La boîte de body commence à y = 200, l'ombre s'arrête donc là.

L'ombre de body est peinte par-dessus celle de html. Avec deux couleurs différentes, celle de body couvre l'autre de y = 150 à 200. Ici, le jaune est le même, et il est opaque : rien ne se voit. Sur la cible, la partie de la cabine au-dessus de la carrosserie fait 160 × 80px, de (150 ; 70) à (310 ; 150).

Sous y = 200, body ne cache que sa propre ombre. Celle de html est toujours là : c'est le jaune entre les roues.

### 6. Une bordure en points : les roues

`border-inline` donne la bordure gauche et la bordure droite. `64Q` vaut 60,47px, que mon Chrome arrondit à 60px. Les points d'une bordure `dotted` sont aussi larges que la bordure : ici, des disques de 60px.

En faisant défiler la page, je vois trois points de chaque côté. Les premiers commencent en haut de body, de y = 200 à 260. Les deuxièmes sont 69,5px plus bas, de y = 329,5 à 389,5, déjà hors du canevas.

Sur la cible, les roues sont centrées en (120 ; 230) et (280 ; 230) : une moitié sur la carrosserie, une moitié en dessous.

### 7. Un fond qui quitte sa boîte

`#18ab` a quatre chiffres, et le dernier est l'opacité : b vaut 11/15, soit 73 %. Sur le blanc de la page, cela donne `#50a8c1`.

html n'a pas de fond, le canevas prend donc celui de body. body ne peint alors rien dans sa propre boîte. C'est pour cela que le jaune de la carrosserie reste jaune entre les roues, et qu'il n'y a qu'un seul bleu-vert.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `box-shadow` sert aux deux boîtes. Écrit une seconde fois dans la règle imbriquée, la même image prend 165 caractères.
- L'étendue donne aux deux ombres la bonne taille. Sans elle (125 caractères), les ombres sont plus grandes de 30,24px de chaque côté, et 29 402 pixels changent.
- Le fond est dans la règle imbriquée, pas dans la première. La longueur est la même dans la première, mais body peint alors une seconde couche de bleu-vert dans sa propre boîte, y compris sur la carrosserie. 16 592 pixels changent.
- `#18ab` est court. Avec `#50a8c1`, la couleur obtenue, le code prend 133 caractères, et 126 pixels changent d'un niveau au plus.
- `-inline` coûte 7 caractères. Avec `border` seul (124 caractères), une troisième roue apparaît entre les deux autres, et 3 328 pixels changent.
- `-99` a besoin de ses deux chiffres. Avec `-9` (130 caractères), body ne fait que 229px de haut, les points se rapprochent, et les suivants apparaissent en bas du canevas, à partir de y = 284. 1 347 pixels changent.
- `70%` remplace `280` : le `%` économise aussi l'espace qui suit. Avec `280 60`, la même image prend 132 caractères. C'est pareil pour `-30%0` : avec `-120 0`, elle prend 132 caractères.
- `-40vw` a un caractère de moins que `-160px`. Avec `-160px`, la même image prend 132 caractères.
- `64Q` a un caractère de moins que `60px`, et il est arrondi à la même largeur. Avec `60px`, la même image prend 132 caractères.
- `32Q` a un caractère de moins que `30px`, à 0,24px près. Avec `30px` aux deux endroits, le code prend 133 caractères.
- La couleur est dans l'ombre. Avec un `color:F4DA64;` à part, qui se passe du `#`, la même image prend 137 caractères.
- Pas d'espace avant le signe moins dans `60-30%`, `0-32Q` et `30-99`. Avec ces trois espaces, la même image prend 134 caractères. Celui de `32Q -40vw` doit rester : le signe moins se collerait à l'unité, et sans cet espace mon Chrome ne dessine aucune ombre.
- Pas d'espace avant un `#`. Avec un espace aux deux endroits, la même image prend 133 caractères.
- Pas d'unité dans les marges. Avec des px, la même image prend 143 caractères.
- `*` est plus court que `body`. Avec `body` pour la règle imbriquée, la même image prend 134 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 141 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 918 pixels diffèrent de la cible de plus de 8 niveaux sur un canal. Ils sont sur les bords des formes jaunes et sur le contour des roues. `32Q` vaut 30,24px : certains bords tombent donc entre deux pixels, et Chrome y mélange les deux couleurs. Avec `30px`, les bords des formes jaunes sont justes, et il reste 320 pixels, tous sur le contour des roues. Le bleu-vert est à un niveau de celui de la cible : `#50a8c1` dans mon rendu, `#4fa9c0` dans la cible.

La page ne doit pas avoir de doctype. Avec un doctype, et avec les unités écrites, html et body ont une hauteur de 0 : la voiture et ses roues disparaissent, et il ne reste que le bleu-vert. Le juge de CSS Battle donne 100 % au code officiel.

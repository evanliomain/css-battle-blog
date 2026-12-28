---
title: "La pilule bouche le trou entre deux ombres : une méduse en 151 caractères"
ref: 2024-11-03
permalink: /fr/2024/11/03/la-pilule-bouche-le-trou-entre-deux-ombres/
description: "Comment la bordure en pointillés de html, deux ombres et une bordure en tirets étirée dessinent la méduse de la cible CSS Battle du 3 novembre 2024."
target: /assets/targets/2024-11-03.png
target_url: https://cssbattle.dev/play/J3kPet1EJ0U2qglpE9tl
colors: ["#2d3464", "#d95362", "#c0d6e7"]
player: selenit
chars: 151
score: 694.85
match: 100
code: |
  <style>&{border-top:dotted 5em;color:C0D6E7;margin:110 120;background:#2D3464;*{margin:42 20;border:dashed 9q#D95362;scale:1 3.75;box-shadow:0-9q,0-34q
---

La cible du 3 novembre ressemble à une méduse sur un fond bleu nuit. Un bloc bleu pâle a un renflement rond de chaque côté, et cinq barres rouge corail pendent en dessous. Ilya Streltsyn la dessine avec html et body seulement. Les barres sont la bordure en tirets de body, étirée. Le bloc est fait de deux ombres de body, et elles ne se touchent pas : il y a un trou entre les deux. La bordure en pointillés de html est une pilule qui bouche ce trou, et ses deux bouts font les renflements.

Les **Couleurs pédagogiques** permettent de distinguer la pilule et les deux ombres : dans les vraies couleurs, elles ne font qu'une seule forme.

{% include animations/2024-11-03.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  border-top: dotted 5em;       /* 80px : une pilule, 160 × 80px */
  color: C0D6E7;                /* pour la pilule et les ombres, sans # */
  margin: 110 120;              /* 160px de large */
  background: #2D3464;          /* va à tout le canevas */
  * {                           /* body */
    margin: 42 20;              /* 120px de large, centré sur y = 240 */
    border: dashed 9q#D95362;   /* 8px : cinq tirets en haut, cinq en bas */
    scale: 1 3.75;              /* 16px de haut, puis 60px */
    box-shadow:
      0-9q,                     /* le bas du bloc */
      0-34q                     /* le haut du bloc */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

En dehors de toute autre règle, `&` vise html. Le `*` placé dans `&{…}` vise ce qui est dans html, et seul body y est affiché.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 120 à 280 | 110 à 290 | 160 × 180px |
| body, avant le `scale` | 140 à 260 | 232 à 248 | 120 × 16px |
| body, après le `scale` | 140 à 260 | 210 à 270 | 120 × 60px |

Les largeurs viennent des marges : 400 − 2 × 120 = 160px, puis 160 − 2 × 20 = 120px.

La hauteur de html vient de ce qu'il contient : sa bordure de 80px, puis body et ses marges, 42 + 16 + 42 = 100px. Cela fait 180px.

### 2. Deux points font une pilule

`5em` fait 5 × 16 = 80px. Une bordure en pointillés dessine des points ronds, aussi larges que son épaisseur. html fait 160px de large, il y a donc la place pour exactement deux points.

Deux disques qui se touchent laisseraient une encoche en haut et en bas, au milieu. Dans mon Chrome, il n'y en a pas : la bordure est une seule pilule, de 160px de large et 80px de haut. J'ai essayé d'autres largeurs, avec la même bordure :

| largeur | ce que Chrome dessine |
| --- | --- |
| 159px | un disque |
| 160px | une pilule |
| 161px | deux disques, à 1px l'un de l'autre |

La pilule va de y = 110 à y = 190.

### 3. Cinq tirets en haut, cinq en bas

body est vide. En hauteur, il n'a que sa bordure du haut et celle du bas. `9q` fait 8,5px, et Chrome arrondit une bordure au pixel entier du dessous : 8px. body fait donc 16px de haut.

Dans mon Chrome, un tiret est deux fois plus long que la bordure n'est épaisse : 16px. Les 120px de la bordure du haut contiennent cinq tirets et quatre trous de 10px : 5 × 16 + 4 × 10 = 120. La bordure du bas a les mêmes, juste en dessous des premiers. Ensemble, ils forment cinq carrés de 16 × 16px.

Les bordures gauche et droite ne font que 16px de long, juste assez pour un tiret. Elles tombent dans le premier et le dernier carré, et ne se voient pas.

### 4. body est étiré

`scale:1 3.75` garde la largeur et multiplie la hauteur par 3,75. Les carrés deviennent des barres de 16 × 60px.

Le `scale` part du centre de body. Il est à 110 + 80 + 42 + 8 = 240px. Les barres vont donc de 240 − 30 = 210 à 240 + 30 = 270.

### 5. Les ombres sont étirées aussi

Une ombre est une copie de la boîte, ici sans flou. Un décalage négatif la fait monter. Le `scale` s'applique aussi aux ombres, à leur hauteur comme à leurs décalages :

| | décalage | après le `scale` | y |
| --- | --- | --- | --- |
| `0-9q` | -8,5px | -31,9px | 178,1 à 238,1 |
| `0-34q` | -32,1px | -120,5px | 89,5 à 149,5 |

Chacune fait 120px de large et 60px de haut, comme body.

Elles n'ont pas de couleur à elles, elles prennent donc celle de `color`. La bordure en pointillés n'en a pas non plus : la pilule et les ombres ont le même bleu pâle.

### 6. Rien sous body

La première ombre devrait descendre jusqu'à y = 238,1. Mais un navigateur ne peint jamais une ombre sous sa propre boîte, même quand la boîte est transparente. Elle s'arrête à y = 210, là où body commence.

C'est pour cela que les espaces entre les barres restent bleu nuit. On y voit le canevas.

### 7. Le trou et la pilule

La deuxième ombre s'arrête à y = 149,5 et la première commence à y = 178,1. Entre les deux, il manque 28,6px. La pilule va de y = 110 à y = 190, elle couvre donc tout le trou.

Ses bords droits comptent ici. Deux disques séparés laisseraient une encoche à x = 200, en plein dans le trou.

La pilule dépasse aussi des ombres de 20px de chaque côté. C'est ce qui fait les renflements.

J'ai retiré la pilule, et remis ses 80px dans la marge du haut. 5 634 pixels changent : le trou s'ouvre, et les renflements disparaissent.

### 8. Sur la cible

| | x | y |
| --- | --- | --- |
| bloc | 140 à 260 | 90 à 210 |
| renflements, au plus large | 120 à 280 | 150 |
| barres | 140 à 156, 166 à 182, 192 à 208, 218 à 234, 244 à 260 | 210 à 270 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `color` pour trois formes. Avec `#C0D6E7` écrit dans la bordure et dans chaque ombre, et plus de `color`, la même image prend 159 caractères.
- `C0D6E7` marche sans son `#` : le mode quirks l'accepte dans `color`. Avec, la même image prend 152 caractères. Les deux autres couleurs doivent garder le leur. Sans celui de `background` (150 caractères), le canevas est blanc, et 98 953 pixels changent.
- `dotted` fait les bouts ronds. Avec `solid` (150 caractères), html dessine un rectangle, et les 1 353 pixels de ses coins changent.
- Le 120 doit être exact. Avec `margin:110 119` (151 caractères aussi), html fait 162px de large, la pilule se sépare en deux disques à 2px l'un de l'autre, et body gagne 2px de large. 1 301 pixels changent.
- Les tirets ne peuvent pas se passer du `scale`. Une bordure de 30px toute seule, `32q` (139 caractères), donne aussi 60px de haut à body, mais ses tirets s'allongent aussi. Les barres se fondent en un seul bloc, et 10 837 pixels changent.
- Sans le `scale` (138 caractères), body reste à 16px de haut, et 8 157 pixels changent. Avec `scale:1 4` (148 caractères), les barres font 64px de haut, et 1 960 pixels changent.
- `scale` est une propriété à part entière. Avec `transform:scaleY(3.75` tout à la fin, où la parenthèse peut rester ouverte, la même image prend 160 caractères.
- Il faut les deux ombres. Sans `0-34q` (145 caractères), il manque le haut du bloc, jusqu'à la pilule : 2 618 pixels. Sans `0-9q` (146 caractères), il manque le bas, de la pilule aux barres : 2 619 pixels.
- La bordure peut rester sur les quatre côtés, puisque la gauche et la droite ne se voient pas. Avec `border-block`, la même image prend 157 caractères.
- `5em` prend un caractère de moins que `80px`, et le `9q` de la bordure un de moins que `8px`. Chacune de ces deux valeurs donne la même image en 152 caractères.
- Le 42 règle la position des barres et des ombres en hauteur. Avec 41 (151 caractères aussi), elles montent toutes de 1px, et 680 pixels changent.
- `0-9q` se passe d'espace : le signe moins commence un nouveau nombre. Avec un espace dans les deux ombres, la même image prend 153 caractères. Un espace avant le `#` de la bordure coûte aussi un caractère.
- La règle de body est imbriquée. Avec `}&>*{` à la place de `;*{`, la même image prend 153 caractères. Avec `body{` à la place de `*{`, elle en prend 154.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 159 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 161 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 431 pixels diffèrent de la cible :

- 120 sont sur la ligne y = 89. Le bloc commence à 89,5 dans mon rendu, et à 90 sur la cible ;
- 120 sont sur la ligne y = 178, là où la première ombre commence par-dessus la pilule. Ils sont décalés de 1 niveau sur 255 ;
- les 191 autres sont sur les courbes des renflements, à moins de 1px d'elles.

Avec `0-2pc` à la place de `0-34q`, 151 caractères aussi, l'ombre se décale de 32px, dont le `scale` fait 120px. Le bloc commence à y = 90, et 311 pixels diffèrent.

La page fait 400px de haut, plus que le canevas. Si votre navigateur affiche une barre de défilement qui prend 15px, html ne fait plus que 145px de large. La pilule devient un seul disque, et 12 719 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 55 618 pixels changent. Avec `px` sur les marges et le `#`, la même image revient. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "0px de place, 160px de body : cinq carrés roses en 81 caractères"
ref: 2024-12-19
permalink: /fr/2024/12/19/0px-de-place-160px-de-body/
description: "Comment une bordure en tirets et deux marges font de html une colonne et de body une ligne, et dessinent la croix de la cible CSS Battle du 19 décembre 2024."
target: /assets/targets/2024-12-19.png
target_url: https://cssbattle.dev/play/9MLTvjXcciyhEr25cdYE
colors: ["#35312f", "#cf81af"]
player: selenit
chars: 81
score: 784.83
match: 100
code: |
  <style>*{border:dashed 5vw#CF81AF;margin:70 180;*{margin:40-80;background:#35312F
---

La cible du 19 décembre montre cinq carrés roses sur un fond gris anthracite. Ils forment une croix, avec des vides entre eux. Ilya Streltsyn les dessine tous avec une seule bordure en tirets, sur html et sur body. html est si étroit qu'il n'y a que de la bordure dedans, et plus de place pour body. Mais les marges de body sont négatives sur les côtés : de 0px, il passe à 160px. html fait la colonne de la croix, et body fait la ligne.

Les **Couleurs pédagogiques** permettent de distinguer les deux boîtes, et de voir quels côtés de la bordure dessinent les carrés.

{% include animations/2024-12-19.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  border: dashed 5vw#CF81AF;    /* 20px */
  margin: 70 180;               /* html : 40 × 160px */
  * {                           /* body */
    margin: 40 -80;             /* 160 × 40px */
    background: #35312F         /* part sur le canevas */
```

## Comment ça marche

### 1. Deux boîtes, deux marges

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes : html, et body dedans.

Le premier `*` vise les deux, et leur donne la même bordure. Le `*` imbriqué vise ce qui se trouve dans un autre élément. Des deux boîtes, c'est seulement body. Sa marge remplace celle de la première règle. La marge par défaut de body, 8px dans Chrome, ne joue aucun rôle : `*` l'a déjà remplacée.

| | x | y | taille avec les bordures | intérieur |
| --- | --- | --- | --- | --- |
| html | 180 à 220 | 70 à 230 | 40 × 160px | 0 × 120px |
| body | 120 à 280 | 130 à 170 | 160 × 40px | 120 × 0px |

### 2. html : une colonne de bordures

Sur les côtés, il reste 400 − 2 × 180 = 40px. `5vw` fait 5 % des 400px du canevas : 20px. La bordure gauche et la bordure droite prennent 20px chacune, elles remplissent donc toute la largeur. Elles se touchent à x = 200, et l'intérieur de html fait 0px de large.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 70 = 160px.

### 3. Trois tirets par côté

CSS ne dit pas quelle longueur fait un tiret : c'est le navigateur qui décide. Dans mon Chrome, sur un côté de 160px avec une bordure de 20px, il y a trois tirets de 40px et deux vides de 20px :

40 + 20 + 40 + 20 + 40 = 160px

Un tiret de la bordure gauche fait 20 × 40px. Celui de la bordure droite est juste à côté, à la même hauteur. Ensemble, ils font un carré de 40 × 40px. html a trois carrés de ce genre, l'un au-dessus de l'autre.

Les bordures du haut et du bas ne font que 40px de long. Je les ai coloriées pour les voir : chacune peint un triangle dans le carré de son extrémité, entre les deux coins. Elles n'ajoutent aucune forme, mais sans elles ce carré aurait une encoche.

### 4. body : de 0px à 160px

body est placé à l'intérieur de html, où il reste 0px de large. Ses marges sont négatives sur les côtés, elles s'ajoutent donc : 0 + 2 × 80 = 160px. body dépasse de html de 60px de chaque côté.

En hauteur, l'intérieur de html fait 120px. Les marges de 40px laissent 40px : la bordure du haut et la bordure du bas de body, 20px chacune, avec 0px entre les deux.

La bordure de html garde ces 40px à l'intérieur. body commence donc à 70 + 20 + 40 = 130px, et son centre est celui du canevas, (200 ; 150).

### 5. Les mêmes tirets, couchés

body est aussi large que html est haut : 160px. Ses côtés longs sont celui du haut et celui du bas, et ils ont les trois mêmes tirets et les deux mêmes vides. Un tiret de la bordure du haut est posé juste sur un tiret de la bordure du bas. Cela fait encore trois carrés, en ligne cette fois.

### 6. Six carrés, cinq visibles

Le carré du milieu de html et le carré du milieu de body sont tous les deux de x = 180 à 220 et de y = 130 à 170. body est peint par-dessus html, dans la même couleur, on n'en voit donc qu'un.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| centre | 180 à 220 | 130 à 170 |
| haut | 180 à 220 | 70 à 110 |
| bas | 180 à 220 | 190 à 230 |
| gauche | 120 à 160 | 130 à 170 |
| droite | 240 à 280 | 130 à 170 |

### 7. Le fond

html n'a pas de fond, celui de body part donc sur tout le canevas. body ne peint alors aucun fond dans sa propre boîte.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure dessine six carrés. Sans celle de html, les carrés du haut et du bas disparaissent. Sans celle de body, ce sont ceux de gauche et de droite. Dans les deux cas, 3 200 pixels changent.
- Avec `solid` (80 caractères), les quatre vides sont remplis. La croix est d'un seul morceau, et 3 200 pixels changent.
- `5vw` sert deux fois : cette valeur ne laisse rien à l'intérieur des boîtes, et elle donne des vides de 20px. Avec `4vw` (81 caractères aussi), une fente de 8px s'ouvre au milieu de chaque boîte, les vides font moins de 15px, et 6 320 pixels changent. Avec `6vw` (81 caractères aussi), html fait 48 × 176px, la croix n'est plus centrée, et 5 408 pixels changent.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image en 82 caractères.
- Avec `40` à la place de `40-80` (78 caractères), body ne s'agrandit pas. C'est un seul carré de 40px, à la place de celui de droite. Celui de gauche manque, et 1 600 pixels changent.
- Avec `40-60` (81 caractères aussi), body fait 120px de large. Ses côtés n'ont que deux tirets, qui touchent le carré du centre. Ils forment une seule barre avec lui, et 3 200 pixels changent.
- Sans la marge de body (68 caractères), body prend aussi `70 180`. Il part vers la droite, html gagne 60px de haut, et 5 600 pixels changent.
- html est la colonne et body la ligne. Dans l'autre sens, avec `130 120` pour html et `-80 40` pour body, la même image prend 83 caractères.
- La règle imbriquée ne contient que ce qui change. Avec `}* *{` après la première, la même image prend 83 caractères. Avec `}body{`, elle en prend 84.
- `40-80` se passe d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 82 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 82 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut de nouveau un espace avant le signe moins, et la même image prend 90 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 91 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont légèrement décalées : son fond est surtout `#35312e` au lieu de `#35312f`, et son rose surtout `#cf82b0` au lieu de `#cf81af`. Dans mon Chrome (version 159 au moment d'écrire), tous les pixels du canevas en diffèrent, de 32 niveaux sur 255 au plus, près des bords des carrés. Quand je donne à chaque pixel de la cible la plus proche des deux couleurs, aucun pixel ne diffère : tous les bords sont au même endroit.

Avec un doctype, les marges sans unité sont ignorées, et 28 880 pixels changent. Ici, ajouter `px` suffit pour retrouver la même image : body, avec ses marges, donne déjà à html ses 160px de haut. Le juge de CSS Battle donne 100 % au code officiel.

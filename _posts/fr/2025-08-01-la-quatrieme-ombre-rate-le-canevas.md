---
title: "La quatrième ombre rate le canevas : un Z brisé en 106 caractères"
ref: 2025-08-01
permalink: /fr/2025/08/01/la-quatrieme-ombre-rate-le-canevas/
description: "Comment deux boîtes invisibles et une seule liste de deux ombres dessinent les trois rectangles de la cible CSS Battle du 1er août 2025."
target: /assets/targets/2025-08-01.png
target_url: https://cssbattle.dev/play/7VPDufck7QT4Zjlh4CvT
colors: ["#b6ebe7", "#3a335a"]
player: selenit
chars: 106
score: 745.65
match: 100
code: |
  <style>*{margin:30%100;box-shadow:87q 108q,-87q -108q;color:3A335A;*{background:#B6EBE7;margin:-63%82%78 0
---

La cible du 1er août montre trois rectangles violet sombre sur un fond turquoise pâle : un large en haut à gauche, un étroit et haut au centre, et un large en bas à droite. Ensemble, ils ressemblent à un Z brisé. Ilya Streltsyn donne les deux mêmes ombres à html et à body. Cela fait quatre ombres. Trois d'entre elles sont les rectangles, et la quatrième tombe juste au-dessus du canevas.

La **Vue large** montre la quatrième ombre, et les **Couleurs pédagogiques** permettent de distinguer les ombres de html de celles de body.

{% include animations/2025-08-01.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                      /* html, et aussi body */
  margin: 30%100;        /* html : 200 × 60px, au centre */
  box-shadow:
    87q 108q,            /* 82,2px à droite, 102,05px en bas */
    -87q -108q;          /* pareil, dans l'autre sens */
  color: 3A335A;         /* la couleur des ombres */
  * {                    /* body */
    background: #B6EBE7; /* va au canevas */
    margin: -63%82%78 0  /* body : 36 × 108px */
```

## Comment ça marche

### 1. html est une boîte au centre

Le premier `*` vise tous les éléments, html compris. Pour les côtés, c'est simple : 400 − 2 × 100 = 200px de large.

Une marge en pourcentage est toujours une part de la largeur, même en haut et en bas. Pour html, c'est celle des 400px du canevas : 30 % font 120px. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la hauteur de la fenêtre moins ses marges : 300 − 2 × 120 = 60px.

html n'a pas de fond. La boîte est là, mais on ne la voit pas.

### 2. body est étroit et haut

Le second `*` est imbriqué dans le premier. Il vise les éléments qui sont dans un autre : body, mais pas html. (head et style sont visés aussi, mais ils ne sont pas affichés.) Sa marge remplace la première.

Cette fois, les pourcentages sont des parts des 200px de html :

- en haut : -63 % de 200 font -126px, body commence donc 126px au-dessus de html, à y = -6 ;
- à droite : 82 % de 200 font 164px, il reste donc 200 − 164 = 36px de large ;
- en bas : 78px ;
- à gauche : 0, body commence donc au même x que html.

En mode quirks, body remplit la hauteur de html moins ses propres marges : 60 + 126 − 78 = 108px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 100 à 300 | 120 à 180 | 200 × 60px |
| body | 100 à 136 | -6 à 102 | 36 × 108px |

### 3. Deux boîtes, deux ombres chacune

Une ombre sans flou est une copie de sa boîte, déplacée. `1q` est un quart de millimètre, soit 0,945px. `87q` font donc 82,2px et `108q` font 102,05px. Les deux ombres partent dans des sens opposés.

| | x | y | |
| --- | --- | --- | --- |
| html, `87q 108q` | 182,2 à 382,2 | 222,05 à 282,05 | en bas à droite |
| html, `-87q -108q` | 17,8 à 217,8 | 17,95 à 77,95 | en haut à gauche |
| body, `87q 108q` | 182,2 à 218,2 | 96,05 à 204,05 | au centre |
| body, `-87q -108q` | 17,8 à 53,8 | -108,05 à -0,05 | au-dessus du canevas |

La dernière s'arrête 0,05px au-dessus du canevas. Dans mon rendu, aucun pixel de la première ligne ne change de couleur.

Les quatre ombres ne se recouvrent jamais. Celle du centre traverse la boîte de html, mais cette boîte est transparente et peinte avant.

### 4. Les bords s'alignent

html et body commencent tous les deux à x = 100. La même ombre les amène tous les deux à x = 182,2 : le rectangle du centre et celui du bas ont donc le même bord gauche. Celui du haut finit à 217,8 et celui du centre à 218,2 : sur la cible, ces deux bords sont à x = 218.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| en haut à gauche | 18 à 218 | 18 à 78 | 200 × 60px |
| au centre | 182 à 218 | 96 à 204 | 36 × 108px |
| en bas à droite | 182 à 382 | 222 à 282 | 200 × 60px |

Il y a 18px entre deux rectangles, au-dessus et au-dessous de celui du centre.

### 5. Le fond quitte body

Quand html n'a pas de fond, celui de body est peint sur tout le canevas, et body lui-même reste transparent.

C'est important ici, parce que body se trouve en travers du rectangle du haut, de x = 100 à x = 136. Avec le fond déplacé dans le premier `*` (106 caractères aussi), html donne le sien au canevas et body garde le sien. body cache alors un morceau du rectangle, et 2 196 pixels changent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les ombres sont écrites une fois pour deux boîtes. Mais body a besoin de sa propre marge. Sans elle (87 caractères), body reçoit aussi `30%100`, sa taille est de 0 × 0, et le rectangle du centre disparaît. 4 033 pixels changent.
- La seconde ombre ne sert qu'à html. Sans elle (95 caractères), le rectangle du haut disparaît, et 12 261 pixels changent.
- Une ombre sans couleur prend celle du texte. Avec la couleur écrite dans les deux ombres, et plus de `color`, la même image prend 107 caractères.
- `color:3A335A` n'a pas de `#` : le mode quirks l'accepte à cet endroit. Avec le `#`, la même image prend 107 caractères. Le raccourci `background`, lui, ne l'accepte pas : sans son `#` (105 caractères), le canevas est blanc, et 92 773 pixels changent.
- Un pourcentage n'a pas besoin d'espace après lui. `30%100` prend un caractère de moins que `120 100`, `-63%82%` un de moins que `-126 82%`, et `82%78` un de moins que `164 78`. Chacune de ces valeurs donne la même image en 107 caractères. Avec un espace après les trois `%`, il en faut 109.
- `87q` prend un caractère de moins que `82px`, et `108q` un de moins que `102px`. Avec les quatre valeurs en `px`, le code prend 110 caractères.
- L'espace de `-87q -108q` doit rester. Sans lui (105 caractères), le navigateur ignore tout le `box-shadow`, et il ne reste aucun rectangle.
- La marge du bas arrête body à la bonne hauteur. Avec 0 à la place de 78 (105 caractères), body fait 186px de haut : le rectangle du centre touche celui du bas, la quatrième ombre descend dans le canevas, et 1 679 pixels changent.
- Les deux règles sont imbriquées. Écrites côte à côte, avec `* *{` pour la seconde, la même image prend 108 caractères.
- Les marges qui ne sont pas en pourcentage n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px` sur le 100 et sur le 78, la même image prend 110 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 116 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 328 pixels diffèrent de la cible. Ils sont tous sur les bords des trois rectangles : 82,2px et 102,05px ne tombent pas sur des pixels entiers, les bords sont donc un peu mélangés. Avec `82px` et `102px` à la place de `87q` et `108q`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur sans `#` sont ignorées, et 31 084 pixels changent. Ajouter `px` et le `#` ne suffit pas : html et body ne remplissent plus la hauteur, ils font tous les deux 0px de haut, et les trois rectangles disparaissent. Le juge de CSS Battle donne 100 % au code officiel.

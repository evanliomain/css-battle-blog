---
title: "Une boîte pleine, l'autre creuse : un T courbé en 131 caractères"
ref: 2024-11-18
permalink: /fr/2024/11/18/une-boite-pleine-l-autre-creuse/
description: "Comment la même ombre intérieure de 40px remplit html et fait de body un anneau, pour dessiner le T courbé de la cible CSS Battle du 18 novembre 2024."
target: /assets/targets/2024-11-18.png
target_url: https://cssbattle.dev/play/3lKAPxi77EBZdEFZURsc
colors: ["#2f5a76", "#f5bb60"]
player: gabriele19
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:63 180;box-shadow:inset 0 0 0 5ch#F5BB60,0 0 0 9in#2F5A76;*{margin:0-89;border-radius:50%;clip-path:inset(0 52q 1in
---

La cible du 18 novembre montre un T jaune orangé sur un fond bleu pétrole. Son pied est droit. Sa barre descend en courbe des deux côtés, comme la tête d'une pioche, et ses deux bouts sont coupés net. Gabriele donne les deux mêmes ombres à html et à body. L'ombre intérieure fait 40px d'épaisseur. html ne fait que 40px de large, il est donc plein : c'est le pied. body est une ellipse, bien plus large, il reste donc creux : le haut de cet anneau est la barre.

Les **Couleurs pédagogiques** permettent de distinguer les quatre ombres. Dans les vraies couleurs, la plupart de leurs bords sont invisibles.

{% include animations/2024-11-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html, puis body */
  margin: 63 180;                /* html : 40 × 174px */
  box-shadow:
    inset 0 0 0 5ch#F5BB60,      /* jaune, 40px vers l'intérieur */
    0 0 0 9in#2F5A76;            /* bleu, 864px vers l'extérieur */
  * {                            /* body */
    margin: 0-89;                /* 218 × 174px, plus large que html */
    border-radius: 50%;          /* une ellipse */
    clip-path: inset(0 52q 1in   /* coupe les côtés, puis le bas */
```

## Comment ça marche

### 1. Deux boîtes de la même hauteur

Le premier `*` vise tous les éléments, en commençant par html. Le `*` imbriqué ne vise que les éléments placés dans un autre. head et style ne sont pas affichés, il est donc là pour body.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité y est en pixels. html remplit la hauteur de la fenêtre moins ses marges, et body fait de même dans html :

- html : 400 − 2 × 180 = 40px de large, 300 − 2 × 63 = 174px de haut ;
- body : 40 + 2 × 89 = 218px de large, et toujours 174px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 180 à 220 | 63 à 237 | 40 × 174px |
| body | 91 à 309 | 63 à 237 | 218 × 174px |

Aucune des deux boîtes n'a de fond ni de bordure. Tout ce qu'on voit est une ombre.

### 2. html est plein

Les deux ombres n'ont ni décalage ni flou, seulement un étalement. La première est `inset` : elle part des bords et avance vers l'intérieur, sur `5ch`. `1ch` est la largeur d'un 0, soit 8px dans mon Chrome, donc `5ch` fait 40px.

html fait 40px de large. L'ombre arrive de la gauche et de la droite, et 20px de chaque côté suffiraient déjà. html est donc entièrement jaune. C'est le pied.

La seconde ombre va vers l'extérieur, sur 9 × 96 = 864px. Elle couvre le reste du canevas. C'est le fond bleu.

### 3. body est creux

`border-radius:50%` prend la moitié de la largeur et la moitié de la hauteur. body devient une ellipse, avec des rayons de 109px et 87px.

Les mêmes 40px ne suffisent pas à la remplir. Une ellipse plus petite reste vide au milieu :

- 218 − 2 × 40 = 138px de large ;
- 174 − 2 × 40 = 94px de haut.

L'ombre intérieure de body est donc un anneau. html se voit à travers son trou.

L'ombre extérieure de body suit l'ellipse, elle aussi. Elle peint en bleu tout ce qui l'entoure.

### 4. La découpe garde le haut de l'anneau

`clip-path` coupe body avec ses deux ombres. `inset(0 52q 1in` donne trois valeurs : le haut, les côtés, le bas. La quatrième, pour le côté gauche, est égale à la deuxième.

- `52q` fait 49,13px. La barre va de x = 140,13 à x = 259,87.
- `1in` fait 96px. body s'arrête à y = 141.

À cette hauteur, entre les deux côtés coupés, il ne reste que le trou de l'anneau. La coupe du bas ne se voit donc pas. Avec `64px` ou `110px` à la place, aucun pixel ne change dans mon rendu.

Sous y = 141, il ne reste rien de body. Le pied et le fond de html sont de nouveau visibles.

### 5. Deux coins à cacher

html a des coins carrés, et son bord du haut est à y = 63. L'ellipse ne touche cette ligne qu'au milieu. À x = 180, son sommet est déjà à y = 64,48. Les deux coins de html dépasseraient au-dessus de la barre.

L'ombre bleue de body est justement là, autour de l'ellipse, et elle est peinte par-dessus html. Elle couvre les deux coins. La courbe va d'un bout à l'autre de la barre sans marche.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| pied | 180 à 220 | descend jusqu'à 237 |
| barre, bord du haut | 140 à 260 | 63 au milieu, 77 aux bouts |
| barre, bord du bas | 140 à 260 | 105 contre le pied, 125 aux bouts |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les deux ombres sont écrites une seule fois, pour deux boîtes. Si body n'a que l'ombre intérieure, réécrite dans sa propre règle, le code prend 165 caractères. Les deux coins du pied dépassent, et 119 pixels changent : 48 en haut du pied, et 71 autres d'un seul niveau de couleur.
- Le fond est une ombre, parce que body a besoin de cette ombre aussi. Avec `&{background:#2F5A76}` pour html et seulement l'ombre intérieure dans `*` (135 caractères), 119 pixels changent aussi, avec les mêmes coins. Avec `background:#2F5A76` dans `*` (133 caractères), le trou de l'anneau n'est plus vide : il cache une partie du pied, et 1 610 pixels changent.
- Les 40px de l'ombre intérieure servent à body. Avec `20px` (132 caractères), le pied est le même, mais la barre est moins épaisse, et 1 902 pixels changent.
- `50%` suit la largeur et la hauteur de la boîte. Avec `9in` (131 caractères aussi), les quatre coins ont le même rayon dans les deux sens, 87px. Le bord du haut est plat au milieu, et 921 pixels changent. Sans rayon (113 caractères), c'est un T à la barre droite, et 1 503 pixels changent.
- Sans `1in` (127 caractères), le bas de l'anneau revient au pied du T, et 3 667 pixels changent. Sans le clip-path (105 caractères), l'anneau est entier, et 13 495 pixels changent.
- Trois valeurs suffisent dans `inset`. Avec la quatrième, `inset(0 52q 1in 52q`, la même image prend 135 caractères.
- `5ch` prend un caractère de moins que `40px`, et `1in` un de moins que `96px`. Chacune de ces deux valeurs donne la même image en 132 caractères.
- `52q` prend un caractère de moins que `49px`, pour 0,13px de plus. Avec `49px` (132 caractères), 128 pixels changent.
- `9in` est une grande longueur en trois caractères. L'ombre doit couvrir 180px de chaque côté. Avec `180px`, la même image prend 133 caractères. `1in` est aussi court, mais ne fait que 96px : 50 400 pixels changent.
- Pas d'espace avant le signe moins de `0-89`, ni avant les deux `#`. Avec ces trois espaces, la même image prend 134 caractères.
- Les deux `#` restent : le mode quirks n'accepte pas une couleur sans `#` dans `box-shadow`. Avec un espace à la place de chaque `#` (131 caractères aussi), les deux ombres sont ignorées, et la page est blanche.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 137 caractères.
- Les règles sont imbriquées. Avec `}*>*{` pour body, la même image prend 133 caractères. Avec `}body{`, elle en prend 134.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 142 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 384 pixels diffèrent de la cible, dont 54 d'un seul niveau de couleur. Les 330 autres sont tous le long des deux courbes ou des deux côtés coupés de la barre, à moins de 1px. Le bas de la barre descend un peu plus bas que sur la cible : dans sa première colonne de pixels, la courbe s'arrête à y = 126,2, et la cible à 125. Le pied est identique sous la barre. Avec `49px` à la place de `52q`, 264 pixels diffèrent.

`5ch` dépend de la police. Avec `font-family:arial` dans `*`, il fait 44,49px dans mon Chrome. La barre s'épaissit, et 568 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées. html est une bande de 8px en haut du canevas, toute jaune, le reste est bleu, et 13 734 pixels changent. Ajouter `px` ne suffit pas : html et body n'ont plus aucune hauteur, le canevas est entièrement bleu, et 10 534 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

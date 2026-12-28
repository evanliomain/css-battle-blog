---
title: "Une ombre se glisse entre deux points : un 8 entaillé en 116 caractères"
ref: 2024-10-12
permalink: /fr/2024/10/12/une-ombre-se-glisse-entre-deux-points/
description: "Comment une seule règle pour html et body, avec deux contours en pointillés géants et une ombre de la couleur du fond, dessine le 8 entaillé de la cible CSS Battle du 12 octobre 2024."
target: /assets/targets/2024-10-12.png
target_url: https://cssbattle.dev/play/9ZiNUY8h2Ceg3704ejep
colors: ["#3f4869", "#61a74e"]
player: selenit
chars: 116
score: 732.41
match: 100
code: |
  <style>*{outline:dotted 35vw#61A74E;background:#3F4869;box-shadow:-50vw -40vw#3F4869;translate:0 185q;*{margin:-85 0
---

La cible du 12 octobre montre un 8 vert entaillé, sur un fond bleu ardoise. Deux disques de même taille se chevauchent, l'un au-dessus de l'autre. Il manque le quart bas gauche du disque du haut, jusqu'au sommet du disque du bas. Ilya Streltsyn le dessine avec html et body seulement, et leur donne la même règle. Chacun a un énorme contour en pointillés, et un seul point de chaque contour est dans le canevas. L'ombre de body, de la couleur du fond, passe sur le premier point et sous le second.

La **Vue large** montre les quatorze autres points, et les **Couleurs pédagogiques** ce que l'ombre recouvre.

{% include animations/2024-10-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  outline: dotted 35vw#61A74E;   /* 140px : huit points énormes */
  background: #3F4869;           /* le canevas */
  box-shadow:
    -50vw -40vw#3F4869;          /* 200px à gauche, 160px plus haut */
  translate: 0 185q;             /* 174,8px vers le bas */
  * {                            /* body */
    margin: -85 0                /* remonte de 85px */
```

## Comment ça marche

### 1. Deux boîtes, une règle

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body dedans. Le premier `*` vise les deux. Le `*` imbriqué vise ce qui est à l'intérieur d'un autre élément, donc body mais pas html.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels. html remplit la hauteur de la fenêtre, et body remplit html, moins ses propres marges. Une marge négative agrandit body : 300 + 2 × 85 = 470px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 174,8 à 474,8 | 400 × 300px |
| body | 0 à 400 | 264,6 à 734,6 | 400 × 470px |

### 2. Des points de 140px

`35vw` fait 35 % des 400px du canevas : 140px. Le contour est peint autour de la boîte, et ses points sont aussi larges qu'il est épais.

Chrome met un point à chaque coin et un au milieu de chaque côté. Cela fait huit points pour html, et huit pour body. Sur le côté du haut, leurs centres sont à x = -70, x = 200 et x = 470. Les deux points des coins s'arrêtent juste au bord du canevas. Seul celui du milieu tombe dedans, de x = 130 à x = 270.

### 3. Le même déplacement, compté deux fois

Sans déplacement, html remplit le canevas, et son contour est tout autour, dehors.

- html descend de `185q`. Un `q` est un quart de millimètre, cela fait donc 174,8px. Le point du milieu de son côté du haut va de y = 34,8 à y = 174,8. C'est le disque du haut.
- body est dans html, il descend donc avec lui. Il a le même `translate`, il descend donc encore de 174,8px. C'est trop : les deux disques ne se toucheraient même pas.
- La marge de -85px remonte body : 174,8 − 85 = 89,8px. Le point de body est 89,8px sous celui de html. C'est le disque du bas, de y = 124,6 à y = 264,6.

Les autres points des deux contours sont tous hors du canevas : à gauche, à droite ou en dessous.

### 4. L'ombre se glisse entre les deux

L'ombre de body est une copie de sa boîte, 400 × 470px. `-50vw` la déplace de la moitié de la largeur du canevas, son bord droit est donc à x = 200. `-40vw` la remonte de 160px, son bord haut est donc à y = 264,6 − 160 = 104,6. Son coin est presque au centre du disque du haut.

Elle a la couleur du fond, et elle efface ce qu'elle recouvre. Dans mon rendu, elle est peinte par-dessus le point de html, mais sous le point de body :

- le disque du haut perd son quart bas gauche ;
- le disque du bas reste entier.

`translate` joue un rôle dans cet ordre. Dans une copie de test, j'ai mis les deux boîtes à la même place avec des marges seulement, et un body de 200px de haut. L'ombre passe alors aussi sous le point de html, et le disque du haut reste entier. Avec `scale:1` en plus sur body, une transformation qui ne déplace rien, la coupe revient.

### 5. Ce qui ne se voit pas

La règle est partagée, html a donc aussi une ombre. Elle commence à y = 14,8 et s'arrête à x = 200, juste derrière le disque du haut. Mais elle est sous le contour de html lui-même, elle n'efface donc rien. body a aussi un fond. Il commence à y = 264,6, là où le disque du bas finit.

Si je retire cette ombre, ou ce fond, aucun pixel ne bouge de plus de 1 niveau sur 255.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disque du haut | 130 à 270 | 35 à 175 |
| disque du bas | 130 à 270 | 125 à 265 |
| coupe | à gauche de 200 | sous 105 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Pour les autres variantes, je compte un pixel comme changé quand l'un de ses canaux bouge de plus de 8.

- Une seule règle dessine les deux disques. body n'a besoin que d'une marge.
- Le contour est en dehors de la boîte, et ne prend pas de place. Avec `border` (115 caractères), les points entrent dans les boîtes, et 47 699 pixels changent.
- `dotted` donne les formes rondes. Avec `solid` (115 caractères), 63 815 pixels changent.
- Sans le `translate` (99 caractères), tous les points sont hors du canevas. Il ne reste plus de vert, et 25 279 pixels changent.
- 185 est le nombre entier de `q` le plus proche de 175px. `175px` prend 117 caractères, et déplace les formes de 0,2px à 0,4px : 497 pixels changent. Avec `184q` ou `186q` (116 caractères chacun), 1 259 et 1 263 pixels changent.
- Sans l'ombre (86 caractères), le 8 n'a pas d'entaille, et 2 077 pixels changent.
- L'espace de `-50vw -40vw` est nécessaire. Sans lui (115 caractères), Chrome ignore toute l'ombre, et les mêmes 2 077 pixels changent.
- Avec `margin:0` sur body (112 caractères), le disque du bas est 85px trop bas et dépasse du canevas. 15 967 pixels changent.
- Le `0` de `margin:-85 0` garde un body de 400px de large. Avec `margin:-85` (114 caractères), body fait 570px de large, et son côté du haut n'a plus de point au milieu. 44 305 pixels changent.
- Avec la même marge sur html aussi, sans la règle imbriquée (114 caractères), tout remonte de 85px, et 18 580 pixels changent.
- Les deux règles sont imbriquées. Côte à côte, avec `* *{` ou `&>*{` pour body, la même image prend 118 caractères.
- `35vw`, `-50vw` et `-40vw` prennent un caractère de moins que `140px`, `-200px` et `-160px`. Chacune de ces trois valeurs donne la même image en 117 caractères.
- La marge n'a pas d'unité. Avec `-85px`, la même image prend 118 caractères.
- Pas d'espace avant un `#`. Avec un espace, la même image prend 117 caractères, pour le contour comme pour l'ombre.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 126 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées près des bords. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 132 pixels diffèrent alors de la cible. Ils sont tous sur les bords ronds des deux disques, à moins de 0,6px de la courbe.

La page est plus haute que le canevas, elle défile donc. Mes rendus cachent la barre de défilement. Avec une barre visible, de 15px de large dans mon Chrome, html ne fait plus que 385px de large. Les disques et la coupe ne se décalent plus d'autant, et 8 616 pixels changent, barre comprise.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, html ne fait que 8px de haut, et 13 859 pixels changent. Ajouter `px` ne suffit pas : html et body font alors 0px de haut. Leurs points du bas entrent dans le canevas, l'ombre n'a pas de hauteur non plus et ne coupe rien, et 8 404 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

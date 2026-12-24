---
title: "65 lignes pour bouger de 30px : un disque coupé en 84 caractères"
ref: 2025-07-07
permalink: /fr/2025/07/07/65-lignes-pour-bouger-de-30px/
description: "Comment un seul dégradé répété, décalé de 65lh et 90vh, dessine le disque vert coupé et ses marges dans la cible CSS Battle du 7 juillet 2025."
target: /assets/targets/2025-07-07.png
target_url: https://cssbattle.dev/play/OUbgAQQpf5Yj5uNzu4lB
colors: ["#48bf7d", "#32295a"]
player: selenit
chars: 84
score: 779.62
match: 100
code: |
  <style>&{background:radial-gradient(at 70%297q,#48BF7D 63.1%,#32295A 63.2%)65lh 90vh
---

La cible du 7 juillet montre un grand disque vert sur un fond violet sombre. Il touche le haut et la gauche du canevas, et il est coupé net à droite et en bas, 30px avant les bords. Ilya Streltsyn dessine tout avec un seul dégradé sur html. Ce dégradé est décalé, et il se répète : le bord de son carreau coupe le disque, et ses copies remplissent les deux marges violettes.

La **Vue large** montre les copies autour du canevas, et les **Couleurs pédagogiques** permettent de les distinguer.

{% include animations/2025-07-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                               /* html */
  background:
    radial-gradient(              /* pas de taille : jusqu'au coin le plus loin */
      at 70% 297q,                /* centre : 280px ; 280,6px */
      #48BF7D 63.1%,              /* vert jusqu'à 250px */
      #32295A 63.2%               /* violet 0,4px plus loin, puis partout */
    )
    65lh 90vh                     /* position : 1 170px ; 270px dans mon Chrome */
```

## Comment ça marche

### 1. Un carreau grand comme le canevas

En dehors de toute autre règle, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la fenêtre : je mesure 400 × 300px. Un dégradé sans taille propre prend la taille de cette boîte. Un carreau du fond fait donc 400 × 300px, comme le canevas.

Le fond de html est peint sur tout le canevas, et il se répète de tous les côtés.

### 2. Une ellipse qui est presque un cercle

Le centre est à 70 % de la largeur, soit 280px, et à `297q` du haut. 1q est un quart de millimètre, environ 0,945px : 297q font donc 280,625px.

Le code ne donne ni forme ni taille. Par défaut, c'est alors une ellipse qui passe par le coin le plus loin. Ici, c'est le coin en haut à gauche, à 280px dans un sens et à 280,625px dans l'autre. L'ellipse garde ces proportions, et chaque rayon est multiplié par √2 :

| | horizontal | vertical |
| --- | --- | --- |
| du centre aux bords les plus loin | 280px | 280,625px |
| rayon de l'ellipse (100 %) | 395,98px | 396,86px |
| fin du vert (63,1 %) | 249,86px | 250,42px |
| début du violet (63,2 %) | 250,26px | 250,82px |

Les deux distances sont presque les mêmes, l'ellipse est donc presque un cercle, de 250px de rayon.

### 3. Un bord doux, large de 0,4px

Entre 63,1 % et 63,2 %, le vert devient violet. 0,1 % de 396px font 0,4px, moins d'un pixel. Un pixel ne prend une couleur mélangée que si son centre tombe dans cette bande étroite. Dans mon rendu, c'est le cas de 208 pixels. Avec les deux arrêts à 63,2 %, il ne reste aucun pixel mélangé, et le bord est en escalier. Le bord de la cible est lissé lui aussi : 245 de ses pixels ont une couleur mélangée.

### 4. 1 170px vers la droite, c'est 30px vers la gauche

`65lh 90vh` est la position du carreau. `1lh` est la hauteur de ligne de html, 18px dans mon Chrome : 65lh font donc 1 170px. `90vh` fait 90 % des 300px de hauteur : 270px.

Le premier carreau se retrouve loin du canevas. Mais le fond se répète tous les 400px en largeur et tous les 300px en hauteur. Ce qui compte, c'est l'endroit où tombent les copies :

- 1 170 − 3 × 400 = -30px ;
- 270 − 300 = -30px.

Une copie commence donc 30px à gauche du canevas et 30px au-dessus. Son centre est en (250 ; 250,6). Avec un rayon de 250px, le disque touche le bord gauche et le bord du haut.

### 5. Quatre carreaux, un seul disque visible

Cette copie s'arrête à x = 370 et y = 270. C'est là que le disque est coupé. Trois autres copies remplissent le reste du canevas :

| copie | x | y | taille visible |
| --- | --- | --- | --- |
| celle du disque | 0 à 370 | 0 à 270 | 370 × 270px |
| à droite | 370 à 400 | 0 à 270 | 30 × 270px |
| en bas | 0 à 370 | 270 à 300 | 370 × 30px |
| dans le coin | 370 à 400 | 270 à 300 | 30 × 30px |

Dans chaque carreau, le disque commence à 30px du bord gauche et à 30px du haut. Le disque de la copie de droite commence à x = 400, et celui de la copie du bas à y = 300. Les deux sont juste hors du canevas. Dans les deux marges, mon rendu n'a que des pixels violets.

Sur la cible, je mesure les mêmes coupes : le vert s'arrête à x = 370 à droite et à y = 270 en bas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `65lh` prend un caractère de moins que `370px`, et `90vh` un de moins que `270px`. Chacune de ces deux valeurs donne la même image en 85 caractères.
- La façon directe d'écrire le décalage est `-30px -30px`. Elle donne la même image en 86 caractères.
- Sans la position (75 caractères), le disque est 30px trop à droite et 30px trop bas, et il va jusqu'aux bords du canevas. 35 396 pixels changent.
- Avec `65lh` seul (79 caractères), la position verticale est centrée. Le carreau est aussi haut que html, il ne bouge donc ni vers le haut ni vers le bas, et 22 405 pixels changent.
- La répétition fait les marges sans rien écrire. Avec `-30px -30px no-repeat` (96 caractères), elles sont blanches : 20 100 pixels.
- La forme reste celle par défaut. Avec `circle at` (91 caractères), 306 pixels changent : 297 sur le bord du disque, et 9 dans la dernière colonne du canevas, où le disque de la copie de droite commence à se voir.
- `297q` prend un caractère de moins que `281px`. Avec `281px` (85 caractères), 242 pixels changent.
- `70%` peut toucher la valeur suivante. Avec un espace après, la même image prend 85 caractères. `280px` a besoin de cet espace, et la même image prend alors 87 caractères.
- La position tient dans le raccourci `background`. Avec `background-position` écrit à part, la même image prend 105 caractères.
- `&` désigne html en un caractère. Avec `html`, la même image prend 87 caractères. Avec `*` (84 caractères aussi), body peint lui aussi le dégradé, à l'intérieur de ses marges de 8px, et 27 840 pixels changent.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 93 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 400 pixels diffèrent de la cible. Ils sont tous sur le bord courbe du disque, à moins de 1px de la courbe. Les deux coupes droites et les marges sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, html ne remplit plus la fenêtre : il ne fait que 8px de haut, et le carreau aussi. Le canevas devient tout violet, et 85 364 pixels changent. Avec `html{height:300px}` en plus, on retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

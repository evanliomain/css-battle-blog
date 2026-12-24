---
title: "192px de plus, 192px de moins : un demi-anneau sur un bloc en 146 caractères"
ref: 2025-11-24
permalink: /fr/2025/11/24/192px-de-plus-192px-de-moins/
description: "Comment une seule liste de trois ombres, partagée par html et body, dessine le demi-anneau, le bloc et la ligne de la cible CSS Battle du 24 novembre 2025."
target: /assets/targets/2025-11-24.png
target_url: https://cssbattle.dev/play/R8uThgnajcfrqebremgi
colors: ["#d95362", "#fff9c0"]
player: h_blierzt
chars: 146
score: 699.48
match: 100
code: |
  <stylE>*{background:#D95362;color:FFF9C0;margin:120-192-800;box-shadow:inset 0 0 0 5vw,0-68vw 0-2in,0-5lh#D95362}&{margin:80 170;border-radius:1in
---

La cible du 24 novembre montre une ligne jaune pâle qui traverse un fond rose rouge, vers le bas. Un bloc du même jaune est posé dessus. Un peu plus haut, il y a un demi-anneau, aussi large que le bloc. H_Bliertz donne les trois mêmes ombres à html et à body. html fait le demi-anneau, body fait tout le reste. body dépasse de html de 192px de chaque côté, et son ombre perd ces mêmes 192px : c'est le bloc.

Les **Couleurs pédagogiques** permettent de distinguer les ombres, et la **Vue large** montre body dépasser du canevas.

{% include animations/2025-11-24.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  background: #D95362;          /* le canevas, et la couleur qui cache */
  color: FFF9C0;                /* la couleur des deux premières ombres */
  margin: 120 -192 -800;        /* body : 444 × 820px */
  box-shadow:
    inset 0 0 0 5vw,            /* un cadre de 20px : le demi-anneau, la ligne */
    0 -68vw 0 -2in,             /* monte de 272px, perd 192px par côté : le bloc */
    0 -5lh #D95362              /* monte de 90px : cache la moitié de l'anneau */
}
& {                             /* html */
  margin: 80 170;               /* 60px de large */
  border-radius: 1in            /* réduit à 30px */
```

## Comment ça marche

### 1. Deux boîtes, deux marges

Il n'y a pas d'autre balise que `<stylE>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes.

`*` vise les deux. En dehors de toute autre règle, `&` vise html. Les deux sélecteurs ont le même poids, zéro, c'est donc le dernier qui gagne : html prend `margin:80 170`, et body garde la marge de `*`.

`120-192-800` se lit comme trois valeurs : 120px en haut, -192px sur les côtés, -800px en bas. La page n'a pas de doctype, elle est donc en mode quirks, où les marges se passent d'unité. Dans mon Chrome, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 170 à 230 | 80 à 340 | 60 × 260px |
| body | -22 à 422 | 200 à 1020 | 444 × 820px |

Pour les largeurs, 400 − 2 × 170 = 60px, puis 60 + 2 × 192 = 444px. body est plus large que le canevas et descend loin en dessous.

### 2. La première ombre : un anneau et une ligne

`inset 0 0 0 5vw` n'a ni décalage ni flou, seulement une étendue de 20px. Cette ombre est peinte à l'intérieur de la boîte, le long des bords : c'est un cadre. Elle n'a pas de couleur à elle, elle prend donc celle de `color`.

- Sur html, `1in` fait 96px. Deux coins de cette taille ne tiennent pas dans 60px de large, le navigateur réduit donc le rayon à 30px. Le haut du cadre devient un demi-anneau, avec un rayon extérieur de 30px et un rayon intérieur de 30 − 20 = 10px.
- Sur body, le côté gauche, le côté droit et le bas du cadre sont hors du canevas. Il ne reste que le bord du haut : une ligne de 20px, de y = 200 à y = 220.

body est peint après html, avec un fond opaque. Il cache les deux côtés du cadre de html sous la ligne. Avec un body transparent, ces 3 200 pixels deviennent jaunes.

### 3. La troisième ombre : une bande qui cache

`0-5lh#D95362` est une copie de la boîte, remontée de cinq hauteurs de ligne. Dans mon Chrome, une ligne fait 18px de haut, cela donne donc 90px. Elle a la couleur du fond.

Sur body, cette bande couvre toute la largeur, de y = 200 − 90 = 110 à y = 200. Elle coupe l'anneau de html à y = 110, juste là où le demi-cercle se termine. Sans cette ombre, 400 pixels jaunes apparaissent entre y = 110 et y = 120 : les deux côtés du cadre.

### 4. La deuxième ombre : le bloc

`0-68vw 0-2in` monte de 68 × 4 = 272px. Son étendue est négative : -2in fait -192px, de chaque côté.

- Largeur : 444 − 2 × 192 = 60px. La marge de body a ajouté 192px de chaque côté, l'étendue les retire. L'ombre est aussi large que html, et juste en dessous.
- Haut : 200 + 192 − 272 = 120.
- Bas : 1020 − 192 − 272 = 556. Mais une ombre extérieure n'est jamais peinte à l'intérieur de sa propre boîte, le bloc s'arrête donc à y = 200, là où la ligne commence.

Dans une liste d'ombres, la première est au-dessus. Le bloc vient avant la bande, il est donc peint par-dessus. La bande ne se voit qu'entre y = 110 et y = 120 : c'est l'espace sous le demi-anneau.

### 5. Les mêmes ombres sur html

html reçoit aussi toute la liste, mais rien de plus ne se voit. Sa deuxième ombre ferait 60 − 2 × 192 = -324px de large, il n'y en a donc pas. La troisième dépasse en haut de html, jusqu'à y = -10, dans la couleur du fond.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| demi-anneau | 170 à 230 | 80 à 110 | 60 × 30px, 20px d'épaisseur |
| bloc | 170 à 230 | 120 à 200 | 60 × 80px |
| ligne | 0 à 400 | 200 à 220 | 400 × 20px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres pour deux boîtes. Avec la première ombre seule, réécrite dans la règle de html, le code prend 173 caractères. Dans cette version, 81 pixels changent, d'un seul niveau de couleur.
- `&` vient après `*`, html n'a donc pas besoin d'un sélecteur plus fort. Avec `html`, la même image prend 149 caractères. Avec la règle de body imbriquée dans celle de html, il faut un `border-radius:0` sur body, et la même image prend 162 caractères.
- L'ordre des ombres compte. Avec la bande avant le bloc (146 caractères aussi), la bande cache le bloc, et 4 800 pixels changent.
- Le jaune est écrit une seule fois, dans `color`. Sans `color` et avec `#FFF9C0` dans les deux ombres, la même image prend 147 caractères.
- Le mode quirks accepte aussi `color:FFF9C0` sans son `#`. Avec le `#`, la même image prend 147 caractères.
- `-800` rend body assez long. Sans cette valeur (142 caractères), body fait 0px de haut, et la ligne, le bloc et la bande disparaissent : 9 230 pixels changent. À partir de `-444`, l'image est la même. Avec `-443`, le bloc s'arrête 1px au-dessus de la ligne, et 60 pixels changent.
- Les unités sont choisies pour leur longueur : `5vw`, `68vw`, `2in`, `5lh` et `1in`. Avec `20px`, `272px`, `192px`, `90px` et `30px`, la même image prend 152 caractères.
- Les marges n'ont pas d'unité. Avec `px`, on ne peut plus coller `120px-192px-800px`, deux espaces reviennent, et la même image prend 158 caractères.
- Pas d'espace avant un signe moins, ni avant le `#`. Avec les six espaces, la même image prend 152 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 155 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées presque partout. Pour comparer, je range chaque pixel avec la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 28 pixels diffèrent alors de la cible. Ils sont tous sur les deux courbes du demi-anneau, à moins de 0,4px de la courbe. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la valeur de `color` sont ignorées, et 17 342 pixels changent. Ajouter `px` aux marges ne suffit pas : html et body font 0px de haut, et 14 170 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

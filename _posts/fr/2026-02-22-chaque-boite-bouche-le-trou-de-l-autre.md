---
title: "Chaque boîte bouche le trou de l'autre : une robe à col en V en 121 caractères"
ref: 2026-02-22
permalink: /fr/2026/02/22/chaque-boite-bouche-le-trou-de-l-autre/
description: "Comment une seule ombre interne, posée sur html et retournée sur body, dessine une robe sombre à col en V : la cible CSS Battle du 22 février 2026."
target: /assets/targets/2026-02-22.png
target_url: https://cssbattle.dev/play/6NrSWJ0sN3E4OGFcbeun
colors: ["#11092d", "#b5bd49"]
player: emohdaziz
chars: 121
score: 726.24
match: 100
code: |
  <style>*{scale:.5.666;border-radius:99%0 0;box-shadow:inset 7lh 69Q 0 90Q#11092d;*{background:#b5bd49;scale:-1 1;margin:0
---

La cible du 22 février montre une forme sombre, presque noire, sur du vert olive. On dirait une robe : un col en V, deux manches carrées, une petite encoche sous chaque manche, et une jupe qui s'élargit vers le bas. Mohamed Ali dessine un quart d'ellipse percé d'un trou, sur html. body est le même dessin dans un miroir, par-dessus. Chaque boîte bouche presque tout le trou de l'autre.

Avec les **Couleurs pédagogiques**, l'ombre de html est orange et celle de body est bleue.

{% include animations/2026-02-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  scale: .5 .666;            /* html : 200 × 199,8px, centré */
  border-radius: 99% 0 0;    /* seulement le coin en haut à gauche */
  box-shadow: inset          /* sombre à l'intérieur, avec un trou */
    7lh 69Q                  /* le trou va à droite et en bas */
    0                        /* pas de flou */
    90Q                      /* le trou rétrécit de chaque côté */
    #11092d;
  * {                        /* body */
    background: #b5bd49;     /* part sur tout le canevas */
    scale: -1 1;             /* un miroir, et pas de deuxième réduction */
    margin: 0                /* la même boîte que html */
```

## Comment ça marche

### 1. Une règle pour deux boîtes

Le premier `*` vise html et body. Le second, imbriqué dedans, ne vise que ce qui est à l'intérieur d'un autre élément : il vise donc body, mais pas html. Les deux visent aussi head et style, mais ils ne sont pas affichés.

Les pages de CSS Battle n'ont pas de doctype. Elles sont donc en mode quirks, et html et body remplissent la hauteur de la page. Avec `margin:0`, body a exactement la même boîte que html : 400 × 300px.

### 2. Le vert part sur le canevas

html n'a pas de fond. Dans ce cas, le fond de body est peint sur tout le canevas, et pas dans la boîte de body. body reste donc transparent, et ça compte pour la suite : on voit html à travers son trou.

### 3. Moitié moins large, un tiers moins haut

`.5.666`, ce sont deux nombres. Un nombre ne peut avoir qu'un seul point, donc le second point commence un nouveau nombre : .5 en largeur et .666 en hauteur.

html est dessiné autour de son centre, en 400 × 0,5 = 200px sur 300 × 0,666 = 199,8px. Il va de (100 ; 50,1) à (300 ; 249,9), le cadre autour de la robe. body est dans html, donc il reçoit la même réduction.

### 4. Un quart d'ellipse

`99%0 0` a trois valeurs : le coin en haut à gauche, puis ceux en haut à droite et en bas à gauche, puis celui en bas à droite. Seul le coin en haut à gauche est rond.

Un pourcentage se calcule sur la largeur pour le rayon horizontal, et sur la hauteur pour le rayon vertical. Ça donne 396 × 297px. Le coin prend presque toute la boîte, et il reste un quart d'ellipse. Sur le canevas, ses rayons font 198 × 197,8px : on dirait un quart de cercle.

### 5. Une ombre interne avec un trou

Une ombre interne remplit la boîte, sauf un trou. Au départ, le trou a la forme de la boîte. Voici ses mesures, avant la réduction :

- `7lh 69Q` le déplace. La hauteur de ligne est de 18px dans mon Chrome, donc `7lh` vaut 126px vers la droite. `69Q` vaut 65,2px vers le bas.
- `90Q` est l'étalement. Il enlève 85px de chaque côté, et il reste 230 × 130px.
- Le trou commence à 126 + 85 = 211px de la gauche et à 65,2 + 85 = 150,2px du haut, à peu près au milieu de la boîte dans les deux sens.
- À droite, il dépasse de la boîte, qui le coupe. En bas, il s'arrête 19,8px avant le bord, et il y reste une bande sombre.

Le coin rond du trou perd 85px lui aussi, et passe à 311 × 212px. C'est plus grand que le trou lui-même. Les encoches de la cible correspondent à un coin réduit à la hauteur du trou : 190,6 × 130px, soit 95 × 87px sur le canevas. C'est celui de l'animation.

### 6. Le miroir

Sur body, `scale:-1 1` remplace l'échelle de la première règle. `-1` retourne body de gauche à droite, et `1` garde sa hauteur. Avec l'échelle de html, body se retrouve à -0,5 en largeur et 0,666 en hauteur : la même boîte sur le canevas, avec le coin rond en haut à droite et le trou en bas à gauche.

### 7. Deux trous, deux encoches

- En haut, les deux arcs se croisent en x = 200, y = 76. C'est le col en V.
- Chaque manche carrée vient d'un coin non arrondi d'une des boîtes.
- Le trou de html est à droite. body en couvre la plus grande partie.
- Le trou de body est à gauche. body n'y a pas de fond, donc on voit l'ombre de html à travers.
- Il reste la petite partie de chaque trou qui dépasse de l'arc de l'autre boîte. Ce sont les deux encoches. Plus bas, les mêmes arcs dessinent les côtés de la jupe.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- L'ombre et le coin rond sont écrits une fois, pour deux boîtes. Pour dessiner body sans miroir, il faut les réécrire avec `scale:1;border-radius:0 99%0 0;box-shadow:inset -7lh 69Q 0 90Q#11092d`. L'image est la même, en 180 caractères.
- `scale:-1 1` sert à deux choses. Sans lui (110 caractères), body n'a pas de miroir et il est réduit deux fois : 9 760 pixels changent.
- `scale:-1` a 2 caractères de moins, mais il retourne aussi body de haut en bas, et 9 784 pixels changent.
- `.5.666` n'a pas besoin d'espace. Avec `.5 .666`, on passe à 122 caractères.
- La troisième décimale de `.666` compte. Avec `.67` (120 caractères), la boîte fait 201px de haut, et 581 pixels changent.
- Le fond doit être sur body seulement. Dans la première règle, il demande les mêmes 121 caractères, mais html donne son vert au canevas, et body peint le sien. Son trou cache alors l'ombre de html, et 3 651 pixels changent.
- `margin:0` ne peut pas partir. Sans lui (112 caractères), body garde ses marges de 8px par défaut, sa boîte est plus petite que celle de html, et 1 325 pixels changent.
- Avec `99%0`, deux valeurs seulement (119 caractères), le coin en bas à droite est rond aussi, et 4 271 pixels changent.
- `99%` a un caractère de moins que `100%`. Avec `100%0 0`, 507 pixels changent, et on passe à 122 caractères.
- Le `0` du flou est nécessaire. Sans lui (119 caractères), `90Q` devient le flou, et 18 617 pixels changent.
- `7lh` a 2 caractères de moins que `126px`, et `90Q` un de moins que `85px`. Chacun de ces deux remplacements donne la même image.
- Le `*` imbriqué a 3 caractères de moins que `body`. Avec `body{`, la même image demande 124 caractères.
- Un `%`, ou une unité devant un `#`, n'a pas besoin d'espace. Avec `99% 0 0`, ou avec `90Q #11092d`, on passe à 122 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image demande 131 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les deux encoches sont trop petites. Sur le bord de gauche, l'encoche commence en y = 162, alors qu'elle commence en y = 150 sur la cible. En tout, 1 017 pixels diffèrent de la cible de plus de 8 sur un canal, et 749 d'entre eux de plus de 60.

Ça vient du coin du trou. Mon Chrome garde ses rayons de 311 × 212px, alors que le trou est plus petit. J'ai refait les deux boîtes avec un coin de 190,6 × 130px à la place. Il reste alors 431 pixels différents, tous à un pixel au plus d'un bord. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

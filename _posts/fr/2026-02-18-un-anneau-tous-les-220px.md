---
title: "Un anneau tous les 220px : un X aux pieds ronds en 166 caractères"
ref: 2026-02-18
permalink: /fr/2026/02/18/un-anneau-tous-les-220px/
description: "Comment un anneau répété, un cadre crème et deux bordures en pointillés dessinent un X rouge aux pieds ronds : la cible CSS Battle du 18 février 2026."
target: /assets/targets/2026-02-18.png
target_url: https://cssbattle.dev/play/BKCI8FncJUntrcTWRTzF
colors: ["#fef6e2", "#a82828"]
player: jrojko
chars: 166
score: 682.21
match: 100
code: |
   <style>&{border:solid 5ch#FEF6E2;*{background:radial-gradient(1q,#FB22 5em,#A82828 0 130px,#FB22)0 110px;margin:194 30 0;border-inline:dotted 53q#A82828;rotate:.5deg
---

La cible du 18 février montre un X rouge épais sur un fond crème. Il est fait de deux arcs : celui du haut s'ouvre vers le haut et a des bouts plats, celui du bas s'ouvre vers le bas et a des bouts ronds. Juraj Rojko dessine un seul anneau, dans une tuile de fond qui se répète tous les 220px. Un cadre crème cache la moitié de chaque anneau, et deux points font les pieds ronds.

Avec la **Vue large**, on voit les anneaux continuer hors du canevas. Avec les **Couleurs pédagogiques**, le cadre, les deux tuiles et body ont chacun leur couleur.

{% include animations/2026-02-18.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<style>                       /* un vrai espace insécable : 1 caractère */
& {                                 /* html */
  border: solid 5ch#FEF6E2;         /* un cadre crème de 40px */
  * {                               /* head, body, style */
    background:
      radial-gradient(
        1q,                         /* un cercle, donc un anneau rond */
        #FB22 5em,                  /* crème jusqu'à 80px */
        #A82828 0 130px,            /* rouge de 80 à 130px */
        #FB22                       /* puis crème à nouveau */
      )
      0 110px;                      /* une demi-tuile plus bas */
    margin: 194 30 0;               /* body : 260 × 26px */
    border-inline: dotted 53q#A82828; /* un point de 50px de chaque côté */
    rotate: .5deg                   /* le pied droit est plus bas */
```

## Comment ça marche

### 1. Un cadre crème

`&`, au premier niveau, c'est html. `5ch` vaut 40px dans la police par défaut. En mode quirks, html remplit la hauteur de la page, donc sa bordure suit les quatre bords du canevas. À l'intérieur, il reste 400 - 2 × 40 = 320px en largeur et 300 - 2 × 40 = 220px en hauteur, de (40 ; 40) à (360 ; 260).

### 2. Un anneau par tuile

html n'a pas de fond, donc celui de body passe sur le canevas. Il n'est pas peint dans la boîte de body. Ses tuiles sont placées d'après la boîte de html, à l'intérieur de la bordure : une tuile fait 320 × 220px.

Le dégradé est un cercle autour du centre de la tuile :

- `#FB22 5em` est crème jusqu'à 80px.
- `#A82828 0 130px` est rouge. Son `0` ne peut pas revenir avant 80px, donc le rouge commence net à 80px. Il s'arrête à 130px.
- Le dernier `#FB22` n'a pas de position, il est donc à 100 % du rayon. Le rayon est `1q`, moins de 1px. C'est avant 130px, donc cet arrêt se cale lui aussi à 130px, et le bord est encore net.

L'anneau fait 50px d'épaisseur et 260px de diamètre. La tuile ne fait que 220px de haut, donc l'anneau est coupé à plat en haut et en bas.

### 3. Une demi-tuile plus bas

`0 110px` descend les tuiles de la moitié de leur hauteur. Un anneau a maintenant son centre à y = 40 + 110 + 110 = 260. Un fond se répète, donc l'anneau du dessus a son centre à y = 260 - 220 = 40.

Les deux anneaux sont coupés à plat là où ils se touchent, à y = 150. Les deux coupes y font 138,6px de large, donc elles se raccordent : c'est le milieu du X.

### 4. Le cadre cache le reste

La bordure de html est peinte par-dessus le fond du canevas. Elle couvre l'anneau du haut au-dessus de y = 40 et celui du bas sous y = 260 : il reste la moitié de chaque anneau. Les tuiles se répètent aussi à gauche et à droite. Leurs anneaux entrent de 10px dans le canevas de chaque côté, et le cadre les cache aussi.

`#FB22` est un orange avec une opacité de 2 sur 15. Sur le blanc de la page, ça donne `#fff6e2` dans mon Chrome, à 1 près par canal. Le cadre est en `#FEF6E2`, donc la limite entre les deux ne se voit pas.

### 5. À quoi sert l'espace insécable

`margin:194 30 0` place body en bas du cadre. Il fait 320 - 2 × 30 = 260px de large et 220 - 194 = 26px de haut, de (70 ; 234) à (330 ; 260).

Pour l'analyseur HTML, un espace insécable n'est pas un blanc. Il ouvre body et y reste comme une ligne de texte. On ne le voit pas, mais body n'est plus vide.

Sans lui, body garde sa place et sa taille, mais html grandit de la marge haute de body : 300 + 194 = 494px de haut. Les tuiles passent alors à 414px, et l'anneau du bas a son centre à y = 357. Il n'y a plus de X.

### 6. Un point par côté

`53q` vaut 50,08px, et Chrome dessine la bordure sur 50px. Les points d'une bordure en pointillés sont aussi larges que la bordure, donc ils font 50px eux aussi. Chaque côté de body ne fait que 26px de haut. Chrome y met un seul point, et le dessine en entier : il commence en haut de body, à y = 234, et finit à y = 284, 24px sous body.

body est peint par-dessus la bordure de html, donc les points se voient sur le cadre. Leur partie haute est rouge sur l'anneau rouge. Leur partie basse arrondit les deux pieds.

### 7. Un demi-degré

La cible n'est pas tout à fait symétrique : le pied gauche finit à y = 283, et le pied droit à y = 285. `rotate:.5deg` tourne body autour de son centre, (200 ; 247). Les centres des points sont à 105px de chaque côté, et 105 × sin(0,5°) = 0,9px. Le point de gauche monte de 0,9px, et celui de droite descend de 0,9px.

Le fond est sur le canevas, donc il ne tourne pas avec body.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Un seul dégradé pour deux arcs. Avec `no-repeat` après `0 110px` (176 caractères), il ne reste que l'arc du bas, et 35 200 pixels changent.
- C'est la position qui fait le X. Sans `0 110px` (159 caractères), un anneau est au milieu du canevas, et 33 883 pixels changent.
- `1q` est une façon très courte de demander un cercle. Sans `1q,` (163 caractères), le dégradé est une ellipse, et 38 186 pixels changent. Avec `circle,` (170 caractères), le rayon fait 194px : le rouge s'efface lentement de 130 à 194px, et 21 034 pixels changent.
- Le `0` de `#A82828 0 130px` fait le bord intérieur net. Sans lui (164 caractères), le crème se fond dans le rouge, et 26 184 pixels changent. Avec deux arrêts séparés, `#A82828 0,#A82828 130px`, la même image demande 174 caractères.
- `#FB22` a 2 caractères de moins que `#FEF6E2`, et il est là deux fois. Avec la couleur opaque, on passe à 170 caractères, et l'image est la même à 1 près par canal.
- L'espace insécable coûte un caractère. Sans lui (165 caractères), 40 953 pixels changent. Un espace simple (166 caractères) est ignoré par l'analyseur, et les mêmes 40 953 pixels changent. Une lettre `a` garde html à 300px, mais elle se voit : 45 pixels changent.
- Les points sont nécessaires pour les pieds. Sans `border-inline:dotted 53q#A82828;` (134 caractères), le X a des bouts plats en bas, et 1 921 pixels changent.
- `border-inline` règle les deux côtés d'un coup. Avec `border:dotted#A82828;border-width:0 53q`, la même image demande 174 caractères.
- `53q` a un caractère de moins que `50px`. `52q` donne une bordure de 49px, et 261 pixels changent. `54q` donne 51px, et 286 pixels changent.
- La rotation coûte 13 caractères pour 2px. Sans `;rotate:.5deg` (153 caractères), les deux pieds finissent à la même hauteur, et 236 pixels changent. Avec `1deg` (165 caractères), l'écart est trop grand, et 226 pixels changent.
- `5ch` a un caractère de moins que `40px`, et `5em` un de moins que `80px`. Chacun de ces remplacements demande 167 caractères pour la même image.
- En mode quirks, les marges n'ont pas besoin d'unité. Avec `194px 30px 0`, la même image demande 170 caractères.
- `*` a 3 caractères de moins que `body`. Avec `}body{` à la place de `;*{`, la même image demande 169 caractères.
- Il ne faut pas d'espace devant un `#` ni après une `)`. Avec les trois espaces, la même image demande 169 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image demande 176 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les formes sont au bon endroit, mais 681 pixels diffèrent de la cible, avec la même règle que dans les notes de golf. Ils sont tous à moins de 1px d'un bord courbe. Sur mon rendu, les bords des anneaux passent d'un coup du crème au rouge, alors que la cible a des couleurs mélangées le long de ces bords. Les bords droits du haut sont identiques. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

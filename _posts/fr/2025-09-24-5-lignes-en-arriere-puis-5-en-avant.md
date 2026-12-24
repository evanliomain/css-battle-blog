---
title: "5 lignes en arrière, puis 5 en avant : douze blocs violets en 160 caractères"
ref: 2025-09-24
permalink: /fr/2025/09/24/5-lignes-en-arriere-puis-5-en-avant/
description: "Comment une image de bordure découpée, un rayon et un attribut x dessinent les douze blocs violets de la cible CSS Battle du 24 septembre 2025."
target: /assets/targets/2025-09-24.png
target_url: https://cssbattle.dev/play/WiYLuR5Ml0BikzqL5B5S
colors: ["#7dddeb", "#9a5dcb"]
player: beo
chars: 160
score: 687.05
match: 100
code: |
  <dl x=5><p><style>*{width:70;height:70;background:#7DDDEB;margin:40%210;border-image:conic-gradient(#9A5DCB)9 3 1 64/44%space;*{offset:ray(180deg)attr(x lh,-5lh
---

La cible du 24 septembre montre douze blocs violets sur un fond bleu ciel. Ils forment quatre groupes de 70 × 70px, avec chacun deux petits carrés et une barre. D'un groupe à l'autre, le dessin fait un quart de tour. Beo dessine le groupe une seule fois, avec un `border-image`, et le donne à quatre boîtes, l'une dans l'autre. Un rayon tourne et déplace ensuite chaque boîte à partir du centre de son parent.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et de suivre la bande qui transforme deux carrés en barre.

{% include animations/2025-09-24.html lang=page.lang %}

## Le code, aéré

```css
<dl x=5><p>                    /* deux boîtes, l'une dans l'autre */
<style>
* {                            /* html, body, dl et p */
  width: 70;
  height: 70;
  background: #7DDDEB;         /* celui de html remplit le canevas */
  margin: 40%210;              /* html : 160px et 210px */
  border-image:
    conic-gradient(#9A5DCB)    /* une image violette unie, 70 × 70px */
    9 3 1 64                   /* coupes : haut, droite, bas, gauche */
    / 44%                      /* coins : 30 × 30px dans mon Chrome */
    space;                     /* seulement des copies entières des bandes */
  * {                          /* body, dl et p */
    offset:
      ray(180deg)              /* du centre du parent, vers le bas */
      attr(x lh, -5lh          /* dl : 5lh, les autres : -5lh */
```

## Comment ça marche

### 1. Quatre boîtes de la même taille

Le navigateur ajoute html, head et body. dl va dans body, p va dans dl, et la balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste quatre boîtes : html, body, dl et p, toutes de 70 × 70px.

Seul html est placé par ses marges. `40%` se compte sur la largeur du canevas, même en haut : 40 % de 400 = 160px. html commence en (210 ; 160). C'est le groupe en bas à droite.

### 2. Une image unie, coupée en neuf

`conic-gradient(#9A5DCB)` n'a qu'une couleur. Il donne une image violette, de la taille de la boîte : 70 × 70px.

`9 3 1 64` la coupe à 9px du haut, 3px de la droite, 1px du bas et 64px de la gauche. Au milieu, il reste 70 − 64 − 3 = 3px en largeur, et 70 − 9 − 1 = 60px en hauteur. Cela fait quatre coins, quatre bandes et un centre. Le centre n'est pas peint.

Les boîtes n'ont pas de bordure : son style est `none` et sa largeur est 0. L'image de bordure apparaît quand même, car sa propre largeur est en %, et ne dépend pas de la bordure.

### 3. Les coins font les carrés

`44%` de 70, cela fait 30,8px. Sur mon rendu, chaque coin couvre 30 × 30px. Les quatre coins ont des tailles très différentes dans l'image, de 64 × 9px à 3 × 1px, mais ils sont tous étirés à cette taille. Comme l'image est unie, l'étirement ne se voit pas.

Il reste 70 − 2 × 30 = 10px entre deux carrés.

### 4. Une bande tient, trois non

Chaque bande est redimensionnée pour faire 30px d'épaisseur, et sa longueur suit. `space` peint ensuite autant de copies entières que possible. Si même une seule ne tient pas, il ne peint rien. La place fait 10px de long de chaque côté :

| bande | dans l'image | redimensionnée | dans 10px |
| --- | --- | --- | --- |
| haut | 3 × 9px | 10 × 30px | tient |
| droite | 3 × 60px | 30 × 600px | trop longue |
| bas | 3 × 1px | 90 × 30px | trop longue |
| gauche | 64 × 60px | 30 × 28,1px | trop longue |

La bande du haut remplit l'espace entre les deux carrés du haut. Ils deviennent une barre de 70 × 30px. Les deux carrés du bas restent séparés.

### 5. Un rayon pour tourner et déplacer

`offset` place body, dl et p sur un chemin. Ce chemin est un rayon qui part du centre du parent. Avec une distance de 0, je mesure les quatre boîtes au même endroit. Les marges de ces trois boîtes ne comptent donc pas : avec `margin:0` sur elles, aucun pixel ne change.

`180deg` pointe vers le bas. Par défaut, une boîte tourne aussi pour suivre son chemin : ici, elle fait un quart de tour dans le sens des aiguilles d'une montre.

La distance est `attr(x lh,-5lh)` :

- dl a `x=5`. L'attribut est lu en `lh`, la hauteur d'une ligne, ce qui donne 5lh. Dans mon Chrome, une ligne fait 18px de haut : 5 × 18 = 90px ;
- body et p n'ont pas de `x`. Ils prennent la seconde valeur, -5lh, soit -90px. Ils reculent, à l'opposé de la direction du rayon.

90px, c'est une boîte de 70px et un écart de 20px.

### 6. En haut, à gauche, en bas

Chaque boîte entraîne ses enfants quand elle tourne. « Vers le bas » n'est donc pas la même direction pour tout le monde :

- dans html, le bas est en bas. body recule : il monte ;
- dans body, déjà tourné de 90°, le bas est à gauche. dl avance : il va à gauche ;
- dans dl, tourné de 180°, le bas est en haut. p recule : il descend.

| | distance | rotation totale | position | barre |
| --- | --- | --- | --- | --- |
| html | aucune | 0° | x = 210, y = 160 | en haut |
| body | -90px | 90° | x = 210, y = 70 | à droite |
| dl | 90px | 180° | x = 120, y = 70 | en bas |
| p | -90px | 270° | x = 120, y = 160 | à gauche |

Ce sont aussi les positions des quatre groupes sur la cible.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `x=5` sur dl change le signe pour une seule boîte. Sans lui (156 caractères), dl va à droite de body, p arrive sous dl, et 15 600 pixels changent. Avec la distance de dl dans sa propre règle, `-5lh;dl{offset-distance:5lh`, la même image prend 169 caractères.
- `lh` est écrit deux fois, et fait gagner deux caractères. En pixels, avec `x=90` et `attr(x px,-90px`, la même image prend 162 caractères.
- `offset` centre, tourne et déplace d'un coup. Avec `margin:0;rotate:90deg;translate:0 attr(x lh,-5lh` dans la seconde règle, la même image prend 176 caractères.
- dl doit être à l'extérieur. Avec `<p x=5><dl>` (160 caractères aussi), dl ferme p, les deux boîtes sont côte à côte dans body, et 7 800 pixels changent.
- La coupe du haut règle la longueur de la bande. Avec 8 à la place de 9, elle fait 11,25px de long et ne tient plus : les quatre barres sont coupées en deux, et 1 200 pixels changent. Avec 10 (161 caractères), elle ne fait que 9px de long, et 240 pixels changent à ses deux bouts.
- La coupe du bas garde les deux autres carrés séparés. Avec 9 à la place de 1 (160 caractères aussi), la bande du bas tient elle aussi, et 1 200 pixels changent.
- Sans `space` (155 caractères), les trois autres bandes sont étirées pour remplir leur place, et 3 600 pixels changent.
- `44%` se passe d'espace avant `space`. Avec `30px`, la même image prend 162 caractères. `45%`, c'est trop : les carrés font 31px de large sur mon rendu, la bande du haut ne tient plus, et 1 696 pixels changent.
- `40%` se passe d'espace avant `210`. Avec `160 210`, la même image prend 161 caractères.
- `conic-gradient` prend un caractère de moins que `linear-gradient`. Avec ce dernier, la même image prend 161 caractères.
- La seconde règle est imbriquée dans la première. Avec `}* *{` à la place de `;*{`, la même image prend 162 caractères.
- Les tailles et la marge n'ont pas d'unité : la page n'a pas de doctype, et le mode quirks les lit en pixels. Avec `px`, la même image prend 166 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 171 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible.

La page est plus haute que le canevas, elle peut donc défiler. Si votre navigateur affiche une barre de défilement qui prend de la place, `40%` se compte sur une largeur plus petite. Avec une barre de 15px, je mesure les quatre boîtes 6px plus haut.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles et la marge sans unité sont ignorées, et 20 528 pixels changent. Avec `px` en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

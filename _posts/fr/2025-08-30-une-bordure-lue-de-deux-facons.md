---
title: "Une bordure, lue de deux façons : un cadre rouge crénelé en 100 caractères"
ref: 2025-08-30
permalink: /fr/2025/08/30/une-bordure-lue-de-deux-facons/
description: "Comment une seule bordure avec une variable dedans, pleine sur html et en tirets sur body, dessine le cadre rouge crénelé de la cible CSS Battle du 30 août 2025."
target: /assets/targets/2025-08-30.png
target_url: https://cssbattle.dev/play/nmGK2p23ItHW1FI85JPe
colors: ["#a0e7a8", "#d2495c"]
player: h_blierzt
chars: 100
score: 754.22
match: 100
code: |
  <stylE>*{margin:50 75-100;*{background:#3C47;margin:50-50;--t:dashed}border:53q#D2495C var(--t,solid
---

La cible du 30 août montre un cadre rouge rosé sur un fond vert tendre. Il descend jusqu'en bas du canevas, où il reste ouvert. À l'intérieur, deux dents carrées dépassent de chaque côté, comme des créneaux. H_Bliertz n'écrit qu'une seule bordure pour toute la page, avec une variable dedans. Sur html, c'est un trait plein, qui fait le cadre. Sur body, ce sont des tirets, et leurs bouts font les dents.

Les **Couleurs pédagogiques** permettent de distinguer les deux bordures, et la **Vue large** montre où le cadre se ferme, sous le canevas.

{% include animations/2025-08-30.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                         /* html et body */
  margin: 50 75 -100;       /* html : 250 × 350px, 100px sous le canevas */
  * {                       /* body */
    background: #3C47;      /* va au canevas, sur du blanc */
    margin: 50 -50;         /* 250 × 150px */
    --t: dashed             /* seul body l'a */
  }
  border: 53q#D2495C var(--t, solid   /* html : trait plein, body : tirets */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head n'est pas affiché, il reste donc deux boîtes. `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, sa règle va donc à body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 75 à 325 | 50 à 400 | 250 × 350px |
| intérieur de html | 125 à 275 | 100 à 350 | 150 × 250px |
| body | 75 à 325 | 150 à 300 | 250 × 150px |

La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges. Celle du bas est négative, elle s'ajoute donc : 300 − 50 + 100 = 350px. html descend 100px sous le canevas.

body remplit l'intérieur de html, moins ses propres marges. En hauteur, 250 − 2 × 50 = 150px. En largeur, les marges négatives le font dépasser de 50px de chaque côté : 150 + 2 × 50 = 250px. body est exactement aussi large que html, et il finit pile au bas du canevas.

### 2. html prend le repli

`var(--t,solid)` lit la variable `--t`, ou `solid` quand elle n'existe pas. Elle n'existe jamais sur html, sa bordure est donc `53q#D2495C solid`.

`q` est un quart de millimètre. 53q font 50,08px, et Chrome arrondit l'épaisseur d'une bordure au pixel entier inférieur : 50px.

Le côté du bas de cette bordure va de y = 350 à y = 400. On ne le voit jamais, et le cadre a l'air ouvert en bas.

### 3. body prend la variable

Sur body, `--t` vaut `dashed`. La bordure est déclarée sur `*`, body l'a donc aussi, avec la même épaisseur et la même couleur.

Dans mon Chrome, un tiret est deux fois plus long que la bordure n'est épaisse : 100px. Le côté du haut de body fait 250px de large. Il reçoit deux tirets, un à chaque bout, et un vide de 250 − 2 × 100 = 50px. Le côté du bas est pareil.

Les côtés gauche et droit font 150px de haut. Il n'y a pas la place pour deux tirets de 100px, et Chrome les peint pleins. Ils tombent exactement sur les côtés de html, dans la même couleur, ils ne changent donc rien.

Chaque tiret fait 100px de long, et ses 50 premiers pixels sont aussi sur un côté de html. Les 50 autres dépassent à l'intérieur du cadre : ce sont les dents.

### 4. La bordure vient en dernier

La bordure est écrite après la règle imbriquée. Les deux `*` ont le même poids, zéro, c'est donc la dernière déclaration qui gagne. Cette bordure vaut par conséquent aussi pour body, et elle écraserait un `border-style:dashed` écrit dans la règle imbriquée.

La variable contourne cela. La bordure ne touche pas à `--t`. Elle la lit, séparément pour chaque boîte.

La première marge est écrite avant la règle imbriquée, pour la raison inverse : là, body doit garder ses propres marges.

### 5. Un vert translucide sur du blanc

`#3C47` est `#33CC44` avec une opacité de 7/15, soit environ 47 %. Sur la page blanche, je mesure `#a0e7a8` dans mon Chrome.

Le fond est seulement sur body. html n'en a pas, la couleur va donc à tout le canevas, et body ne la peint pas dans sa propre boîte. Avec une couleur translucide, c'est important : une deuxième couche se verrait.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| cadre, extérieur | 75 à 325 | à partir de 50 |
| cadre, intérieur | 125 à 275 | à partir de 100 |
| dents du haut | 125 à 175, 225 à 275 | 150 à 200 |
| dents du bas | 125 à 175, 225 à 275 | 250 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite une deuxième déclaration. Avec `border:solid 53q#D2495C` avant la règle imbriquée, et `border-style:dashed` dedans, la même image prend 101 caractères. Avec la bordure entière écrite deux fois, elle en prend 106.
- Avec `border-style:dashed` et la bordure toujours à la fin (101 caractères aussi), body reçoit une bordure pleine. Les deux vides sont remplis, et 5 000 pixels changent.
- Le repli économise une déclaration. Avec `--t:solid` sur `*` et `var(--t` à la fin, la même image prend 104 caractères.
- `var(` est tout à la fin, sa parenthèse peut donc rester ouverte. Avec la parenthèse fermée, la même image prend 101 caractères.
- L'espace avant `var` est nécessaire. Sans lui (99 caractères), la couleur et `var` se collent, la bordure n'est pas valide, et il ne reste que le vert : 42 500 pixels changent.
- Sans les -100px, avec `margin:50 75` (96 caractères), body ne fait que 100px de haut. Ses deux bordures se touchent, l'encoche du bas disparaît, et 10 000 pixels changent.
- Avec `margin:0-50` sur body (99 caractères), body remonte contre le haut du cadre et gagne 100px de hauteur. 15 000 pixels changent.
- Le fond doit être dans la règle de body. Dans la première règle (100 caractères aussi), body peint une deuxième couche de vert dans sa boîte, et 12 500 pixels passent à `#6dda7a`.
- La couleur translucide a 4 chiffres. Avec `#A0E7A8`, la même image prend 102 caractères.
- `53q` prend un caractère de moins que `50px`. Avec `50px`, la même image prend 101 caractères.
- Le signe moins sépare deux valeurs sans espace : `75-100` et `50-50`. Avec un espace à l'un de ces deux endroits, la même image prend 101 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 101 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut de nouveau un espace avant chaque signe moins, et la même image prend 112 caractères.
- La règle de body est imbriquée. Écrite après l'autre, sous la forme `}* *{`, elle donne la même image en 103 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 110 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), chaque bord tombe sur le même pixel que sur la cible, et le rouge est identique. Seul le vert est un peu différent : `rgb(160, 231, 168)` dans mon rendu, `rgb(161, 232, 167)` sur la cible, soit un niveau sur 255 pour chaque composante. Avec `#A1E8A7` à la place de `#3C47`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 70 700 pixels changent. Écrire les marges en `px` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 100px de haut, et 10 000 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

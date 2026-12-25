---
title: "Le secteur du bas dessine les triangles du haut : quatre triangles coupés en 124 caractères"
ref: 2025-03-05
permalink: /fr/2025/03/05/le-secteur-du-bas-dessine-les-triangles-du-haut/
description: "Comment un seul dégradé conique répété, découpé en quatre coins qui se chevauchent par un border-image sur html, dessine les quatre triangles roses de la cible CSS Battle du 5 mars 2025."
target: /assets/targets/2025-03-05.png
target_url: https://cssbattle.dev/play/ivBVMKbIl0Mg7FgXFt3D
colors: ["#6255aa", "#d96e9f"]
player: h_blierzt
chars: 124
score: 722.68
match: 100
code: |
  <stylE>&{background:#6255AA;border-image:repeating-conic-gradient(from 36deg,#0000,30%,#D96E9F 0 50%)70%60%/445q 180q/75vw 0
---

La cible du 5 mars montre quatre triangles roses sur un fond violet, séparés par une croix de la couleur du fond. Près de la branche verticale de la croix, un angle de chaque triangle est coupé droit. H_Bliertz dessine une seule image, avec un secteur rose en bas et un autre en haut. Un `border-image` la découpe ensuite en quatre coins qui se chevauchent, et rétrécit chacun d'eux. Le secteur du bas se retrouve dans les deux triangles du haut, et le secteur du haut dans les deux du bas.

Les **Couleurs pédagogiques** permettent de suivre chaque secteur, et la **Vue large** montre l'image entière, trois fois plus haute que le canevas.

{% include animations/2025-03-05.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
& {                             /* html */
  background: #6255AA;          /* le canevas, donc la croix aussi */
  border-image:
    repeating-conic-gradient(
      from 36deg,
      #0000, 30%,               /* transparent sur 30 % du tour */
      #D96E9F 0 50%)            /* rose jusqu'à 50 %, puis ça recommence */
    70% 60%                     /* découpe : haut et bas, puis côtés */
    / 445q 180q                 /* largeur : 420,5px, puis 170,1px */
    / 75vw 0                    /* débord : 300px, puis 0 */
```

## Comment ça marche

### 1. Une boîte, aucune bordure

Le code se résume à une balise style. Le E majuscule ne change rien : la casse ne compte pas dans les noms de balises. Le navigateur ajoute html, head et body, et range la balise dans head. body est là, mais il est vide et n'a pas de style à lui.

En dehors de toute autre règle, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur de la fenêtre : 400 × 300px. Son fond va à tout le canevas.

html n'a pas de bordure : son style est `none` et sa largeur vaut 0. L'image de bordure est peinte quand même, parce que `border-image` donne ses propres largeurs, `445q 180q`.

### 2. Une image trois fois plus haute que le canevas

La dernière partie, `75vw 0`, est le débord. Elle agrandit la zone de l'image de 300px en haut et en bas, et de 0 sur les côtés. La zone fait 400 × 900px, de y = -300 à y = 600.

Le dégradé est dessiné à cette taille. Son centre est celui du canevas, (200 ; 150).

### 3. Deux secteurs en un tour

`from 36deg` fixe le départ du tour. `30%` tout seul, entre deux virgules, n'est pas un arrêt de couleur. C'est un repère : il déplace l'endroit où une couleur devient la suivante. Le rose a la position `0`, plus petite que 30 %, il est donc repoussé à 30 % lui aussi. Il n'y a plus de place pour une transition : l'image reste transparente jusqu'à 30 %, puis devient rose d'un coup.

Le motif s'arrête à 50 %, il tient donc deux fois dans un tour :

| | angles |
| --- | --- |
| transparent | 36° à 144° |
| rose, secteur du bas | 144° à 216° |
| transparent | 216° à 324° |
| rose, secteur du haut | 324° à 36° |

Chaque secteur fait 72° d'ouverture, avec sa pointe au centre.

### 4. Quatre coins qui se chevauchent

`70%60%` coupe l'image à 70 % de sa hauteur et à 60 % de sa largeur. Chaque coin prend 240 × 630px. C'est plus de la moitié dans les deux sens : les quatre coins se chevauchent, et chacun contient le centre du dégradé.

Comme les coupes se croisent, il ne reste rien pour les côtés. Le milieu n'est pas peint non plus.

### 5. Le rétrécissement laisse une croix

Chaque coin est peint sur 180q par 445q : 170,1 × 420,5px. Deux coins prennent 841px en hauteur et 340,2px en largeur : ils tiennent dans la zone, et Chrome ne les réduit pas. Entre eux, il reste 59,8px dans un sens et 59,1px dans l'autre. Dans mon Chrome, les deux branches sont peintes sur 60px, de x = 170 à 230 et de y = 120 à 180. Le fond s'y voit : c'est la croix.

La largeur de chaque morceau est multipliée par 0,709, et sa hauteur par 0,667. Le centre du dégradé est à 200 des 240px du coin en haut à gauche, et à 450 de ses 630px. Après le rétrécissement, il est en (141,7 ; 0,3), presque sur le bord haut du canevas. Par symétrie, les trois autres sont en (258,3 ; 0,3), (141,7 ; 299,7) et (258,3 ; 299,7).

Dans les morceaux du haut, le secteur du haut est au-dessus du canevas et ne se voit jamais. Il ne reste que le secteur du bas, qui fait les deux triangles du haut. Dans les morceaux du bas, c'est l'inverse.

### 6. Deux sortes de bords

Les côtés inclinés viennent du dégradé. Dans l'image, ils s'écartent de 36° de la verticale. Comme la largeur rétrécit moins que la hauteur, ils finissent à 37,6°.

Les côtés horizontaux et verticaux sont les bords des morceaux. Le bord horizontal donne la base du triangle. Le bord vertical est à x = 170, 28,3px seulement après la pointe, et il coupe l'angle. Dans l'image, cela vient des 60 % : le morceau continue sur 40px après le centre, pas plus.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| triangles de gauche | 49 à 170 | 0 à 120, 180 à 300 |
| triangles de droite | 230 à 351 | 0 à 120, 180 à 300 |
| croix | 170 à 230 | 120 à 180 |

Les coupes verticales commencent à 36px du haut ou du bas du canevas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La virgule avant `30%` compte. Un dégradé répété répète ce qui est entre son premier et son dernier arrêt. Avec `#0000 30%` (124 caractères aussi), le premier arrêt est à 30 %, seule la partie rose se répète, les quatre morceaux sont tout roses, et 47 846 pixels changent.
- `repeating-` évite d'écrire la deuxième moitié du tour. Avec `conic-gradient(from 36deg,#0000 30%,#D96E9F 0 50%,#0000 0 80%,#D96E9F 0)`, la même image prend 136 caractères.
- Sans le `0` après le rose (122 caractères), le rose arrive peu à peu, et 80 816 pixels changent. Avec `30%` à la place de `0`, la même image prend 126 caractères.
- `#0000` laisse voir le fond. Avec `#6255AA`, la même image prend 126 caractères.
- Les deux découpes sont différentes. Avec `50%` tout seul (121 caractères), chaque morceau est un simple quart de l'image, avec la pointe des secteurs dans son angle intérieur, et 26 132 pixels changent. Avec `60%`, 21 162 pixels changent, et avec `70%`, 10 436.
- Le débord donne de la place aux morceaux. Sans lui (117 caractères), ils ne tiennent plus dans 300px. Chrome les réduit tous les quatre à 60,7 × 150px, et 44 874 pixels changent.
- Le `0` garde les morceaux sur le canevas. Avec `75vw` tout seul (122 caractères), la zone s'agrandit aussi de 300px de chaque côté, les morceaux se retrouvent dehors, et tout le rose disparaît.
- html n'a pas besoin d'une vraie bordure. Sans les largeurs, avec `70%60%//75vw 0` (115 caractères), l'image de bordure prend la largeur de la bordure, 0, et rien n'est peint en rose.
- `445q` et `180q` prennent chacun un caractère de moins que `420px` et `170px`, et `75vw` un de moins que `300px`. Chacune de ces valeurs donne la même image en 125 caractères.
- Avec `*` à la place de `&` (124 caractères aussi), body couvre l'image de html avec la sienne, plus petite de 8px de chaque côté, et 12 764 pixels changent. Avec `html`, la même image prend 127 caractères.
- Pas d'espace entre `70%` et `60%`, ni après la `)`. Avec l'un ou l'autre, la même image prend 125 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 482 pixels diffèrent de la cible. Ils sont tous sur les côtés inclinés des triangles, à 1,3px au plus. Mon rendu n'a que les deux couleurs du code, alors que les côtés inclinés de la cible sont lissés. La croix est identique.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut, les morceaux n'ont plus assez de place, et 52 061 pixels changent. Avec `height:100vh` en plus sur html, la même image revient. Le juge de CSS Battle donne 100 % au code officiel.

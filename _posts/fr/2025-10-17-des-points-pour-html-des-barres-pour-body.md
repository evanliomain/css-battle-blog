---
title: "Des points pour html, des barres pour body : deux bosses sur une barre en 138 caractères"
ref: 2025-10-17
permalink: /fr/2025/10/17/des-points-pour-html-des-barres-pour-body/
description: "Comment une seule bordure, avec une variable et son repli, dessine les deux barres et les deux bosses de la cible CSS Battle du 17 octobre 2025."
target: /assets/targets/2025-10-17.png
target_url: https://cssbattle.dev/play/I9Ratam49dRSf0WGLZP9
colors: ["#243d83", "#e8ad6d"]
player: h_blierzt
chars: 138
score: 707.36
match: 100
code: |
  <stylE>*{background:#243D83;border-top:var(--b,dotted 6lh)#E8AD6D;margin:96 65-9%109;*{--b:double 64q;margin:-84 0-9-44;border-radius:0 9%
---

La cible du 17 octobre montre deux barres horizontales orange clair sur un fond bleu marine. Celle du haut porte deux bosses rondes. H_Bliertz écrit une seule bordure pour toute la page, avec une variable dedans. Sur html, la variable n'existe pas, et le repli donne deux gros points. Sur body, elle existe, et la même bordure donne deux barres.

Les **Couleurs pédagogiques** permettent de distinguer les points des barres, et de voir le fond de body, qui cache le bas des points.

{% include animations/2025-10-17.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                         /* html et body */
  background: #243D83;
  border-top: var(--b, dotted 6lh)#E8AD6D;  /* html : deux points de 108px */
  margin: 96 65 -9% 109;    /* html : 226 × 240px */
  * {                       /* body */
    --b: double 64q;        /* body : deux barres de 20px */
    margin: -84 0 -9 -44;   /* remonte sur les points, plus large à gauche */
    border-radius: 0 9%     /* le bout droit de la barre du haut */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head n'est pas affiché, il reste donc deux boîtes. `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, sa règle va donc à body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 109 à 335 | 96 à 336 | 226 × 240px |
| body | 65 à 335 | 120 à 345 | 270 × 225px |

La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges. Celle du bas est négative, -9 % des 400px de la largeur : -36px. Cela donne 300 − 96 + 36 = 240px. Le fond de html va à tout le canevas.

### 2. html prend le repli

`var(--b,dotted 6lh)` lit la variable `--b`, ou `dotted 6lh` si elle n'existe pas. Elle n'existe jamais sur html, sa bordure du haut est donc `dotted 6lh#E8AD6D`.

`1lh` est la hauteur d'une ligne, 18px dans mon Chrome. La bordure fait 6 × 18 = 108px d'épaisseur, et ses points aussi. Ils sont ronds. Dans 226px, il y a la place pour deux points, avec 226 − 2 × 108 = 10px entre les deux. Leurs centres sont en (163 ; 150) et (281 ; 150).

### 3. body prend la variable

Sur body, `--b` vaut `double 64q`. La bordure du haut devient `double 64q#E8AD6D`. Un `q` est un quart de millimètre : 64q font 60,47px, et Chrome en fait une bordure de 60px. `double` la coupe en trois : une barre de 20px, un vide de 20px, une barre de 20px.

Le style, l'épaisseur et la couleur d'une bordure s'écrivent dans une seule déclaration. La variable change les deux premiers et ne touche pas à la couleur.

### 4. body monte sur les points

Sans ses marges, body commencerait sous la bordure de html, à 96 + 108 = 204px. Sa marge du haut, -84px, le remonte à y = 120. Celle de gauche, -44px, fait passer son bord gauche de 109 à 65px. Le bord droit ne bouge pas.

body est peint par-dessus html, et il a le fond du canevas. Ce fond remplit aussi le vide de la bordure double. Il cache tout ce que les points ont sous y = 120, entre les barres et en dessous. Avec un body transparent, 7 476 pixels changent. Au-dessus de y = 120, il reste 24px de chaque point : ce sont les bosses.

### 5. Un coin arrondi

Le point de droite s'arrête à x = 335, comme body. À la hauteur de la barre du haut, il est déjà moins large : son bord va de x = 326 à x = 334. Sur la cible, la barre suit cette courbe. Sans arrondi, elle dépasserait.

`border-radius:0 9%` arrondit le coin en haut à droite et celui en bas à gauche. 9 % des 270 × 225px de body donnent un rayon de 24,3px en largeur et de 20,25px en hauteur. La barre fait 20px d'épaisseur, la courbe prend donc toute sa hauteur. Dans la partie haute, l'arrondi passe à l'intérieur du point, et c'est le point qui remplit le coin. Dans la partie basse, la barre dépasse du point de 1,3px au plus.

L'autre barre commence 40px sous le haut de body, après la fin de l'arrondi : elle reste droite. Le coin en bas à gauche est sous le canevas, et il a de toute façon la couleur du fond.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bosse de gauche | 118 à 208 | 96 à 120 |
| bosse de droite | 236 à 326 | 96 à 120 |
| barre du haut | 65 à 334 | 120 à 140 |
| barre du bas | 65 à 335 | 160 à 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite d'écrire la bordure deux fois. Avec `border-top:dotted 6lh#E8AD6D` puis `border-top:double 64q#E8AD6D`, la même image prend 143 caractères. Elle en prend 143 aussi avec la couleur mise une seule fois dans `color`.
- Le repli évite encore une déclaration. Avec `var(--b)` et `--b:dotted 6lh` sur html, la même image prend 142 caractères.
- Sans `--b:double 64q` (123 caractères), body prend le repli lui aussi. Il a des points à la place des barres, et 14 835 pixels changent.
- `6lh` prend deux caractères de moins que `108px`, et `64q` un de moins que `60px`. La même image prend alors 140 et 139 caractères.
- Avec `solid` à la place de `double` (137 caractères), le vide entre les barres est rempli, et 5 402 pixels changent.
- Sans le -44 à gauche, avec `margin:-84 0-9` (135 caractères), body n'est pas plus large que html. Les barres commencent à x = 109, et 1 808 pixels changent.
- `0 9%` prend deux caractères de plus que `9%`. Avec `9%` seul (136 caractères), le bout gauche de la barre du haut s'arrondit aussi, et 137 pixels changent. Sans arrondi (119 caractères), le bout droit est carré, et 108 pixels changent.
- Les deux marges du bas ne règlent que la hauteur de body, et donc celle de l'arrondi. Elles sont gratuites : ` 0 ` prend autant de place que `-9%`, et `0 0-44` autant que `0-9-44`. Avec 0 pour html, 54 pixels changent. Avec 0 pour body, 39 pixels changent.
- Le signe moins sépare deux valeurs sans espace : `65-9%` et `0-9-44`. Après un `%`, il ne faut pas d'espace non plus : `9%109`.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut remettre les espaces avant les signes moins, et la même image prend 152 caractères.
- La règle de body est imbriquée. Écrite après l'autre, avec `}* *{`, elle donne la même image en 140 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 148 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 300 pixels diffèrent de la cible. 246 sont sur les bords des deux bosses, à moins de 1px de la courbe. Les 54 autres sont au bout droit de la barre du haut, là où l'arrondi ne suit pas exactement le point. Le reste est identique.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 38 507 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 60px de haut, et il ne cache plus le bas des points. 3 377 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

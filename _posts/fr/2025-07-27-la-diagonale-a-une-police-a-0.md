---
title: "La diagonale a une police à 0 : un anneau et trois barres en 168 caractères"
ref: 2025-07-27
permalink: /fr/2025/07/27/la-diagonale-a-une-police-a-0/
description: "Comment un seul dégradé radial, lu avec trois polices différentes, dessine l'anneau et les trois barres de la cible CSS Battle du 27 juillet 2025."
target: /assets/targets/2025-07-27.png
target_url: https://cssbattle.dev/play/mgu74kr9zqCQqtm5ChaX
colors: ["#dc9da6", "#6e3c3c"]
player: h_blierzt
chars: 168
score: 680.66
match: 100
code: |
  <dl><p><stylE>&>*{margin:35%100}*{rotate:90deg;background:radial-gradient(1q,#DC9DA6,2.5ch,#6E3C3C 0 2.78lh,#DC9DA6);*{font:1em/3'';height:20;p{rotate:45deg;font:0/3pc'
---

La cible du 27 juillet montre un anneau brun sur un fond rose poudré. Quatre traits en dépassent, en haut, en bas, à gauche et à droite. Une barre plus longue traverse l'anneau et son trou en diagonale, d'en bas à gauche jusqu'en haut à droite. H_Bliertz écrit un seul dégradé radial pour quatre boîtes emboîtées. Ses tailles dépendent de la police : html obtient un anneau, body et dl une barre avec un trou, et p, avec une police de taille 0, une barre sans trou.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** montre la boîte de html qui tourne et dépasse du canevas.

{% include animations/2025-07-27.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                         /* body > dl > p : trois barres */
<stylE>
& > * { margin: 35%100 }        /* body : 140px et 100px */
* {                             /* html, body, dl et p */
  rotate: 90deg;                /* chaque boîte tourne dans son parent */
  background: radial-gradient(1q,
    #DC9DA6, 2.5ch,             /* rose jusqu'à 2.5ch */
    #6E3C3C 0 2.78lh,           /* brun jusqu'à 2.78lh */
    #DC9DA6);                   /* rose ensuite */
  * {                           /* body, dl et p, pas html */
    font: 1em/3'';              /* une ligne fait 48px */
    height: 20;
    p {
      rotate: 45deg;            /* à la place de 90deg */
      font: 0/3pc'              /* 1ch vaut 0, une ligne fait toujours 48px */
```

## Comment ça marche

### 1. Quatre boîtes emboîtées

Le navigateur ajoute html, head et body. La balise `<stylE>` se retrouve dans p. head et style ne sont pas affichés, il reste donc quatre boîtes, l'une dans l'autre : html, body, dl et p.

- `&>*`, en dehors de toute autre règle, vise les enfants de html, donc body ;
- `*` vise les quatre boîtes ;
- le `*` à l'intérieur de `*{…}` vise tout ce qui a un ancêtre, donc body, dl et p ;
- `p` vise seulement p.

Le pourcentage d'une marge se calcule sur la largeur, même en haut : 35 % de 400px font 140px. body fait 400 − 2 × 100 = 200px de large, et `height:20` lui donne 20px de haut. Il est centré : il commence en (100 ; 140).

dl a une marge par défaut de 16px en haut. Elle fusionne avec les 140px de body, elle ne décale donc rien. p a une marge de 0. Avant les rotations, body, dl et p sont trois boîtes de 200 × 20px, au même endroit.

### 2. Un dégradé aux bords nets

`1q` fait du dégradé un cercle de 0,945px de rayon. Toutes les autres tailles vont plus loin. La dernière couleur n'a pas de position, elle irait donc à 100 %, à 0,945px. Une position ne peut pas être plus petite que la précédente, elle passe donc à `2.78lh` : le brun s'arrête là d'un coup.

Le `2.5ch` est seul entre deux virgules. Ce n'est pas une couleur, mais une indication : il dit où placer le milieu du fondu entre le rose et le brun. Le brun est à 0, il est donc repoussé jusqu'à l'indication, `2.5ch`. Il ne reste plus de place pour un fondu. Le rose reste uni jusqu'à `2.5ch`, et le brun commence là.

### 3. Le même dégradé, trois polices

`ch` est la largeur d'un 0, et `lh` la hauteur d'une ligne. Les deux dépendent de la police de chaque boîte. Dans mon Chrome :

| | taille de police | ligne | 2.5ch | 2.78lh |
| --- | --- | --- | --- | --- |
| html | 16px | 18px | 20px | 50,04px |
| body, dl | 16px | 48px | 20px | 133,44px |
| p | 0 | 48px | 0 | 133,44px |

- Sur html, le brun va de 20px à 50,04px : c'est l'anneau.
- Sur body et dl, le brun va jusqu'à 133,44px. Les coins de la boîte ne sont qu'à environ 100,5px du centre. La boîte coupe donc le dégradé : c'est une barre brune, avec un trou rose au milieu.
- Sur p, le trou a un rayon de 0. La barre est brune d'un bout à l'autre.

### 4. Les rotations s'additionnent

Chaque boîte tourne autour de son centre, et entraîne ses descendants. Tous les centres sont en (200 ; 150).

| | sa rotation | total | ce qu'elle dessine |
| --- | --- | --- | --- |
| html | 90° | 90° | l'anneau |
| body | 90° | 180° | la barre horizontale |
| dl | 90° | 270° | la barre verticale |
| p | 45° | 315° | la diagonale |

La rotation de html ne change pas l'anneau, puisqu'il est rond.

### 5. Les trous se superposent

body est peint par-dessus html, dl par-dessus body, et p par-dessus dl. Les trous de body et de dl ont le même rayon que celui de l'anneau, et le même centre. Les deux premières barres laissent donc le trou ouvert : seuls quatre traits de 50px dépassent de l'anneau. p arrive en dernier et traverse le trou. Il reste deux morceaux roses dans l'anneau, un de chaque côté de la diagonale.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre horizontale | 100 à 300 | 140 à 160 |
| barre verticale | 190 à 210 | 50 à 250 |
| trou de l'anneau | 180 à 220 | 130 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `2.78lh` est plus long que `50px`, mais il change d'une boîte à l'autre. Avec `50px` (166 caractères), les trois barres s'arrêtent à 50px du centre, comme l'anneau. Aucun trait ne dépasse, et 6 181 pixels changent.
- `2.5ch` marche de la même façon. Avec `20px` (167 caractères), la diagonale a un trou elle aussi, et 786 pixels changent. Ce sont les mêmes pixels que sans la police de p (156 caractères).
- Dans la police de p, la hauteur de ligne a besoin de sa propre unité. Avec `font:0/3em'` (168 caractères aussi), une ligne fait 3 × 0 = 0. p est rose sauf en son centre, il coupe l'anneau, et 4 193 pixels changent.
- C'est l'indication qui ouvre le trou. Sans `2.5ch,` (162 caractères), l'anneau est un disque plein, et 526 pixels changent.
- `3pc` fait 3 × 16 = 48px. Avec `48px`, la même image prend 169 caractères.
- `font:1em/3''` prend un caractère de moins que `line-height:3`, qui donne la même image en 169 caractères. Le nom de la police peut être une chaîne vide.
- Le `3` ne peut pas descendre à 2 (168 caractères aussi) : `2.78lh` fait alors 88,96px. Les barres horizontale et verticale sont trop courtes, avec des bouts arrondis, et 888 pixels changent.
- Le `0` devant `2.78lh` remplace la position de l'indication. Avec `2.5ch` écrit une deuxième fois, la même image prend 172 caractères. Sans le 0 (166 caractères), le rose se fond peu à peu dans le brun, et 9 940 pixels changent.
- Grâce au `1q`, la dernière couleur commence juste après le brun. Sans lui (165 caractères), le brun se fond dans le rose jusqu'aux coins du canevas, et 107 761 pixels changent.
- dl n'a pas de padding. Avec `<ul>` (168 caractères aussi), un padding par défaut de 40px raccourcit p et le décentre, et 3 688 pixels changent.
- dl apporte aussi une rotation. Sans lui (164 caractères), la barre verticale disparaît, la diagonale part dans l'autre sens, et 7 112 pixels changent.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `p{` écrites côte à côte, la même image prend 170 caractères.
- `&>*` prend un caractère de moins que `body`, qui donne la même image en 169 caractères.
- `35%` prend un caractère de moins que `140` et son espace : un `%` n'a pas besoin d'espace après lui. Avec `140 100`, la même image prend 169 caractères.
- Le `100` et le `20` n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 172 caractères.
- Le dernier nom de police commence par une apostrophe qui n'est jamais refermée. La fin du fichier la ferme, et les règles aussi. Avec `'}}}</style>` en plus, la même image prend 180 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont un peu décalées : le brun est `#6e3c3d` au lieu de `#6e3c3c`. Dans mon Chrome (version 159 au moment d'écrire), 17 612 pixels diffèrent, mais seulement 1 195 d'entre eux de plus de 10 niveaux sur 255. 221 pixels ont plus de 40 niveaux d'écart, et tous sont à moins de 0,5px du bord d'une forme.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles sans unité sont ignorées : deux bandes verticales remplacent le dessin, et 21 964 pixels changent. Avec `px` ajouté au `100` et au `20`, le doctype ne change plus rien. Le juge de CSS Battle donne 100 % au code officiel.

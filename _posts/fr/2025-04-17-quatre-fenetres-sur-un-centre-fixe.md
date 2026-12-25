---
title: "Quatre fenêtres sur un centre fixe : une coquille en spirale en 132 caractères"
ref: 2025-04-17
permalink: /fr/2025/04/17/quatre-fenetres-sur-un-centre-fixe/
description: "Comment un dégradé fixe sur quatre boîtes imbriquées, deux zooms et un titre dessinent les quatre quarts de disque de la cible CSS Battle du 17 avril 2025."
target: /assets/targets/2025-04-17.png
target_url: https://cssbattle.dev/play/8nL6bpEcztISCcFo0hnL
colors: ["#d96c7b", "#ffffff"]
player: selenit
chars: 132
score: 713.68
match: 100
code: |
  <dt><h2><style>*{background:radial-gradient(1q,#fff 2.5ch,#D96C7B)fixed;+*{margin:3 0 3 100;&,dt{zoom:2;*{height:36;margin:0 25 0-18
---

La cible du 17 avril montre quatre quarts de disque blancs sur un fond rose. Ils tournent autour d'un même point, le centre du canevas. Le plus grand est en haut à gauche. Dans le sens des aiguilles d'une montre, ils sont de plus en plus petits, comme la coquille d'un escargot. Ilya Streltsyn peint le même dégradé sur quatre boîtes imbriquées, html, body, dt et h2, et toujours au même endroit de la fenêtre. Deux zooms et une police plus grande font grandir le disque d'une boîte à l'autre, et chaque boîte ne montre qu'une partie du sien.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes.

{% include animations/2025-04-17.html lang=page.lang %}

## Le code, aéré

```css
<dt><h2>                        /* body > dt > h2 */
<style>
* {                             /* les quatre boîtes */
  background:
    radial-gradient(
      1q,                       /* un cercle minuscule */
      #fff 2.5ch,               /* blanc jusqu'à 2,5 fois la largeur d'un 0 */
      #D96C7B                   /* rose partout ailleurs */
    )
    fixed;                      /* placé dans la fenêtre, pas dans la boîte */
  + * {                         /* body */
    margin: 3 0 3 100;          /* doublées par le zoom : 6 0 6 200 */
    &, dt {                     /* body et dt */
      zoom: 2;
      * {                       /* dt et h2 */
        height: 36;             /* 144px au zoom 4 */
        margin: 0 25 0-18       /* 100px à droite, -72px à gauche */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans h2. head et style ne sont pas affichés, il reste donc quatre boîtes : html, body, dt et h2.

Les règles sont imbriquées, et chaque niveau resserre le choix :

- `*` vise tout : les quatre boîtes ont le fond ;
- `+*` à l'intérieur veut dire `*+*`, un élément placé juste après un autre. Parmi les quatre boîtes, c'est le cas de body seulement : il suit head ;
- `&,dt` vise body lui-même, et dt dans body ;
- le dernier `*` vise ce qui est dans body ou dans dt, donc dt et h2.

| | fond | zoom | hauteur | marges |
| --- | --- | --- | --- | --- |
| html | oui | | | |
| body | oui | `2` | | `3 0 3 100` |
| dt | oui | `2` | `36` | `0 25 0-18` |
| h2 | oui | | `36` | `0 25 0-18` |

Aucune boîte ne reçoit deux valeurs pour la même propriété. Ces marges remplacent seulement celles que body et h2 ont par défaut.

### 2. Un dégradé au bord net

`1q` est la taille du dégradé : un cercle de 0,945px de rayon. Le blanc va bien plus loin, jusqu'à `2.5ch`. Le rose n'a pas de position, il commencerait donc au bout du cercle. Mais une couleur ne peut pas commencer avant la précédente, le rose commence donc lui aussi à `2.5ch`. Le blanc s'arrête et le rose commence au même endroit : le bord est net.

### 3. Le même centre pour tout le monde

Sans `fixed`, chaque dégradé serait centré dans sa propre boîte. Avec `fixed`, il se place dans la fenêtre, qui fait 400 × 300px. Le centre est alors (200 ; 150) pour les quatre boîtes, quelles que soient leur taille et leur place.

Chaque boîte est comme une fenêtre ouverte sur une grande image : elle montre la partie de son disque qui tombe chez elle, et du rose autour. Le dégradé de html va à tout le canevas.

### 4. Des rayons qui doublent, puis un titre

`ch` est la largeur d'un 0 dans la police de la boîte. Dans mon Chrome, il fait 8px sur html, le disque a donc un rayon de 2,5 × 8 = 20px. Ensuite :

- body a un zoom de 2, sa police est donc deux fois plus grande à l'écran ;
- dt a lui aussi un zoom de 2, à l'intérieur de body. Les zooms se multiplient : 4 en tout ;
- h2 n'a pas de zoom à lui. Il garde le 4 de dt, mais par défaut, la police d'un h2 est 1,5 fois plus grande.

| | zoom, en tout | police à l'écran | rayon |
| --- | --- | --- | --- |
| html | 1 | 16px | 20px |
| body | 2 | 32px | 40px |
| dt | 4 | 64px | 80px |
| h2 | 4 | 96px | 120px |

### 5. Des marges qui coupent au bon endroit

Le zoom agrandit aussi les marges et la hauteur.

- body : ses marges font 6px en haut et en bas, et 200px à gauche. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre : 300 − 2 × 6 = 288px.
- dt : `36` donne 4 × 36 = 144px. Il commence à y = 6, il s'arrête donc à y = 150, au niveau du centre. À droite, 4 × 25 = 100px. À gauche, 4 × -18 = -72px : il dépasse de body.
- h2 : encore les mêmes marges, mais dans dt. Il s'arrête à 300 − 100 = 200px, pile sur le centre, et commence à 128 − 72 = 56px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 200 à 400 | 6 à 294 | 200 × 288px |
| dt | 128 à 300 | 6 à 150 | 172 × 144px |
| h2 | 56 à 200 | 6 à 150 | 144 × 144px |

### 6. Un quart de chaque disque

Chaque boîte est peinte par-dessus son parent, et son fond est opaque.

- h2 montre le quart en haut à gauche de son disque : le centre est à l'angle de la boîte, en bas à droite. h2 cache la partie gauche de dt.
- dt s'arrête à y = 150, son disque n'a donc pas de moitié basse. Il reste son quart en haut à droite.
- body commence à x = 200, son disque n'a donc qu'une moitié droite. dt en cache le haut, et il reste le quart en bas à droite.
- html a un disque entier. Les trois autres boîtes couvrent tout, sauf son quart en bas à gauche.

Sur la cible, je mesure :

| | x | y | rayon |
| --- | --- | --- | --- |
| en haut à gauche (h2) | 80 à 200 | 30 à 150 | 120px |
| en haut à droite (dt) | 200 à 280 | 70 à 150 | 80px |
| en bas à droite (body) | 200 à 240 | 150 à 190 | 40px |
| en bas à gauche (html) | 180 à 200 | 150 à 170 | 20px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `fixed` met les quatre disques sur le même centre. Sans lui (127 caractères), chaque disque est centré dans sa propre boîte, et 21 742 pixels changent.
- `2.5ch` suit la police. `20px` prend un caractère de moins, mais dans mon Chrome, le zoom ne l'agrandit pas dans un dégradé `fixed`. Les quatre disques ont alors un rayon de 20px, il ne reste qu'un petit disque au centre, et 16 646 pixels changent.
- `1.25em` suit aussi la police. La même image prend alors 133 caractères.
- h2 donne un quatrième rayon sans troisième zoom. Avec un p à sa place (131 caractères), son disque a un rayon de 80px, comme celui de dt, et 6 284 pixels changent.
- `&,dt` n'écrit le zoom qu'une fois. Avec `zoom:2` sur body, puis un `dt{zoom:2}` à part, la même image prend 137 caractères. Sans le zoom de dt (127 caractères), dt et h2 s'arrêtent à y = 78, au-dessus de leurs disques, et 14 766 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, avec `body,dt{` puis `dt,h2{`, la même image prend 136 caractères.
- `+*` prend deux caractères de moins que `body`, qui donne la même image en 134 caractères.
- dt et h2 partagent une hauteur et une série de marges. Le -18 doit être assez grand pour deux : avec -9 (131 caractères), h2 ne commence qu'à x = 128, son disque est coupé à gauche, et 3 221 pixels changent.
- Sans le 25 à droite, avec `0 0 0-18` (131 caractères), h2 va jusqu'à x = 400 et cache dt. 6 284 pixels changent.
- Les 3px de body évitent un nombre à virgule. Avec `margin:0 0 0 100` (132 caractères aussi), dt et h2 s'arrêtent à y = 144, et 842 pixels changent. Il leur faut `height:37.5` pour donner la même image, en 134 caractères.
- `1q` donne à la fois un cercle et un rayon minuscule. Sans lui (129 caractères), le dégradé est une grande ellipse en fondu, et 106 380 pixels changent. Avec `circle`, le rose a besoin d'un `0`, et la même image prend 138 caractères.
- `1q` prend un caractère de moins que `1px`, qui donne la même image en 133 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 144 caractères.
- Pas d'espace avant le signe moins de `0-18`. Avec un espace, la même image prend 133 caractères.
- Rien n'est fermé à la fin. Avec `}}}}</style>` en plus, la même image prend 144 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son fond est surtout `#d86c7b`, et pas `#d96c7b`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 97 pixels diffèrent alors de la cible. Ils sont tous sur les courbes, à moins de 0,5px des quatre cercles. Les coupes droites sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, il ne reste que le petit disque de html, et 16 646 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il s'arrête à y = 150, son quart est perdu, et 940 pixels changent. Avec `height:100%` en plus dans la première règle, aucun pixel ne change. Le juge de CSS Battle donne 100 % au code officiel.

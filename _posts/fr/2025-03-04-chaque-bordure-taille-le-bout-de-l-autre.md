---
title: "Chaque bordure taille le bout de l'autre : un nœud papillon en 113 caractères"
ref: 2025-03-04
permalink: /fr/2025/03/04/chaque-bordure-taille-le-bout-de-l-autre/
description: "Comment des bordures transparentes sur les côtés, deux bordures pâles sur html et un circle() non fermé sur body dessinent le nœud papillon vert de la cible CSS Battle du 4 mars 2025."
target: /assets/targets/2025-03-04.png
target_url: https://cssbattle.dev/play/qYCZPHqcpqQMeoSqhCfR
colors: ["#4a9a86", "#ebf6f0"]
player: eguiluz
chars: 113
score: 736.25
match: 100
code: |
  <style>*{background:#4a9a86}&{border:82Q solid#0000;border-block:25vw solid#ebf6f0;*{margin:-34;clip-path:circle(
---

La cible du 4 mars montre un nœud papillon vert sur un fond vert très pâle. Deux triangles partent des bords gauche et droit du canevas, une bande horizontale les relie, et un disque occupe le milieu, un peu plus haut que la bande. David Eguiluz dessine plutôt le fond : tout est vert au départ, et les parties pâles sont les bordures du haut et du bas de html. Les bordures des côtés sont transparentes. Dans chaque coin, les deux bordures se partagent la place le long d'une ligne inclinée, et ces lignes sont les côtés inclinés du nœud papillon. body, découpé en cercle, fait le disque.

Les **Couleurs pédagogiques** permettent de voir les bordures transparentes et body, qui est vert sur vert.

{% include animations/2025-03-04.html lang=page.lang %}

## Le code, aéré

```css
<style>
* { background: #4a9a86 }             /* html (donc le canevas) et body */
& {                                   /* html */
  border: 82Q solid#0000;             /* quatre bordures transparentes, 77px */
  border-block: 25vw solid#ebf6f0;    /* haut et bas : 100px, pâles */
  * {                                 /* body */
    margin: -34;                      /* 34px de plus de chaque côté */
    clip-path: circle(                /* le plus grand disque centré qui tient */
```

## Comment ça marche

### 1. Deux boîtes, tout en vert

Le code se résume à une balise style. Le navigateur ajoute html, head et body, et range la balise dans head. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

`*` donne le fond vert aux deux. Celui de html va à tout le canevas.

En dehors de toute autre règle, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur de la fenêtre. Ses bordures sont comprises dedans : html garde 400 × 300px, quelle que soit leur épaisseur.

### 2. Des bordures transparentes sur les côtés

Un `Q` est un quart de millimètre, soit 0,945px. `82Q` font 77,48px, et Chrome arrondit une bordure au pixel inférieur : 77px.

`#0000` est un noir transparent. Le vert du canevas se voit à travers. Ces bordures sont invisibles, mais elles prennent de la place : il reste 400 − 2 × 77 = 246px entre elles.

### 3. Des bordures pâles en haut et en bas

`border-block` remplace les bordures du haut et du bas. `25vw` font 25 % des 400px du canevas : 100px. Au milieu, il reste 300 − 2 × 100 = 100px. C'est la bande, de y = 100 à y = 200.

### 4. Les coins font les biais

Dans un coin de la boîte, deux bordures se rencontrent. Chacune s'arrête sur la ligne qui va du coin extérieur au coin intérieur. Avec deux bordures de même épaisseur, cette ligne est à 45°. Ici, l'une fait 100px d'épaisseur et l'autre 77px : en haut à gauche, la ligne va donc de (0 ; 0) à (77 ; 100).

La bordure pâle est d'un côté de cette ligne. La bordure transparente est de l'autre côté, qui reste donc vert. C'est pareil dans les quatre coins : les deux bordures pâles deviennent des trapèzes, et les côtés du canevas deviennent les triangles du nœud papillon.

### 5. body dépasse de html

Le `*` imbriqué vise tout ce qui est dans html. De tout cela, seul body est affiché. En mode quirks, body remplit la hauteur de html, moins ses propres marges. Ici elles sont négatives, elles s'ajoutent donc :

- largeur : 246 + 2 × 34 = 314px ;
- hauteur : 100 + 2 × 34 = 168px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| intérieur de ses bordures | 77 à 323 | 100 à 200 | 246 × 100px |
| body | 43 à 357 | 66 à 234 | 314 × 168px |

### 6. Un cercle sans rien dedans

Le code s'arrête sur `circle(`. À la fin du code, le navigateur ferme tout ce qui est encore ouvert : cela donne `circle()`. Sans rayon, le cercle va du centre au côté le plus proche de la boîte. Les côtés les plus proches de body sont le haut et le bas, à 168 ÷ 2 = 84px. Le disque a donc un rayon de 84px, et son centre est celui du canevas, (200 ; 150).

### 7. Le disque couvre les bordures pâles

body est peint après html, bordures comprises. Le disque a le vert du canevas : dans la bande, il ne se voit pas. Il apparaît seulement là où il couvre les bordures pâles : il dépasse de la bande de 34px en haut et de 34px en bas.

Sur la cible, je mesure :

| | |
| --- | --- |
| bande | y de 100 à 200 |
| disque | y de 66 à 234, rayon de 84px |
| côtés inclinés | des coins du canevas à la bande, qu'ils rejoignent à 77 ou 78px des bords |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un `border` pour les quatre côtés, puis un `border-block` pour deux d'entre eux. Avec `border-inline` et `border-block`, la même image prend 120 caractères. En commençant par la bordure pâle, `border:25vw solid#ebf6f0;border-inline:82Q solid#0000`, elle en prend 114.
- `border-block` doit venir en second. Placé avant (113 caractères aussi), il est remplacé par les bordures transparentes, tout le vert pâle disparaît, et 59 123 pixels changent.
- Les biais ont besoin des bordures transparentes. Sans elles (91 caractères), les bordures pâles sont deux rectangles entiers, et 15 757 pixels changent.
- Ils ont aussi besoin des deux épaisseurs. Avec 100px partout et seulement la couleur qui change, `border:25vw solid#0000;border-block-color:#ebf6f0` (110 caractères), les biais sont à 45°, et 5 116 pixels changent.
- `#0000` laisse voir le vert du canevas. Avec `#4a9a86` pour les bordures des côtés, le code prend 115 caractères.
- `*` donne le vert à html et à body d'un coup. Avec le fond sur `&` seulement (111 caractères), body est transparent, le disque disparaît, et 6 791 pixels changent.
- `circle(` n'a pas besoin de rayon : body a déjà la bonne hauteur. Avec `circle(84px`, la même image prend 117 caractères.
- Avec `border-radius:50%` à la place (113 caractères aussi), body est une ellipse de 314 × 168px, et 6 505 pixels changent. Il faut alors que body soit carré : avec `margin:-34 39`, la même image prend 116 caractères. `clip-path` se contente d'une seule marge.
- Sans la marge (102 caractères), body garde la marge de 8px du navigateur. Le disque a un rayon de 42px, il reste dans la bande, et 7 067 pixels changent.
- Le second `*` est imbriqué, il ne vise donc pas html. Avec `}*{` (113 caractères aussi), html est déplacé et découpé en cercle lui aussi, et 44 945 pixels changent. Avec `}*>*{`, la même image prend 115 caractères.
- `82Q` prend un caractère de moins que `77px`, et `25vw` un de moins que `100px`. Chacune de ces deux valeurs donne la même image en 114 caractères.
- La marge n'a pas d'unité : le mode quirks la lit en pixels. Avec `px`, la même image prend 115 caractères.
- Pas d'espace avant le `#` des bordures. Avec un seul de ces espaces, la même image prend 114 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 124 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 232 pixels diffèrent de la cible, dont 905 de plus de 3 niveaux sur 255. Ils sont tous sur le bord du disque ou sur les côtés inclinés, à moins de 1px. Les couleurs et les bords horizontaux de la bande sont les mêmes.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, html ne remplit plus la hauteur, et 63 139 pixels changent. Ajouter `px` ne suffit pas : body a une hauteur de 0, et 65 102 pixels changent. Avec `height:168px` en plus sur body, la même image revient. Le juge de CSS Battle donne 100 % au code officiel.

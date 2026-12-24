---
title: "Une ombre, trois directions : une flèche de téléchargement en 136 caractères"
ref: 2025-09-19
permalink: /fr/2025/09/19/une-ombre-trois-directions/
description: "Comment html, body et p partagent une seule ombre, et comment deux rotations de 45° l'envoient dans trois directions pour dessiner la cible CSS Battle du 19 septembre 2025."
target: /assets/targets/2025-09-19.png
target_url: https://cssbattle.dev/play/kd1vG0vrlkplA76QfqPg
colors: ["#3e4071", "#eddf5a"]
player: selenit
chars: 136
score: 709.43
match: 100
code: |
  .<p><style>*{box-shadow:5vw 5vw 0 21q#3E4071;margin:230 25%60%60;*{background:#EDDF5A;margin:-186 50 86 90;rotate:45deg;*{margin:6 0 0 5
---

La cible du 19 septembre montre une grande flèche bleu-violet sur un fond jaune. Elle pointe vers une barre horizontale de la même couleur, comme une icône de téléchargement. Ilya Streltsyn dessine tout avec une seule ombre, partagée par html, body et p. body est tourné de 45°, et p de 45° de plus. L'ombre tourne avec eux : elle fait la barre, puis la pointe de la flèche, puis sa tige.

Les **Couleurs pédagogiques** montrent à quelle boîte appartient chaque ombre.

{% include animations/2025-09-19.html lang=page.lang %}

## Le code, aéré

```css
.                                       /* du texte dans body, au-dessus de p */
<p>
<style>
* {                                     /* html, body et p */
  box-shadow: 5vw 5vw 0 21q#3E4071;     /* décalée de 20px, agrandie de 19,84px de chaque côté */
  margin: 230 25%60%60;                 /* html : 240 × 0px */
  * {                                   /* body et p */
    background: #EDDF5A;                /* le canevas */
    margin: -186 50 86 90;              /* body : 100 × 100px */
    rotate: 45deg;                      /* 45° pour body, 90° en tout pour p */
    * {                                 /* p */
      margin: 6 0 0 5                   /* p : 95 × 0px */
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes : html, body et p. Chaque niveau de `*` en saute une :

- le premier `*` vise les trois boîtes ;
- le deuxième, imbriqué, vise body et p ;
- le troisième vise p, parmi les boîtes affichées.

L'ombre est donc sur les trois boîtes, et la rotation seulement sur body et p. Voici les tailles avant les rotations :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 60 à 300 | 230 | 240 × 0px |
| body | 150 à 250 | 44 à 144 | 100 × 100px |
| p | 155 à 250 | 68 | 95 × 0px |

### 2. html est une ligne, son ombre est la barre

Les pourcentages d'une marge se comptent sur la largeur, même en haut et en bas. `25%` fait donc 100px, et `60%` fait 240px. Sur les côtés, il reste 400 − 100 − 60 = 240px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Mais 230 + 240 dépasse 300, sa hauteur est donc de 0.

Une boîte sans hauteur a quand même une ombre. `5vw 5vw` la décale de 20px à droite et de 20px vers le bas. `21q` fait 21 quarts de millimètre, soit 19,84px, et l'agrandit d'autant de chaque côté. La barre fait 240 + 2 × 19,84 = 279,7px de large et 2 × 19,84 = 39,7px de haut.

### 3. body est un carré, son ombre est la pointe

En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges. Cela donne 0 + 186 − 86 = 100px. En largeur, 240 − 90 − 50 = 100px. body commence à y = 230 − 186 = 44.

Une ombre ne se peint jamais sous sa propre boîte. Pour html, il n'y a rien à découper. Pour body, il manque un carré de 100 × 100px. L'ombre ne dépasse qu'à droite et en bas, c'est donc un L en miroir.

Ensuite, `rotate:45deg` tourne body autour de son centre, et l'ombre suit. Le coin du L passe tout en bas : c'est maintenant un V. Le décalage a tourné aussi. 20px à droite et 20px vers le bas deviennent 28,28px tout droit vers le bas.

### 4. p est encore une ligne, son ombre est la tige

p est vide, sa hauteur est donc de 0. Son ombre est une barre de 95 + 2 × 19,84 = 134,7px sur 39,7px.

p est dans body, il tourne donc déjà avec lui. Son propre `rotate:45deg` s'y ajoute : 90° en tout. La barre est verticale, et le décalage part maintenant de 20px à gauche et de 20px vers le bas.

La barre va de x = 180,3 à x = 220, et de y = 30 à y = 164,7. Son bout du bas est posé sur le V.

### 5. Le point pousse p vers le bas

Le point est du texte, directement dans body. Il fait une ligne de 18px de haut dans mon Chrome, et p vient après. Avec les 6px de sa marge, p est à 24px du haut de body.

Sans le point, la marge de p toucherait celle de body, et les deux fusionneraient. body commencerait 6px plus bas, il ne ferait que 94px de haut, et p serait tout en haut.

Le point, lui, ne se voit pas : il est sous l'ombre de p. Quand je retire cette ombre, un petit point noir apparaît vers (192 ; 34).

### 6. Le jaune va au canevas

html n'a pas de fond. Dans ce cas, le navigateur prend celui de body et en peint tout le canevas. p a le même fond, mais il n'a pas de hauteur, il ne peint donc rien.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| tige | 180 à 220 | à partir de 30 |
| flèche entière | 101 à 299 | 30 à 221 |
| barre | 60 à 340 | 230 à 270 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le point coûte un caractère. Sans lui (135 caractères), la tige est 15px trop à droite, le V n'est plus symétrique, et 5 784 pixels changent.
- `rotate:45deg` est écrit une fois et sert deux fois. Sans lui (123 caractères), la barre reste, mais plus rien n'est incliné, et 13 897 pixels changent.
- C'est `21q` qui donne une épaisseur aux deux lignes. Avec `box-shadow:5vw 5vw#3E4071` (130 caractères), la barre et la tige disparaissent, il ne reste qu'un V plus fin et le point, et 22 545 pixels changent.
- `5vw` prend un caractère de moins que `20px`. Avec `20px 20px`, la même image prend 138 caractères.
- `21q` prend aussi un caractère de moins que `20px`, mais ce n'est pas la même longueur. Avec `20px` (137 caractères), 1 646 pixels changent, le long des bords des formes.
- `25%60%60` se passe d'espaces après les `%`. Avec eux, la même image prend 138 caractères. En pixels, `230 100 240 60` donne aussi la même image en 138 caractères.
- C'est la marge du bas qui aplatit html. Avec `60` à la place de `60%` (136 caractères aussi), html fait 10px de haut, body fait 110px de haut, et 9 926 pixels changent.
- Les deux valeurs de p mettent la tige en place. Sans le 5, avec `margin:6 0 0` (134 caractères), elle est 5px plus longue et 1,8px trop à gauche, et 955 pixels changent. Avec `margin:0` (130 caractères), 1 232 pixels changent.
- p, sa règle et le point apportent 5 039 pixels. Le code sans eux prend 115 caractères.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `p{`, la même image prend 138 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 152 caractères.
- Pas d'espace avant le `#` de l'ombre. Avec un espace, la même image prend 137 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 147 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 325 pixels diffèrent de la cible. Ils sont le long des bords des formes, et sur une ligne très pâle qui suit les deux côtés du haut de body. 636 d'entre eux forment le contour de la barre : elle s'arrête 0,16px avant les bords de la cible, parce que `21q` fait un peu moins de 20px. Avec `20px`, la barre est identique, et 1 020 pixels diffèrent encore autour de la flèche.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 44 718 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 18px de haut, et 16 095 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Ce que trois bordures laissent à découvert : neuf barres blanches en 76 caractères"
ref: 2025-07-13
permalink: /fr/2025/07/13/ce-que-trois-bordures-laissent-a-decouvert/
description: "Comment une seule bordure verte sur html, body et p, avec un zoom de 9 sur p, laisse à découvert les neuf barres blanches de la cible CSS Battle du 13 juillet 2025."
target: /assets/targets/2025-07-13.png
target_url: https://cssbattle.dev/play/4K1nE3mlF0aqtgqqb2cE
colors: ["#48bf7d", "#ffffff"]
player: selenit
chars: 76
score: 793.85
match: 100
code: |
  <p>   <style>*{border:solid.85lh#48BF7D;*{margin:80-21;*{margin:-75%4;zoom:9
---

La cible du 13 juillet montre neuf rectangles blancs verticaux sur un fond vert, en trois rangées et trois colonnes. Chacun fait 30 × 80px. Ilya Streltsyn ne les dessine jamais. html, body et p reçoivent la même bordure verte, et p est agrandi neuf fois : sa bordure devient très épaisse. Les neuf rectangles sont ce que les trois bordures laissent à découvert : le blanc de la page.

Les **Couleurs pédagogiques** permettent de distinguer les trois bordures, et la **Vue large** montre jusqu'où p dépasse du canevas.

{% include animations/2025-07-13.html lang=page.lang %}

## Le code, aéré

```css
<p>&nbsp; &nbsp;               /* espace insécable, espace, espace insécable : deux lignes */
<style>
* {                            /* html, body et p */
  border: solid.85lh#48BF7D;   /* 15px sur html et body, 141px sur p, dans mon Chrome */
  * {                          /* body et p */
    margin: 80-21;             /* body : 412 × 110px */
    * {                        /* p */
      margin: -75%4;           /* 286,5px vers le haut, 36px de chaque côté */
      zoom: 9                  /* la bordure, le texte et les 4px, fois 9 */
```

## Comment ça marche

### 1. Trois boîtes, une bordure

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Les règles sont imbriquées. `*` vise tout, le `*` placé dedans demande un parent, et le troisième en demande deux. html ne reçoit donc que la bordure, body reçoit la bordure et `margin:80-21`, et p reçoit la bordure, `margin:-75%4` et `zoom:9`.

`lh` est la hauteur d'une ligne de texte. Sur html et body, une ligne fait 18px de haut dans mon Chrome. 0,85 × 18 = 15,3, et Chrome dessine 15px.

Aucune boîte n'a de fond. La page garde son blanc par défaut, et tout le vert vient des bordures.

| | x | y | taille | bordure |
| --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px | 15px |
| body | -6 à 406 | 95 à 205 | 412 × 110px | 15px |
| p | 45 à 355 | -176,5 à 437,5 | 310 × 614px | 141px |

### 2. html fait le cadre, body sépare les rangées

html remplit le canevas, et sa bordure fait un cadre de 15px. Il reste 370 × 270px à l'intérieur.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de html, moins ses marges : 270 − 2 × 80 = 110px. Sa bordure du haut va de y = 95 à y = 110, celle du bas de y = 190 à y = 205. Elles séparent le canevas en trois rangées.

Sur les côtés, la marge est négative, body s'élargit donc : 370 + 2 × 21 = 412px. Ses bordures gauche et droite tombent sur le cadre de html, vert sur vert.

### 3. p sépare les colonnes

Il reste 382px entre les bordures gauche et droite de body. Une marge en % se calcule sur la largeur, même en haut : 75 % de 382 font 286,5px. p devrait commencer à y = 110, il commence donc à y = -176,5.

`zoom:9` multiplie la marge de 4px : 36px de chaque côté. p fait 382 − 2 × 36 = 310px de large. La marge en % ne change pas : sans le zoom, p commence aussi à y = -176,5.

Le zoom agrandit aussi le texte. Une ligne de p fait 166px de haut, et 0,85 × 166 = 141,1, dessinés sur 141px. Deux bordures de 141px laissent 310 − 2 × 141 = 28px au milieu de p : c'est la colonne centrale. Les deux autres colonnes sont les 30px entre le cadre de html et p.

### 4. Deux lignes vides gardent p ouvert

Les bordures du haut et du bas de p font aussi 141px d'épaisseur. Elles ne doivent rien cacher. L'intérieur de p doit donc être assez haut, et c'est le rôle du texte.

Un espace insécable n'est pas supprimé au début ou à la fin d'une ligne, et il a une largeur : 36px ici. Avec 28px de place, les trois espaces ne tiennent pas sur une ligne. La ligne ne peut se couper qu'à l'espace ordinaire, au milieu. Cela fait deux lignes, avec un espace insécable sur chacune : 2 × 166 = 332px.

L'intérieur de p va de y = -35,5 à y = 296,5. Sa bordure du haut est au-dessus du canevas, et celle du bas commence sur le cadre de html, tout en bas du canevas.

Sur la cible, je mesure :

| | position | taille |
| --- | --- | --- |
| colonnes, x | 15 à 45, 185 à 215, 355 à 385 | 30px |
| rangées, y | 15 à 95, 110 à 190, 205 à 285 | 80px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le texte de p prend trois caractères. Sans lui (73 caractères), p n'a aucune ligne et s'arrête à y = 105,5. Plus bas, rien ne sépare plus les colonnes, et 47 360 pixels changent. Trois espaces ordinaires (76 caractères) ne font pas mieux : ils sont supprimés, et le même nombre de pixels change.
- Chacun des trois espaces compte. Avec un seul espace insécable (74 caractères), ou deux sans espace ordinaire entre eux (75 caractères), p n'a qu'une ligne. Sa bordure du bas commence alors à y = 130,5, et 7 194 pixels changent.
- Un `<br>` peut aussi faire la deuxième ligne. Avec `<br>` et un espace insécable, la même image prend 78 caractères.
- `.85lh` commence par un point, il peut donc coller à `solid`. Avec `15px`, il faut un espace. Le code fait toujours 76 caractères, mais la bordure de p ne fait que 135px, et 2 880 pixels changent.
- `zoom:9` agrandit à la fois la bordure, le texte et la marge. Avec `font:9em'` à la place et `36` pour la marge des côtés, la même image prend 80 caractères.
- Sans le zoom (69 caractères), p reste au-dessus du canevas, et 67 680 pixels changent.
- Les -21px font de la place pour la colonne centrale. Avec `margin:80 0` (75 caractères), p fait 282px de large, juste ses deux bordures. Il ne reste rien entre elles, et 18 780 pixels changent.
- Les -75 % ne font que remonter p. Avec `margin:0 4` (74 caractères), p commence dans body et l'étire à 644px, et 28 308 pixels changent.
- Les règles sont imbriquées. Avec `* *{` et `p{` écrits après la première règle, la même image prend 78 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 83 caractères.
- Pas d'espace avant `.85lh`, avant `#`, avant `-21` ni après `%`. Chacun de ces espaces donne la même image en 77 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 87 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), la colonne centrale fait 28px de large au lieu de 30. Elle va de x = 186 à x = 214, et celle de la cible de x = 185 à x = 215. Cela fait 480 pixels différents, tous dans deux colonnes de pixels, x = 185 et x = 214. Le reste est identique. Les bordures de p font 1px de trop : avec `border-width:15.6px` en plus dans la règle de p, elles font 140px, et aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 55 500 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 71px de haut, et 6 366 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

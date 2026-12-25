---
title: "Un triangle au pied de chaque boîte : une colonne crème à quatre pointes en 118 caractères"
ref: 2025-02-03
permalink: /fr/2025/02/03/un-triangle-au-pied-de-chaque-boite/
description: "Comment html, body et deux p vides, avec la même bordure et rien à l'intérieur, dessinent la colonne crème et les quatre triangles violets de la cible CSS Battle du 3 février 2025."
target: /assets/targets/2025-02-03.png
target_url: https://cssbattle.dev/play/bHKdK1RHDMgFRN3qqNqD
colors: ["#9076d8", "#f5e3b5"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 118
score: 729.91
match: 100
code: |
  <p><p><style>*{background:#9076D8;border:solid 5ch;border-color:#0000#F5E3B5;margin:60 40%0;border-top:0;*{margin:0-40
---

La cible du 3 février montre une colonne crème sur un fond violet. Elle commence près du haut et descend jusqu'au bord du bas. Quatre triangles violets y pointent vers le haut : deux en haut et deux en bas. James Whitehead la dessine avec quatre boîtes qui ont la même bordure et aucune largeur à l'intérieur. Chaque boîte se termine par un triangle, et les quatre boîtes ne s'arrêtent pas à la même hauteur.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes.

{% include animations/2025-02-03.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                            /* deux p vides, l'un après l'autre */
<style>
* {                               /* html, body et les deux p */
  background: #9076D8;            /* le canevas, et les triangles */
  border: solid 5ch;              /* 40px dans mon Chrome */
  border-color: #0000#F5E3B5;     /* bas transparent, côtés crème */
  margin: 60 40%0;                /* html : 80 × 240px */
  border-top: 0;                  /* pas de bordure en haut */
  * {                             /* body et les deux p */
    margin: 0-40                  /* retour sur les bordures du parent */
```

## Comment ça marche

### 1. Quatre boîtes

Le second `<p>` ferme le premier, les deux p se suivent donc dans body. La balise `<style>` se retrouve dans le second. head et style ne sont pas affichés. Il reste quatre boîtes : html, body et les deux p. Le premier `*` les vise toutes. Le `*` imbriqué vise ce qui est dans un autre élément, donc toutes sauf html.

| | x | y | taille | son triangle |
| --- | --- | --- | --- | --- |
| html | 160 à 240 | 60 à 300 | 80 × 240px | 260 à 300 |
| body | 160 à 240 | 60 à 260 | 80 × 200px | 220 à 260 |
| premier p | 160 à 240 | 60 à 100 | 80 × 40px | 60 à 100 |
| second p | 160 à 240 | 100 à 140 | 80 × 40px | 100 à 140 |

### 2. Une boîte sans largeur à l'intérieur

`margin:60 40%0` donne à html 60px en haut, 40 % de chaque côté et 0 en bas. 40 % de 400px font 160px, il reste donc 400 − 2 × 160 = 80px.

`5ch` fait cinq fois la largeur d'un 0 : 40px dans mon Chrome. Les bordures gauche et droite prennent 2 × 40 = 80px. Elles se touchent à x = 200, et le contenu de html fait 0px de large.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 60 = 240px.

### 3. Les raccords en biais

`border-color` a deux valeurs : `#0000`, transparent, pour le haut et le bas, et le crème pour les côtés. `border-top:0` retire ensuite la bordure du haut.

Là où deux bordures se rencontrent, le navigateur coupe l'angle le long d'une ligne qui va du coin extérieur au coin intérieur. En bas à gauche de html, cette ligne va de (160 ; 300) à (200 ; 260). En bas à droite, elle va de (240 ; 300) au même point. La bordure du bas est un triangle de 80px de large et 40px de haut, et il est transparent.

Il n'y a pas de bordure en haut, les côtés y sont donc coupés net.

### 4. Retour sur le parent

body commence dans le contenu de html, qui fait 0px de large, à x = 200. `margin:0-40` lui donne -40px de chaque côté : 0 + 2 × 40 = 80px. Il couvre exactement les bordures gauche et droite de html. Les deux p font la même chose dans body.

En mode quirks, body remplit aussi le contenu de html. Ce contenu s'arrête au-dessus de la bordure du bas de html, body finit donc à y = 260, 40px plus haut que html. Son triangle est lui aussi 40px plus haut.

### 5. Un fond sous la bordure

Les enfants sont peints par-dessus leurs parents. Si body n'avait pas de fond, son triangle laisserait voir les bordures crème de html, et il disparaîtrait. Mais le fond d'une boîte passe aussi sous ses bordures. body a le sien, violet, et c'est lui que son triangle montre. C'est pareil pour les deux p.

Le fond de html va à tout le canevas.

### 6. Deux p en haut, du crème uni au milieu

Les deux p n'ont pas de contenu : 0px, plus une bordure de 40px en bas. Chacun n'est qu'un triangle et ses deux coins crème. La marge imbriquée vaut 0 en haut et en bas, il n'y a donc pas d'espace entre eux : le premier p commence à y = 60, le second à y = 100.

En dessous, de y = 140 à y = 220, on ne voit que les bordures gauche et droite de body : 80px de crème uni. Les bordures de html sont derrière. On ne les voit qu'en bas, de y = 260 à y = 300.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La règle imbriquée ne change que la marge. Sans elle (104 caractères), body et les deux p gardent les marges de html : ils partent vers la droite et vers le bas, et 13 080 pixels changent. Avec `margin:0` (115 caractères), chaque boîte commence 40px plus à droite que son parent, et 12 240 pixels changent.
- Le fond doit être sur les quatre boîtes. Avec `&{background:#9076D8}` pour html seulement (120 caractères), trois triangles disparaissent, et 4 920 pixels changent.
- `#0000` prend deux caractères de moins que `#9076D8`. Avec le violet à sa place, la même image prend 120 caractères, ou 119 sans son `#`.
- `border-top:0` doit venir après `border`. Placé avant (118 caractères aussi), ou retiré (105 caractères), chaque boîte a une bordure transparente en haut, html fait 320px de haut, et 8 320 pixels changent.
- `border:solid 5ch` et `border-top:0` sont plus courts que la liste des trois épaisseurs. Avec `border:solid;border-width:0 5ch 5ch`, la même image prend 124 caractères.
- `5ch` prend un caractère de moins que `40px` ou `10vw`. Chacune de ces deux valeurs donne la même image en 119 caractères.
- `40%0` se passe d'espace après le `%`. `160 0` donne la même image en 119 caractères.
- Le 0 à la fin de `margin:60 40%0` fait descendre html jusqu'au bord du bas. Sans lui (117 caractères), html fait 180px de haut, et 4 960 pixels changent.
- Pas d'espace dans `#0000#F5E3B5` ni dans `0-40`. Chacun de ces espaces coûterait un caractère, pour la même image en 119.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 122 caractères.
- La seconde règle est imbriquée. Écrite après la première, avec `}* *{`, la même image prend 120 caractères.
- Un `<p>`, c'est un triangle. Avec un seul (115 caractères), le deuxième triangle disparaît, et 1 640 pixels changent.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 128 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 320 pixels diffèrent de la cible. Ils sont tous sur les bords en biais des triangles, 80 pour chaque triangle. Sur les 160 pixels des bords gauches, la cible est violette là où mon rendu est à mi-chemin entre le violet et le crème : l'écart va jusqu'à 55 niveaux sur 255. Sur les 160 pixels des bords droits, il est de 1 niveau. Tout le reste est identique.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 42 560 pixels changent. Ajouter `px` ne suffit pas : html ne fait plus que 160px de haut et body 120px, et 6 560 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

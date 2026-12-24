---
title: "Une bordure en tirets, utilisée deux fois : six blocs sur deux tiges en 98 caractères"
ref: 2025-12-28
permalink: /fr/2025/12/28/une-bordure-en-tirets-utilisee-deux-fois/
description: "Comment html et body dessinent les deux colonnes de la cible CSS Battle du 28 décembre 2025 avec une bordure en tirets, deux marges et un scale."
target: /assets/targets/2025-12-28.png
target_url: https://cssbattle.dev/play/TQ5YYBnyq8rIuAm5DUNB
colors: ["#74b15c", "#1a552b"]
player: selenit
chars: 98
score: 757.19
match: 100
code: |
  <style>*{border-inline:dashed 64q#1A552B;margin:-52 90;*{background:#74B15C;margin:-18;scale:2.5.5
---

La cible du 28 décembre montre deux colonnes vert sombre sur un fond vert clair. Chacune est une tige qui va de haut en bas, avec trois blocs plus larges posés dessus. Ilya Streltsyn écrit une seule bordure en tirets, que html et body reçoivent tous les deux. Sur html, elle fait les deux tiges. Sur body, élargi et aplati par `scale`, elle fait les six blocs.

Les **Couleurs pédagogiques** distinguent html de body, et la **Vue large** montre les tirets qui dépassent du canevas.

{% include animations/2025-12-28.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html et body */
  border-inline: dashed 64q #1A552B;   /* gauche et droite, 60px */
  margin: -52 90;                  /* html : les tiges */
  * {                              /* body : les blocs */
    background: #74B15C;           /* part sur le canevas */
    margin: -18;
    scale: 2.5 .5;                 /* plus large, deux fois moins haut */
```

## Comment ça marche

### 1. Deux éléments, une bordure

La page n'a aucune balise visible. Le `<style>` se retrouve dans head, qui n'est pas affiché. Il ne reste que html et body.

Le `*` extérieur vise les deux : ils reçoivent donc tous les deux la bordure. Ici, `border-inline` ne dessine que les côtés gauche et droit. `64q`, c'est 60,47px, et Chrome dessine 60px.

Le `*` imbriqué demande un élément placé dans un autre. Il vise body, pas html. Sur body, sa marge de -18 remplace celle du `*` extérieur.

### 2. La boîte de html

Les marges de 90 laissent 400 − 90 − 90 = 220px de large : 60 pour chaque bordure, et 100 entre les deux.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Avec des marges de -52, cela fait 300 + 52 + 52 = 404px. html va de y = -52 à y = 352 : il dépasse du canevas en haut et en bas.

### 3. Les tirets de html

Je mesure des tirets de 120px, deux fois la largeur de la bordure. Une bordure de 404px en contient trois, avec deux trous de 22px :

| | y |
| --- | --- |
| premier tiret | -52 à 68 |
| trou | 68 à 90 |
| deuxième tiret | 90 à 210 |
| trou | 210 à 232 |
| troisième tiret | 232 à 352 |

Le canevas coupe le premier et le dernier.

### 4. La boîte de body

body part de l'intérieur de html, qui fait 100 × 404px. Avec des marges de -18, il en dépasse de 18px de chaque côté : 136 × 440px.

Ses bordures font aussi 60px de large, il ne reste donc que 136 − 60 − 60 = 16px entre elles. Ses tirets font aussi 120px de long. Dans 440px, trois tirets laissent deux trous de 40px.

### 5. Le scale

`scale:2.5.5` contient deux nombres : 2.5 pour la largeur, .5 pour la hauteur. body change de taille autour de son centre, qui est celui du canevas, (200 ; 150).

| | avant | après |
| --- | --- | --- |
| body | 136 × 440 | 340 × 220 |
| un tiret | 60 × 120 | 150 × 60 |
| trou entre deux tirets | 40 | 20 |
| écart entre les deux bordures | 16 | 40 |

body va maintenant de x = 30 à x = 370, et de y = 40 à y = 260. Ses tirets sont les six blocs : x de 30 à 180 et de 220 à 370, y de 40 à 100, de 120 à 180 et de 200 à 260.

### 6. Les tiges entre les blocs

body est peint par-dessus html. Ses blocs du haut et du bas recouvrent les trous de html, de 68 à 90 et de 210 à 232. Entre les blocs, de 100 à 120 et de 180 à 200, on voit le deuxième tiret de html. Les tiges paraissent donc continues : 60px de large, de x = 90 à 150 et de x = 250 à 310.

Cela marche parce que body ne peint pas son fond dans sa propre boîte. html n'a pas de fond, celui de body part donc sur le canevas. Il le couvre en entier, et reste derrière les deux bordures.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- html et body sont gratuits : ils existent sans aucune balise.
- La bordure est écrite une seule fois, pour les deux. La règle imbriquée ne change que ce qui diffère.
- `scale` tire une autre forme de la même bordure. Sans lui (86 caractères), les tirets de body restent à 60px de large et 120px de haut, et 44 160 pixels changent.
- `2.5.5` se passe d'espace : le second point commence un nouveau nombre. Avec `2.5 .5`, la même image prend 99 caractères. Avec `2.5` seul (96 caractères), body devient aussi 2,5 fois plus haut, les blocs forment deux colonnes pleines, et 21 600 pixels changent.
- Le -52 de html agrandit aussi body : -18 suffit donc sur ses quatre côtés. Avec `margin:0 90` pour html et `margin:-70-18` pour body, la même image prend 99 caractères. Avec `0 90` et -18 (96 caractères), chaque bordure n'a que deux tirets, et 30 960 pixels changent.
- Le fond est dans la règle imbriquée. Dans la règle extérieure, le code est aussi long, mais html a aussi un fond. body peint alors le sien, qui cache les tiges entre les blocs : 4 800 pixels changent. Avec le fond sur html seulement, `&{background:#74B15C}*{…`, la même image prend 100 caractères.
- `border` prend 7 caractères de moins que `border-inline` (91 caractères), mais dessine aussi les côtés du haut et du bas, et 29 680 pixels changent.
- `64q` prend un caractère de moins que `60px`. Avec `60px`, la même image prend 99 caractères.
- Pas d'unité dans les marges : le mode quirks les lit en pixels. Avec `px`, la même image prend 104 caractères.
- Les règles sont imbriquées. Avec `}*>*{` pour body, la même image prend 100 caractères. Avec `}body{`, elle en prend 101.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 108 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sont ignorées, et 69 360 pixels changent. Avec les `px` en plus, 68 400 pixels changent encore : rien ne donne de hauteur à html et body, et il ne reste que le fond. Avec aussi `height:404px` pour html et `height:440px` pour body, l'image est de nouveau celle de la cible. Le juge de CSS Battle donne 100 % au code officiel.

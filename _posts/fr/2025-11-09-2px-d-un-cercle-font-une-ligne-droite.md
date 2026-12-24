---
title: "2px d'un cercle font une ligne droite : deux triangles et un hexagone en 108 caractères"
ref: 2025-11-09
permalink: /fr/2025/11/09/2px-d-un-cercle-font-une-ligne-droite/
description: "Comment les coins de deux dégradés ronds, étirés par border-image, dessinent les triangles et l'hexagone de la cible CSS Battle du 9 novembre 2025."
target: /assets/targets/2025-11-09.png
target_url: https://cssbattle.dev/play/4QYPrdduN1r6DhCGVuuX
colors: ["#394257", "#d9d9d9", "#6f9893"]
player: selenit
chars: 108
score: 742.9
match: 100
code: |
  <style>*{*{--c:#394257 4271%;margin:-8 160}border-image:2/50%radial-gradient(4q,var(--c,#cccb 6578%),#6F9893
---

La cible du 9 novembre montre deux grands triangles gris clair sur un fond bleu-vert. Ils pointent vers l'extérieur, à gauche et à droite. Entre les deux se trouve un hexagone bleu-gris. Ilya Streltsyn dessine tous ces bords en biais avec des dégradés ronds. `border-image` ne garde que 2px dans chaque coin du dégradé, et les étire beaucoup. Sur un morceau aussi court, le bord d'un cercle a l'air droit.

Les **Couleurs pédagogiques** permettent de distinguer html et body, et la **Vue large** montre les deux cercles.

{% include animations/2025-11-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et tout ce qu'il contient */
  * {                           /* body, dans html */
    --c: #394257 4271%;         /* sa couleur et son rayon à lui */
    margin: -8 160              /* 80 × 316px */
  }
  border-image:
    2 / 50%                     /* des coins de 2px, étirés à la moitié de la boîte */
    radial-gradient(
      4q,                       /* un cercle, 100 % = 3,78px */
      var(--c, #cccb 6578%),    /* html n'a pas de --c : il prend #cccb 6578% */
      #6F9893                   /* tout ce qui est hors du disque */
```

## Comment ça marche

### 1. Une règle, deux boîtes

`*` vise html et body. Les deux reçoivent le même `border-image`. Le `*` imbriqué ne vise que ce qui est dans html : body reçoit donc une marge et une variable, `--c`, et html ne les a pas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 160 à 240 | -8 à 308 | 80 × 316px |

Il n'y a pas de doctype, la page est donc en mode quirks : body y remplit la hauteur de html, moins ses propres marges. Ici elles sont négatives : 300 + 2 × 8 = 316px. Sur les côtés, 400 − 2 × 160 = 80px.

### 2. Deux disques nets

`4q` fait 3,78px (1q est un quart de millimètre, soit 0,945px). C'est le rayon du dégradé, les pourcentages des arrêts se comptent donc à partir de lui :

- sur html, `var(--c,…)` ne trouve pas de `--c` et prend ce qui suit la virgule : `#cccb` jusqu'à 6578 %, soit 248,6px ;
- sur body, `--c` existe : `#394257` jusqu'à 4271 %, soit 161,4px.

`#6F9893` n'a pas de position. Comme dernier arrêt, il serait à 100 %, mais un arrêt ne peut pas venir avant le précédent. Il commence donc au même endroit, et le bord du disque est net.

Le dégradé a la taille de sa boîte. Le coin de html est à 250px du centre, 1,4px plus loin que le bord du disque. Le coin de body est à 163px du centre, 1,6px plus loin que le bord. Chaque image est un disque qui remplit presque tout, avec une minuscule pointe bleu-vert dans chaque coin.

### 3. Une image de bordure sans bordure

Aucune bordure n'est déclarée, et le `border-width` calculé vaut 0px. Dans mon Chrome, l'image est peinte quand même, car le `50%` lui donne sa propre largeur : la moitié de la boîte de chaque côté.

Le `2` coupe l'image à 2px de chaque côté. Cela donne quatre coins de 2 × 2px. Avec `50%` de chaque côté, ces quatre coins couvrent toute la boîte, et il ne reste pas de place pour les côtés ni pour le milieu.

| | coin | étiré à | largeur | hauteur |
| --- | --- | --- | --- | --- |
| html | 2 × 2px | 200 × 150px | × 100 | × 75 |
| body | 2 × 2px | 40 × 158px | × 20 | × 79 |

### 4. Pourquoi les bords sont à 45°

Près d'un coin, le bord du cercle est perpendiculaire à la ligne qui va du centre au coin. Sur html, cette ligne avance de 200px sur le côté et de 150px en hauteur. Le bord, lui, avance de 3px sur le côté quand il descend de 4px : il est trop pentu.

Mais le coin est étiré à 200 × 150px, les mêmes proportions que cette ligne. Les 3px deviennent 300, et les 4px aussi : 3 × 100 = 4 × 75. Le bord est à 45°. Il se passe la même chose sur body, avec 40 et 158. Cela marche pour n'importe quelle boîte, tant que le dégradé est un cercle et que chaque coin prend la moitié de la boîte.

Le bord reste un arc, mais presque plat. J'ai calculé sa courbure : au plus 0,3px sur html, et 0,2px sur body.

### 5. body couvre html

Seul, html montre un grand losange gris, de x = 24 à x = 376 dans mon Chrome. Le canevas en coupe le haut et le bas. `#cccb` est translucide : sur le blanc de la page, il donne un mélange de `#d9d9d9` et de `#dadada` dans mon Chrome. La cible a `#d9d9d9`.

Sur body, la même construction donne aussi un losange, mais plus large que la boîte. Les côtés de body le coupent, et il devient un hexagone.

body est peint par-dessus html. Hors de l'hexagone, il est bleu-vert et opaque, il cache donc le milieu du losange gris. Il en reste deux triangles.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| triangle de gauche | 23 à 160 | 13 à 287 |
| triangle de droite | 240 à 377 | 13 à 286 |
| hexagone | 160 à 240 | 79 à 220 |

Ces limites comptent aussi les pixels qui ne sont couverts qu'en partie.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Quand des pixels changent, je compte ceux qui bougent de plus de 2 niveaux sur 255.

- Le dégradé est écrit une seule fois pour deux boîtes. Avec un `border-image` pour html et un pour body, sans variable, la même image prend 141 caractères.
- La variable contient une couleur et sa position, `#394257 4271%`, pas seulement une couleur. Un seul `--c` change les deux.
- Les valeurs de html sont dans le repli de `var()`. Avec `--c:#cccb 6578%` déclaré sur `*` et `var(--c)` dans le dégradé, la même image prend 112 caractères.
- La règle de body est imbriquée. Avec `* *{…}*{…}`, côte à côte, la même image prend 110 caractères.
- `4q` fait du dégradé un cercle. Sans lui (105 caractères), le dégradé est une ellipse, ses pourcentages partent d'une taille bien plus grande, et le bleu-vert disparaît : 74 266 pixels changent.
- `4q` sert aussi de petite unité pour les arrêts : 1 % fait 0,04px. Un pas aussi petit compte, car les coins sont étirés. Avec `6577%`, les triangles gris perdent 5px de long et 2 570 pixels changent. Avec `4270%`, l'hexagone perd 3px en haut et en bas, et 480 pixels changent.
- En pixels, avec `248.62px` et `161.42px`, le code prend 114 caractères, et 166 pixels changent.
- `#cccb` prend deux caractères de moins que `#d9d9d9`. Avec `#d9d9d9` (110 caractères), aucun pixel ne bouge de plus de 1 niveau. Le `b` est nécessaire : avec `#ccc` (107 caractères), les triangles sont trop foncés, et 37 654 pixels changent.
- Le `-8` rend body plus haut. Avec `margin:0 160` (107 caractères) et les mêmes pourcentages, le coin de body n'est plus qu'à 155px du centre, à l'intérieur du disque. Tout body est bleu-gris, et 15 920 pixels changent.
- Aucune bordure n'est à déclarer, grâce au `50%`. Sans lui, `border-image:2 radial-gradient(…` (105 caractères) ne peint rien, et la page est blanche.
- Pas d'espace après le `%`. Avec un espace, la même image prend 109 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 112 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 118 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 842 pixels diffèrent de la cible de plus de 2 niveaux. Ils sont tous le long des bords des formes, à 1px au plus. Sur la cible, les bords en biais sont lissés. Dans mon rendu, ils sont faits de petites marches. Le gris varie aussi de 1 niveau d'un pixel à l'autre.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body n'a plus de hauteur, et l'image est perdue. Avec `px` en plus, html et body n'ont plus de hauteur du tout, et la page est blanche. Le juge de CSS Battle donne 100 % au code officiel.

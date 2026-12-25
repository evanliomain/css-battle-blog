---
title: "Quatre carrés coupent l'anneau rose : quatre barres et une forme entaillée en 113 caractères"
ref: 2025-03-24
permalink: /fr/2025/03/24/quatre-carres-coupent-l-anneau-rose/
description: "Comment une bordure double sur html et les quatre coins d'une border-image sur body dessinent la cible CSS Battle du 24 mars 2025."
target: /assets/targets/2025-03-24.png
target_url: https://cssbattle.dev/play/IScMrBlxMRQCvNXcrBx0
colors: ["#e3516e", "#69284a", "#66284a"]
player: selenit
chars: 113
score: 736.25
match: 100
code: |
  <style>*{border:double 64q#524d;margin:30;*{background:#E3516E;margin:-40;border-image:conic-gradient(#66284A 0 0
---

La cible du 24 mars montre un grand rectangle prune sur un fond rose vif, avec des découpes roses : une grande forme aux coins entaillés au milieu, une barre horizontale au-dessus et une en dessous, une barre verticale à sa gauche et une à sa droite. Ilya Streltsyn donne à html une bordure double : le vide entre ses deux traits est un anneau rose. Quatre carrés prune, les coins de body, coupent ensuite cet anneau en quatre barres et entaillent la forme du milieu.

Les **Couleurs pédagogiques** permettent de distinguer html et body.

{% include animations/2025-03-24.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et tous les autres éléments */
  border: double 64q#524d;      /* trait 20px, vide 20px, trait 20px */
  margin: 30;                   /* html : 340 × 240px */
  * {                           /* body : tout ce qui est dans html */
    background: #E3516E;        /* va au canevas */
    margin: -40;                /* 300 × 200px */
    border-image:
      conic-gradient(
        #66284A 0 0             /* une couleur unie, seulement aux coins */
```

## Comment ça marche

### 1. Deux boîtes, deux niveaux de `*`

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise tous les éléments. Le second, imbriqué dans le premier, vise tous ceux qui sont dans un autre élément : body, mais pas html. Les deux sélecteurs ont le même poids, zéro. Pour body, c'est donc la dernière marge écrite qui gagne.

| | bordure | marge | fond | border-image |
| --- | --- | --- | --- | --- |
| html | double, 60px | 30px | aucun | aucune |
| body | double, 60px | -40px | `#E3516E` | `#66284A` uni |

La page n'a pas de doctype, elle est donc en mode quirks. Les marges sans unité sont lues en pixels, et html et body remplissent la hauteur, moins leurs marges.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 30 à 370 | 30 à 270 | 340 × 240px |
| intérieur des bordures de html | 90 à 310 | 90 à 210 | 220 × 120px |
| body | 50 à 350 | 50 à 250 | 300 × 200px |

### 2. Une bordure double, trois fois 20px

Un `q` est un quart de millimètre, `64q` fait donc 60,47px. Chrome ramène une bordure à un nombre entier de pixels : 60px. `double` les partage en trois : un trait de 20px, un vide de 20px, un trait de 20px.

De l'extérieur vers l'intérieur, html a donc un cadre prune, un anneau rose, un second cadre prune, puis son intérieur.

### 3. Le rose vient du canevas

Le fond rose est écrit pour body, mais il ne reste pas dans sa boîte. html n'a pas de fond, c'est donc le canevas qui prend celui de body. Il remplit les 400 × 300px, derrière html. Il se voit autour de html, dans le vide de sa bordure et à l'intérieur.

### 4. body donne quatre carrés

L'intérieur de html fait 220 × 120px. La marge de -40px agrandit body de 40px de chaque côté : 300 × 200px. Son bord tombe pile sur le bord intérieur du premier trait prune, à x = 50 et y = 50.

body a aussi la bordure de 60px, mais `border-image` remplace ses deux traits par une image. Le dégradé n'a qu'une couleur, avec deux positions, `0 0` : l'image est d'un prune uni.

Une image de bordure est découpée en neuf morceaux : quatre coins, quatre côtés et un milieu. Ici, la taille de la découpe n'est pas écrite, elle vaut donc 100 %. Chaque coin prend alors toute l'image, et il ne reste rien pour les côtés. À chaque coin de body, il y a un carré de 60 × 60px, et rien entre eux.

### 5. Ce que couvrent les carrés

body est peint après html, les carrés passent donc sur sa bordure. À chaque coin, les 3 600 pixels d'un carré tombent sur trois zones :

- 2 000 pixels de l'anneau rose. L'anneau perd ses quatre coins, et il reste quatre barres ;
- 1 200 pixels du trait intérieur, déjà prune ;
- 400 pixels de l'intérieur de html : une entaille de 20 × 20px.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| rectangle prune | 30 à 370 | 30 à 270 | 340 × 240px |
| barres horizontales | 110 à 290 | 50 à 70, 230 à 250 | 180 × 20px chacune |
| barres verticales | 50 à 70, 330 à 350 | 110 à 190 | 20 × 80px chacune |
| forme du milieu | 90 à 310 | 90 à 210 | 220 × 120px, moins 20 × 20px à chaque coin |

### 6. Deux prunes qui se ressemblent

`#524d` est le raccourci de `#552244dd` : un prune foncé, opaque à 87 %. Sur le rose, je mesure `#69284a` dans mon Chrome. Les carrés sont en `#66284a`. Les deux prunes n'ont que trois niveaux de rouge d'écart, trop peu pour que cela se voie.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `#524d` a deux caractères de moins que `#66284A`. Avec `#66284A` sur la bordure (115 caractères), 32 000 pixels changent, de trois niveaux de rouge.
- Les carrés ne peuvent pas prendre `#524d` aussi. Ce code fait 111 caractères, mais les carrés sont peints sur le trait intérieur de html. Les deux prunes transparents s'y ajoutent, et 4 800 pixels foncent nettement.
- `border` est écrit une seule fois pour les deux boîtes : body a besoin de ses 60px pour les carrés. Avec `&` à la place du premier `*` (113 caractères aussi), seul html a une bordure. Il n'y a plus de carrés, l'anneau reste entier, et 14 400 pixels changent.
- `border-image` n'a pas de taille de découpe. Avec un `1` après le dégradé (115 caractères), les côtés sont peints aussi : body devient un cadre uni, et 31 200 pixels changent.
- Sans `border-image` (73 caractères), body garde sa bordure double. Un de ses traits remplit le vide de html, et 35 200 pixels changent.
- `0 0` fait un dégradé avec une seule couleur. Avec la couleur écrite deux fois, `#66284A,#66284A`, la même image prend 117 caractères.
- `conic-gradient` a un caractère de moins que `linear-gradient`. Avec une couleur unie, l'image est la même.
- `double` donne les barres pour un caractère de plus que `solid`. Avec `solid` (112 caractères), les quatre barres disparaissent, et 10 400 pixels changent.
- Le fond doit être dans la seconde règle. Dans la première (113 caractères aussi), html l'a également, et celui de body reste dans sa boîte. Il cache le trait intérieur de html, et 10 400 pixels changent.
- Sans `margin:-40` (102 caractères), body garde la marge de 30px. Il ne fait que 160px de large, html s'étire à 300px de haut, et 41 600 pixels changent.
- `64q` a un caractère de moins que `60px`, et donne la même image.
- Les règles sont imbriquées. Avec `*{` et `* *{` écrits côte à côte, la même image prend 115 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 117 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 114 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 124 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords sont exactement au bon endroit. Seul le prune de la bordure n'est pas tout à fait le même : `#69284a` dans mon rendu, `#66284a` dans la cible. Cela fait trois niveaux de rouge, sur 32 000 pixels. Les carrés et le rose sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 65 984 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, html ne fait que 160px de haut, et 36 000 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

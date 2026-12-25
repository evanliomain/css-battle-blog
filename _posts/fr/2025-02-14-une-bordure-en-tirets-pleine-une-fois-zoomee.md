---
title: "Une bordure en tirets, pleine une fois zoomée : deux briques de jeu en 92 caractères"
ref: 2025-02-14
permalink: /fr/2025/02/14/une-bordure-en-tirets-pleine-une-fois-zoomee/
description: "Comment une seule bordure en tirets sur html et body, et un zoom sur body, dessinent les plots et les barres de la cible CSS Battle du 14 février 2025."
target: /assets/targets/2025-02-14.png
target_url: https://cssbattle.dev/play/gZFQG5LS2PukCCEkUBFq
colors: ["#75cf34", "#963032"]
player: levito
chars: 92
score: 766.44
match: 100
code: |
  <style>*{margin:80 150;border-block:5vw dashed#963032;*{zoom:2;margin:0-5;background:#75CF34
---

La cible du 14 février montre deux blocs rouge brique sur un fond vert vif. Ils ressemblent à des briques de jeu : celle du haut a deux plots sur le dessus, et celle du bas est son image dans un miroir. Veit Lehmann écrit une seule bordure en tirets pour html et pour body. Sur html, ses tirets font les quatre plots. Sur body, `zoom:2` la rend si épaisse qu'il n'y a plus de place pour un vide : elle devient deux barres pleines.

Les **Couleurs pédagogiques** permettent de distinguer la bordure de html de celle de body.

{% include animations/2025-02-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                   /* html et body */
  margin: 80 150;                     /* html : 100 × 140px */
  border-block: 5vw dashed#963032;    /* 20px, en haut et en bas seulement */
  * {                                 /* body seulement */
    zoom: 2;                          /* bordure : 40px */
    margin: 0-5;                      /* 0 -10px après le zoom : 120px de large */
    background: #75CF34               /* va à tout le canevas */
```

## Comment ça marche

### 1. Deux boîtes, deux règles

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le second est imbriqué dans le premier, il ne vise donc que ce qui est dans un autre élément : ici, body. body reçoit les déclarations des deux règles. Les deux marges se contredisent, et celle de la règle imbriquée gagne parce qu'elle vient après. La bordure n'est écrite que dans la première règle, body la garde donc.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 150 à 250 | 80 à 220 | 100 × 140px |
| body | 140 à 260 | 100 à 200 | 120 × 100px |

### 2. html fait les plots

`margin:80 150` laisse 400 − 2 × 150 = 100px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 80 = 140px, bordures comprises.

`border-block` dessine les bordures du haut et du bas, et ne touche pas aux côtés. `5vw` fait 5 % des 400px du canevas : 20px.

Dans mon Chrome, la longueur d'un tiret est le double de l'épaisseur de la bordure : 40px ici. La bordure commence et finit toujours par un tiret entier. Sur 100px, cela donne un tiret de 40px, un vide de 20px et un tiret de 40px. Ce sont les deux plots, en haut comme en bas.

### 3. Le zoom change les tirets en barre

body a la même bordure, mais `zoom:2` la double. Le zoom s'applique aussi aux `vw` : je mesure 40px.

Un tiret devrait alors faire 80px de long. Il en faudrait 160 pour en mettre deux, et body ne fait que 120px de large. Dans ce cas, Chrome ne laisse aucun vide. J'ai vérifié avec une bordure de 40px sur des boîtes de plusieurs largeurs :

| largeur | ce que Chrome dessine |
| --- | --- |
| 120px | une barre pleine |
| 160px | une barre pleine |
| 161px | deux tirets de 64,5px, un vide de 32px |
| 200px | deux tirets de 80px, un vide de 40px |

La bordure de body est donc toujours en tirets dans le code, mais elle paraît pleine : deux barres de 120 × 40px.

### 4. body dépasse, et laisse un espace

Le zoom double aussi la marge. `margin:0-5` devient 0 en haut et en bas, et -10px sur les côtés. body fait 100 + 2 × 10 = 120px de large, et les barres dépassent des plots de 10px de chaque côté.

Pour la hauteur, le mode quirks aide encore : body remplit l'intérieur de html, entre ses deux bordures. Cela fait 140 − 2 × 20 = 100px. Les barres en prennent 2 × 40. Les 20px qui restent sont l'espace entre les deux briques.

Les plots touchent les barres, parce que body commence juste là où la bordure de html finit.

### 5. Un seul fond pour le canevas

Seul body a un fond. Quand html n'en a pas, le navigateur peint celui de body sur tout le canevas. C'est le vert autour des briques, entre elles, et entre les plots.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| plots du haut | 150 à 190, 210 à 250 | 80 à 100 | 40 × 20px chacun |
| barre du haut | 140 à 260 | 100 à 140 | 120 × 40px |
| barre du bas | 140 à 260 | 160 à 200 | 120 × 40px |
| plots du bas | 150 à 190, 210 à 250 | 200 à 220 | 40 × 20px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure fait deux choses. Avec une deuxième bordure pour body, `border-block:10vw solid#963032`, et `margin:0-10` à la place du zoom, la même image prend 117 caractères.
- `zoom:2` est plus court qu'une deuxième épaisseur. Avec `border-width:10vw;margin:0-10` sur body, la même image prend 104 caractères.
- Sans `zoom:2` (85 caractères), la bordure de body fait 20px d'épaisseur, et ses vides reviennent. 6 400 pixels changent.
- `dashed` ne sert qu'aux plots. Avec `solid` (91 caractères), les quatre plots deviennent deux barres de 100px, et 800 pixels changent.
- `border-block` évite les côtés. Avec `border` (86 caractères), les deux boîtes ont des bordures sur les côtés, les deux briques se rejoignent, et 4 000 pixels changent. Avec `border-inline:0` ajouté après, la même image prend 102 caractères.
- Avec `margin:0` pour body (90 caractères), les barres ne font que 100px de large, et 1 600 pixels changent. Sans aucune marge dans la règle imbriquée (81 caractères), body prend celle de html. Sa largeur tombe à 0, il ne reste que les deux plots du haut, et 11 200 pixels changent.
- La règle imbriquée vient après la marge partagée. Placée tout au début de la première règle (92 caractères aussi), elle perd : la marge de html l'emporte sur body, et les mêmes 11 200 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, `*{` puis `* *{`, elles donnent la même image en 94 caractères. Avec `body{` pour la règle imbriquée, il en faut 95.
- `5vw` prend un caractère de moins que `20px`.
- `0-5` et `dashed#963032` se passent d'espace. Avec les deux espaces, la même image prend 94 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 98 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 102 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), chaque bord tombe sur le même pixel que sur la cible. La cible est une image JPEG, ses couleurs varient donc un peu autour de celles du code.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 41 792 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, l'espace entre les briques disparaît, et 4 800 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

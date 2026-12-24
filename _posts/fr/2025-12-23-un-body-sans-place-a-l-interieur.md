---
title: "Un body sans place à l'intérieur : trois blocs et deux disques en 115 caractères"
ref: 2025-12-23
permalink: /fr/2025/12/23/un-body-sans-place-a-l-interieur/
description: "Comment un body de 20px de large, fait seulement de bordures en tirets et agrandi 4 × 5 fois, devient la colonne de la cible CSS Battle du 23 décembre 2025."
target: /assets/targets/2025-12-23.png
target_url: https://cssbattle.dev/play/CWggCCsKLlttsJS55Fl6
colors: ["#2d3464", "#d95362", "#dacfa3"]
player: emohdaziz
chars: 115
score: 733.67
match: 100
code: |
  <stYle>&{*{margin:118 190;scale:4 5;border:11Q dashed#2d3464}background:0/50%radial-gradient(1Q,#d95362,5ch,#dacfa3
---

La cible du 23 décembre montre une colonne bleu nuit coupée en trois blocs, entre deux disques rouges, sur un fond sable. Mohamed Ali rend body si étroit que ses bordures prennent toute la largeur. Leurs tirets forment les trois blocs, une fois agrandis 4 fois en largeur et 5 fois en hauteur. Un seul dégradé, sur deux tuiles côte à côte, dessine les disques.

Les **Couleurs pédagogiques** montrent quelle bordure dessine quoi, et où le fond se répète.

{% include animations/2025-12-23.html lang=page.lang %}

## Le code, aéré

```css
<stYle>
& {                              /* html */
  * {                            /* body */
    margin: 118 190;             /* laisse une boîte de 20 × 64px */
    scale: 4 5;                  /* 4 fois plus large, 5 fois plus haut */
    border: 11Q dashed #2d3464;  /* tracée sur 10px d'épaisseur */
  }
  background:
    0 / 50%                      /* tuiles de 200px de large */
    radial-gradient(
      1Q,                        /* un cercle de 0,945px de rayon */
      #d95362,                   /* rouge */
      5ch,                       /* une indication de couleur, au-delà du rayon */
      #dacfa3                    /* sable */
```

## Comment ça marche

### 1. Deux éléments

Au premier niveau de la feuille de style, `&` vise l'élément racine, html. Le `*` imbriqué vise tout ce qui est dans html. Parmi ces éléments, seul body est affiché : head et style ne le sont pas.

body reçoit donc la bordure, et html le fond. Ce fond est écrit après la règle imbriquée, mais il appartient toujours à `&`.

`<stYle>` marche comme `<style>` : HTML ne tient pas compte des majuscules dans les noms de balises.

### 2. Une boîte de 20 × 64px

La page n'a pas de doctype, elle est donc en mode quirks. Les marges s'y passent d'unité, et body remplit la hauteur de la fenêtre moins ses marges.

- Largeur : 400 − 2 × 190 = 20px.
- Hauteur : 300 − 2 × 118 = 64px.

La boîte va de (190 ; 118) à (210 ; 182). Son centre est celui du canevas.

### 3. Des bordures sans rien entre elles

`11Q` fait 10,39px, et Chrome arrondit cette bordure à 10px. Les bordures gauche et droite prennent 10 + 10 = 20px : toute la boîte. Le contenu de body fait 0px de large.

Les deux bordures se touchent, et leurs tirets forment une seule colonne. Les bordures du haut et du bas ne remplissent qu'un triangle à chaque bout, à l'intérieur du premier et du dernier tiret.

### 4. Trois tirets

Dans mon rendu, chaque tiret fait 20px de long, le double de l'épaisseur. Un côté commence et finit par un tiret entier, et les trous se partagent le reste. Sur 64px, cela donne 20 + 2 + 20 + 2 + 20.

body n'a pas de fond : les trous laissent voir celui de html.

### 5. L'agrandissement

`scale:4 5` rend body 4 fois plus large et 5 fois plus haut, autour de son centre (200 ; 150). La boîte mesure alors 80 × 320px, de (160 ; −10) à (240 ; 310).

| | avant | après | visible |
| --- | --- | --- | --- |
| premier tiret | y = 118 à 138 | y = −10 à 90 | 0 à 90 |
| deuxième tiret | y = 140 à 160 | y = 100 à 200 | 100 à 200 |
| troisième tiret | y = 162 à 182 | y = 210 à 310 | 210 à 300 |

Les trous passent de 2px à 10px. Le premier et le dernier bloc perdent chacun 10px hors du canevas.

### 6. Deux tuiles

Le fond de html couvre tout le canevas, sous body. Dans `0/50%`, le `0` est la position et `50%` la taille : une tuile fait 200px de large. La hauteur n'est pas donnée, le dégradé prend donc les 300px.

La tuile commence à x = 0 et se répète. Il y en a donc deux, centrées en (100 ; 150) et (300 ; 150).

### 7. Le 5ch entre deux virgules

`1Q` est le rayon du cercle, 0,945px. Par défaut, les couleurs passeraient du rouge au sable à l'intérieur de ce rayon.

Une longueur seule entre deux couleurs est une indication de couleur. Elle dit où placer le milieu du mélange. Ici, c'est `5ch`, soit 40px dans mon rendu. Le sable devrait être à 0,945px, mais une position ne peut pas venir avant la précédente : il est repoussé à 40px aussi. Avant ce point, la première couleur remplit tout. Après, il n'y a que du sable. Le bord est net.

Sur la cible, la colonne va de x = 160 à 240. Les trous sont à y = 90 à 100 et à y = 200 à 210. Les disques font 80px de large, de x = 60 à 140 et de x = 260 à 340, centrés à y = 150.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul mot fait les trois blocs. Avec `solid` à la place de `dashed` (114 caractères), la colonne est une seule barre, et 1 600 pixels changent : les deux trous.
- `scale` a deux valeurs parce que les blocs ne sont pas carrés. Avec `scale:5` (113 caractères), la colonne fait 100px de large, et 5 600 pixels changent. Avec `scale:4` (113 caractères), les blocs font 80px de haut, et 6 400 pixels changent.
- Sans `scale`, `margin:-10 160;border:40px dashed#2d3464` donne directement à body sa taille finale, en 106 caractères. Mais les tirets font alors 80px de long et les trous 40px : 4 800 pixels changent.
- `11Q` profite de l'arrondi des bordures. Avec `10px`, la même image prend 116 caractères. Avec `10q` (115 caractères), la bordure fait 9px d'épaisseur : les trous s'agrandissent, une fente s'ouvre au milieu de la colonne, et 3 840 pixels changent.
- L'indication de couleur donne un bord net avec une seule longueur. `#d95362 5ch,#dacfa3` est l'écriture la plus courante : elle donne la même image, avec les mêmes 115 caractères.
- Sans l'indication (111 caractères), les disques disparaissent, et 10 048 pixels changent.
- `5ch` prend un caractère de moins que `40px`, avec lequel la même image prend 116 caractères.
- `1Q` fait du dégradé un cercle. Sans lui (112 caractères), c'est une ellipse qui atteint les coins de la tuile. Les couleurs se mélangent partout, et 97 594 pixels changent. Avec `0` à la place (114 caractères), les disques disparaissent, et 10 048 pixels changent.
- `1Q` prend un caractère de moins que `1px`, avec lequel la même image prend 116 caractères.
- `0/50%` dessine deux disques avec un seul dégradé. Sans lui (110 caractères), il n'y a qu'un disque, caché derrière la colonne, et 10 048 pixels changent.
- Le `0` est obligatoire avant la barre oblique, et c'est aussi la bonne position. Avec `50%/50%` (117 caractères), les tuiles se décalent de 100px, les disques sont coupés par les bords du canevas, et 15 072 pixels changent.
- Le `*` imbriqué est plus court que deux règles séparées. Avec `body{…}html{…`, la même image prend 121 caractères. Avec `*+*{…}&{…`, elle en prend 117.
- Le fond est écrit en dernier, sa parenthèse peut donc rester ouverte. Avec le fond en premier, la même image prend 116 caractères.
- Pas d'unité dans la marge. Avec `118px 190px`, la même image prend 119 caractères.
- Pas d'espace avant le `#` de la couleur de bordure. Avec un espace, la même image prend 116 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image prend 125 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bords des blocs sont exactement ceux de la cible. La cible est un JPEG, ses couleurs varient donc un peu. 400 pixels en diffèrent de plus de 20 niveaux sur un canal, tous à moins de 6px du contour d'un disque.

Le body agrandi descend jusqu'à y = 310, la page peut donc défiler de 10px. Mon rendu cache la barre de défilement. Avec une barre de 15px, la fenêtre ne fait plus que 385px de large. Les tuiles rétrécissent, et les disques se décalent vers la gauche : ils commencent à x = 56 et x = 249. La colonne reste en place.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, et 56 732 pixels changent. Avec en plus `118px 190px`, body ne fait que 20px de haut. Il n'y a qu'un seul bloc, et 22 960 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

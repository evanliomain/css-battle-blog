---
title: "L'ombre laisse le dessus en blanc : un rouleau de ruban adhésif en 131 caractères"
ref: 2025-04-12
permalink: /fr/2025/04/12/l-ombre-laisse-le-dessus-en-blanc/
description: "Comment un seul box-shadow, avec une deuxième ombre cachée dans le repli de var(), dessine le rouleau de ruban adhésif de la cible CSS Battle du 12 avril 2025."
target: /assets/targets/2025-04-12.png
target_url: https://cssbattle.dev/play/vlaMjXUreTJvLIrZ1Vk1
colors: ["#e3cc9e", "#995757", "#ffffff", "#6c3232"]
player: selenit
chars: 131
score: 714.77
match: 100
code: |
  <style>*{margin:40 50;border-radius:4cm/5vw;*{margin:10 80 190;--s:#6C3232}box-shadow:inset 0-45vw var(--s,#995757,0 0 0 1in#E3CC9E
---

La cible du 12 avril ressemble à un rouleau de ruban adhésif. Sur un fond beige, il y a un grand cylindre brun rosé, vu légèrement d'en haut. Le dessus est une ellipse blanche, avec une ellipse brun foncé plus petite au milieu. Ilya Streltsyn dessine tout avec `box-shadow`, sur html et body seulement. Une ombre intérieure peint le côté du cylindre et laisse le dessus en blanc. Une deuxième ombre, glissée dans la valeur de repli d'une variable, peint le fond.

Les **Couleurs pédagogiques** permettent de distinguer les ombres, et la **Vue large** montre où vont leurs formes hors du canevas.

{% include animations/2025-04-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                               /* html, puis body */
  margin: 40 50;                  /* html : 300 × 220px */
  border-radius: 4cm/5vw;         /* 151 et 20px, puis réduits */
  * {                             /* body seulement */
    margin: 10 80 190;            /* 140 × 20px */
    --s: #6C3232                  /* sa propre couleur d'ombre */
  }
  box-shadow: inset 0-45vw        /* remontée de 180px */
    var(--s,                      /* body : --s, une seule ombre */
      #995757,                    /* html : fin de la première ombre */
      0 0 0 1in#E3CC9E            /* html : une deuxième, de 96px */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, et aucun des deux n'est affiché. Il reste deux boîtes : html et body.

`*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html : body est donc la seule boîte affichée qu'il touche. Les deux sélecteurs ont le même poids : pour la marge, c'est le dernier écrit qui gagne.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre moins ses marges, et body remplit html moins les siennes.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 50 à 350 | 40 à 260 | 300 × 220px |
| body | 130 à 270 | 50 à 70 | 140 × 20px |

### 2. Des rayons trop grands

`4cm/5vw` donne un rayon horizontal de 151,2px et un rayon vertical de 20px. Deux coins côte à côte demandent 302,4px, et html ne fait que 300px de large. Le navigateur réduit alors tous les rayons de la boîte du même facteur, jusqu'à ce qu'ils tiennent.

| | facteur | rayons |
| --- | --- | --- |
| html | 300 / 302,4 = 0,992 | 150 × 19,8px |
| body | 140 / 302,4 = 0,463 | 70 × 9,3px |

Sur les deux boîtes, les deux coins se rejoignent au milieu. Le haut de html est une demi-ellipse, et le bas aussi. Ses côtés sont droits. body est presque une ellipse : il ne reste que 1,5px de bord droit de chaque côté.

### 3. L'ombre peint le côté

Une ombre `inset` fonctionne comme un trou. Le trou a la forme de la boîte, et l'ombre est peinte partout dans la boîte sauf dans le trou. Sans décalage, le trou remplit la boîte et rien ne se voit.

`0-45vw` remonte le trou de 45 % de 400px : 180px. Il n'y a ni flou ni étalement. Le trou de html va maintenant de y = -140 à y = 80. En dessous, la boîte est peinte en `#995757`.

### 4. Pourquoi la partie blanche est une ellipse

Ce qui reste, c'est la partie de html encore dans le trou :

- son bord du haut est le haut de html, une demi-ellipse de y = 40 à y = 59,8 ;
- son bord du bas est le bas du trou, l'autre moitié, de y = 60,2 à y = 80.

Les deux moitiés font 300px de large et ont les mêmes rayons. Ensemble, elles forment une ellipse de 300 × 40px. Le décalage doit valoir la hauteur de html moins celle de l'ellipse : 220 − 40 = 180px.

Aucune boîte n'a de fond. Le blanc, c'est la page elle-même : avec un fond vert sur html, cette ellipse devient verte.

### 5. Une virgule dans le repli

`var(--s,…)` veut dire : la valeur de `--s`, ou sinon la valeur de repli. Le repli commence après la première virgule et va jusqu'à la parenthèse fermante. Les autres virgules en font partie. Ici, la parenthèse n'est jamais fermée, le repli va donc jusqu'à la fin du code : `#995757,0 0 0 1in#E3CC9E`.

Sur html, `--s` n'existe pas. Une fois le repli en place, la virgule sépare deux ombres :

- `inset 0-45vw #995757`, le côté du cylindre ;
- `0 0 0 1in#E3CC9E`, une ombre extérieure sans décalage, étalée de 96px.

L'ombre extérieure dépasse html de 96px de chaque côté, de x = -46 à x = 446 et de y = -56 à y = 356. Ses coins sont arrondis, mais ils tournent hors du canevas : à x = 0, elle commence déjà à y = -28. Tout le canevas autour de html est donc beige. Une ombre extérieure n'est jamais peinte sous sa propre boîte, et l'ellipse reste blanche.

### 6. Une seule ombre pour body

body a `--s:#6C3232`. Le repli ne sert pas, et la deuxième ombre disparaît avec lui. J'ai vérifié les valeurs calculées dans Chrome :

| | ombres | couleurs |
| --- | --- | --- |
| html | 2 : intérieure, puis extérieure | `#995757`, `#e3cc9e` |
| body | 1 : intérieure | `#6c3232` |

body ne fait que 20px de haut. Remonté de 180px, son trou est bien au-dessus de lui, de y = -130 à y = -110. body est peint en entier en brun foncé.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| cylindre, dessus compris | 50 à 350 | 40 à 260 | 300 × 220px |
| ellipse blanche | 50 à 350 | 40 à 80 | 300 × 40px |
| ellipse foncée | 130 à 270 | 50 à 70 | 140 × 20px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule variable change la couleur et retire une ombre. Avec une liste de deux ombres pour html et `box-shadow:inset 0 1in#6C3232` pour body, la même image prend 140 caractères.
- La deuxième ombre doit être dans le repli. Avec la parenthèse fermée juste après `#995757` (132 caractères), body reçoit aussi l'ombre beige. Elle cache le dessus du cylindre, et 30 424 pixels changent.
- Sans `--s` (119 caractères), body reçoit les deux ombres de html, et 32 540 pixels changent.
- L'ombre vient en dernier, sa parenthèse peut donc rester ouverte. Elle n'a pas non plus besoin de `;` devant elle, car une accolade la précède. Avec la règle de body à la fin, la même image prend 132 caractères.
- La marge de html doit rester avant la règle imbriquée. Placée après (131 caractères aussi), elle s'applique aussi à body, qui fait alors 200 × 140px, et 29 375 pixels changent.
- `4cm` dépasse de peu la moitié des 300px. Avec `3cm`, les deux coins de html ne se rejoignent plus, et 2 058 pixels changent. Avec `5cm`, les bouts sont plus plats, et 1 956 pixels changent.
- `50%` est aussi court que `4cm`, mais sur body ce sont alors les 20px de rayon vertical qui fixent le facteur : les rayons font 35 × 10px, et body est plat en haut et en bas. 693 pixels changent.
- `1in` prend un caractère de moins que `96px`. `1cm` est aussi court, mais l'ombre est trop étroite : 18 405 pixels changent.
- `5vw` prend un caractère de moins que `20px`, et `45vw` un de moins que `180px`. Chacune de ces deux valeurs donne la même image en 132 caractères.
- La troisième valeur de `margin:10 80 190` fixe la hauteur de body. Avec `10 80` (127 caractères), body fait 200px de haut, et 27 547 pixels changent.
- Les règles sont imbriquées. Côte à côte, avec `* *{` pour body, la même image prend 134 caractères.
- Pas d'espace avant le `-`, ni avant le `#` de la deuxième ombre. Chacun ferait 132 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 141 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 141 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 226 pixels diffèrent de la cible. Si je donne à chaque pixel la plus proche des quatre couleurs, 441 diffèrent. Tous ceux-là sont à moins de 1px du bord d'une courbe. Les côtés droits du cylindre sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 99 590 pixels changent. Ajouter `px` ne suffit pas : html fait alors 190px de haut, body fait 0px de haut, et 17 703 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

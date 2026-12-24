---
title: "Une barre vue à travers deux trous : un rouleau à pâtisserie en 138 caractères"
ref: 2025-12-12
permalink: /fr/2025/12/12/une-barre-vue-a-travers-deux-trous/
description: "Comment une seule liste box-shadow, avec deux fins, laisse deux trous par où la page nue apparaît en barre blanche, dans la cible CSS Battle du 12 décembre 2025."
target: /assets/targets/2025-12-12.png
target_url: https://cssbattle.dev/play/04qOOQ8L0ItT3GmlNId6
colors: ["#243d83", "#000e37", "#63b476", "#ffffff"]
player: selenit
chars: 138
score: 707.36
match: 100
code: |
  <style>*{margin:135 80;*{margin:-35 30;--s:inset#243D83,inset -5em 0 0 37q#000E37}border-radius:2in;box-shadow:-5em 0 var(--s,0 2in#63B476
---

La cible du 12 décembre ressemble à un rouleau à pâtisserie sur un fond vert : un rouleau bleu aux bouts ronds, un disque bleu nuit à son bout gauche, et une barre blanche qui dépasse des deux côtés. Ilya Streltsyn ne peint jamais la barre. C'est la page nue, vue à travers un trou dans l'ombre de html, puis à travers un second trou dans une ombre de body.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres, et la **Vue large** montre jusqu'où va la verte.

{% include animations/2025-12-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html (et body, pour la suite) */
  margin: 135 80;                /* html : 240 × 30px */
  * {                            /* body */
    margin: -35 30;              /* 180 × 100px, dépasse de html */
    --s: inset#243D83,           /* fin de la première ombre : le bleu */
         inset -5em 0 0 37q#000E37    /* seconde ombre : le bleu nuit */
  }
  border-radius: 2in;            /* les deux boîtes sont des pilules */
  box-shadow: -5em 0             /* 80px vers la gauche, pour les deux */
    var(--s, 0 2in#63B476        /* pas de --s sur html : le vert */
```

## Comment ça marche

### 1. Deux boîtes sans fond

La balise `<style>` se retrouve dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur. `*` vise les deux, et le `*` imbriqué vise ce qui est dans html, donc body. Les deux règles fixent la marge avec le même poids. Celle qui est imbriquée vient après, c'est donc elle qui gagne sur body.

La page n'a pas de doctype, elle est donc en mode quirks : les nombres sans unité sont des pixels, et html et body remplissent la hauteur qu'on leur laisse.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 80 à 320 | 135 à 165 | 240 × 30px |
| body | 110 à 290 | 100 à 200 | 180 × 100px |

Les marges de -35px rendent body plus haut que html : 30 + 2 × 35 = 100px.

`border-radius:2in` fait 192px, plus que ce que les boîtes peuvent contenir. Le navigateur réduit le rayon à la moitié de la hauteur : 15px pour html, 50px pour body.

### 2. Une liste, deux fins

`box-shadow` commence par `-5em 0` : 80px vers la gauche. La suite vient de `var(--s,…)`.

- html n'a pas de `--s`. Il prend la valeur de repli, son ombre est donc `-5em 0 0 2in#63B476`.
- body a un `--s`. Sa liste est `-5em 0 inset#243D83,inset -5em 0 0 37q#000E37` : deux ombres intérieures. Le mot `inset` peut venir après les longueurs, la première ombre peut donc être coupée au milieu.

### 3. Le vert, et le premier trou

L'ombre de html s'étend de 192px de chaque côté. Elle va de x = -192 à x = 432, et de y = -57 à y = 357. Ses coins sont arrondis, mais dans mon Chrome les quatre courbes restent hors du canevas : tout est vert.

Tout, sauf html lui-même. Une ombre extérieure n'est pas peinte sous sa propre boîte, même quand elle est décalée. html n'a pas de fond, on y voit donc la page, qui est blanche. Ce trou est une pilule de 240 × 30px : la barre entière.

### 4. Le bleu nuit, et le second trou

Une ombre intérieure peint l'intérieur de la boîte, sauf un trou. Le trou a la forme de la boîte. Les décalages le déplacent, et l'étalement le rétrécit.

Pour l'ombre bleu nuit, le trou part 80px plus à gauche, et perd 37q sur chaque bord. 1q est un quart de millimètre, 37q font donc 34,96px. Le trou fait 180 − 2 × 34,96 = 110,08px de large et 30,08px de haut, de x = 64,96 à x = 175,04. C'est la hauteur de la barre.

body est transparent, on voit donc la barre à travers ce trou. Elle s'arrête à x = 175, avec un bout rond : le rayon passe de 50px à environ 15px.

### 5. Le bleu, par-dessus, laisse un disque

L'ombre bleue a le même décalage, et pas d'étalement. Son trou est aussi grand que body, de x = 30 à x = 210. Elle ne peint donc que ce qui est à droite de cette pilule.

La première ombre d'une liste est peinte au-dessus : le bleu couvre le bleu nuit. Ce qui reste du bleu nuit est entre le bout gauche de body, à x = 110, et le bout droit du trou, à x = 210. Ces deux bouts sont des demi-cercles de 50px de rayon, et ils ont le même centre, (160 ; 150). Ensemble, ils font un disque de 100px.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre blanche, partie gauche | 80 à 175 | 135 à 165 |
| barre blanche, partie droite, à mi-hauteur | 290 à 320 | 135 à 165 |
| bord droit du disque bleu nuit | 210 | 100 à 200 |
| bord droit du bleu | 290 | 100 à 200 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable partage `box-shadow:-5em 0` entre les deux boîtes. Avec un `box-shadow` complet pour chaque boîte, html n'a plus besoin du décalage, et la même image prend 141 caractères.
- La valeur de repli économise une déclaration. Avec `--s:0 2in#63B476;` dans la règle extérieure et `var(--s` seul, la même image prend 142 caractères.
- La règle de body est imbriquée. Avec un `* *{` séparé après la première règle, la même image prend 141 caractères.
- La barre n'a pas de couleur dans le code. Avec un fond rouge sur html, 3 565 pixels changent, tous dans la barre.
- `37q` prend un caractère de moins que `35px`. Avec `35px` (139 caractères), 48 pixels changent, tous sur le bout rond de la barre.
- `-5em` prend un caractère de moins que `-80px`. Avec `-80px` deux fois, la même image prend 140 caractères.
- `2in` prend deux caractères de moins que `192px`. L'étalement doit être assez grand : avec `1in` à cet endroit (138 caractères aussi), le vert s'arrête à x = 336 et ne va que de y = 39 à y = 261, et 46 738 pixels changent.
- L'ordre des deux ombres intérieures compte. Avec le bleu nuit en premier (138 caractères aussi), il couvre tout le bleu, et 8 149 pixels changent.
- Sans l'ombre bleu nuit (112 caractères), le vert et la barre se voient à la place du disque, et 6 365 pixels changent.
- Sans les -35px, avec `margin:0 30` (136 caractères), body ne fait que 30px de haut, et 12 663 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 146 caractères.
- Pas d'espace avant les trois `#`. Avec ces espaces, la même image prend 141 caractères.
- Rien n'est fermé à la fin, pas même `var(`. Avec `)}</style>` en plus, la même image prend 148 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bords rectilignes tombent sur les mêmes pixels que dans la cible. Mais 117 759 pixels diffèrent de mon rendu. 100 363 d'entre eux sont dans l'aplat vert, à un niveau près : (99 ; 180 ; 118) dans mon rendu, c'est-à-dire `#63b476`, et (100 ; 180 ; 119) dans la cible. La cible est un JPEG. 2 563 pixels diffèrent de plus de 8 niveaux, et tous sont à moins de 8px d'un bord. Le plus grand écart est de 187 niveaux, en (163 ; 164) et (169 ; 161), sur le bout rond de la barre : clair dans mon rendu, presque bleu nuit dans la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 60 871 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il fait 0px de haut, et 17 675 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

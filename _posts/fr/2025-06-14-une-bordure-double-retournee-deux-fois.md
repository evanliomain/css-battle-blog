---
title: "Une bordure double retournée deux fois : une spirale carrée en 110 caractères"
ref: 2025-06-14
permalink: /fr/2025/06/14/une-bordure-double-retournee-deux-fois/
description: "Comment une bordure double sur html, body et p, deux retournements et quatre marges sans espace dessinent la spirale carrée de la cible CSS Battle du 14 juin 2025."
target: /assets/targets/2025-06-14.png
target_url: https://cssbattle.dev/play/bT5gudVnaZSI0TN0lB5X
colors: ["#6592cf", "#f7cb71"]
player: wvYqvf1Y8cUV15EJ55lbS5uQOLJ3
chars: 110
score: 740.2
match: 100
code: |
  <p><style>*{margin:60 90;background:#6592CF;border:64q double#F7CB71;border-top:0;*{scale:-1;margin:0-60-20-20
---

La cible du 14 juin montre une spirale carrée jaune d'or sur un fond bleu. Son trait fait 20px d'épaisseur, et l'écart entre deux tours aussi. suie San donne la même bordure `double`, sans côté haut, à html, body et p. Chaque boîte dessine deux U, l'un dans l'autre. body est retourné, p l'est une fois de plus, et les U se rejoignent en une seule ligne.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2025-06-14.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide */
<style>
* {                             /* html, body et p */
  margin: 60 90;                /* html : 220 × 180px */
  background: #6592CF;          /* le canevas, et la couleur qui cache */
  border: 64q double#F7CB71;    /* 60px : un trait, un vide, un trait */
  border-top: 0;                /* ouverte en haut */
  * {                           /* body et p */
    scale: -1;                  /* comme un demi-tour */
    margin: 0-60-20-20          /* 0 -60px -20px -20px */
```

## Comment ça marche

### 1. Une bordure, deux traits

`1q` est un quart de millimètre, soit 0,945px. `64q` fait 60,47px, et le navigateur arrondit une bordure au pixel entier inférieur : 60px. `double` la coupe en trois parts égales : un trait de 20px, un vide de 20px, un trait de 20px. C'est exactement le rythme de la spirale.

`border-top:0` ouvre la boîte vers le haut. Il reste deux U, l'un dans l'autre.

### 2. html, la plus grande boîte

60px en haut et en bas, 90px de chaque côté : html fait 400 − 2 × 90 = 220px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 60 = 180px. Entre ses bordures, il reste une zone de 100 × 120px.

### 3. body passe par-dessus les bordures

`*{…}` dans `*{…}` vise tout ce qui est à l'intérieur d'un autre élément, donc body et p, mais pas html. Ils ont leurs propres marges : 0 en haut, -60px à droite, -20px en bas et à gauche.

Une marge négative rend la boîte plus grande que la place disponible :

- largeur : 100 + 20 + 60 = 180px ;
- hauteur : 120 + 20 = 140px, car body remplit aussi html en mode quirks.

À gauche, body couvre le trait intérieur de html. À droite, il couvre toute la bordure de html.

### 4. Le premier retournement

`scale:-1` retourne la boîte de gauche à droite et de haut en bas. Le résultat est le même qu'un demi-tour autour de son centre. body reste à la même place, mais ses deux U s'ouvrent maintenant vers le bas.

Son trait extérieur longe le haut de la spirale. À droite, il tombe sur le trait extérieur de html, et les deux ne font qu'une barre.

### 5. Le second retournement

p est dans body, il est donc retourné avec lui. Ses marges sont les mêmes que celles de body, mais dans le body retourné, les 60px sont à gauche et les 20px à droite. Il fait 60 + 20 + 60 = 140px sur 60px. Il n'a pas de contenu, sa hauteur est donc seulement celle de sa bordure du bas.

Puis p reçoit son propre `scale:-1`. Deux demi-tours s'annulent : p s'ouvre vers le haut, comme html. Ses traits commencent là où ceux de body sont coupés, à y = 140. Son U intérieur n'a plus de hauteur : c'est juste une barre de 60 × 20px, le bout intérieur de la spirale.

| | x | y | taille | ouverture |
| --- | --- | --- | --- | --- |
| html | 90 à 310 | 60 à 240 | 220 × 180px | en haut |
| body | 130 à 310 | 60 à 200 | 180 × 140px | en bas |
| p | 130 à 270 | 140 à 200 | 140 × 60px | en haut |

### 6. Ce que cachent les fonds

Le fond de html va à tout le canevas. body et p ont la même couleur, et ils couvrent une partie de la boîte du dessous. Presque partout, les traits couverts sont sous un autre trait. Il n'y a que deux exceptions, deux carrés de 20 × 20px :

- en (250 ; 80), le fond de body cache un morceau du trait intérieur de html ;
- en (170 ; 160), le fond de p cache un morceau du trait intérieur de body.

Avec body et p transparents, seuls ces 800 pixels changent. Mais chaque carré relierait deux tours de la spirale.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `double` dessine deux tours avec une seule bordure. Avec `solid` (109 caractères), la spirale devient un bloc plein avec une petite fente, et 14 800 pixels changent.
- `64q` prend un caractère de moins que `60px` ou `15vw`. Chacune de ces deux valeurs donne la même image en 111 caractères. L'arrondi est indispensable : avec `63q` (110 caractères), la bordure fait 59px d'épaisseur, et 1 782 pixels changent.
- `border-top:0` vient après la bordure complète. Placé avant (110 caractères aussi), le côté haut revient sur les trois boîtes, et 20 800 pixels changent. Avec `border:double#F7CB71;border-width:0 64q 64q`, la même image prend 116 caractères.
- `scale:-1` fait le travail de `rotate:180deg` ou de `rotate:.5turn`. Avec l'un ou l'autre, la même image prend 115 caractères.
- Une seule règle retourne les deux boîtes. Sans `scale` (101 caractères), 3 200 pixels changent.
- `0-60-20-20` se passe d'espaces : le signe moins suffit à commencer un nouveau nombre. Avec des espaces, la même image prend 113 caractères.
- Cela ne marche que sans unité. Après `px`, un signe moins serait lu comme un morceau de l'unité. Avec `60px 90px` et `0-60px -20px -20px`, la même image prend 122 caractères.
- La quatrième valeur de la marge rend la gauche et la droite différentes. Avec `0-60-20` (107 caractères), body est aussi large que html, les boîtes ne sont plus décalées, et 4 000 pixels changent.
- Le fond est sur `*`, pas seulement sur html. Avec `&{background:#6592CF}` (112 caractères), body et p sont transparents, et les 800 pixels des deux carrés changent.
- `<p>` coûte trois caractères. Sans lui (107 caractères), il manque le centre de la spirale, et 2 800 pixels changent.
- Le `*` imbriqué est plus court qu'une seconde règle. Avec `}* *{`, la même image prend 112 caractères.
- Pas d'espace avant le `#` de la couleur de la bordure. Avec un espace, la même image prend 111 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 120 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 56 560 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, html ne fait que 140px de haut, et 8 400 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

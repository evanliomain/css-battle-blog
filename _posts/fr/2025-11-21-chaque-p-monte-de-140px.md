---
title: "Chaque p monte de 140px : sept pilules en 133 caractères"
ref: 2025-11-21
permalink: /fr/2025/11/21/chaque-p-monte-de-140px/
description: "Comment trois p vides, remontés par une marge négative, et trois ombres chacun dessinent les sept pilules de la cible CSS Battle du 21 novembre 2025."
target: /assets/targets/2025-11-21.png
target_url: https://cssbattle.dev/play/PFs2OfTjQUUy6j3zN2qv
colors: ["#a455d9", "#c899e8"]
player: eguiluz
chars: 133
score: 712.6
match: 100
code: |
  <p><p><p><style>*{background:#a455d9;margin:54 50-314;p{height:120;border-radius:1in;color:#fff6;box-shadow:0 129Q,30vw 2in,-30vw 2in
---

La cible du 21 novembre montre sept pilules lilas sur un fond violet, en trois colonnes. Il y a deux pilules entières de chaque côté. Les trois de la colonne du milieu sont décalées d'un demi-pas : les bords du canevas coupent la première et la dernière. David Eguiluz empile trois p vides de bas en haut, avec une grande marge négative. Chaque p a trois ombres. Les p ne se voient pas : toutes les pilules sont des ombres.

Les **Couleurs pédagogiques** montrent quel p fait quelle pilule, et la **Vue large** montre le troisième p et les deux pilules qui tombent hors du canevas.

{% include animations/2025-11-21.html lang=page.lang %}

## Le code, aéré

```css
<p><p><p>                     /* trois boîtes, l'une après l'autre dans body */
<style>
* {                           /* html, body et les trois p */
  background: #a455d9;        /* le canevas, et les boîtes à ne pas voir */
  margin: 54 50 -314;         /* 54px en haut, 50px sur les côtés, -314px en bas */
  p {
    height: 120;              /* 100 × 120px */
    border-radius: 1in;       /* 96px, ramenés à 50px */
    color: #fff6;             /* blanc à 40 %, pour les ombres */
    box-shadow:               /* sans couleur : celle du texte est utilisée */
      0 129Q,                 /* colonne du milieu, 121,89px plus bas */
      30vw 2in,               /* colonne de droite : 120px à droite, 192px plus bas */
      -30vw 2in               /* colonne de gauche : 120px à gauche, 192px plus bas */
```

## Comment ça marche

### 1. Une marge sur trois niveaux

Le navigateur ajoute html, head et body. Un nouveau `<p>` ferme le précédent, les trois p se suivent donc dans body. La balise `<style>` se retrouve dans le troisième p. Elle n'est pas affichée, et les trois p sont vides.

`*` donne la même marge à html, à body et aux p. Sur les côtés, elle s'additionne : 400 − 6 × 50 = 100px de large pour p, de x = 150 à x = 250.

En haut, html est à 54px. Ensuite, les marges du haut de body et du premier p fusionnent en une seule, de 54px. Le premier p commence donc à y = 54 + 54 = 108.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge ou une hauteur sans unité est lue en pixels.

### 2. Chaque p monte

Entre deux p, la marge du bas du premier (-314px) et la marge du haut du suivant (54px) fusionnent aussi. Quand l'une est négative, elles s'additionnent : 54 − 314 = -260px. Le premier p fait 120px de haut, le suivant commence donc à 120 − 260 = -140px, c'est-à-dire 140px plus haut.

| | x | y |
| --- | --- | --- |
| premier p | 150 à 250 | 108 à 228 |
| deuxième p | 150 à 250 | -32 à 88 |
| troisième p | 150 à 250 | -172 à -52 |

Le troisième p est entièrement hors du canevas.

### 3. Un rayon trop grand

`1in` fait 96px. Deux arrondis de 96px ne tiennent pas sur un côté de 100px : le navigateur les réduit à 50px. Le haut et le bas sont des demi-cercles, avec 20px de côté droit entre les deux.

### 4. Neuf ombres, sept pilules

Sans flou et sans agrandissement, une ombre est une copie de la boîte. Chaque p en a trois :

| | milieu | côtés |
| --- | --- | --- |
| décalage | 0 ; 121,89px | ±120px ; 192px |
| premier p | y = 229,89 à 349,89 | y = 300 à 420 |
| deuxième p | y = 89,89 à 209,89 | y = 160 à 280 |
| troisième p | y = -50,11 à 69,89 | y = 20 à 140 |

Les deux ombres de côté du premier p commencent juste au bas du canevas : on ne les voit jamais. Il reste sept ombres.

Les décalages placent les colonnes en quinconce : 192 − 121,89 = 70,11px, environ la moitié du pas de 140px.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| pilules des côtés, en haut | 30 à 130, 270 à 370 | 20 à 140 | 100 × 120px chacune |
| pilules des côtés, en bas | 30 à 130, 270 à 370 | 160 à 280 | 100 × 120px chacune |
| milieu, en haut | 150 à 250 | 0 à 70 | 100 × 70px |
| milieu | 150 à 250 | 90 à 210 | 100 × 120px |
| milieu, en bas | 150 à 250 | 230 à 300 | 100 × 70px |

### 5. Pourquoi les p montent

Les p ont le violet du canevas, ils ne s'y voient donc pas. Mais une boîte violette pourrait cacher une pilule. L'ombre du milieu du deuxième p tombe sur la boîte du premier p, et celle du troisième p sur la boîte du deuxième.

Les p sont peints dans l'ordre du code. L'ombre du deuxième p vient après la boîte du premier, elle passe donc par-dessus. J'ai placé les trois mêmes boîtes dans l'ordre inverse, le premier p en haut : deux pilules du milieu sont alors presque entièrement couvertes, et 14 163 pixels changent.

### 6. Du blanc à 40 % fait le lilas

Dans le code, les ombres n'ont pas de couleur. Elles prennent donc celle du texte. `#fff6` est le raccourci de `#ffffff66`, un blanc à 40 %. Sur `#a455d9`, il donne `#c899e8`, le lilas que je mesure sur la cible. Aucune ombre n'en recouvre une autre, les sept pilules ont donc le même lilas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La marge est écrite une seule fois pour html, body et p. Avec une marge sur p seulement, `margin:108 142-368` (body garde alors ses 8px par défaut), la même image prend 135 caractères.
- Sans le `-314` (129 caractères), les p descendent au lieu de monter. Il ne reste que la pilule du premier p, le deuxième p en cache une partie, et 57 110 pixels changent.
- Chaque `<p>` prend 3 caractères. Avec deux p (130 caractères), les trois pilules du troisième p manquent, et 26 008 pixels changent.
- La couleur est écrite une seule fois, dans `color`. Avec `#fff6` dans chaque ombre, la même image prend 136 caractères.
- `#fff6` prend deux caractères de moins que `#c899e8`. Avec la couleur opaque, le code prend 135 caractères, et 1 523 pixels changent, d'un niveau par canal au maximum.
- `129Q` prend un caractère de moins que `122px`. Avec `122px`, le code prend 134 caractères, et 376 pixels changent.
- `2in` prend deux caractères de moins que `192px`, et il est là deux fois : avec `192px`, la même image prend 137 caractères. `30vw` en prend un de moins que `120px` : avec `120px`, la même image prend 135 caractères.
- `1in` prend un caractère de moins que `50px`. Avec `50px`, la même image prend 134 caractères.
- Pas besoin d'espace avant un signe moins : `50-314` contient deux valeurs. Avec un espace, la même image prend 134 caractères.
- Les marges et la hauteur n'ont pas d'unité. Avec `px`, la même image prend 142 caractères : il faut alors aussi un espace avant `-314px`.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 143 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 459 pixels diffèrent de la cible. Parmi eux, 2 193 sont à moins de 1px du contour d'une pilule. Les 266 autres diffèrent d'un seul niveau par canal. C'est une trace du contour des deux premiers p, dans la colonne du milieu : avec `p{background:0 0}` en plus, ils disparaissent tous.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, il ne reste aucune pilule, et 62 194 pixels changent. Avec un doctype et des `px`, j'obtiens la même image qu'avec le code officiel. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Un demi-tour, puis deux : une arche derrière un U en 128 caractères"
ref: 2026-01-12
permalink: /fr/2026/01/12/un-demi-tour-puis-deux/
description: "Comment une seule règle de bordure et deux demi-tours imbriqués dessinent la cible CSS Battle du 12 janvier 2026."
target: /assets/targets/2026-01-12.png
target_url: https://cssbattle.dev/play/Bf06jT3koVDIaafany6b
colors: ["#fade8b", "#222222"]
player: levito
chars: 128
score: 718.1
match: 100
code: |
  <style>*{scale:-1;margin:-60 60;border:64q solid#222;border-top:0;background:#FADE8B}&{margin:60 0 120;border-radius:0 0 9in 9in
---

La cible du 12 janvier montre un U noir aux angles vifs, au milieu d'un fond jaune clair. De chaque côté, un quart d'anneau noir descend du haut du U jusqu'au côté du canevas. Veit Lehmann dessine une arche avec la bordure de html, et le U avec la bordure de body. Les deux bordures viennent de la même règle, sans côté haut. Un demi-tour met html à l'envers. body en reçoit deux, et se retrouve donc à l'endroit.

La **Vue large** montre html qui sort du canevas pendant qu'il tourne. Les **Couleurs pédagogiques** séparent les deux bordures et le fond de body.

{% include animations/2026-01-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  scale: -1;                 /* retourne les deux axes : l'image d'un demi-tour */
  margin: -60 60;            /* pour body seulement, html a ses propres marges */
  border: 64q solid #222;    /* 60px d'épaisseur */
  border-top: 0;             /* pas de bordure en haut */
  background: #FADE8B;       /* jaune clair */
}
& {                          /* html */
  margin: 60 0 120;          /* 400 × 120px, depuis (0 ; 60) */
  border-radius: 0 0 9in 9in /* les deux coins du bas, réduits à 120px */
```

## Comment ça marche

### 1. Deux règles, deux éléments

`*` désigne tous les éléments. Seuls html et body sont affichés : head et style ne le sont pas. Au premier niveau de la feuille de style, `&` désigne l'élément racine, html.

body ne reçoit donc que la première règle, et html reçoit les deux. Les deux règles fixent une marge pour html. Dans mon rendu, les deux sélecteurs ont le même poids, et c'est la dernière règle qui gagne : html prend `60 0 120`. Si je mets la règle `&` en premier, html prend `-60 60`, et l'image est perdue.

### 2. Les deux boîtes

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et html remplit la hauteur de la fenêtre moins ses marges : 300 − 60 − 120 = 120px. body remplit html de la même façon.

`64q` valent 60,47px, et Chrome arrondit cette bordure à 60px. Elle est à gauche, à droite et en bas. L'intérieur de html fait donc 280 × 60px, depuis (60 ; 60). body a des marges de 60 sur les côtés, qui lui laissent 280 − 120 = 160px. Ses marges de −60 en haut et en bas lui donnent 60 + 120 = 180px.

Avant tout demi-tour, je mesure :

| | x | y | largeur | hauteur |
| --- | --- | --- | --- | --- |
| html | 0 | 60 | 400px | 120px |
| body | 120 | 0 | 160px | 180px |

Chaque boîte est un U, ouvert vers le haut.

### 3. Des rayons bien trop grands

`0 0 9in 9in` arrondit les deux coins du bas. 9in valent 864px, mais html ne fait que 120px de haut. Quand les rayons ne tiennent pas, le navigateur les multiplie tous par le même facteur. Ici, c'est la hauteur qui limite le plus : 120 / 864. Chaque rayon passe à 120px.

L'intérieur de la bordure a un rayon de 120 − 60 = 60px. Le bas de html est maintenant fait de deux quarts d'anneau de 60px d'épaisseur, reliés par une barre droite de 160px.

### 4. html se retourne

`scale:-1` retourne la boîte de gauche à droite et de haut en bas. Cela donne la même image qu'un demi-tour, autour du centre de la boîte.

Le centre de html est en (200 ; 120). Ce n'est pas le centre du canevas, mais la boîte tourne sur place : elle va toujours de y = 60 à 180. Ses coins ronds sont maintenant en haut, et son côté ouvert est en bas. Le U est devenu une arche.

body est dans html, il tourne donc avec lui, autour du même point. Il allait de y = 0 à 180, il va maintenant de y = 60 à 240. Son U est à l'envers.

### 5. body se retourne encore

`*` désigne aussi body, qui a donc son propre demi-tour, autour de son propre centre. Ce centre est maintenant en (200 ; 150). La boîte reste entre y = 60 et 240, et le U est de nouveau ouvert vers le haut.

Une seule déclaration donne donc deux sens : html fait un demi-tour, et body en fait deux.

### 6. Le fond de body coupe l'arche

Le fond de html couvre tout le canevas. Dans mon rendu, le scale ne le change pas : avec un dégradé à la place de la couleur unie, il reste en place quand html se retourne.

Le fond de body ne remplit que sa propre boîte. body est peint par-dessus html, il cache donc la barre droite de l'arche, de x = 120 à 280. Sans ce fond, la barre fermerait le U en haut.

Sur la cible, il reste donc :

- le U, de 160 × 180px, depuis (120 ; 60). Son creux fait 40 × 120px, depuis (180 ; 60) ;
- un quart d'anneau de chaque côté, avec des rayons de 120 et 60px, centrés en (120 ; 180) et (280 ; 180). Ils s'arrêtent à y = 180, contre les bords gauche et droit du canevas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle de bordure pour deux formes tournées en sens contraire. Sans aucun scale, chaque boîte a besoin de ses propres épaisseurs : `border:solid#222;border-width:0 64q 64q` pour les deux, puis `border-radius:9in 9in 0 0;border-width:64q 64q 0` pour html. La même image prend 148 caractères.
- `scale:-1` est dans la règle `*`, et pas dans la règle `&`, où il prendrait autant de caractères. S'il ne s'applique qu'à html, le U reste à l'envers, et 4 800 pixels changent.
- `scale:-1` est plus court que `rotate:180deg`, avec lequel la même image prend 133 caractères.
- Le fond est aussi dans la règle `*`. Dans la règle `&`, il prendrait autant de caractères, mais body serait transparent : la barre de l'arche se voit dans le U, et 2 400 pixels changent.
- `border-top:0` vient après `border`, qui fixe de nouveau les quatre côtés. Dans l'autre ordre, les bordures du haut reviennent, et 20 300 pixels changent. Les deux déclarations sont plus courtes que `border:solid#222;border-width:0 64q 64q`, avec lequel la même image prend 134 caractères.
- `9in` est l'une des façons courtes d'écrire « plus de 120px ». Avec `120px 120px`, la même image prend 132 caractères.
- Les deux zéros sont nécessaires. Avec `border-radius:9in` (120 caractères), les quatre coins sont arrondis, chaque rayon est réduit à 60px, et 7 874 pixels changent.
- La règle `&` vient en dernier, et c'est ce qui la fait gagner. Avec les deux règles dans l'autre ordre (128 caractères), html prend les marges de `*`, et 64 812 pixels changent. `html` marche dans les deux ordres, mais prend 131 caractères.
- Le `-60` de la marge rend body plus haut que l'intérieur de html. Avec `margin:0 60` (126 caractères), body ne fait que 60px de haut. Du U, il ne reste que la barre du bas, et 14 400 pixels changent.
- `64q` profite de l'arrondi des bordures. Avec `60px`, la même image prend 129 caractères.
- Pas d'unité dans les marges. Avec `-60px 60px` et `60px 0 120px`, la même image prend 136 caractères.
- Pas d'espace avant le `#` de la couleur de bordure. Avec un espace, la même image prend 129 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 137 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 555 pixels diffèrent de la cible de plus de 8 niveaux sur un canal. Tous sont sur les contours des deux quarts d'anneau. Les bords droits et les deux couleurs sont exactement ceux de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, et avec des unités dans les marges, html et body ne font que 60px de haut, et l'image est perdue. Le juge de CSS Battle donne 100 % au code officiel.

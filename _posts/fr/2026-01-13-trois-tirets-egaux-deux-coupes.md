---
title: "Trois tirets égaux, deux coupés : un disque entre deux colonnes en 131 caractères"
ref: 2026-01-13
permalink: /fr/2026/01/13/trois-tirets-egaux-deux-coupes/
description: "Comment un dégradé et une bordure en tirets découpée dessinent la cible CSS Battle du 13 janvier 2026."
target: /assets/targets/2026-01-13.png
target_url: https://cssbattle.dev/play/8cVtvhpdnVUSsC118WZh
colors: ["#45b45b", "#194247"]
player: emohdaziz
chars: 131
score: 714.77
match: 100
code: |
  <style>&{background:radial-gradient(1Q,#194247,25px,#45b45b)0-95px;*{border:64Q dashed#194247;margin:-40 10;clip-path:inset(74Q 11q
---

La cible du 13 janvier montre un disque bleu-vert foncé en haut au centre, sur un fond vert. De chaque côté, il y a une colonne de trois blocs : un carré, un grand rectangle, un carré. Mohamed Ali dessine le disque avec un dégradé sur html, et les six blocs avec la bordure en tirets de body. Les tirets ont tous la même longueur. Une découpe raccourcit le premier et le dernier, et c'est ce qui donne les carrés.

La **Vue large** montre la boîte de body, plus haute que le canevas. Les **Couleurs pédagogiques** séparent les bordures des côtés de celles du haut et du bas.

{% include animations/2026-01-13.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                              /* html */
  background:
    radial-gradient(
      1Q,                        /* un cercle de 0,945px de rayon */
      #194247,                   /* bleu-vert foncé */
      25px,                      /* une indication de couleur, après la fin du rayon */
      #45b45b                    /* vert */
    )
    0 -95px;                     /* le disque monte de y = 150 à 55 */
  * {                            /* body */
    border: 64Q dashed #194247;  /* 60px d'épaisseur, sur les quatre côtés */
    margin: -40 10;              /* 380 × 380px, depuis (10 ; -40) */
    clip-path: inset(74Q 11q     /* coupe 69,92px et 10,39px */
```

## Comment ça marche

### 1. Deux règles, deux éléments

Au premier niveau de la feuille de style, `&` désigne l'élément racine, html. Le `*` imbriqué désigne tout ce qui est dans html. Parmi ces éléments, seul body est affiché : head et style ne le sont pas.

html reçoit donc le fond, et body la bordure. body n'a pas de fond : le vert de html se voit partout où la bordure ne peint pas.

### 2. Un dégradé d'un pixel

`1Q` vaut 0,945px. Avec une seule longueur, le dégradé est un cercle, et c'est son rayon. Par défaut, les couleurs passeraient du foncé au vert à l'intérieur de ce rayon. Dans mon rendu, il n'en reste qu'une trace de quatre pixels.

### 3. Le 25px entre deux virgules

Une longueur seule entre deux couleurs est une indication de couleur. Elle dit où placer le milieu du mélange. Ici, elle est à 25px, mais la dernière couleur devrait être à la fin du rayon, à 0,945px. Une position ne peut pas venir avant la précédente : le vert passe donc à 25px lui aussi. Écrire `#45b45b 25px` donne exactement la même image.

L'indication est maintenant au même endroit que l'arrêt vert. La première moitié du mélange prend toute la place, et la seconde n'en a plus. Dans ce cas, la première couleur remplit tout ce qui précède l'indication : du foncé jusqu'à 25px, puis du vert, avec un bord net.

Si le vert était plus loin, l'indication ferait un vrai mélange. Avec `#45b45b 50px`, le disque devient une tache floue.

### 4. Le disque monte

Le fond de html couvre tout le canevas. En mode quirks, html fait ici 400 × 300px : une tuile du dégradé a donc cette taille, avec son centre en (200 ; 150).

`0-95px` contient deux valeurs, 0 et −95px. La tuile monte de 95px, et le disque est maintenant centré en (200 ; 55). Cette tuile s'arrête à y = 205. Le fond se répète, donc la suivante peint le reste en vert. Son propre disque est centré à y = 355, sous le canevas.

### 5. Un body plus haut que le canevas

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et body remplit la hauteur de la fenêtre moins ses marges : 300 + 2 × 40 = 380px. Sa largeur est de 400 − 2 × 10 = 380px. La boîte va de (10 ; −40) à (390 ; 340), et sa bordure est à l'intérieur.

### 6. Trois tirets par côté

`64Q` valent 60,47px, et Chrome arrondit cette bordure à 60px. Dans mon rendu, chaque tiret fait 120px de long, deux fois l'épaisseur. Un côté commence et finit par un tiret entier, et les écarts se partagent le reste.

Sur 380px, il y a trois tirets et deux écarts : 3 × 120 + 2 × 10 = 380. De haut en bas, les côtés gauche et droit ont des tirets ici :

| | y | hauteur |
| --- | --- | --- |
| premier | −40 à 80 | 120px |
| deuxième | 90 à 210 | 120px |
| troisième | 220 à 340 | 120px |

C'est la raison de la marge de −40 : la hauteur règle les écarts. Avec `margin:0 10`, body fait 300px de haut. Seuls deux tirets tiennent, à 60px l'un de l'autre.

### 7. La découpe

`inset(74Q 11q` découpe la boîte de body, bordure comprise. Elle enlève 69,92px en haut et en bas, et 10,39px à gauche et à droite. Il reste la zone de x = 20,39 à 379,61, et de y = 29,92 à 270,08.

- La bordure haute finit à y = 20, et la bordure basse commence à y = 280. Les deux disparaissent.
- La bordure gauche allait de x = 10 à 70. Elle commence maintenant à 20,39. La bordure droite est son reflet.
- Le premier tiret ne garde que y = 30 à 80, et le troisième y = 220 à 270. Le deuxième n'est pas coupé en hauteur.

Sur la cible, les colonnes vont de x = 20 à 70 et de 330 à 380. Les carrés font 50 × 50px, à y = 30 et y = 220. Les rectangles font 50 × 120px, à y = 90. Le disque fait 50px de large, centré en (200 ; 55).

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure dessine les six blocs. Le mot `dashed` crée les écarts : avec `solid` (130 caractères), chaque colonne est une seule barre, et 2 000 pixels changent.
- L'indication donne un bord net avec une seule longueur. `#194247 25px,#45b45b` est l'écriture la plus courante : elle donne la même image, pour les mêmes 131 caractères.
- Sans l'indication (126 caractères), le disque disparaît, et 1 976 pixels changent.
- `1Q` fait du dégradé un cercle. Sans lui (128 caractères), c'est une ellipse qui va jusqu'aux coins de la tuile. Les couleurs se fondent sur toute la distance, et 98 389 pixels changent.
- `1Q` a un caractère de moins que `1px`. Avec `1px`, la même image prend 132 caractères.
- Pas d'espace avant le signe moins. Avec `0 -95px`, la même image prend 132 caractères. Sans aucune position (125 caractères), le disque reste au centre du canevas, et 3 952 pixels changent.
- `64Q` profite de l'arrondi des bordures. Avec `60px`, la même image prend 132 caractères.
- `74Q 11q` économise 2 caractères par rapport à `70px 10px`, à moins d'un demi-pixel près.
- `inset()` a besoin de sa seconde valeur. Avec `74Q` seul (127 caractères), la découpe enlève 69,92px de chaque côté, les colonnes disparaissent, et 22 000 pixels changent. Avec `74Q 0` (129 caractères), les colonnes font 60px de large, et 4 840 pixels changent.
- La marge est nécessaire. Sans elle (117 caractères), body garde sa marge par défaut de 8px, il n'y a que deux blocs par côté, et 18 068 pixels changent.
- Le `10` aussi. Avec `margin:-40` (128 caractères), body fait 480px de large, les colonnes sortent en partie du canevas, et 30 800 pixels changent.
- Pas d'unité dans la marge. Avec `-40px 10px`, la même image prend 135 caractères.
- `&` est plus court que `html`, avec lequel la même image prend 134 caractères. Le `*` imbriqué est plus court qu'une règle `body` : avec `}body{`, la même image prend aussi 134 caractères.
- Pas d'espace avant le `#` de la couleur de bordure. Avec un espace, la même image prend 132 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>`, la même image prend 142 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 513 pixels diffèrent de la cible de plus de 8 niveaux sur un canal. 440 d'entre eux forment deux colonnes d'un pixel de large, à x = 20 et x = 379, là où la découpe tombe à l'intérieur d'un pixel et où Chrome mélange les deux couleurs. Avec `70px 10px` dans la découpe (133 caractères), les six blocs sont exactement ceux de la cible. Les 73 autres sont sur le contour du disque. Les deux couleurs sont exactement celles de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, et avec `-40px 10px` comme marge, body ne fait que 120px de haut, et la découpe l'enlève en entier. html fait 40px de haut : les disques se répètent donc tous les 40px. Le juge de CSS Battle donne 100 % au code officiel.

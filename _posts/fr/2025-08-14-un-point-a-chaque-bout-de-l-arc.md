---
title: "Un point à chaque bout de l'arc : un U et deux disques en 138 caractères"
ref: 2025-08-14
permalink: /fr/2025/08/14/un-point-a-chaque-bout-de-l-arc/
description: "Comment un demi-anneau en dégradé radial et une bordure en pointillés sur body et p dessinent le U et les deux disques de la cible CSS Battle du 14 août 2025."
target: /assets/targets/2025-08-14.png
target_url: https://cssbattle.dev/play/hE3hv2VTjJjoyVUsE4WJ
colors: ["#f3ac3c", "#000"]
player: eguiluz
chars: 138
score: 707.36
match: 100
code: |
  <p><style>&{background:radial-gradient(1Q at top,#f3ac3c 5ch,#000 0 5pc,#f3ac3c)0 30vw;*{padding:55 30;margin:25%30%;border-top:5ch dotted
---

La cible du 14 août montre un grand U noir sur un fond orange : un demi-anneau épais aux bouts ronds. Un disque noir occupe son creux, et un autre de la même taille se trouve juste en dessous. David Eguiluz dessine le demi-anneau avec un dégradé radial sur html. Une bordure en pointillés sur body donne ensuite trois points : deux arrondissent les bouts du U, et le troisième est le disque du haut. La même bordure sur p donne le disque du bas.

Les **Couleurs pédagogiques** montrent quel point vient de quelle boîte, et la **Vue large** montre jusqu'où body et p descendent sous le canevas.

{% include animations/2025-08-14.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* body > p, vide : le disque du bas */
<style>
& {                                 /* html */
  background: radial-gradient(
    1Q at top,                      /* un cercle, centré en haut */
    #f3ac3c 5ch,                    /* orange jusqu'à 40px */
    #000 0 5pc,                     /* noir de là jusqu'à 80px */
    #f3ac3c)                        /* puis orange, d'un coup */
    0 30vw;                         /* 120px plus bas */
  * {                               /* body et p */
    padding: 55 30;                 /* 55px en haut et en bas, 30px sur les côtés */
    margin: 25%30%;                 /* body : 100px et 120px, p : 25px et 30px */
    border-top: 5ch dotted          /* des points de 40px, couleur du texte */
```

## Comment ça marche

### 1. Un anneau coupé en deux

`1Q at top` est un cercle de 1Q de rayon, soit 0,945px, et son centre est au milieu du bord haut. Les couleurs vont bien plus loin que ce rayon :

- orange jusqu'à `5ch`, cinq fois la largeur d'un 0. Dans mon Chrome, cela fait 40px ;
- noir de `0` à `5pc`, soit 80px. Une couleur ne peut pas passer avant la précédente, le `0` se retrouve donc à 40px, et le bord est net ;
- orange à nouveau. Il n'a pas de position, il devrait donc arriver à 1Q, au bout du cercle. Il se retrouve à 80px, et ce bord est net lui aussi.

Cela fait un anneau de 40px d'épaisseur. Son centre est sur le bord haut de l'image, seule la moitié basse est donc dans l'image.

### 2. Le fond descend et se répète

`0 30vw` descend l'image de 30 % des 400px du canevas : 120px. Le demi-anneau va maintenant de y = 120 à y = 200.

Un fond se répète par défaut. Les 120px du haut reçoivent le bas de la tuile du dessus. html fait 550px de haut dans mon Chrome, et la tuile aussi : son bas est loin de l'anneau, et tout orange. Avec `no-repeat`, ces 120px deviennent blancs, sauf sous les points.

### 3. Trois points sur body

Dans `&{…}`, `*` vise tout ce qui se trouve dans html : ici, body et p sont les deux boîtes affichées. html, lui, n'a ni marge ni bordure.

Les marges de body sont des pourcentages des 400px de html : 25 % font 100px, 30 % font 120px. body fait 400 − 2 × 120 = 160px de large, tout comme l'anneau, et sa bordure du haut va de y = 100 à y = 140.

Cette bordure fait 160 × 40px. Dans mon Chrome, elle porte trois points de 40px, avec 20px entre eux : 3 × 40 + 2 × 20 = 160px.

- Le premier et le dernier ont leur centre sur les bouts plats du demi-anneau, à y = 120. L'anneau y fait 40px d'épaisseur, exactement la taille d'un point. La moitié haute de chaque point arrondit le bout, la moitié basse se fond dans l'anneau.
- Celui du milieu a le même centre que l'anneau. C'est le disque du haut, avec 20px d'orange autour.

### 4. Un point sur p

p reçoit les trois mêmes déclarations, avec d'autres résultats. Les paddings de body laissent 160 − 2 × 30 = 100px. Les marges de p sont des pourcentages de ces 100px : 25px et 30px.

- En haut : 100 + 40 (bordure de body) + 55 (padding de body) + 25 (marge de p) = 220px.
- À gauche : 120 + 30 (padding de body) + 30 (marge de p) = 180px.

Les marges ne laissent que 40px à p, mais ses deux paddings de 30px en demandent 60. p fait donc 60px de large, sans place pour du texte, et dépasse de 20px vers la droite.

Deux points de 40px ne tiennent pas dans 60px. Dans mon Chrome, il reste un seul point, qui commence au bout gauche. Il va de x = 180 à x = 220 : il est centré sur le canevas, alors que p ne l'est pas. Si j'élargis p, il y a encore un seul point à 79px, et il y en a deux à 80px.

### 5. Pas de couleur pour les points

La bordure n'a pas de couleur à elle, elle prend donc celle du texte. Rien ne change la couleur du texte, elle est donc noire, comme l'anneau.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| U | 120 à 280 | 100 à 200 |
| creux du U | 160 à 240 | jusqu'à 160 |
| disque du haut | 180 à 220 | 100 à 140 |
| disque du bas | 180 à 220 | 220 à 260 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle sert à body et à p, grâce aux pourcentages. Avec `margin:100 120` (139 caractères), p reçoit lui aussi ces grandes marges : il arrive à x = 270 et y = 295, et 1 424 pixels changent.
- `1Q` est plus court que `circle`, et donne en plus le dernier bord net gratuitement. Avec `circle` et un `0` après le dernier orange, la même image prend 144 caractères.
- Avec `circle` mais sans ce `0` (142 caractères), le noir se fond lentement dans l'orange, et 106 987 pixels changent.
- Le `0` après `#000` rend net le bord intérieur. Sans lui (136 caractères), l'orange se fond dans le noir, et 6 332 pixels changent.
- Le padding fait deux choses : il descend p, et il lui donne une largeur. Sans lui (124 caractères), p remonte à y = 180, son point touche le U, et 2 062 pixels changent.
- Avec `padding:55` (135 caractères), p fait 110px de large et reçoit deux points. 2 673 pixels changent.
- Avec `margin:25%` (135 caractères), body fait 200px de large, ses points des bords sont trop écartés pour l'anneau, et 3 881 pixels changent.
- p ne sert qu'au disque du bas. Sans le `<p>` (135 caractères), ce disque disparaît, et 1 334 pixels changent.
- Le fond est sur `&`, pas sur `*`. Avec `*{` à la place de `&{` (138 caractères aussi), body et p peignent eux aussi le dégradé, et 10 156 pixels changent.
- La seconde règle est imbriquée. Écrite après la première, `}* *{`, elle donne la même image en 140 caractères.
- Les points prennent la couleur du texte. Avec `dotted#000`, la même image prend 142 caractères.
- `5ch`, `5pc` et `30vw` prennent chacun un caractère de moins que `40px`, `80px` et `120px`. Chacune de ces valeurs donne la même image en 139 caractères (pour `5ch`, à l'un ou l'autre endroit).
- Le padding n'a pas d'unité : le mode quirks le lit en pixels. Avec `px`, la même image prend 142 caractères.
- Pas d'espace après la `)` du dégradé, ni après `25%`. Avec l'un ou l'autre, la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 148 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 617 pixels diffèrent de la cible : 336 sur les bords du U, 138 sur le disque du haut et 143 sur celui du bas. Ils sont tous à moins de 1px du bord d'une forme.

La page ne doit pas avoir de doctype. Avec un doctype, le padding sans unité est ignoré, p remonte jusqu'au U, et 2 062 pixels changent. Avec un doctype et `px` sur le padding, aucun pixel ne change. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Un demi-tour qui s'annule : un rectangle pêche à deux coins roses en 112 caractères"
ref: 2025-04-19
permalink: /fr/2025/04/19/un-demi-tour-qui-s-annule/
description: "Comment deux boîtes sans hauteur, une paire d'ombres et un scale:-1 dessinent le rectangle pêche et les deux coins roses de la cible CSS Battle du 19 avril 2025."
target: /assets/targets/2025-04-19.png
target_url: https://cssbattle.dev/play/n2xs5qfBFI5TIsb3I17c
colors: ["#fefaee", "#f9d9bf", "#d4a29f"]
player: selenit
chars: 112
score: 737.55
match: 100
code: |
  <p><style>&{margin:142 147;background:#EB01;*{box-shadow:-32q 45px 0 45px#F9D9BF,32q 45px 0 45px#D4A29F;scale:-1
---

La cible du 19 avril montre un grand rectangle pêche au centre d'un fond crème. Un rectangle rose poudré occupe son coin en haut à gauche, et un autre son coin en bas à droite. Ilya Streltsyn donne les deux mêmes ombres et le même demi-tour à body et à p. p est dans body, il tourne donc deux fois, et son deuxième demi-tour annule le premier. body dessine la moitié du haut, p celle du bas.

Les **Couleurs pédagogiques** permettent de distinguer les quatre ombres.

{% include animations/2025-04-19.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide */
<style>
& {                             /* html */
  margin: 142 147;              /* 106 × 16px : body fait 90 × 0px */
  background: #EB01;            /* un jaune à 7 % : le crème */
  * {                           /* body et p */
    box-shadow:
      -32q 45px 0 45px#F9D9BF,  /* pêche, à gauche, par-dessus */
      32q 45px 0 45px#D4A29F;   /* rose, à droite, en dessous */
    scale: -1                   /* un demi-tour : un pour body, deux pour p */
```

## Comment ça marche

### 1. Deux boîtes qui tournent

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. En dehors de toute autre règle, `&` vise html, et le `*` imbriqué vise tout ce qu'il contient : head, body, p et style. head et style ne sont pas affichés, seuls body et p montrent donc leurs ombres.

### 2. 142 et 147 ne laissent aucune hauteur

html fait 400 − 2 × 147 = 106px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 142 = 16px.

body a une marge par défaut de 8px de chaque côté. Il lui reste 106 − 16 = 90px de large, et 16 − 16 = 0px de haut. p a aussi des marges par défaut, 16px en haut et en bas, mais en mode quirks celle du haut ne le déplace pas. p est exactement au même endroit que body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 147 à 253 | 142 à 158 | 106 × 16px |
| body | 155 à 245 | 150 | 90 × 0px |
| p | 155 à 245 | 150 | 90 × 0px |

Le centre de body et celui de p sont tous les deux en (200 ; 150), le centre du canevas.

### 3. L'étalement fait les rectangles

Dans `-32q 45px 0 45px`, les quatre longueurs sont le décalage vers la droite, le décalage vers le bas, le flou et l'étalement. L'étalement ajoute 45px de chaque côté de l'ombre : 90 + 2 × 45 = 180px de large, 0 + 2 × 45 = 90px de haut.

Le décalage vers le bas est de 45px, la moitié de cette hauteur. Les ombres commencent donc juste à y = 150 et descendent jusqu'à y = 240. `32q` fait 30,24px : la première ombre part d'autant vers la gauche, la deuxième d'autant vers la droite. Dans une liste d'ombres, la première est par-dessus. Le pêche cache le rose sur 119,52px, et il reste 60,48px de rose d'un côté.

### 4. Un demi-tour pour body, deux pour p

`scale:-1` retourne une boîte dans les deux sens, autour de son centre. Cela revient à un demi-tour. Les ombres d'une boîte tournent avec elle.

- body tourne une fois. Ses ombres passent du bas vers le haut, et son rose passe de la droite vers la gauche.
- p est dans body, il tourne donc avec body, puis encore une fois tout seul. Cela fait un tour complet : ses ombres sont revenues en bas, avec le rose à droite.

| | x | y |
| --- | --- | --- |
| body, pêche | 140,24 à 320,24 | 60 à 150 |
| body, rose | 79,76 à 259,76, visible jusqu'à 140,24 | 60 à 150 |
| p, pêche | 79,76 à 259,76 | 150 à 240 |
| p, rose | 140,24 à 320,24, visible à partir de 259,76 | 150 à 240 |

Les deux moitiés se rejoignent à y = 150, sans se recouvrir.

### 5. Pas de trou sous les boîtes

Une ombre n'est jamais peinte sous sa propre boîte, même quand la boîte est vide. Ici, body et p n'ont pas de hauteur, il n'y a donc rien à découper. Avec `margin:132 147`, body fait 20px de haut, et un trou crème de 90 × 20px s'ouvre au milieu de l'image.

### 6. Un crème fait avec presque rien

`#EB01` a quatre chiffres, et le dernier est l'opacité. `1` veut dire `11` en hexadécimal : 17 sur 255, environ 7 %. La couleur est un jaune, `#eebb00`. Peinte sur la page blanche, elle donne `#fefaee`, le crème de la cible.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `<p>` ne prend que 3 caractères, et il apporte la moitié de l'image. Sans lui (109 caractères), il ne reste que la moitié du haut, et 21 780 pixels changent.
- Sans `;scale:-1` (103 caractères), body et p dessinent la même chose au même endroit, en bas. La moitié du haut est vide, et 21 960 pixels changent.
- `scale:-1` est plus court qu'une rotation. Avec `rotate:180deg`, la même image prend 117 caractères.
- L'ordre des ombres compte. Avec la rose en premier (112 caractères aussi), le rose couvre le milieu, et 21 600 pixels changent.
- L'étalement fait tout le dessin. Avec seulement `-32q 45px` et `32q 45px` (98 caractères), le canevas est entièrement crème.
- `margin:142` tout seul (108 caractères) donne à body 100px de large. La forme gagne 5px de chaque côté, et 3 240 pixels changent.
- `#EB01` prend deux caractères de moins que `#FEFAEE`, qui donne la même image en 114 caractères.
- `32q` prend un caractère de moins que `30px`. Il y a 0,24px de trop, les bords verticaux sont donc mélangés sur une colonne de pixels. Avec `30px` (114 caractères), 540 pixels changent, tous dans ces quatre colonnes.
- `*` est imbriqué dans la règle de html. Avec `}& *{` à la place de `;*{`, la même image prend 114 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 116 caractères.
- Pas d'espace avant le `#` des ombres. Avec les deux espaces, la même image prend 114 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 122 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son pêche est surtout `#f9d9c0`, pas `#f9d9bf`. Quand je range chaque pixel avec la plus proche des trois couleurs, aucun pixel ne diffère entre la cible et mon rendu, dans Chrome 159. En valeurs exactes, 180 pixels s'écartent de plus de 20 niveaux sur 255, et aucun de plus de 21 niveaux. Ces 180 pixels sont dans les colonnes x = 79 et x = 320, là où les ombres dépassent de 0,24px les bords de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 66 594 pixels changent. Ajouter `px` ne suffit pas : la marge de p compte alors, body et p descendent de 8px, et 4 864 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

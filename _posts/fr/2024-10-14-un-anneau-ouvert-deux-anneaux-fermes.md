---
title: "Un anneau ouvert, deux anneaux fermés : une boussole en 115 caractères"
ref: 2024-10-14
permalink: /fr/2024/10/14/un-anneau-ouvert-deux-anneaux-fermes/
description: "Comment une seule bordure de 20px sur html, body et p dessine l'anneau et les deux ellipses croisées de la cible CSS Battle du 14 octobre 2024."
target: /assets/targets/2024-10-14.png
target_url: https://cssbattle.dev/play/5mnVFD53zr9V7mETCRbS
colors: ["#6592cf", "#f7cb71"]
player: gunnar
chars: 115
score: 733.67
match: 100
code: |
  <p><style>*{background:#6592CF;border-radius:50%;margin:30 80;border:5vw solid#F7CB71;+*{scale:1.277;p{margin:30-70
---

La cible du 14 octobre ressemble à une boussole : un anneau jaune sur un fond bleu, avec une étoile à quatre branches à l'intérieur. L'étoile est faite de deux ellipses croisées, l'une debout et l'autre couchée. Gunnar Bittersmann donne la même bordure arrondie à html, à body et à p. Sur html, il reste de la place au milieu, et la bordure est un anneau. Sur body et sur p, il n'en reste plus : l'anneau se referme et devient une ellipse pleine.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2024-10-14.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide : l'ellipse couchée */
<style>
* {                             /* html, body et p */
  background: #6592CF;          /* va à tout le canevas */
  border-radius: 50%;
  margin: 30 80;                /* html : 240 × 240px, body : 40 × 140px */
  border: 5vw solid#F7CB71;     /* 20px */
  + * {                         /* body, qui vient après head */
    scale: 1.277;               /* body, et p avec lui */
    p {
      margin: 30-70             /* deux valeurs, 30 et -70 : 140 × 40px */
```

## Comment ça marche

### 1. Trois boîtes, une règle

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

`*` vise les trois. Elles ont toutes la même bordure, 5 % des 400px du canevas : 20px. `border-radius:50%` les arrondit toutes.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge peut se passer d'unité, et html et body remplissent la hauteur qu'on leur donne, moins leurs marges.

Sans l'agrandissement, mon Chrome mesure :

| | x | y | taille | à l'intérieur de la bordure |
| --- | --- | --- | --- | --- |
| html | 80 à 320 | 30 à 270 | 240 × 240px | 200 × 200px |
| body | 180 à 220 | 80 à 220 | 40 × 140px | 0 × 100px |
| p | 130 à 270 | 130 à 170 | 140 × 40px | 100 × 0px |

Les trois ont leur centre en (200 ; 150).

### 2. html : l'anneau reste ouvert

80px de chaque côté laissent 400 − 2 × 80 = 240px. 30px en haut et en bas laissent 300 − 2 × 30 = 240px. html est un carré, donc avec un rayon de 50 % c'est un cercle. À l'intérieur de sa bordure, il y a un trou rond de 200px.

### 3. body : l'anneau se referme

body est à l'intérieur de la bordure de html, où il reste 200px. Il a les mêmes marges : 200 − 2 × 80 = 40px de large, et 200 − 2 × 30 = 140px de haut.

Sa bordure gauche prend 20px, et sa bordure droite aussi. Elles se touchent au milieu. Il reste 100px de hauteur dans body, mais aucune largeur, il n'y a donc pas de trou. La bordure remplit toute la boîte : une ellipse pleine, de 40 × 140px.

### 4. p : l'anneau se referme dans l'autre sens

p part de l'intérieur de body, qui a une largeur de 0. Avec les marges de `*`, il ne serait qu'un disque de 40px, trop à droite. `30-70` est fait de deux valeurs, 30 et -70. Une marge négative élargit la boîte : 0 + 2 × 70 = 140px.

p est vide, rien ne sépare donc ses bordures du haut et du bas : 2 × 20 = 40px de haut. C'est l'ellipse de body, couchée.

Les 30px du haut le mettent au centre. body a une bordure, la marge de p reste donc à l'intérieur : 30px de marge, puis 40px pour p, puis 30px. Ce sont les 100px de l'intérieur de body.

### 5. `+*` ne trouve que body

Imbriqué dans `*{…}`, `+*` se lit `*+*` : un élément qui vient après un autre, dans le même parent. body vient après head. html est seul, et p est le premier dans body. Seul body est donc agrandi.

p est dans body, il est donc agrandi avec lui, autour du même centre. html est à l'extérieur, il garde sa taille.

`p` est imbriqué un niveau plus bas : un p dans un élément qui en suit un autre. Ce sélecteur pèse plus lourd que `*`, parce qu'il nomme une balise. C'est donc sa marge qui gagne sur p.

### 6. Un facteur pour deux tailles

Sur la cible, chaque ellipse fait 180px de long et 50px de large. Dans le code, avant l'agrandissement, elles font 140px de long et 40px de large. Les deux tailles ne demandent pas le même facteur :

| | avant | cible | facteur nécessaire | avec 1,277 |
| --- | --- | --- | --- | --- |
| longueur | 140px | 180px | 1,286 | 178,8px |
| largeur | 40px | 50px | 1,25 | 51,1px |

1,277 est entre les deux. Les pointes s'arrêtent 0,6px trop tôt, et les côtés vont 0,5px trop loin.

J'ai testé 14 valeurs de 1,25 à 1,3, et compté les pixels qui diffèrent nettement de la cible. 1,277 en a le moins : 1 544. Avec 1,275, il y en a 1 545. Avec 1,25, il y en a 1 812, et avec 1,286, 1 658.

### 7. Face à la cible

| | cible | avec le code |
| --- | --- | --- |
| anneau, extérieur | 240 × 240px | 240 × 240px |
| anneau, trou | 200 × 200px | 200 × 200px |
| ellipse debout | 50 × 180px | 51,1 × 178,8px |
| ellipse couchée | 180 × 50px | 178,8 × 51,1px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure dessine trois formes. Elle doit remplir toute la largeur de body. Avec `19px` (116 caractères), une fente étroite s'ouvre dans l'ellipse debout, et 3 896 pixels changent.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image.
- `+*` est plus court que `body`, qui donne la même image en 117 caractères. Avec un simple `*` (114 caractères), p est agrandi deux fois : il fait 228,3px de long, il passe sur l'anneau, et 4 918 pixels changent. En ajoutant `scale:1` sur p pour annuler cet effet, la même image prend 122 caractères.
- L'agrandissement coûte 15 caractères, avec sa règle. Sans lui (100 caractères), l'étoile est trop petite, et 5 235 pixels changent.
- `zoom:1.277` prend un caractère de moins que `scale`. Mais il agrandit aussi les marges : html devient plus haut, l'anneau n'est plus rond, et 25 593 pixels changent.
- La marge de p coûte 15 caractères, avec sa règle. Sans elle (100 caractères), p est un disque à droite de l'anneau, et 6 448 pixels changent.
- `50%` suit la taille de chaque boîte. Avec un très grand rayon comme `9in` (115 caractères aussi), html reste un cercle, mais body et p ont des côtés droits et des bouts ronds. 3 502 pixels changent.
- Le fond est sur toutes les boîtes, mais seul celui de html compte. Avec `&{background:#6592CF}` avant le `*`, le code prend 117 caractères, et 62 pixels changent, d'un seul niveau sur 255.
- `30-70` se passe d'espace. Avec un espace, la même image prend 116 caractères.
- Les marges n'ont pas d'unité. Avec `px`, `30-70` doit devenir `30px -70px`, avec un espace, et la même image prend 124 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 116 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 126 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 544 pixels diffèrent nettement de la cible. Ils sont tous sur les courbes, à moins de 1px d'elles : 1 048 sur l'anneau, et 496 sur l'étoile.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 45 963 pixels changent. Avec un doctype et des `px`, j'obtiens la même image : 30px de marge, p et 30px de marge font les 100px de l'intérieur de body, les hauteurs sont donc bonnes sans le mode quirks. Le juge de CSS Battle donne 100 % au code officiel.

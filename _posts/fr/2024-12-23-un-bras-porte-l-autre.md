---
title: "Un bras porte l'autre : un K géant en 114 caractères"
ref: 2024-12-23
permalink: /fr/2024/12/23/un-bras-porte-l-autre/
description: "Comment une seule bordure gauche sur html, body et p, et une rotation qui s'additionne, dessinent le K jaune géant de la cible CSS Battle du 23 décembre 2024."
target: /assets/targets/2024-12-23.png
target_url: https://cssbattle.dev/play/hkqUzZ6o0zHOLlaRgYvT
colors: ["#3f4869", "#f4da64"]
player: levito
chars: 114
score: 734.95
match: 100
code: |
  <p><style>&{background:#3F4869}*{margin:-46 80;border-left:64q solid#F4DA64;*{height:98;rotate:60deg;padding:117 0
---

La cible du 23 décembre montre un K jaune géant sur un fond bleu ardoise. Sa barre verticale traverse tout le canevas de haut en bas, et ses deux bras sortent à droite, par les coins. Veit Lehmann dessine les trois traits avec la même bordure gauche, sur html, body et p. html reste droit. body tourne de 60° et porte p, qui tourne encore de 60°.

Les **Couleurs pédagogiques** permettent de distinguer les trois traits, et la **Vue large** montre les boîtes avant qu'elles tournent.

{% include animations/2024-12-23.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* body > p, vide */
<style>
& {                                 /* html */
  background: #3F4869               /* le canevas */
}
* {                                 /* html, body et p */
  margin: -46 80;                   /* haut et bas, puis les côtés */
  border-left: 64q solid#F4DA64;    /* 60px : les trois traits */
  * {                               /* body et p seulement */
    height: 98;                     /* 98 + 2 × 117 = 332px */
    rotate: 60deg;                  /* body : 60°, p : 60° + 60° */
    padding: 117 0                  /* la longueur, et la place de p */
```

## Comment ça marche

### 1. Trois boîtes, deux règles

Le navigateur ajoute html, head et body. `<p>` ouvre body, et la balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

- `&`, en dehors de toute autre règle, vise html. Il ne reçoit que le fond, qui va à tout le canevas.
- Le premier `*` vise les trois boîtes : elles ont toutes les marges et la bordure gauche.
- Le `*` imbriqué vise ce qui est dans un autre élément : body et p reçoivent la hauteur, la rotation et le padding, mais pas html.

`64q` font 60,47px, car un `q` est un quart de millimètre. Chrome arrondit une bordure au pixel inférieur : 60px.

Voici les boîtes, telles que je les mesure dans Chrome sans la rotation :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 80 à 320 | -46 à 346 | 240 × 392px |
| body | 220 à 280 | -92 à 240 | 60 × 332px |
| p | 360 à 420 | -21 à 311 | 60 × 332px |

### 2. html est la barre verticale

80px de chaque côté laissent une largeur de 400 − 2 × 80 = 240px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Ici elles sont négatives, elles s'ajoutent donc : 300 + 2 × 46 = 392px.

La bordure gauche va de x = 80 à x = 140, et elle est plus longue que le canevas. Le reste de html ne montre que le fond.

### 3. body et p ne sont qu'une bordure

Dans html, il reste 240 − 60 = 180px. body demande 80px de marge de chaque côté et 60px de bordure : 220px. Il n'y a plus de place pour son contenu, qui fait 0px de large. body se réduit à sa bordure, une barre de 60px de large.

C'est pareil pour p, dans un body dont le contenu fait 0px. Les 80px à sa gauche comptent quand même, et p dépasse de html à droite.

En hauteur, les deux ont 98px de contenu, et 117px de padding en haut et en bas : 98 + 2 × 117 = 332px.

### 4. body tourne, et porte p

Une boîte tourne autour de son propre centre. Celui de body est en (250 ; 74), et sa rotation fait le bras du haut. À 60° de la verticale, une barre est à 30° de l'horizontale.

Une rotation emporte aussi tout ce que la boîte contient. Avant elle, le centre de p est 140px plus à droite que celui de body, et 71px plus bas :

- 140, c'est la bordure de body, 60px, et la marge de p, 80px ;
- 71, c'est le padding de body, 117px, moins les 46px de la marge de p.

Après 60°, cet écart n'est plus que de 8,5px vers la droite, et de 156,7px vers le bas. Le centre de p arrive en (258,5 ; 230,7).

### 5. p tourne encore

À ce stade, p penche comme body, plus bas. Mais il a son propre `rotate:60deg`, autour de son propre centre. Les deux s'additionnent : 120° de la verticale. C'est de nouveau 30° de l'horizontale, mais de l'autre côté. p descend vers la droite.

Les trois traits sont à 0°, 60° et 120°. Un seul angle est écrit.

### 6. Où finissent les bras

Un bras fait 332px de long, 166px de chaque côté de son centre.

- À gauche, les deux bouts sont dans la barre verticale. Les coins du bout de body vont de x = 91,2 à x = 121,2, ceux du bout de p de x = 99,8 à x = 129,8. La barre va de 80 à 140.
- À droite, p finit hors du canevas, au-delà du coin du bas. body s'arrête 0,9px avant le coin du haut. Cela ne se voit que sur deux pixels.

Sur la cible, je mesure :

| | |
| --- | --- |
| barre verticale | x = 80 à 140, sur toute la hauteur |
| bras | 60px d'épaisseur, à 30° de l'horizontale |
| bras du haut, le long de la barre | y = 103 à 172 |
| bras du bas, le long de la barre | y = 127 à 197 |
| point où les bras se séparent | (179 ; 150) |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La rotation est écrite une fois et donne deux angles. Sans elle (101 caractères), body et p restent debout, et 38 905 pixels changent.
- html ne doit pas tourner. Avec une seule règle, sans le `*` imbriqué (112 caractères), il tourne aussi, et 59 609 pixels changent.
- `;*{` ouvre une règle en 3 caractères. Avec `}* *{` à la place, la même image prend 116 caractères. Avec `}body,p{`, elle en prend 119.
- La hauteur et le padding sont tous les deux nécessaires. `height:332` sans padding (101 caractères) donne des bras de la bonne longueur. Mais la marge de p fusionne alors avec celle de body, et p commence à la même hauteur que body au lieu de 71px plus bas. 29 314 pixels changent.
- Sans la hauteur (104 caractères), body remplit html et passe à 484px, p se réduit à 234px, et 48 955 pixels changent.
- Le `0` du padding garde des boîtes aussi fines que leur bordure. Avec `padding:117` (112 caractères), elles font 294px de large, la bordure est loin du centre de la boîte, et 42 092 pixels changent.
- Les -46px comptent sur les trois boîtes. Avec `margin:0 80` (112 caractères), elles commencent toutes plus bas, et 43 308 pixels changent.
- `<p>` apporte le second bras pour 3 caractères. Sans lui (111 caractères), le bras du bas manque, et 16 312 pixels changent.
- `64q` prend un caractère de moins que `60px`, qui donne la même image en 115 caractères. C'est le seul nombre entier de `q` dessiné sur 60px : avec `63q`, la bordure fait 59px et 2 314 pixels changent, avec `65q`, elle fait 61px et 2 290 pixels changent.
- `rotate` est une propriété à part entière. Avec `transform:rotate(60deg)`, la même image prend 125 caractères.
- `&` vise html en un caractère. Avec `html`, la même image prend 117 caractères.
- Les marges, la hauteur et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 122 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 115 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 124 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 387 pixels diffèrent de la cible.

- 1 189 sont sur les bords inclinés des bras, à moins de 1px d'eux. Ces bords sont plus lissés dans mon rendu que sur la cible, et mon bras du bas est environ un demi-pixel plus bas. Le bras du haut est à moins de 0,2px.
- 2 sont dans le coin en haut à droite, où body est un peu trop court.
- 196 sont à l'intérieur du K, le long des bords cachés des bras. Ils sont à 1 ou 2 niveaux près sur 255, ce qui ne se voit pas.

La barre verticale n'a pas d'autre différence : ses bords tombent sur des pixels entiers.

La police par défaut ne change rien : avec une police de 20px sur html et une police à chasse fixe de 40px sur p, j'obtiens la même image. Les boîtes dépassent du canevas, la page défile donc. Je masque les barres de défilement dans mes rendus. Quand elles sont affichées, elles couvrent les 15 derniers pixels à droite et en bas, et rien d'autre ne bouge.

La page ne doit pas avoir de doctype. Avec un doctype, les nombres sans unité sont ignorés, et 50 855 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la fenêtre, il ne fait que 240px de haut, la barre verticale s'arrête à y = 194, et 6 356 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

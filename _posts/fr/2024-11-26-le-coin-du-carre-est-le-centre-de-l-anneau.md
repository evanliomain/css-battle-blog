---
title: "Le coin du carré est le centre de l'anneau : deux boucles sur deux tiges en 161 caractères"
ref: 2024-11-26
permalink: /fr/2024/11/26/le-coin-du-carre-est-le-centre-de-l-anneau/
description: "Comment une seule bordure dessine un cadre, un carré et un anneau, et comment un reflet termine les deux boucles de la cible CSS Battle du 26 novembre 2024."
target: /assets/targets/2024-11-26.png
target_url: https://cssbattle.dev/play/LbuI6arrdj7YPcld0Kbz
colors: ["#6255aa", "#de88af"]
player: eguiluz
chars: 161
score: 686.23
match: 100
code: |
  <p><style>*{background:#6255aa;border:32Q solid#de88af;margin:45%155;*{margin:-60 30 90;-webkit-box-reflect:left 32Q;*{padding:30;border-radius:1in;margin:-90-30
---

La cible du 26 novembre montre une forme rose sur un fond violet. Deux anneaux sont reliés par une barre courte, et deux tiges descendent jusqu'en bas du canevas. Dans chaque anneau, le quart du bas, côté intérieur, est carré au lieu d'être rond. David Eguiluz donne la même bordure à html, à body et à p. Elle fait un cadre, un carré plein et un anneau. Le carré est derrière un quart de l'anneau, et c'est lui qui fait le coin carré. Un reflet ajoute le côté gauche.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes et le reflet, et la **Vue large** montre la bordure de html qui reste sous le canevas.

{% include animations/2024-11-26.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* body > p, vide : l'anneau */
<style>
* {                                 /* html, body et p */
  background: #6255aa;              /* le canevas, et le trou de l'anneau */
  border: 32Q solid#de88af;         /* 30px dans mon Chrome */
  margin: 45%155;                   /* html : 90px de large, dès y = 180 */
  * {                               /* body et p */
    margin: -60 30 90;              /* body : 60 × 60px */
    -webkit-box-reflect: left 32Q;  /* un reflet, 30,24px plus à gauche */
    * {                             /* p */
      padding: 30;                  /* 120 × 120px avec la bordure */
      border-radius: 1in;           /* 96px demandés, 60px obtenus */
      margin: -90-30                /* son centre va sur un coin de body */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et p.

Le premier `*` vise les trois. Le deuxième a besoin d'un parent, il vise donc body et p. Le troisième ne vise que p. La bordure et le fond sont écrits une fois, et les trois boîtes les gardent. La marge est écrite trois fois, et chaque boîte a la sienne.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 155 à 245 | 180 à 330 | 90 × 150px |
| body | 215 à 275 | 150 à 210 | 60 × 60px |
| p | 215 à 335 | 90 à 210 | 120 × 120px |

### 2. html est un cadre coupé par le canevas

Une marge en % se calcule sur la largeur, même en haut : 45 % de 400 font 180px. Sur les côtés, 155px laissent 400 − 2 × 155 = 90px.

1Q est un quart de millimètre, `32Q` fait donc environ 30,24px. Mon Chrome dessine une bordure de 30px. À l'intérieur de html, il reste 30px de large.

La hauteur vient de body : 60px, plus ses marges de -60px et de 90px. Cela fait 90px. La bordure du bas de html commence alors à 180 + 30 + 90 = 300, juste sous le canevas. On voit la bordure du haut et les deux côtés : une barre sur deux tiges.

La page fait 510px de haut, car html a aussi une marge de 180px en bas. Le canevas ne montre que les 300 premiers pixels.

### 3. body est un carré plein

body dispose de 30px de large, et demande 30px de marge de chaque côté. Il ne reste rien pour son contenu, qui fait 0 × 0px. Ses quatre bordures se touchent, et font un carré rose de 60px.

L'intérieur de html commence en (185 ; 210). body va 30px à droite et 60px plus haut : il commence en (215 ; 150).

### 4. p tourne autour d'un coin de body

p est vide aussi. Son padding et sa bordure font 2 × (30 + 30) = 120px de côté. Ses marges le déplacent de l'intérieur de body, en (245 ; 180), jusqu'en (215 ; 90).

Son centre est alors en (275 ; 150). C'est exactement le coin en haut à droite de body. body remplit donc un quart de la place de p, celui du bas à gauche.

`1in` fait 96px. C'est trop, le navigateur ramène donc le rayon à 60px, la moitié de p. La bordure devient un anneau de 120px avec un trou de 60px. body reste carré derrière : ce quart de l'anneau garde son coin.

### 5. Le fond vide le trou

body dépasse aussi dans le trou de l'anneau, sur un quart de disque. Mais p est peint après body, et il a le fond violet. Il cache ce morceau.

Le fond de html va à tout le canevas. Celui de body ne se voit jamais : ses bordures ne laissent pas de place.

### 6. Le reflet

`-webkit-box-reflect:left 32Q` dessine une image retournée de body, avec p dedans, sur la gauche. L'écart entre body et son reflet est de 30,24px. Ici, Chrome garde les 0,24px. Le reflet s'arrête à 215 − 30,24 = 184,76, et l'axe est à x = 199,88, presque au milieu du canevas.

Le carré et l'anneau du côté gauche viennent de là. html n'a pas de reflet, et n'en a pas besoin : son cadre est déjà centré.

Le deuxième `*` vise aussi p, qui a donc son propre reflet. p commence à x = 215, comme body, et son reflet tombe donc lui aussi sur l'anneau de gauche. Avec `-webkit-box-reflect:unset` sur p, seuls les bords changent, de 33 niveaux sur 255 au plus.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| anneaux | 65 à 185, 215 à 335 | 90 à 210 |
| trous | 95 à 155, 245 à 305 | 120 à 180 |
| barre entre les anneaux | 185 à 215 | 180 à 210 |
| tiges, sous les anneaux | 155 à 185, 215 à 245 | 210 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le reflet prend 29 caractères. Sans lui (132 caractères), l'anneau de gauche et son coin carré disparaissent, et 9 398 pixels changent.
- Il doit être sur body. Écrit seulement dans la règle de p (161 caractères aussi), il dessine l'anneau de gauche mais pas le carré, et le coin de gauche est rond : 1 226 pixels changent.
- Sans l'écart, avec `left` seul (157 caractères), les deux anneaux se touchent, et 10 992 pixels changent.
- `32Q` prend un caractère de moins que `30px`. Avec `30px` dans la bordure, la même image prend 162 caractères. Le Q majuscule est la même unité que `q` : avec `32q`, j'obtiens la même image.
- Le fond est sur `*`, pour le canevas et pour le trou de l'anneau. Avec `&{background:#6255aa}` pour html seulement (163 caractères), un quart de disque rose apparaît dans chaque trou, et 1 972 pixels changent.
- Le 90 pousse la bordure du bas de html hors du canevas. Avec 60 (161 caractères), elle ferme le bas des deux tiges, et 900 pixels changent. Avec seulement `-60 30` (158 caractères), html fait 60px de haut, et 6 390 pixels changent.
- Sans le padding (150 caractères), p est un disque de 60px sans trou, et 13 949 pixels changent.
- Sans la marge de p (147 caractères), p prend celle de body. Il ne commence plus au même x que body, et les deux reflets ne tombent plus au même endroit : il y a quatre anneaux, et 34 000 pixels changent.
- Sans le rayon (143 caractères), les deux anneaux sont carrés, et 7 392 pixels changent.
- `1in` prend un caractère de moins que `60px`, et `45%` se passe d'espace avant le nombre suivant. Avec `60px`, ou avec `180 155`, la même image prend 162 caractères.
- Pas d'espace avant le `#` de la bordure, ni avant le signe moins dans `-90-30`. Avec l'un ou l'autre de ces espaces, la même image prend 162 caractères.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `* * *{` à la suite, la même image prend 167 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 176 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 172 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 678 pixels diffèrent de la cible. Ils sont tous à moins de 2px d'un bord de la forme. 41 d'entre eux sont dans la colonne x = 184, le long du côté rectiligne de la boucle de gauche, là où le reflet s'arrête à 184,76. Avec `left 30px` à la place de `left 32Q`, 1 171 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 67 396 pixels changent. Avec un doctype et `px`, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

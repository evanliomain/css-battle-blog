---
title: "Un anneau au sommet caché : un U entre quatre barres en 154 caractères"
ref: 2025-12-21
permalink: /fr/2025/12/21/un-anneau-au-sommet-cache/
description: "Comment une seule bordure sur html et body, et un p vide de la couleur du fond, dessinent le U et les quatre barres de la cible CSS Battle du 21 décembre 2025."
target: /assets/targets/2025-12-21.png
target_url: https://cssbattle.dev/play/ArcjIfPj8fkr7EX2Km56
colors: ["#2f5a76", "#f3ac3c"]
player: levito
chars: 154
score: 692.17
match: 100
code: |
  <p><style>*{background:#2F5A76}&{&,>*{border:5vw solid#F3AC3C}margin:70 90 170;border-inline:0;>*{margin:-120 60;border-radius:5ch}p{margin:-20;height:120
---

La cible du 21 décembre montre un U orange clair sur un fond bleu ardoise. Ses deux coins du bas sont arrondis. Deux barres horizontales dépassent de chaque côté : celles du bas rejoignent le U, celles du haut ne touchent que ses coins. Veit Lehmann donne la même bordure à html et à body. Celle de html fait les barres, celle de body fait un grand anneau. Un p vide, de la couleur du fond, cache ensuite le haut de l'anneau.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre la partie de l'anneau qui dépasse du canevas.

{% include animations/2025-12-21.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide : il servira à cacher */
<style>
* { background: #2F5A76 }       /* le canevas, et la couleur qui cache */
& {                             /* html */
  &, > * {                      /* html et body, pas p */
    border: 5vw solid#F3AC3C    /* 20px */
  }
  margin: 70 90 170;            /* html : 220 × 60px */
  border-inline: 0;             /* html sans côtés : il reste deux barres */
  > * {                         /* body */
    margin: -120 60;            /* 100 × 260px, dépasse de html */
    border-radius: 5ch          /* 40px dans mon Chrome */
  }
  p {
    margin: -20;                /* par-dessus les bordures de body */
    height: 120                 /* de y = -30 à y = 90 */
```

## Comment ça marche

### 1. Trois boîtes, une règle pour deux d'entre elles

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

En dehors de toute autre règle, `&` vise html. À l'intérieur de `&{…}` :

- `&,>*` vise html et ses enfants, donc html et body ;
- `>*` vise seulement body ;
- `p` vise p, où qu'il soit dans html.

html et body partagent donc la bordure, et p n'en a pas. `5vw` fait 5 % des 400px du canevas : 20px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 310 | 70 à 130 | 220 × 60px |
| body | 150 à 250 | -30 à 230 | 100 × 260px |
| p | 150 à 250 | -30 à 90 | 100 × 120px |

### 2. html fait les barres

90px de chaque côté laissent 400 − 2 × 90 = 220px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 70 − 170 = 60px.

`border-inline:0` retire les bordures gauche et droite. Cette déclaration vient après la bordure partagée, c'est donc elle qui gagne. Il reste la bordure du haut et celle du bas, de 20px chacune, avec 20px entre les deux.

### 3. body fait un anneau

Sur les côtés, 220 − 2 × 60 = 100px. En mode quirks, body remplit aussi html, moins ses propres marges. Ici elles sont négatives, elles s'ajoutent donc : 20 + 2 × 120 = 260px. body dépasse de 120px en haut et en bas, comptés depuis l'intérieur des barres de html. Il commence 30px au-dessus du canevas.

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px. La bordure fait 20px d'épaisseur, l'intérieur de l'anneau a donc un rayon de 40 − 20 = 20px.

### 4. p ouvre l'anneau

p est entre les bordures de body, où il reste 60px de large. Avec une marge de -20px de chaque côté, il passe à 60 + 2 × 20 = 100px, toute la largeur de body. Il monte aussi de 20px, par-dessus la bordure du haut.

Avec `height:120`, p va de y = -30 à y = 90. Il est peint après html et body, et il a la couleur du canevas. Il cache le haut de l'anneau, et ce qui reste est un U. p n'a pas de coins arrondis : les deux bouts du U sont coupés net.

### 5. Le fond cache le milieu des barres

Les trois boîtes ont le même fond. Celui de html va à tout le canevas. Les deux autres cachent le milieu des barres :

- p cache 100px de la barre du haut, de x = 150 à x = 250 ;
- le fond de body cache la barre du bas entre les deux branches du U, sur 60px. Avec un body transparent, ces 1 200 pixels deviennent orange.

Les barres du haut s'arrêtent à x = 150 et x = 250, à y = 90. Les branches du U commencent juste là. Les barres et les branches se touchent en un seul point de chaque côté.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| barres du haut | 90 à 150, 250 à 310 | 70 à 90 | 60 × 20px chacune |
| barres du bas | 90 à 150, 250 à 310 | 110 à 130 | 60 × 20px chacune |
| U | 150 à 250 | 90 à 230 | 100 × 140px |
| intérieur du U | 170 à 230 | 90 à 210 | 60 × 120px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `&,>*` donne une seule bordure à deux boîtes. Avec la bordure écrite une fois pour html et une fois pour body, `border-block` sur html et plus de `border-inline:0`, la même image prend 163 caractères.
- p reste en dehors de cette règle. Avec la bordure sur `*`, il faut un `border:0` sur p, et la même image prend 158 caractères.
- `border-inline:0` doit venir après la bordure partagée. Placé avant (154 caractères aussi), html retrouve ses côtés, body ne fait plus que 60px de large, et 10 942 pixels changent.
- `5vw` prend un caractère de moins que `20px`, et `5ch` un de moins que `40px`. Chacune de ces deux valeurs donne la même image en 155 caractères.
- La troisième valeur de `margin:70 90 170` fixe la hauteur de html. Avec `70 90` (150 caractères), html fait 160px de haut, body gagne aussi 100px, et 9 659 pixels changent.
- Sans les -120px, avec `margin:0 60` (151 caractères), body ne fait que 120px de haut et p le couvre en entier. 12 433 pixels changent.
- Sans la marge de p (143 caractères), p ne couvre que l'intérieur de l'anneau : le haut reste visible, et 3 598 pixels changent. Sans la hauteur (143 caractères), p ne cache rien, et 3 630 pixels changent.
- p ne sert qu'à ces 3 630 pixels. Le code sans p et sans sa règle prend 127 caractères.
- Les règles sont imbriquées. Avec les quatre règles qui suivent `*` écrites côte à côte, `&,&>*{`, `&{`, `&>*{` et `p{`, la même image prend 156 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 168 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 155 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 164 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 213 pixels diffèrent de la cible. Ils sont tous sur les bords des deux coins arrondis du U, à moins de 1px de la courbe. Les bords rectilignes sont identiques. Avec `40px` à la place de `5ch`, les mêmes 213 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, et 37 242 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 120px de haut, et 11 579 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

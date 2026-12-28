---
title: "Poussé dehors par sa propre marge : deux C emboîtés en 149 caractères"
ref: 2024-12-04
permalink: /fr/2024/12/04/pousse-dehors-par-sa-propre-marge/
description: "Comment html et body dessinent deux anneaux, et comment un dl et un p poussés hors de body les ouvrent, dans la cible CSS Battle du 4 décembre 2024."
target: /assets/targets/2024-12-04.png
target_url: https://cssbattle.dev/play/yJjh7IthFqtvNhfMhW0i
colors: ["#e0e7ff", "#4f77ff"]
player: jrojko
chars: 149
score: 696.67
match: 100
code: |
  <dl><p><style>&,&>*{margin:10 60;border:solid 5ch#4F77FF;border-radius:9in;*{margin:10;background:#E0E7FF;*{margin:10 140;padding:20 30;*{margin:0-80
---

La cible du 4 décembre montre deux lettres C emboîtées, bleu vif sur un bleu très pâle, toutes les deux ouvertes à droite. Juraj Rojko les dessine avec deux anneaux entiers : html fait le grand, body le petit. Deux boîtes vides, de la couleur du fond, viennent ensuite les ouvrir. Elles sont dans body, mais une marge trop grande pour lui les pousse dehors, à droite, par-dessus les anneaux.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes : dans les vraies couleurs, dl et p sont invisibles.

{% include animations/2024-12-04.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>                         /* body > dl > p, tous vides */
<style>
&, & > * {                      /* html et body */
  margin: 10 60;                /* html : 280 × 280px */
  border: solid 5ch#4F77FF;     /* 40px dans mon Chrome */
  border-radius: 9in;           /* 864px, bien trop : un disque */
  * {                           /* body, dl et p */
    margin: 10;                 /* body : 180 × 180px */
    background: #E0E7FF;        /* le canevas, et la couleur de dl et p */
    * {                         /* dl et p */
      margin: 10 140;           /* pousse dl hors de body */
      padding: 20 30;           /* la seule taille de dl et p */
      * {                       /* p */
        margin: 0-80            /* 80px de plus de chaque côté */
```

## Comment ça marche

### 1. Quatre boîtes, une règle de plus à chaque niveau

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste quatre boîtes, l'une dans l'autre : html, body, dl et p.

En dehors de toute autre règle, `&` vise html, donc `&,&>*` vise html et ses enfants. Ensuite, chaque `*` imbriqué descend d'un niveau : body, dl et p pour le premier, dl et p pour le deuxième, p seulement pour le dernier.

Trois des règles atteignent p, et les quatre fixent une marge. Pour chaque boîte, c'est la plus profonde qui gagne. J'ai vérifié avec body, en plaçant `margin:10 60` après la règle imbriquée : body garde alors les 60px.

Voici ce que Chrome calcule :

| | marge | padding | bordure | fond |
| --- | --- | --- | --- | --- |
| html | 10px 60px | 0 | 40px | aucun |
| body | 10px | 0 | 40px | oui |
| dl | 10px 140px | 20px 30px | aucune | oui |
| p | 0 -80px | 20px 30px | aucune | oui |

Et la place des boîtes :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 60 à 340 | 10 à 290 | 280 × 280px |
| body | 110 à 290 | 60 à 240 | 180 × 180px |
| dl | 290 à 350 | 110 à 190 | 60 × 80px |
| p | 240 à 400 | 130 à 170 | 160 × 40px |

### 2. html et body sont les deux anneaux

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, un 0 fait 8px de large, la bordure fait donc 40px d'épaisseur.

html fait 400 − 2 × 60 = 280px de large. Entre ses bordures, il reste 200px. body les prend, moins 10px de chaque côté : 180px. Ces 10px font l'anneau pâle entre les deux C.

`9in` fait 864px. Un tel rayon ne rentre pas, le navigateur le réduit donc à la moitié de la boîte : 140px sur html, 90px sur body. Les deux boîtes sont carrées, elles deviennent donc des disques. L'intérieur d'une bordure a le même rayon, moins les 40px : 100px et 50px.

### 3. dl est poussé hors de body

Entre ses bordures, body a 180 − 2 × 40 = 100px de place, de x = 150 à x = 250. dl demande une marge de 140px rien qu'à gauche.

Le navigateur garde la marge gauche. dl commence à 150 + 140 = 290px, c'est-à-dire au bord droit de body. Son contenu n'a plus de largeur : 0px. Il reste le padding, 30px de chaque côté, dl fait donc 60px de large.

La marge droite n'a pas d'effet ici. Avec `margin:10 0 10 140`, dl reste à la même place.

### 4. p revient vers la gauche

Le contenu de dl commence à 290 + 30 = 320px, et il fait 0px de large. p se place là, avec des marges de -80px sur les côtés. Des marges négatives élargissent une boîte : 0 + 2 × 80 = 160px. p va de x = 240 à x = 400, juste le bord droit du canevas.

À x = 240, il commence dans le trou du petit anneau. À la hauteur où p commence, y = 130, le bord de ce trou est à x = 245,8.

### 5. Les hauteurs font 300px en tout

p est vide, sa hauteur vient donc seulement de son padding. Chaque boîte ajoute ensuite sa part :

| | ce qu'elle contient | ce qu'elle ajoute | hauteur |
| --- | --- | --- | --- |
| p | 0px | padding : 2 × 20 | 40px |
| dl | 40px | padding : 2 × 20 | 80px |
| body | 80 + 2 × 10 | bordures : 2 × 40 | 180px |
| html | 180 + 2 × 10 | bordures : 2 × 40 | 280px |

Avec les marges de 10px de html, cela fait 300px, la hauteur du canevas. Tout a le même axe, y = 150, les deux ouvertures sont donc centrées aussi.

La page n'a pas de doctype, elle est donc en mode quirks, où html et body s'étirent aussi pour remplir la fenêtre. Ici, il ne reste rien à remplir.

### 6. Le fond ouvre les C

html n'a pas de fond, celui de body va donc à tout le canevas. dl et p peignent la même couleur dans leur propre boîte, par-dessus les anneaux.

- dl cache le côté droit du grand anneau. L'ouverture fait 80px de haut.
- p cache le côté droit du petit anneau. L'ouverture fait 40px de haut.

Les coupes sont les bords du haut et du bas de ces deux boîtes, elles sont donc horizontales.

Sur la cible, je mesure :

| | rayon extérieur | rayon intérieur | ouverture |
| --- | --- | --- | --- |
| grand C | 140px | 100px | y = 110 à 190 |
| petit C | 90px | 50px | y = 130 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `&,&>*` donne une seule bordure à deux boîtes. Avec `html,body`, la même image prend 153 caractères.
- dl et p restent en dehors de cette règle. Avec `*` à sa place (145 caractères), ils ont aussi la bordure, tout grandit, et 33 649 pixels changent. Avec `border:0` ajouté pour eux (154 caractères), leurs coins sont encore arrondis, et 421 pixels changent. Avec `border-radius:0` en plus, la même image prend 170 caractères.
- Les règles sont imbriquées. Écrites l'une après l'autre, `&,&>*{`, `* *{`, `dl,p{` et `p{`, la même image prend 154 caractères.
- La règle imbriquée doit venir en dernier. Placée au début de la première (151 caractères), elle perd la marge de body, qui ne fait plus que 80px de large, et 19 868 pixels changent.
- Un seul padding sert à dl et à p. Écrit une fois pour chacun, avec `dl{` et `p{`, la même image prend 164 caractères.
- Sans le padding (135 caractères), dl et p n'ont pas de hauteur, les deux anneaux restent fermés, et 5 011 pixels changent.
- Le 30 est là pour le grand anneau. Avec `padding:20` (146 caractères), dl s'arrête à x = 330, il reste un morceau d'anneau à sa droite, et 284 pixels changent.
- Sans `margin:10 140;` (135 caractères), dl et p restent au milieu, et 5 230 pixels changent.
- Le 10 devant le 140 compte aussi. Avec `0 140` (148 caractères), les deux ouvertures montent de 10px, et 1 725 pixels changent.
- Les -80px ne servent que sur les côtés. Avec `margin:0` (146 caractères), p fait 60px de large et n'atteint pas le petit anneau, qui reste fermé : 1 664 pixels changent. Avec `margin:-80` (148 caractères), p monte aussi de 80px, et 5 951 pixels changent.
- dl peut contenir un p, mais un p ne le peut pas : avec `<p><p>` (148 caractères), le deuxième ferme le premier. Les deux boîtes sont alors l'une sous l'autre, et 11 380 pixels changent. Avec `<div><p>`, la même image prend 150 caractères.
- `5ch` prend un caractère de moins que `40px`, et `9in` deux de moins que `140px`. Chacune de ces deux valeurs donne la même image, en 150 et 151 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 165 caractères.
- `0-80` n'a pas besoin d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 150 caractères. C'est pareil avec un espace avant le `#` de la bordure.
- Rien n'est fermé à la fin. Avec `}}}}</style>` en plus, la même image prend 161 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 452 pixels diffèrent de la cible. Ils sont tous à moins de 1px d'un des quatre cercles. Les coupes horizontales sont à la même place.

La police par défaut compte, à cause de `ch`. Dans mon Chrome, c'est Times en 16px. Avec Arial sur html, les bordures font 44px d'épaisseur, dl commence à x = 298, et 15 277 pixels changent.

La fenêtre doit faire 300px de haut. Dans une fenêtre de 340px, html et body s'étirent de 40px, mais dl et p ne bougent pas. Les anneaux ne sont plus ronds, et les ouvertures ne sont plus au milieu.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 62 542 pixels changent. Avec un doctype et `px`, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

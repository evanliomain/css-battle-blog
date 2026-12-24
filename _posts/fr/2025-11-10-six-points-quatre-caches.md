---
title: "Six points, quatre cachés : douze barres et deux disques en 126 caractères"
ref: 2025-11-10
permalink: /fr/2025/11/10/six-points-quatre-caches/
description: "Comment une bordure en tirets sur body, étirée par scale, et une bordure en points sur html dessinent les douze barres et les deux disques de la cible CSS Battle du 10 novembre 2025."
target: /assets/targets/2025-11-10.png
target_url: https://cssbattle.dev/play/IYhmS4eOH9V65VfprhH0
colors: ["#984e77", "#cdc5a5"]
player: h_blierzt
chars: 126
score: 720.37
match: 100
code: |
  <stylE>&{background:#984E77;border:dotted 32q;color:CDC5A5;margin:70 160;*{margin:23-146;border-block:dashed 18q;scale:.9 3.52
---

La cible du 10 novembre montre douze barres verticales beiges sur un fond prune, en deux rangées de six. Deux petits disques beiges se trouvent entre les rangées. H_Bliertz dessine le tout avec deux bordures. Celle de body, en tirets, donne des tirets couchés, que `scale` étire en hautes barres. Celle de html, en points, donne six points : les barres en cachent quatre, et les deux autres sont les disques.

Les **Couleurs pédagogiques** permettent de distinguer les deux bordures.

{% include animations/2025-11-10.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
& {                             /* html */
  background: #984E77;          /* tout le canevas */
  border: dotted 32q;           /* 30px : six points */
  color: CDC5A5;                /* la couleur des deux bordures */
  margin: 70 160;               /* html : 80 × 160px */
  * {                           /* body */
    margin: 23 -146;            /* 312 × 54px, plus large que html */
    border-block: dashed 18q;   /* 17px : deux rangées de six tirets */
    scale: .9 3.52              /* les tirets couchés deviennent des barres */
```

## Comment ça marche

### 1. Une petite boîte pour html

Le navigateur ajoute html, head et body. head n'est pas affiché, il reste donc deux boîtes : html, visé par `&`, et body, visé par le `*` imbriqué dedans.

Les marges de html laissent 400 − 2 × 160 = 80px de large. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 70 = 160px. Le fond de html va à tout le canevas.

### 2. Six points

`32q` fait 30,24px, et Chrome dessine une bordure de 30px. Sur une boîte de 80 × 160px, une bordure en points de cette taille a deux points en largeur et trois en hauteur. Cela fait six points de 30px :

| | x | y |
| --- | --- | --- |
| points du haut | 160 à 190, 210 à 240 | 70 à 100 |
| points du milieu | 160 à 190, 210 à 240 | 135 à 165 |
| points du bas | 160 à 190, 210 à 240 | 200 à 230 |

La bordure n'a pas de couleur à elle, elle prend donc celle du texte, `CDC5A5`.

### 3. Un body plus large que html

Entre les bordures de html, il reste 20 × 100px. Les marges de body sur les côtés sont négatives, elles ajoutent donc de la largeur : 20 + 2 × 146 = 312px. En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges : 100 − 2 × 23 = 54px.

`border-block` ne règle que les bordures du haut et du bas. `18q` fait 17,01px, dessinés comme 17px. Chaque bordure donne six tirets de 34 × 17px, deux fois plus longs qu'épais. Les vides entre eux font 21,6px. Entre les deux rangées, il reste 54 − 2 × 17 = 20px.

Ces bordures n'ont pas de couleur non plus. body hérite de la couleur du texte de html, elles sont donc beiges aussi.

### 4. scale met les tirets debout

`scale:.9 3.52` multiplie les largeurs par 0,9 et les hauteurs par 3,52, autour du centre de body. Ce centre est aussi celui du canevas.

| | avant | après |
| --- | --- | --- |
| tiret | 34 × 17px | 30,6 × 59,84px |
| vide entre deux tirets | 21,6px | 19,44px |
| espace entre les rangées | 20px | 70,4px |
| body | 312 × 54px | 280,8 × 190,08px |

Les tirets étaient couchés, ce sont maintenant des barres. Sur la cible, les barres font 30 × 60px, avec 20px entre deux barres et 70px entre les rangées.

### 5. Les barres cachent quatre points

body est peint après html, ses barres passent donc devant les points. Dans chaque rangée, la troisième et la quatrième barre tombent sur les points des coins de html. Dans la rangée du haut, elles vont de x = 159,68 à 190,28 et de x = 209,72 à 240,32, et de y = 54,96 à 114,8. Les points du haut sont entièrement dedans. Il se passe la même chose en bas.

Les deux points du milieu tombent dans l'espace entre les rangées. body n'a pas de fond, ils restent donc visibles. Ce sont les deux disques de la cible.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `color` est écrit une fois pour deux bordures. Avec `#CDC5A5` dans chaque bordure à la place, la même image prend 127 caractères.
- `color` marche aussi sans le `#` en mode quirks. Avec le `#`, la même image prend 127 caractères. Le fond a besoin du sien : sans lui (125 caractères), le canevas reste blanc.
- `32q` prend un caractère de moins que `30px`, et `18q` un de moins que `17px`. Chacune de ces deux valeurs donne la même image en 127 caractères.
- `scale` fait ce qu'une bordure plus épaisse ne peut pas faire. Avec `border-block:dashed 60px` et sans `scale` (113 caractères), les tirets font 120px de long, et chaque bordure n'a la place que pour deux.
- Les deux valeurs de `scale` comptent. Avec `1 3.52` (125 caractères), les barres sont trop larges et trop écartées, et 13 196 pixels changent. Avec `.9` seul (121 caractères), les hauteurs rétrécissent aussi, et 26 278 pixels changent.
- `border-block` laisse les côtés de body vides. Avec `border` (120 caractères), un trait vertical relie les deux rangées de chaque côté, et 2 776 pixels changent.
- La marge de 23px de body rapproche les deux rangées. Avec `margin:0-146` (125 caractères), body fait 100px de haut avant `scale`, les rangées dépassent du canevas, et 33 518 pixels changent.
- Pas d'espace avant le signe moins de `23-146`. Avec un espace, la même image prend 127 caractères.
- `&` et `*` remplacent html et body. Avec `html` ou `body` écrit en entier, la même image prend 129 caractères.
- La règle `*` est imbriquée. Avec la première règle fermée et `&>*` à la suite, la même image prend 128 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 135 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 008 pixels diffèrent de la cible. 1 800 sont sur les bords des barres, et 208 sur les bords des deux disques. Les tailles après `scale` ne sont pas des nombres entiers, les bords des barres tombent donc entre deux pixels, à 0,4px au plus des bords de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 47 351 pixels changent. Ajouter `px` et le `#` ne suffit pas : body ne remplit plus la hauteur de html, les deux rangées se touchent, et 25 530 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

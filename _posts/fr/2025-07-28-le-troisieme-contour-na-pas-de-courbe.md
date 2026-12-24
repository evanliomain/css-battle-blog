---
title: "Le troisième contour n'a pas de courbe : deux anneaux et une barre en 118 caractères"
ref: 2025-07-28
permalink: /fr/2025/07/28/le-troisieme-contour-na-pas-de-courbe/
description: "Comment un seul contour, partagé par html, body et un p vide, dessine les deux anneaux et la barre de la cible CSS Battle du 28 juillet 2025."
target: /assets/targets/2025-07-28.png
target_url: https://cssbattle.dev/play/0HOdqfUIHZGpnRVQOQbx
colors: ["#ebe77e", "#7e6293"]
player: emohdaziz
chars: 118
score: 729.91
match: 100
code: |
  <p><stYle>&{margin:80 130}*{border-radius:50%;background:#ebe77e;outline:22Q solid#7e6293;*+*{margin:40;p{scale:.2 1.5
---

La cible du 28 juillet montre deux anneaux violets de même centre, sur un fond jaune clair. Une barre verticale traverse le haut de l'anneau intérieur, comme sur un bouton marche/arrêt. Mohamed Ali donne le même contour arrondi à html, body et p. html et body sont des carrés : ils ont chacun leur anneau. p n'a pas de hauteur : son contour est un rectangle plein, et un `scale` en fait la barre.

Les **Couleurs pédagogiques** permettent de distinguer les trois contours.

{% include animations/2025-07-28.html lang=page.lang %}

## Le code, aéré

```css
<p>                               /* body > p, vide : la barre */
<stYle>
& { margin: 80 130 }              /* html : 140 × 140px */
* {
  border-radius: 50%;
  background: #ebe77e;
  outline: 22Q solid#7e6293;      /* 20px dans mon Chrome */
  * + * {                         /* body, qui vient après head */
    margin: 40;                   /* 60 × 60px */
    p {
      scale: .2 1.5               /* 100 × 40px devient 20 × 60px */
```

## Comment ça marche

### 1. Trois boîtes, un seul contour

Le navigateur ajoute html, head et body. La balise `<stYle>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p. La règle `*` leur donne le même contour, le même arrondi et le même fond.

Un contour (`outline`) se dessine autour de la boîte et ne prend pas de place. `22Q` fait 20,787px, et mon Chrome descend à un nombre entier de pixels : la largeur calculée est de 20px. Chaque boîte gagne 20px de chaque côté, seulement pour l'œil.

| | boîte | avec son contour |
| --- | --- | --- |
| html | 140 × 140px | 180 × 180px |
| body | 60 × 60px | 100 × 100px |
| p, avant le scale | 60 × 0px | 100 × 40px |
| p, après le scale | 12 × 0px | 20 × 60px |

### 2. html fait le grand anneau

Ici, `&` vise html. 130px de chaque côté laissent 400 − 2 × 130 = 140px. La page n'a pas de doctype, elle est donc en mode quirks : html y remplit la hauteur de la fenêtre, moins ses marges, soit 300 − 2 × 80 = 140px. C'est un carré, et `border-radius:50%` en fait un cercle de 70px de rayon. Le contour suit la courbe : il va de 70px à 90px du centre.

### 3. body fait le petit anneau

`*+*` vise un élément qui en suit un autre, avec le même parent. Ici, c'est seulement body, après head. p est seul dans body, et style est seul dans p.

body remplit html, moins une marge de 40px : 140 − 2 × 40 = 60px, en largeur et en hauteur. Son anneau va de 30px à 50px du même centre. Entre les deux anneaux, il reste 70 − 50 = 20px de jaune.

### 4. p n'a rien à arrondir

p est vide. Il est aussi large que body, 60px, et il fait 0px de haut. Il est en haut de body, à y = 120.

50 % d'une hauteur de 0, cela fait 0 : les coins n'ont pas de rayon vertical, ils restent carrés. Le contour n'a pas de trou non plus, puisque la boîte n'a pas de hauteur. Dans mon Chrome, c'est un rectangle plein, de 60 + 2 × 20 = 100px de large et 2 × 20 = 40px de haut. Avec `height:20` sur p, les coins s'arrondissent, un trou s'ouvre, et la barre devient un anneau ovale.

### 5. Le scale fait la barre

`scale:.2 1.5` s'applique aussi au contour :

- en largeur, 100 × 0,2 = 20px ;
- en hauteur, 40 × 1,5 = 60px.

La déformation se fait autour du centre de p, à x = 200 et y = 120. La barre va donc de x = 190 à x = 210, et de y = 90 à y = 150. Elle s'arrête juste au centre des anneaux.

Le scale change aussi l'ordre. Sans lui, le contour de p est peint sous celui de body. Avec lui, p passe au-dessus. Je l'ai vérifié en le peignant en rouge. Ici, les deux ont la même couleur, cela ne se voit donc pas.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| grand anneau | 110 à 290 | 60 à 240 | 180px, 20px d'épaisseur |
| petit anneau | 150 à 250 | 100 à 200 | 100px, 20px d'épaisseur |
| barre | 190 à 210 | 90 à 150 | 20 × 60px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `*` vise les trois boîtes avec un seul caractère. Avec `&,body,p{` à la place, la même image prend 125 caractères.
- `*+*` prend un caractère de moins que `body`, qui donne la même image en 119 caractères. Un simple `*` (116 caractères) donnerait aussi la marge de 40px à p : la barre ne fait alors que 8px de large, elle n'est plus centrée, et 812 pixels changent.
- `22Q` prend un caractère de moins que `20px`, qui donne la même image en 119 caractères. `21Q` est trop petit : mon Chrome dessine 19px, et 2 047 pixels changent.
- `scale` est une propriété à part entière. Avec `transform:scale(.2,1.5)`, la même image prend 129 caractères.
- Les deux nombres du scale comptent. Avec `scale:.2` (114 caractères), la barre ne fait que 8px de haut, et 738 pixels changent. Sans la règle de p (103 caractères), le contour reste à 100 × 40px, et 2 030 pixels changent.
- p n'a besoin ni de taille, ni de couleur, ni de position à lui. La balise et sa règle prennent 18 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 124 caractères.
- Pas d'espace avant le `#` du contour, et pas de 0 avant `.2`. Chacun des deux ajouterait un caractère, pour la même image.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 129 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 692 pixels diffèrent de la cible. Ils sont tous à moins de 1px des bords des deux anneaux. La barre est identique.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 31 968 pixels changent. Ajouter `px` ne suffit pas : 15 057 pixels changent encore. Le juge de CSS Battle donne 100 % au code officiel.

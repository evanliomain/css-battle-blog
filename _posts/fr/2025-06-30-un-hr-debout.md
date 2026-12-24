---
title: "Un hr debout : douze disques et trois carrés en 133 caractères"
ref: 2025-06-30
permalink: /fr/2025/06/30/un-hr-debout/
description: "Comment deux bordures en pointillés et une en tirets, sur html, body et un hr de 200px de haut, dessinent les disques et les carrés de la cible CSS Battle du 30 juin 2025."
target: /assets/targets/2025-06-30.png
target_url: https://cssbattle.dev/play/MDtNGE9Sev1z7Xa6QL0s
colors: ["#fade8b", "#d24444", "#556d7f"]
player: levito
chars: 133
score: 712.6
match: 100
code: |
  <hr size=152><style>*{margin:50 45;border:53q dotted;color:D24444;background:#FADE8B;*{margin:-50 15;color:556D7F;*{border:27q dashed
---

La cible du 30 juin montre trois rangées identiques sur un fond jaune pâle : un disque rouge, un disque bleu-gris, un carré bleu-gris, un disque bleu-gris et un disque rouge. Veit Lehmann dessine tout avec des bordures, sur trois boîtes placées l'une dans l'autre. html et body ont la même bordure en pointillés, qui fait les disques. Les carrés viennent d'un hr, un trait normalement couché. Ici, il fait 50px de large et 200px de haut, et ses bordures en tirets se touchent, à gauche et à droite.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et de voir les deux moitiés de chaque carré.

{% include animations/2025-06-30.html lang=page.lang %}

## Le code, aéré

```css
<hr size=152>                   /* 150px de haut, sans les bordures */
<style>
* {                             /* html */
  margin: 50 45;                /* 310 × 200px */
  border: 53q dotted;           /* points de 50px, sur html et body */
  color: D24444;                /* rouge, pour la bordure aussi */
  background: #FADE8B;          /* le canevas, et la couleur qui cache */
  * {                           /* body et hr */
    margin: -50 15;             /* passe sur la bordure du parent */
    color: 556D7F;              /* bleu-gris, pour les bordures aussi */
    * {                         /* hr */
      border: 27q dashed        /* tirets de 25px, longs de 50px */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux

Le navigateur ajoute html, head et body. Un hr ne peut rien contenir, la balise `<style>` se retrouve donc à côté de lui, dans body. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et hr.

Les règles sont imbriquées, et chaque `*` descend d'un niveau :

- le premier `*` vise tout ;
- le deuxième vise tout ce qui est dans un autre élément, donc body et hr ;
- le troisième commence un niveau plus bas, à hr.

Quand deux règles fixent la même propriété, c'est ici la dernière qui gagne. body garde donc la bordure en pointillés de la première règle, mais pas ses marges ni sa couleur.

| | x | y | taille | bordure |
| --- | --- | --- | --- | --- |
| html | 45 à 355 | 50 à 250 | 310 × 200px | 50px, points |
| body | 110 à 290 | 50 à 250 | 180 × 200px | 50px, points |
| hr | 175 à 225 | 50 à 250 | 50 × 200px | 25px, tirets |

### 2. html : dix points

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 50 = 200px. Sa largeur est de 400 − 2 × 45 = 310px.

1q est un quart de millimètre, environ 0,945px. `53q` fait 50,08px, et mon Chrome arrondit cette bordure à 50px. Un point est aussi large que la bordure est épaisse : chacun est donc un disque de 50px.

Avec la bordure de html seule, je compte dix points : quatre en haut, quatre en bas, et un au milieu de chaque côté. Sur les côtés, les écarts font (200 − 3 × 50) / 2 = 25px, et ce sont les écarts entre les rangées.

### 3. body : six points par-dessus les premiers

Entre les bordures de html, il reste 210 × 100px. body a une marge de 15px sur les côtés, il fait donc 210 − 2 × 15 = 180px de large. En haut et en bas, sa marge est de -50px, exactement l'épaisseur de la bordure de html. body passe par-dessus cette bordure et retrouve 100 + 2 × 50 = 200px, la même hauteur que html.

Il a la même bordure et la même hauteur, ses points tombent donc sur les trois mêmes rangées. Entre les deux points des coins, il reste 80px en haut et en bas, et Chrome n'y met aucun point. body a six points, sur deux colonnes.

### 4. Le fond de body cache quatre points

Toutes les boîtes ont le même fond. Celui de html va à tout le canevas. Celui de body couvre le rectangle de x = 110 à x = 290, par-dessus html.

Les deux points du milieu de html, en haut comme en bas, sont dans ce rectangle : ils vont de x = 131 à x = 182 et de x = 218 à x = 269. Tous les quatre sont cachés. Avec un body transparent, ils apparaissent entre les disques et les carrés, et 3 794 pixels changent.

Il reste six points de html : les deux colonnes rouges.

### 5. hr : un trait sans intérieur

`size` est l'ancien attribut HTML pour l'épaisseur d'un hr. Le navigateur retire 2px : `size=152` donne une hauteur de 150px. Les bordures s'y ajoutent : 150 + 2 × 25 = 200px.

hr a les mêmes marges que body. Entre les bordures de body, il reste 80px de large, hr fait donc 80 − 2 × 15 = 50px de large. Et les -50px le font remonter sur la bordure de body, à y = 50.

`27q` fait 25,51px, peints sur 25px. La bordure gauche et la bordure droite prennent 2 × 25 = 50px : toute la largeur de hr. Le contenu fait 0px de large, les deux bordures se touchent donc.

Un tiret est ici deux fois plus long qu'épais : 50px le long du côté, pour 25px d'épaisseur. Chaque côté en a trois, avec des écarts de 25px. Les tirets de gauche sont à la même hauteur que ceux de droite, et chaque paire fait un carré de 50 × 50px.

### 6. Les bordures prennent la couleur du texte

Aucune bordure n'a de couleur dans le code. Une bordure sans couleur prend la valeur de `color`. html a `D24444`, body et hr ont `556D7F`.

Ces deux couleurs n'ont pas de `#`. En mode quirks, `color` l'accepte. `background` ne l'accepte pas, `#FADE8B` garde donc son `#`.

Sur la cible, je mesure :

| | x | couleur |
| --- | --- | --- |
| disques de html | 45 à 95, 305 à 355 | `#d24444` |
| disques de body | 110 à 160, 240 à 290 | `#556d7f` |
| carrés de hr | 175 à 225 | `#556d7f` |

Les trois rangées vont de y = 50 à 100, de 125 à 175 et de 200 à 250.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `color` donne sa couleur aux bordures. Avec les trois couleurs écrites dans les bordures (`dotted#D24444`, `border-color:#556D7F` et `dashed#556D7F`), la même image prend 142 caractères.
- `color` se passe de `#` en mode quirks. Avec les deux `#`, la même image prend 135 caractères. Pour le fond, le `#` est nécessaire : sans lui (132 caractères), le fond est ignoré, la page est blanche, les quatre points cachés apparaissent, et 90 048 pixels changent.
- `size=152` fixe la hauteur directement dans la balise. Avec `height:150` dans la dernière règle, la même image prend 135 caractères. Avec un `<p>` et cette hauteur, elle en prend 134.
- Sans aucune hauteur (124 caractères), hr ne fait que 50px de haut. Il reste un seul carré, et 5 000 pixels changent : les deux autres.
- `53q` prend un caractère de moins que `50px`, et `27q` un de moins que `25px`. Chacune de ces deux valeurs donne la même image en 134 caractères.
- Avec `solid` à la place de `dashed` (132 caractères), hr est une barre pleine, et 2 500 pixels changent : les deux écarts entre les carrés.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `* * *{`, la même image prend 139 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 141 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 144 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 068 pixels diffèrent de la cible. Ils sont tous sur les bords des douze disques, à moins de 1px du cercle. Les trois carrés sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et les couleurs sans `#` sont ignorées, et 64 153 pixels changent. Avec un doctype, `px` sur les marges et un `#` devant les couleurs, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

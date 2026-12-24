---
title: "La coupe se fait hors du canevas : deux losanges superposés en 159 caractères"
ref: 2025-06-03
permalink: /fr/2025/06/03/la-coupe-se-fait-hors-du-canevas/
description: "Comment deux images vides avec les mêmes trois ombres, dont une coupée sous le canevas puis retournée, dessinent la cible CSS Battle du 3 juin 2025."
target: /assets/targets/2025-06-03.png
target_url: https://cssbattle.dev/play/2crTunSUWLDphyKaPABj
colors: ["#2d3464", "#c0d6e7", "#d95362"]
player: beo
chars: 159
score: 687.89
match: 100
code: |
  <img><p><img><style>img{rotate:45deg;box-shadow:0 0 0 53q#2D3464,53q 53q 0 25vw#C0D6E7,0 0 0 3in#D95362;margin:152 192-18}p{scale:-1;clip-path:inset(38vw 0-2in
---

La cible du 3 juin montre deux grands losanges bleu pâle sur un fond rouge rosé, l'un au-dessus de l'autre. Le canevas coupe celui du haut et celui du bas. Au milieu, deux losanges plus petits, bleu nuit, se chevauchent, avec une encoche rouge de chaque côté. Beo dessine le tout avec deux images vides qui partagent les mêmes trois ombres. La seconde image tombe sous le canevas. Un p la coupe à cet endroit, puis la retourne vers le haut.

La **Vue large** montre la coupe sous le canevas, et les **Couleurs pédagogiques** permettent de repérer la seconde image.

{% include animations/2025-06-03.html lang=page.lang %}

## Le code, aéré

```css
<img>                             /* la moitié basse du dessin */
<p><img>                          /* la moitié haute */
<style>
img {                             /* 0 × 0px : on ne voit que les ombres */
  rotate: 45deg;                  /* tourne aussi les ombres */
  box-shadow:
    0 0 0 53q#2D3464,             /* bleu nuit, au-dessus */
    53q 53q 0 25vw#C0D6E7,        /* bleu pâle, décalé */
    0 0 0 3in#D95362;             /* rouge : le fond */
  margin: 152 192-18              /* centre à x = 200 */
}
p {
  scale: -1;                      /* un demi-tour */
  clip-path: inset(38vw 0-2in     /* garde ce qui est sous le canevas */
```

## Comment ça marche

### 1. Une image vide est un point

Les images n'ont pas de source. Dans mon Chrome, chacune est une boîte de 0 × 0px, sans icône ni bordure. On ne voit que ses ombres.

La première image est à x = 200, après les 8px de marge de body et ses propres 192px. En haut, 8 + 152 = 160px. Toutes ses ombres partent du point (200 ; 160).

### 2. Trois ombres, la première au-dessus

La quatrième longueur d'une ombre est son étalement. Il agrandit la boîte de chaque côté : un point devient donc un carré, deux fois plus large que l'étalement.

| ombre | étalement | carré |
| --- | --- | --- |
| bleu nuit | 53q = 50,08px | 100,2px |
| bleu pâle | 25vw = 100px | 200px |
| rouge | 3in = 288px | 576px |

La première ombre de la liste est peinte au-dessus, et la dernière sous les autres. La rouge est assez grande pour couvrir le canevas. Il n'y a pas de `background` dans le code.

### 3. La rotation tourne aussi le décalage

`rotate:45deg` tourne l'image avec ses ombres. Les carrés deviennent des losanges.

L'ombre bleu pâle est décalée de 53q vers la droite et de 53q vers le bas. Après la rotation, ce décalage en biais pointe tout droit vers le bas. Sa longueur est de √2 × 50,08 = 70,8px.

| depuis la première image | centre | pointes gauche et droite | pointes haute et basse |
| --- | --- | --- | --- |
| bleu nuit | (200 ; 160) | x = 129,2 et 270,8 | y = 89,2 et 230,8 |
| bleu pâle | (200 ; 230,8) | x = 58,6 et 341,4 | y = 89,4 et 372,2 |

Le losange bleu nuit couvre le quart haut du losange bleu pâle.

### 4. La seconde image tombe sous le canevas

La première ligne de la page fait 152 − 18 = 134px de haut : les marges de l'image, et rien d'autre. Vient ensuite la marge de 16px de p. p commence donc à y = 8 + 134 + 16 = 158. Il fait aussi 134px de haut, pour la même raison, et finit à y = 292.

Dans p, la seconde image est 152px plus bas : son centre est à y = 310, sous le canevas.

### 5. Une coupe, puis un demi-tour

`inset(38vw 0-2in` coupe p avant qu'il tourne :

- `38vw` fait 152px. La coupe commence à 158 + 152 = 310, pile au centre de l'image. Il ne reste que la moitié basse des ombres.
- `-2in` est négatif, il sort donc la limite du bas de p, de 192px. Elle descend jusqu'à y = 484.
- `0` coupe les ombres le long des côtés de p, à x = 8 et x = 392. Seul du rouge est coupé à cet endroit, et la première image a le même rouge derrière.

Tout ce qui est gardé est sous le canevas. Ensuite, `scale:-1` retourne p autour de son centre, à y = 225. C'est un demi-tour. La ligne y = 310 passe à 2 × 225 − 310 = 140. La partie gardée se retrouve au-dessus, jusqu'à y = -34, et remplit le haut du canevas.

### 6. D'où viennent les encoches

Les deux losanges bleu nuit n'ont pas le même centre : y = 140 pour celui du haut, y = 160 pour celui du bas. Celui du haut est coupé pile à son centre, là où il est le plus large : 141,6px. À la même hauteur, celui du bas ne fait que 141,6 − 2 × 20 = 101,6px de large. Il atteint sa pleine largeur 20px plus bas.

Il reste donc un triangle rouge de 20 × 20px de chaque côté.

Sur la cible, en ne comptant que les pixels de la couleur exacte, je mesure :

| | de | à |
| --- | --- | --- |
| bleu nuit, de haut en bas | y = 70 | y = 230 |
| bleu nuit, dernière ligne au-dessus de y = 140 | x = 130 | x = 270 |
| bleu nuit, première ligne sous y = 140 | x = 149 | x = 251 |
| bleu pâle, de gauche à droite | x = 59 | x = 341 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le rouge est une troisième ombre, pas un fond. Avec `&{background:#D95362}` à la place, le code prend 163 caractères, et 420 pixels changent d'un seul niveau de couleur, sur les bords en biais.
- L'ordre des ombres compte. Avec la bleu pâle en premier (159 caractères aussi), elle couvre un quart des losanges bleu nuit, et 12 684 pixels changent.
- `53q` prend un caractère de moins que `50px`, et il est là trois fois. Avec `50px`, le code prend 162 caractères, et 1 603 pixels changent, tous sur les bords en biais.
- `25vw` prend un caractère de moins que `100px`, et `38vw` un de moins que `152px`. Chacune de ces deux valeurs donne la même image en 160 caractères. Avec `288px` à la place de `3in`, il en faut 161.
- `3in` doit être grand. Avec `2in` (159 caractères aussi), les coins du canevas restent blancs, et 9 979 pixels changent.
- Le -18 fixe la place de p. Avec `margin:152 192` (156 caractères), p fait 304px de haut et commence à y = 328. Le rouge de la seconde image couvre alors presque tout le dessin, et 59 855 pixels changent.
- Sans le clip-path (132 caractères), la seconde image entière couvre la première, et 28 163 pixels changent.
- Sans le `-2in`, `inset(38vw 0` (155 caractères) ne garde rien de p. La seconde image disparaît, et 27 648 pixels changent.
- `scale:-1` retourne p dans les deux sens. Le dessin est symétrique, l'inversion entre gauche et droite ne gêne donc pas. Avec `rotate:180deg`, la même image prend 164 caractères, et avec `scale:1-1`, 160.
- Pas d'espace avant un signe moins : `192-18` et `0-2in`. Chaque espace ajouterait un caractère, pour la même image.
- Pas d'espace avant un `#`. Avec les trois espaces, la même image prend 162 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 166 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 169 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 760 pixels diffèrent de la cible. Ils sont tous à moins de 0,6px d'un bord en biais. Les bords horizontaux des encoches sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 96 479 pixels changent. Ajouter `px` ne suffit pas : les lignes sont plus hautes de 4px, p commence à y = 162, la coupe tombe à y = 148 au lieu de 140, et 4 416 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

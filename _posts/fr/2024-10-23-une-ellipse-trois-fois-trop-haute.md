---
title: "Une ellipse trois fois trop haute : une croix et quatre demi-disques en 122 caractères"
ref: 2024-10-23
permalink: /fr/2024/10/23/une-ellipse-trois-fois-trop-haute/
description: "Comment une seule border-image, deux boîtes sans largeur et un quart de tour dessinent la croix et les quatre demi-disques de la cible CSS Battle du 23 octobre 2024."
target: /assets/targets/2024-10-23.png
target_url: https://cssbattle.dev/play/X7yVcJZs2sbHQ7GciXqa
colors: ["#eeb850", "#243d83", "#328fc1"]
player: selenit
chars: 122
score: 725.05
match: 100
code: |
  <style>*{margin:15%50%;border-image:radial-gradient(#EEB850 24q,#243D83 0)50%25%/96q 0/48q;background:#328FC1;rotate:90deg
---

La cible du 23 octobre montre une croix de quatre carrés bleu marine sur un fond bleu, autour d'un carré vide. Sur chaque carré bleu marine, un demi-disque jaune est posé contre le côté qui touche le centre, comme quatre pétales. Ilya Streltsyn dessine tout avec une seule `border-image`, sur deux boîtes sans largeur. Dans l'image, la forme jaune n'est pas un disque : c'est une ellipse, presque trois fois plus haute que large. Elle est coupée en deux, et chaque moitié redevient ronde quand elle est étirée dans un carré.

Les **Couleurs pédagogiques** permettent de distinguer les deux carrés de html des deux carrés de body.

{% include animations/2024-10-23.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html, et body aussi */
  margin: 15%50%;            /* html : 60px et 200px, body : 0 */
  border-image:
    radial-gradient(
      #EEB850 24q,           /* jaune, jusqu'à 22,68px sur les côtés */
      #243D83 0              /* bleu marine juste après */
    )
    50%25%                   /* coupes : 1/2 de la hauteur, 1/4 de la largeur */
    / 96q 0                  /* épaisseurs : 90,71px en haut et en bas, 0 sinon */
    / 48q;                   /* débord : 45,35px de plus tout autour */
  background: #328FC1;       /* celui de html remplit le canevas */
  rotate: 90deg              /* html : 90deg, body : 90 + 90 = 180deg */
```

## Comment ça marche

### 1. Deux boîtes sans largeur

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés. `*` vise les deux boîtes qui restent : html, et body à l'intérieur.

Une marge en % se compte sur la largeur du parent, même en haut et en bas. Pour html, ce sont les 400px du canevas :

- en haut et en bas : 15 % de 400 = 60px ;
- à gauche et à droite : 50 % de 400 = 200px.

Les deux côtés prennent toute la largeur, html fait donc 0px de large. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la fenêtre, moins ses marges : 300 − 2 × 60 = 180px.

Le parent de body fait 0px de large, ses marges valent donc 0. En mode quirks, body remplit aussi la hauteur de html. Les deux boîtes font 0 × 180px, de y = 60 à y = 240, à x = 200.

Une boîte sans largeur n'a pas de place pour peindre son fond. Celui de html sert quand même, car il va à tout le canevas.

### 2. Une zone plus grande de 45px

`48q` est le débord : la distance que l'image de bordure peut prendre hors de sa boîte. Un q est un quart de millimètre, 0,945px, donc `48q` fait 45,35px. La zone de l'image fait :

- 0 + 2 × 45,35 = 90,71px de large ;
- 180 + 2 × 45,35 = 270,71px de haut.

Aucune des deux boîtes n'a de bordure : dans mon Chrome, l'épaisseur de bordure est de 0px. L'image n'en a pas besoin, car le code lui donne ses propres épaisseurs.

### 3. Une ellipse tout en hauteur

Le dégradé n'a pas de taille à lui, l'image est donc aussi grande que la zone. Aucune forme n'est écrite non plus : le navigateur fait une ellipse aux proportions de l'image. Elle est 270,71 ÷ 90,71 = 2,98 fois plus haute que large.

`24q` se mesure sur le côté : 22,68px. Vers le haut, l'ellipse va 2,98 fois plus loin, jusqu'à 67,68px. Pour le vérifier, j'ai écrit ces deux rayons dans le code, avec `22.677px 67.677px,#EEB850 100%` : aucun pixel ne change.

`24q` est le quart de `96q`, le rayon est donc le quart de la largeur de l'image. Comme les proportions sont les mêmes, c'est aussi le quart de la hauteur. L'ellipse occupe la moitié centrale de l'image, dans les deux sens.

### 4. Deux morceaux sur neuf

`50%25%` dit où couper :

- à 50 % du haut et du bas : les deux coupes se rejoignent à mi-hauteur ;
- à 25 % de la gauche et de la droite : il reste la moitié de la largeur entre les deux.

Une image de bordure a neuf morceaux. Les côtés ont une épaisseur de 0 : les coins et les deux côtés ne sont donc pas peints. Le morceau du milieu est vide, car les deux coupes horizontales sont au même endroit. Il reste deux morceaux, celui du haut et celui du bas, de 45,35 × 135,35px chacun.

Pour le voir, j'ai remplacé le dégradé par quatre bandes verticales de même largeur. Seules la deuxième et la troisième apparaissent. Avec quatre bandes horizontales, un morceau contient les deux premières, et l'autre les deux dernières.

L'ellipse est exactement aussi large qu'un morceau, et la coupe passe par son centre. Chaque morceau contient une demi-ellipse, d'un bord à l'autre, jusqu'à la moitié de sa hauteur.

### 5. La demi-ellipse devient un demi-disque

`96q 0` donne la taille de ces morceaux sur la page : 90,71px de haut, et toute la largeur de la zone, 90,71px aussi. Chaque morceau est étiré dans un carré :

| | dans l'image | sur la page | changement |
| --- | --- | --- | --- |
| largeur du morceau | 45,35px | 90,71px | × 2 |
| hauteur du morceau | 135,35px | 90,71px | × 0,67 |
| largeur de la demi-ellipse | 45,35px | 90,71px | × 2 |
| hauteur de la demi-ellipse | 67,68px | 45,35px | × 0,67 |

À la fin, la forme jaune est deux fois plus large que haute : c'est un demi-disque, de 45,35px de rayon. Son côté plat est sur la coupe, il est donc tourné vers le centre.

Les deux carrés vont aux deux bouts de la zone. Entre eux, 270,71 − 2 × 90,71 = 89,29px restent vides : on y voit le canevas.

### 6. Un quart de tour, puis deux

Les deux boîtes ont leur centre en (200 ; 150), au centre du canevas. Sans rotation, body cache html, et on ne voit que deux carrés, l'un au-dessus de l'autre.

`rotate:90deg` fait tourner html, et body avec lui. body ajoute ensuite son propre quart de tour : 180° au total.

- html se retrouve couché : ses carrés sont à droite et à gauche ;
- body se retrouve debout, la tête en bas : ses carrés sont en haut et en bas.

Pour vérifier qui dessine quoi, j'ai caché body : les carrés du haut et du bas disparaissent.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| carrés de gauche et de droite | 65 à 155, 245 à 335 | 105 à 195 |
| carrés du haut et du bas | 155 à 245 | 15 à 105, 195 à 285 |
| demi-disques de gauche et de droite | 110 à 155, 245 à 290 | 105 à 195 |
| demi-disques du haut et du bas | 155 à 245 | 60 à 105, 195 à 240 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle dessine quatre carrés. Avec la rotation sur body seulement, dans un `*{rotate:90deg` imbriqué, la même image prend 124 caractères.
- Sans `rotate:90deg` (109 caractères), les carrés de gauche et de droite manquent, et 16 200 pixels changent.
- Les marges en % ne valent quelque chose que sur html. Avec `margin:60 200` (122 caractères aussi), body prend ces marges à son tour, et 16 650 pixels changent. Avec `;*{margin:0` ajouté à la fin pour les annuler, la même image prend 133 caractères.
- Le dégradé n'a pas besoin de forme. Avec un vrai cercle dans l'image, `1q,` avant le jaune (125 caractères), les demi-disques sont aplatis, et 8 488 pixels changent.
- Avec `25%`, chaque morceau fait la moitié de la largeur de l'image. Avec `0` à la place (120 caractères), les morceaux prennent toute la largeur, les demi-disques sont deux fois plus étroits, et 6 400 pixels changent. Avec `50%` tout seul (119 caractères), il ne reste rien entre les coupes de côté : aucun carré n'est peint, et 32 400 pixels changent.
- Le `0` de `96q 0` laisse toute la largeur aux morceaux. Sans lui (120 caractères), les coins prennent toute la largeur. Ils ne contiennent pas de jaune, et 16 200 pixels changent.
- Sans le débord (118 caractères), la zone fait 0px de large. Aucun carré n'est peint, et 32 400 pixels changent.
- `96q` prend un caractère de moins que `90px`, qui donne la même image en 123 caractères. Avec les trois longueurs en pixels, `22.5px`, `90px` et `45px`, la même image prend 127 caractères.
- `24q` ne laisse pas de marge. Avec `23q`, 1 080 pixels changent, et avec `25q`, 944.
- Le `0` après le bleu marine remplace un deuxième `24q`, qui donne la même image en 124 caractères. Sans rien (120 caractères), le jaune se fond dans le bleu marine, et 19 648 pixels changent.
- Le fond est dans la règle des deux boîtes, même si seul html en a besoin. Dans une règle à part, `}&{background:#328FC1` à la fin, la même image prend 124 caractères.
- `90deg` est plus court que `100grad` ou `.25turn` : avec l'un ou l'autre, la même image prend 124 caractères. Avec `transform:rotate(90deg)`, elle en prend 133.
- `15%50%` et `50%25%` se passent d'espace, car le `%` termine le nombre. Pas d'espace non plus après la `)` du dégradé. Chacun coûterait un caractère : 123.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 131 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 280 pixels diffèrent de la cible. Ils sont tous sur les bords des demi-disques, à moins de 0,6px d'un cercle de 45px de rayon. Mon rendu n'a que trois couleurs, et la cible a des teintes intermédiaires sur ces bords. Les bords rectilignes sont identiques : à la taille normale, les carrés de 90,71px sont peints sur 90px.

La page ne doit pas avoir de doctype. Avec un doctype, html et body font 0px de haut. La zone de l'image est un carré de 90,71px, il ne reste qu'une ellipse jaune aplatie sur du bleu marine, et 28 572 pixels changent. Avec `height:180px` en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

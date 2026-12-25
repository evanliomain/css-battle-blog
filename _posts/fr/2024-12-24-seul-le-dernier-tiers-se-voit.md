---
title: "Seul le dernier tiers se voit : un disque entre quatre barres en 129 caractères"
ref: 2024-12-24
permalink: /fr/2024/12/24/seul-le-dernier-tiers-se-voit/
description: "Comment une balise body vide, une bordure d'un seul point et cinq ombres dessinent le disque et les quatre barres de la cible CSS Battle du 24 décembre 2024."
target: /assets/targets/2024-12-24.png
target_url: https://cssbattle.dev/play/S1Uax33qklHMkAScUYty
colors: ["#6d62ba", "#a1e6e4"]
player: scss
chars: 129
score: 716.98
match: 100
code: |
  <body text=A1E6E4 bgColor=6D62BA style=margin:105+155;box-shadow:0+0+0+32q#6D62BA,0-64q,64q+0,-64q+0,0+64q;border-top:dotted+96q>
---

La cible du 24 décembre montre un disque turquoise clair sur un fond violet, avec une barre sur chacun de ses quatre côtés. Anton Potikha dessine le tout avec une seule balise body vide, sans `<style>`. Le disque est la bordure du haut de body, un seul point rond. Les barres sont quatre copies de body, faites avec des ombres. Ces copies sont des carrés, et on ne voit qu'un tiers de chacune : body en cache un tiers, et une ombre violette en cache un autre.

Les **Couleurs pédagogiques** montrent l'ombre violette, qui se confond avec le canevas.

{% include animations/2024-12-24.html lang=page.lang %}

## Le code, aéré

```css
<body
  text=A1E6E4                  /* turquoise : le point et quatre ombres */
  bgColor=6D62BA               /* violet : va à tout le canevas */
  style=
    margin:105+155;            /* body : 90 × 90px, au centre */
    box-shadow:
      0+0+0+32q#6D62BA,        /* au-dessus : élargie de 30,24px par côté */
      0-64q,                   /* vers le haut, 60,47px */
      64q+0,                   /* vers la droite */
      -64q+0,                  /* vers la gauche */
      0+64q;                   /* vers le bas */
    border-top:dotted+96q      /* 90px d'épaisseur : le disque */
>
```

Cette version sert seulement à la lecture. Dans le vrai code, la valeur de `style` n'a ni espace ni retour à la ligne.

## Comment ça marche

### 1. Un carré au centre

`text` et `bgColor` sont de vieux attributs HTML. Ils donnent la couleur du texte et le fond de body, et ils se passent de `#`.

La valeur de `style` n'a pas de guillemets, un espace y mettrait donc fin. Le code utilise des signes `+` à la place. Un signe commence un nouveau nombre : `105+155` se lit 105, puis +155.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, ces deux marges sont lues en pixels :

- largeur : 400 − 2 × 155 = 90px ;
- hauteur : 300 − 2 × 105 = 90px, car un body vide y remplit la hauteur de la fenêtre, moins ses marges.

html n'a pas de fond, celui de body va donc à tout le canevas. Le carré lui-même ne peint rien : on y voit le canevas.

### 2. Une bordure d'un seul point

`96q`, c'est 96 quarts de millimètre, soit 90,71px. Chrome arrondit une bordure au pixel inférieur, et je mesure 90px. La bordure du haut est donc aussi épaisse que body est large, et elle prend toute sa hauteur.

Dans une bordure en pointillés, un point est aussi large que la bordure. Ici, il y a la place pour un seul : un disque de 90px, en plein centre du canevas. Il n'a pas de couleur à lui, il prend donc celle du texte.

### 3. Quatre copies

Une ombre sans flou est une copie de sa boîte. C'est un carré plein, même si la boîte est vide. `64q` font 60,47px, et chacune des quatre dernières ombres se déplace d'autant : en haut, à droite, à gauche, en bas. Elles n'ont pas de couleur non plus, elles sont donc turquoise aussi.

Les copies font 90px de long, mais elles ne bougent que de 60,47px. Le reste, 29,53px, est encore sous body, et une ombre n'est jamais peinte sous sa propre boîte. Ce premier tiers manque donc, et les coins autour du point restent violets.

### 4. Une cinquième ombre, en violet

Ce qui reste de chaque copie fait 90 × 60,47px, et touche body. La cible a des barres de 90 × 30px, à 30px de lui.

La première ombre, `0+0+0+32q#6D62BA`, ne bouge pas et n'a pas de flou. Sa quatrième longueur l'élargit, de 32q = 30,24px de chaque côté. C'est un carré de 150,47px, avec un trou à la place de body : un cadre autour du point, de la couleur du canevas.

La première ombre d'une liste est peinte par-dessus les autres. Ce cadre couvre donc d'un coup le deuxième tiers des quatre copies.

### 5. Trois tiers

Voici la copie qui monte, de bas en haut :

| partie | y | hauteur | |
| --- | --- | --- | --- |
| premier tiers | 105 à 134,53 | 29,53px | sous body, pas peint |
| deuxième tiers | 74,76 à 105 | 30,24px | sous l'ombre violette |
| dernier tiers | 44,53 à 74,76 | 30,24px | visible : la barre |

Avec une ombre jaune à la place de la violette, je vois le cadre. Il couvre une partie de chaque copie, et rien à l'intérieur de body.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| disque, x | 155 à 245 | 155 à 245 |
| disque, y | 105 à 195 | 105 à 195 |
| barres couchées, x | 155 à 245 | 155 à 245 |
| barres couchées, y | 44,53 à 74,76 ; 225,24 à 255,47 | 45 à 75 ; 225 à 255 |
| barres debout, x | 94,53 à 124,76 ; 275,24 à 305,47 | 95 à 125 ; 275 à 305 |
| barres debout, y | 105 à 195 | 105 à 195 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule ombre violette rogne quatre copies. Sans elle (112 caractères), quatre blocs de 90 × 60,47px touchent la boîte du point, et 11 404 pixels changent.
- Elle doit venir en premier. À la fin de la liste (129 caractères aussi), elle passe sous les quatre copies, et 11 160 pixels changent.
- Un contour violet peut aussi les rogner. Avec `outline:solid+32q#6D62BA` à la place de la première ombre, le code prend 137 caractères, et 604 pixels changent, de 31 niveaux sur 255 au plus.
- Le troisième `0` est le flou. Sans lui (127 caractères), 32q devient le flou : l'ombre n'est plus élargie, et 16 136 pixels changent.
- `text` donne sa couleur à cinq formes. Avec `#A1E6E4` sur la bordure et sur les quatre ombres à la place, la même image prend 152 caractères. Avec `color:#A1E6E4` dans `style`, elle en prend 131.
- `bgColor` est plus court qu'un fond dans `style`. Avec `background:#6D62BA` à cet endroit, la même image prend 133 caractères.
- Les deux attributs se passent de `#`. Avec les deux `#`, la même image prend 131 caractères. L'ombre garde le sien : avec `32q+6D62BA` (129 caractères aussi), toute la liste est ignorée, les quatre barres disparaissent, et 11 404 pixels changent.
- Pas de guillemets autour de `style`. Avec des guillemets, et des espaces à la place des signes `+`, la même image prend 131 caractères.
- Avec un espace dans `105 155` et sans guillemets (129 caractères aussi), `style` s'arrête à `margin:105`. Il ne reste que du violet, et 17 905 pixels changent.
- Il n'y a pas de balise `<style>`. Avec tout dans une règle `&>*`, qui vise body, et rien de fermé à la fin, la même image prend 132 caractères.
- `96q` prend un caractère de moins que `90px`, pour la même image. Avec `95q`, le point fait 89px de large et 492 pixels changent. Avec `97q`, il fait 91px de large et 1 042 pixels changent.
- `32q` et `64q` prennent chacun un caractère de moins que `30px` et `60px`. Avec les pixels dans les cinq ombres, le code prend 134 caractères, et 964 pixels changent, de 62 niveaux au plus.
- `dotted` fait le disque. Avec `solid` (128 caractères), c'est un carré, et 1 929 pixels changent.
- Un `+` peut commencer un nombre, pas un mot. Avec `96q+dotted` (129 caractères aussi), la bordure est refusée, le disque disparaît, et 6 501 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 133 caractères.
- Le dernier `>` est nécessaire. Sans lui (128 caractères), la balise n'est jamais finie, et la page reste blanche.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 295 pixels diffèrent de la cible.

- 720 sont sur les bords longs des barres. Les ombres ne tombent pas sur des pixels entiers, et Chrome y mélange du turquoise et du violet. Les bords extérieurs sont décalés de 0,47px, et s'écartent de 62 niveaux sur 255. Les bords intérieurs sont décalés de 0,24px, et s'écartent de 31 niveaux.
- 244 sont sur le bord extérieur de l'ombre violette, par-dessus le canevas. Ils sont à un niveau près, ce qui ne se voit pas.
- 331 sont sur le bord du disque, à moins de 1px du cercle.

Avec `30px` et `60px` dans les ombres, il ne reste que les 331 pixels du disque. L'animation finit avec les barres là où la cible les place.

La police par défaut ne change rien. Avec une police de 20px ou une police à chasse fixe de 40px sur html, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées : body fait 384px de large, sa bordure a trois points, et 35 261 pixels changent. Ici, ajouter `px` suffit. body ne remplit plus la fenêtre, mais sa bordure lui donne à elle seule 90px de haut, et j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

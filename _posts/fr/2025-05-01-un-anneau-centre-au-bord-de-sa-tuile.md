---
title: "Un anneau centré au bord de sa tuile : un demi-anneau et trois carrés en 152 caractères"
ref: 2025-05-01
permalink: /fr/2025/05/01/un-anneau-centre-au-bord-de-sa-tuile/
description: "Comment un dégradé centré sur le bord du haut de sa tuile, et trois ombres d'une boîte invisible, dessinent le demi-anneau et les carrés de la cible CSS Battle du 1er mai 2025."
target: /assets/targets/2025-05-01.png
target_url: https://cssbattle.dev/play/fjhTz4RVqZ0cJTFGtxmE
colors: ["#3f4869", "#f4da64"]
player: h_blierzt
chars: 152
score: 693.95
match: 100
code: |
  <stylE>&{background:radial-gradient(1q at top,#3F4869,5pc,#F4DA64 0 130px,#3F4869)0 74q;*{margin:5%175 230;color:F4DA64;box-shadow:0 50vw,-41mm 0,41mm 0
---

La cible du 1er mai montre un épais demi-anneau jaune, ouvert vers le haut, sur un fond bleu-gris foncé. Un carré jaune touche le coin extérieur de chaque bout, en haut. Un troisième carré est sous l'anneau, au centre. H_Bliertz dessine l'anneau avec un dégradé centré sur le bord du haut de sa tuile : seule la moitié basse est peinte. Les trois carrés sont les ombres de body, une boîte qu'on ne voit pas.

La **Vue large** montre la tuile du dessus, et les **Couleurs pédagogiques** permettent de la distinguer de l'autre.

{% include animations/2025-05-01.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
& {                             /* html */
  background:
    radial-gradient(
      1q at top,                /* centré sur le bord du haut */
      #3F4869,
      5pc,                      /* une indication de couleur, 80px */
      #F4DA64 0 130px,          /* l'anneau, de 80px à 130px */
      #3F4869)
    0 74q;                      /* la tuile descend de 69,92px */
  * {                           /* body */
    margin: 5%175 230;          /* une boîte de 50 × 50px */
    color: F4DA64;              /* la couleur des ombres */
    box-shadow:
      0 50vw,                   /* 200px plus bas */
      -41mm 0,                  /* 154,96px vers la gauche */
      41mm 0                    /* 154,96px vers la droite */
```

## Comment ça marche

### 1. Deux boîtes, une seule visible

Le navigateur ajoute html, head et body. En dehors de toute autre règle, `&` vise html. Le `*` imbriqué vise tout ce qui est dans html. head et style ne sont pas affichés : à l'écran, body est donc la seule boîte qu'il change.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 175 à 225 | 20 à 70 | 50 × 50px |

Le fond de html va à tout le canevas. Sa tuile a la taille de html, 400 × 300px.

### 2. Un cercle au bord de la tuile

`at top` place le centre du dégradé au milieu du bord du haut de la tuile. La moitié haute du cercle serait hors de la tuile, elle n'est donc jamais peinte. Un anneau dessiné ainsi est déjà un demi-anneau.

`1q` est le rayon du dégradé : un quart de millimètre, soit 0,945px. Les longueurs écrites dans la liste des couleurs peuvent aller bien plus loin.

### 3. Une longueur sans couleur

`5pc` fait 5 × 16 = 80px. Il est seul entre deux couleurs. C'est une indication de couleur (*color hint*) : elle dit où se trouve le milieu du mélange.

Le jaune demande la position 0. Mais une position ne peut pas venir avant la précédente, il passe donc à 80px, comme l'indication. Il ne reste pas de place pour un mélange. La couleur foncée reste unie jusqu'à 80px, puis le jaune commence d'un coup.

Le jaune continue jusqu'à 130px. La dernière couleur n'a pas de position, elle devrait donc être au bout du rayon, à 0,945px. Elle est repoussée elle aussi, à 130px. Ce bord est net également, et la couleur foncée remplit le reste de la tuile.

### 4. La tuile descend, celle du dessus comble le vide

`0 74q` descend la tuile de 74 × 0,945 = 69,92px. Le centre de l'anneau est maintenant en (200 ; 69,92).

Le fond se répète, il y a donc une autre tuile juste au-dessus. Elle va de y = -230,08 à y = 69,92. Son demi-anneau finit 130px sous son bord du haut, à y = -100,08, bien au-dessus du canevas. La partie visible, en haut du canevas, est unie : elle n'apporte que la couleur du fond.

### 5. body, un carré qu'on ne voit pas

`margin:5%175 230` a trois valeurs : le haut, les côtés, le bas.

- `5%` est une part de la largeur, même pour une marge du haut : 5 % de 400px font 20px.
- Les côtés laissent 400 − 2 × 175 = 50px.
- La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de html, moins ses marges : 300 − 20 − 230 = 50px.

body est vide et n'a pas de fond. Il est en haut, entre les deux carrés des côtés, et rien ne se voit à cet endroit.

### 6. Trois ombres, trois carrés

Chaque ombre est une copie de body, déplacée, sans flou. `50vw` fait la moitié de la largeur du canevas, 200px. `41mm` fait 154,96px.

| ombre | x | y |
| --- | --- | --- |
| `0 50vw` | 175 à 225 | 220 à 270 |
| `-41mm 0` | 20,04 à 70,04 | 20 à 70 |
| `41mm 0` | 329,96 à 379,96 | 20 à 70 |

Les ombres n'ont pas de couleur à elles, elles prennent donc celle de `color`. `F4DA64` n'a pas de `#` : le mode quirks l'accepte pour cette propriété.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| demi-anneau | 70 à 330 | 70 à 200 |
| intérieur de l'anneau | 120 à 280 | 70 à 150 |
| carré de gauche | 20 à 70 | 20 à 70 |
| carré de droite | 330 à 380 | 20 à 70 |
| carré du bas | 175 à 225 | 220 à 270 |

Chaque carré du haut touche l'anneau par un seul coin, à x = 70 et à x = 330.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `1q` est une taille courte. Avec `circle at top`, le dégradé finit bien plus loin, et la dernière couleur a besoin d'un `0` pour garder un bord net. La même image prend alors 158 caractères. Sans ce `0` (156 caractères), le jaune s'efface peu à peu, et 86 312 pixels changent.
- `at top` coupe l'anneau. Sans lui (145 caractères), l'anneau est entier et centré dans la tuile, un deuxième apparaît en haut, et 39 894 pixels changent.
- Sans `5pc` (148 caractères), le jaune commence au centre. Le demi-anneau est un demi-disque, et 10 214 pixels changent.
- Le `0` après le jaune rend le bord intérieur net. Sans lui (150 caractères), la couleur foncée devient jaune peu à peu jusqu'à 130px, et 26 697 pixels changent.
- Sans `0 74q` (147 caractères), le demi-anneau est accroché en haut du canevas, et 30 638 pixels changent.
- Les trois carrés ne demandent qu'une boîte et une liste d'ombres. Sans les ombres (119 caractères), 7 600 pixels changent : 3 carrés de 2 500 pixels, et 2 colonnes de 50 pixels, où les carrés du haut débordent de 0,04px.
- `color` est écrit une fois pour trois ombres. Avec la couleur dans chaque ombre, où il lui faut son `#`, la même image prend 160 caractères.
- `color` se passe du `#`. Avec lui, la même image prend 153 caractères. Le dégradé en a besoin : sans ses trois `#` (149 caractères), le fond est ignoré et le canevas est blanc.
- `5%` n'a pas besoin d'un espace après lui. Avec `20 175 230`, la même image prend 153 caractères.
- La marge du bas fixe la hauteur de body. Sans elle (148 caractères), les 20px du haut servent aussi en bas, body fait 260px de haut, les carrés deviennent de grandes barres, et 24 900 pixels changent.
- `5pc` prend un caractère de moins que `80px`, et `50vw` un de moins que `200px`. Chacune de ces deux valeurs donne la même image en 153 caractères.
- `41mm` prend un caractère de moins que `155px`, et il sert deux fois. Avec `155px`, le code prend 154 caractères, et 200 pixels changent, tous sur les bords des carrés du haut.
- `74q` prend un caractère de moins que `70px`. Avec `70px`, le code prend 153 caractères, et 520 pixels changent, tous sur les bords de l'anneau.
- La deuxième règle est imbriquée. Écrite après la première, avec `}* *{`, la même image prend 154 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 156 caractères.
- Pas d'espace avant le `0` qui suit le dégradé. Avec un espace, la même image prend 153 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 162 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 838 pixels diffèrent de la cible. Ils sont tous sur des bords :

- 198 sont sur les côtés des deux carrés du haut, décalés de 0,04px ;
- 100 sont sur la ligne juste au-dessus de y = 70, parce que l'anneau commence à 69,92 ;
- 540 sont le long des deux courbes de l'anneau, à moins de 1px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, html ne fait que 8px de haut, et la tuile aussi. Le canevas montre deux barres verticales, et 39 966 pixels changent. Ajouter `px` et le `#` ne suffit pas : body n'a pas de hauteur, les trois carrés disparaissent, html ne fait que 230px de haut, une autre tuile commence donc sur la dernière ligne, et 7 700 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

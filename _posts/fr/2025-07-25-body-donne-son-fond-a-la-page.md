---
title: "body donne son fond à la page : trois carrés arrondis en 115 caractères"
ref: 2025-07-25
permalink: /fr/2025/07/25/body-donne-son-fond-a-la-page/
description: "Comment une seule balise body, invisible en haut du canevas, dessine avec ses trois ombres les trois carrés arrondis de la cible CSS Battle du 25 juillet 2025."
target: /assets/targets/2025-07-25.png
target_url: https://cssbattle.dev/play/scEetXQ8lEIi272ZMtnD
colors: ["#fade8b", "#556d80", "#d24444"]
player: levito
chars: 115
score: 733.67
match: 100
code: |
  <body bgcolor=FADE8B style=margin:-4+41%232;border-radius:5vw;box-shadow:-5vw+9ch,0+41vw,9ch+97q#D24444 text=556D8>
---

La cible du 25 juillet montre trois carrés de même taille, aux coins arrondis, sur un fond jaune pâle. Deux sont bleu-gris, l'un en haut à gauche, l'autre en bas. Le troisième est rouge, à droite. Veit Lehmann les dessine avec une seule balise `<body>`. body est un quatrième carré, tout en haut du canevas. Son fond part sur toute la page, body ne se voit donc pas, et ses trois ombres font l'image.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres.

{% include animations/2025-07-25.html lang=page.lang %}

## Le code, aéré

```css
<body
  bgcolor=FADE8B            /* le canevas */
  style=
    margin: -4 +41% 232;    /* body : 72 × 72px, en haut */
    border-radius: 5vw;     /* 20px */
    box-shadow:
      -5vw +9ch,            /* bleu-gris, en haut à gauche */
      0 +41vw,              /* bleu-gris, en bas */
      9ch +97q #D24444      /* rouge, à droite */
  text=556D8                /* la couleur des deux premières ombres */
>
```

## Comment ça marche

### 1. Un plus à la place d'un espace

La valeur de `style` n'a pas de guillemets, elle s'arrête donc au premier espace. Le code doit se passer d'espaces.

Le `+` n'est pas transformé en espace. Il reste dans la valeur, et CSS le lit comme le signe d'un nombre : `+41%` vaut 41 %. Juste après un nombre, un signe commence une nouvelle valeur. Le `%` en termine une aussi. `-4+41%232` se lit alors comme trois valeurs : -4, 41 % et 232. Chrome renvoie `-4px 164px 232px`.

Avec un espace à la place de ce `+`, le style s'arrête à `margin:-4`. Tout ce qui suit l'espace devient un autre attribut, qui ne fait rien, et il ne reste que le jaune.

### 2. Un carré de 72px

Avec trois valeurs, la première est pour le haut, la deuxième pour les deux côtés, et la troisième pour le bas.

- Sur les côtés, 41 % de 400 font 164px. Il reste 400 − 2 × 164 = 72px.
- La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, un body vide remplit la hauteur de la fenêtre, moins ses marges : 300 + 4 − 232 = 72px.

body va de x = 164 à x = 236, et de y = -4 à y = 68. Les 4px du haut sont hors du canevas. `border-radius:5vw` arrondit ses coins : 5 % de 400 font 20px.

### 3. Un body qui ne se voit pas

`bgcolor=FADE8B` est le fond de body. Mais html n'en a pas, et dans ce cas le navigateur peint le fond de body sur tout le canevas, et plus sur body lui-même. C'est pour cela qu'aucun carré jaune ne se voit : toute la page est jaune.

J'ai vérifié en donnant un fond blanc à html. Le canevas devient blanc, et un carré jaune apparaît en haut, là où se trouve body.

### 4. Une couleur à cinq chiffres

`text` est l'ancien attribut HTML pour la couleur du texte. Il suit d'anciennes règles : une valeur de cinq chiffres reçoit un 0 à la fin. `556D8` devient `556D80`, et Chrome renvoie `rgb(85, 109, 128)`, c'est-à-dire `#556d80`.

Il n'y a pas de texte dans la page. Mais une ombre sans couleur prend celle du texte, et c'est le cas des deux premières.

### 5. Trois ombres, trois carrés

Chaque ombre est une copie de body, avec la même taille et les mêmes coins. La première longueur la déplace sur le côté, la deuxième vers le bas.

| ombre | déplacement | x | y | couleur |
| --- | --- | --- | --- | --- |
| `-5vw+9ch` | -20px ; 72px | 144 à 216 | 68 à 140 | `#556d80` |
| `0+41vw` | 0 ; 164px | 164 à 236 | 160 à 232 | `#556d80` |
| `9ch+97q#D24444` | 72px ; 91,65px | 236 à 308 | 87,65 à 159,65 | `#d24444` |

`ch` est la largeur d'un 0 : 8px dans mon Chrome, `9ch` fait donc 72px. `q` est un quart de millimètre, soit 0,945px.

La première ombre commence à y = 68, juste là où body s'arrête. Les trois copies ne se recouvrent pas, et aucune ne passe sous body, là où une ombre n'est pas peinte.

Sur la cible, le carré rouge va de y = 88 à y = 160. Celui du code est 0,35px plus haut.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Pas de guillemets, grâce aux `+`. Avec des guillemets et des espaces, `style="margin:-4 41%232;…9ch 97q#D24444"text=556D8`, la même image prend 116 caractères.
- `text` donne sa couleur à deux ombres d'un coup. Avec `#556D80` écrit dans les deux ombres et sans `text`, la même image prend 118 caractères.
- Le dernier 0 de la couleur n'est pas écrit. Avec `text=556D80`, la même image prend 116 caractères.
- `bgcolor` est plus court qu'une déclaration. Avec `background:#FADE8B` dans le style, la même image prend 119 caractères.
- `41%` et `164` ont la même longueur, mais le `%` sépare de la valeur suivante. Avec `-4+164+232`, la même image prend 116 caractères.
- `5vw`, `9ch` et `41vw` prennent chacun un caractère de moins que `20px`, `72px` et `164px`. En remplacer un seul donne la même image en 116 caractères.
- `97q` prend un caractère de moins que `92px`, sans lui être égal. Avec `92px` (116 caractères), le carré rouge descend de 0,35px, et 225 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 119 caractères. Les ombres ont besoin de leurs unités : avec `-20+72,0+164,72+92#D24444` (110 caractères), tout le `box-shadow` est ignoré, et il ne reste que le jaune.
- Le -4 règle la place et la hauteur. Avec un 0 (114 caractères), body ne fait que 68px de haut, et 1 110 pixels changent.
- Le `>` final est nécessaire. Sans lui (114 caractères), la balise n'est jamais finie, et la page reste blanche.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées presque partout. Pour comparer, je donne à chaque pixel la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), 68 pixels diffèrent alors de la cible. Ils sont tous sur les coins arrondis, à moins de 0,4px de la courbe.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body n'a pas de hauteur, et il ne reste que le jaune. Ajouter `px` aux marges ne suffit pas : body n'a toujours pas de hauteur, et rien d'autre n'apparaît. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "On ne voit que les ombres : trois carrés bleus encadrés en 126 caractères"
ref: 2025-11-25
permalink: /fr/2025/11/25/on-ne-voit-que-les-ombres/
description: "Comment une seule liste de trois ombres sur html et body, en deux couleurs de texte, dessine les trois blocs de la cible CSS Battle du 25 novembre 2025."
target: /assets/targets/2025-11-25.png
target_url: https://cssbattle.dev/play/Jln95CVsNhdvCm6UDZXb
colors: ["#aadbf7", "#243d83", "#328fc1"]
player: emohdaziz
chars: 126
score: 720.37
match: 100
code: |
  <stYle>*{background:#aadbf7;color:243D83;margin:155 87%75-18;box-shadow:73px 0,310q 0,61vh -5ch 0 5ch;*{color:328FC1;margin:20
---

La cible du 25 novembre montre trois blocs bleu marine sur un fond bleu clair : un grand au milieu, et un petit de chaque côté. Ils se touchent, et ils sont posés sur la même ligne. Chaque bloc contient un carré bleu moyen, entouré d'un cadre bleu marine de 20px. Mohamed Ali donne une seule liste de trois ombres à html et à body. Les ombres de html font les blocs bleu marine, celles de body font les carrés. Les deux boîtes, elles, ne se voient pas.

Les **Couleurs pédagogiques** permettent de distinguer les boîtes de leurs ombres, et la **Vue large** montre la partie de html qui dépasse du canevas.

{% include animations/2025-11-25.html lang=page.lang %}

## Le code, aéré

```css
<stYle>
* {                             /* html et body */
  background: #aadbf7;          /* le canevas */
  color: 243D83;                /* bleu marine, pour les ombres de html */
  margin: 155 87% 75 -18;       /* html : 70 × 70px, au bord gauche */
  box-shadow:                   /* sans couleur : celle du texte est utilisée */
    73px 0,                     /* bloc de gauche */
    310q 0,                     /* bloc de droite, 292,91px plus loin */
    61vh -5ch 0 5ch;            /* grand bloc : 183px à droite, 40px plus haut, agrandi de 40px */
  * {                           /* body */
    color: 328FC1;              /* bleu moyen, pour les ombres de body */
    margin: 20                  /* 30 × 30px, au milieu de html */
```

## Comment ça marche

### 1. Deux boîtes au bord gauche

Il n'y a pas d'autre balise que `<stYle>` : un nom de balise peut mélanger majuscules et minuscules. Le navigateur ajoute html, head et body. La balise style se retrouve dans head, et aucun des deux n'est affiché. Il reste deux boîtes, html et body.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, et html remplit la hauteur de la fenêtre, moins ses marges : 300 − 155 − 75 = 70px. Pour la largeur, 87 % de 400px font 348px, et la marge de gauche est négative : 400 − 348 + 18 = 70px.

Le `*` imbriqué vise ce qui est dans html. body a une marge de 20px de chaque côté, et en mode quirks il remplit aussi la hauteur de html : 70 − 2 × 20 = 30px, dans les deux sens.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -18 à 52 | 155 à 225 | 70 × 70px |
| body | 2 à 32 | 175 à 205 | 30 × 30px |

### 2. Une ombre est une copie de la boîte

Sans flou et sans agrandissement, une ombre a la taille de sa boîte. Les deux premières se décalent seulement vers la droite :

- `73px 0` pose un carré bleu marine de x = 55 à x = 125 ;
- `310q 0` en pose un autre 292,91px plus loin que html, de x = 274,91 à x = 344,91. Un `q` est un quart de millimètre, soit 0,945px.

### 3. La troisième ombre grandit

`61vh` fait 61 % des 300px de hauteur : 183px. L'ombre est ainsi centrée sur x = 200. `5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px, sur html comme sur body.

L'ombre monte de 40px, et son agrandissement ajoute 40px de chaque côté : 70 + 2 × 40 = 150px. Le bas monte de 40px, puis redescend de 40px. Il reste donc à y = 225, sur la même ligne que les deux petits blocs.

### 4. La même liste sur body, dans une autre couleur

Dans le code, les ombres n'ont pas de couleur. Elles prennent donc la couleur du texte de leur boîte. La première règle vise aussi body, qui reçoit la même liste. Seule sa `color` change, et ses trois ombres sont bleu moyen.

body est peint après html, ses ombres passent donc par-dessus. Les deux boîtes ont le même centre, et leurs ombres ont les mêmes décalages et le même agrandissement. Les 20px de marge entre html et body se retrouvent dans chaque bloc :

- 70 − 30 = 40px pour les petits, soit 20px de chaque côté ;
- 150 − 110 = 40px pour le grand, soit 20px de chaque côté aussi.

### 5. Les boîtes ne se voient pas

Les boîtes sont pourtant en grande partie sur le canevas : html jusqu'à x = 52, body en entier. Mais le fond de html va à tout le canevas, et html ne peint rien dans sa propre boîte. body peint bien son fond, du même bleu clair. Quand je le passe en rouge, un carré rouge de 900 pixels apparaît au bord gauche.

Le bloc de gauche commence à x = 55, 3px après le bord droit de html.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bloc de gauche | 55 à 125 | 155 à 225 | 70 × 70px |
| grand bloc | 125 à 275 | 75 à 225 | 150 × 150px |
| bloc de droite | 275 à 345 | 155 à 225 | 70 × 70px |
| carré de gauche | 75 à 105 | 175 à 205 | 30 × 30px |
| grand carré | 145 à 255 | 95 à 205 | 110 × 110px |
| carré de droite | 295 à 325 | 175 à 205 | 30 × 30px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La liste d'ombres est écrite une seule fois, sans couleur. Avec la liste écrite deux fois et une couleur dans chaque ombre, la même image prend 183 caractères.
- En mode quirks, `color` accepte une couleur sans son `#`. Avec les deux `#`, la même image prend 128 caractères.
- La marge gauche de -18px tombe bien avec des unités courtes : la marge droite fait alors exactement `87%`, et le décalage du grand bloc exactement `61vh`. Avec html 4px plus à gauche, `margin:155 88%75-22` et des ombres à `77px`, `297px` et `187px`, le code prend 128 caractères.
- Pas besoin d'espace après un `%` ni avant un signe moins : `155 87%75-18` contient quatre valeurs. Avec les deux espaces, la même image prend 128 caractères. Avec `348` à la place de `87%`, un espace revient, et la même image prend 127 caractères.
- `61vh` prend un caractère de moins que `183px` : avec `183px`, la même image prend 127 caractères.
- `5ch` prend un caractère de moins que `40px`. Avec `40px` aux deux endroits, la même image prend 128 caractères.
- `310q` prend un caractère de moins que `293px`. Avec `293px`, le code prend 127 caractères, et 200 pixels changent.
- Le 0 avant le dernier `5ch` est le flou. Sans lui (124 caractères), `5ch` devient le flou, le grand bloc ne grandit pas, et 24 858 pixels changent.
- Sans l'agrandissement ni le flou (120 caractères), le bloc du milieu ne fait que 70px de large, et 21 600 pixels changent.
- Les règles sont imbriquées. Avec `*{` et `* *{` côte à côte, la même image prend 128 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 135 caractères : il faut aussi un espace avant `-18px`, car `75px-18px` est lu comme une seule valeur.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 200 pixels diffèrent de la cible. Ce sont quatre colonnes d'un pixel de large, sur les bords du bloc de droite et de son carré. `310q` fait 292,91px, ces bords tombent donc 0,09px avant le pixel entier. Avec `293px` à la place de `310q`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et les couleurs sans `#` sont ignorées, et 34 292 pixels changent. Ajouter `px` et `#` ne suffit pas : html ne fait que 20px de haut, body n'a plus de hauteur, et 14 500 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

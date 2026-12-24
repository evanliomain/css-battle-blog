---
title: "Le coin que les ombres laissent vide : un quart de disque dans un carré en 135 caractères"
ref: 2025-06-25
permalink: /fr/2025/06/25/le-coin-que-les-ombres-laissent-vide/
description: "Comment deux ombres de html peignent autour d'un quart de disque, et comment body ajoute un petit carré, dans la cible CSS Battle du 25 juin 2025."
target: /assets/targets/2025-06-25.png
target_url: https://cssbattle.dev/play/xAWKZ9Br5dl280jldTfe
colors: ["#5e2bb7", "#9382e4", "#b6ebe7"]
player: h_blierzt
chars: 135
score: 710.47
match: 100
code: |
  <stylE>*{background:#5E2BB7;margin:0 0 75%120}&{margin:70 120;border-radius:0 0 0 5pc;box-shadow:inset -5pc 5pc#9382E4,0 0 0 6in#B6EBE7
---

La cible du 25 juin montre un carré violet clair sur un fond turquoise pâle. Son coin en bas à gauche est arrondi, et un quart de disque violet foncé remplit ce coin. Un petit carré violet foncé occupe le coin opposé. H_Bliertz peint tout le canevas en violet foncé, puis en recouvre la plus grande partie avec deux ombres de html. Le quart de disque est la partie qu'aucune ombre ne couvre. body fait le petit carré.

Les **Couleurs pédagogiques** montrent que les deux formes violet foncé viennent de deux boîtes différentes, et la **Vue large** montre le trou de l'ombre intérieure qui sort du canevas.

{% include animations/2025-06-25.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                            /* html, et body à l'intérieur */
  background: #5E2BB7;         /* violet foncé */
  margin: 0 0 75%120           /* pour body : 120px en bas et à gauche */
}
& {                            /* html */
  margin: 70 120;              /* 160 × 160px, au centre */
  border-radius: 0 0 0 5pc;    /* coin en bas à gauche : 80px */
  box-shadow:
    inset -5pc 5pc#9382E4,     /* violet clair, à l'intérieur de html */
    0 0 0 6in#B6EBE7           /* turquoise, 576px tout autour de html */
```

## Comment ça marche

### 1. Deux règles, deux marges

`*` vise html et body. `&`, en dehors de toute autre règle, vise seulement html. Les deux ont la même spécificité, zéro, donc la dernière règle gagne : html prend `70 120`, et body garde `0 0 75%120`.

Il n'y a pas de doctype, la page est donc en mode quirks. Dans ce mode, une marge sans unité est lue en px, et html remplit la hauteur de la fenêtre, moins ses marges :

- largeur : 400 − 2 × 120 = 160px ;
- hauteur : 300 − 2 × 70 = 160px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 120 à 280 | 70 à 230 | 160 × 160px |
| body | 240 à 280 | 70 à 110 | 40 × 40px |

### 2. Le fond va au canevas

Le fond de html ne reste pas dans sa boîte : il remplit tout le canevas, en violet foncé. Sans la seconde ombre, c'est lui qu'on voit autour des formes, et 95 856 pixels changent.

### 3. L'ombre intérieure a un trou

Une ombre `inset` peint l'intérieur de la boîte, sauf un trou. Sans flou ni étalement, le trou a la forme de la boîte, coin rond compris. Sans décalage, il remplit la boîte, et rien n'est peint.

`-5pc 5pc` déplace le trou. Un `pc` fait 16px, le trou part donc de 80px vers la gauche et de 80px vers le bas. Il va maintenant de x = 40 à 200 et de y = 150 à 310. L'ombre peint le reste de html en violet clair : 80px en haut et 80px à droite.

### 4. Le trou devient un quart de disque

Dans html, il reste du trou un carré de 80 × 80px, en bas à gauche. Le coin rond du trou lui-même est en dehors de html, il ne joue donc aucun rôle.

Celui qui compte est le coin rond de html. Son rayon fait 80px, autant que le côté de ce carré. Il y découpe un quart de disque, dont le centre est en (200 ; 150). Le violet foncé qu'on y voit est celui du canevas. J'ai vérifié en donnant un fond rouge à html : seul le quart de disque devient rouge, et le petit carré reste violet foncé.

### 5. Le turquoise couvre le reste

`0 0 0 6in#B6EBE7` n'a ni décalage ni flou, seulement un étalement de 6 × 96 = 576px. Il couvre tout le canevas autour de html. Une ombre extérieure n'est jamais peinte sous sa propre boîte, le quart de disque reste donc visible. L'ombre suit aussi le coin rond : le turquoise remplit la partie du coin qui est coupée.

### 6. body fait le petit carré

En mode quirks, body remplit aussi html, moins ses propres marges. Une marge en % se calcule sur la largeur du parent, même en bas : 75 % de 160px font 120px. Avec aussi 120px à gauche, il reste 160 − 120 = 40px dans chaque sens. body se retrouve dans le coin en haut à droite de html, par-dessus le violet clair.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| carré violet clair | 120 à 280 | 70 à 230 | 160 × 160px |
| quart de disque | 120 à 200 | 150 à 230 | 80 × 80px |
| petit carré | 240 à 280 | 70 à 110 | 40 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle sur `*` donne le fond aux deux boîtes. Avec deux règles et le fond écrit dans chacune, `&{background:#5E2BB7;…;*{background:#5E2BB7;margin:0 0 75%120`, la même image prend 154 caractères.
- La marge de body est aussi dans la règle `*`, et html la remplace. Avec une règle imbriquée pour elle, `*{margin:0 0 75%120` à la fin de `&{…`, la même image prend 137 caractères.
- L'ordre des deux règles compte. Avec `&{…}` en premier (135 caractères aussi), html prend les marges prévues pour body, et 54 913 pixels changent.
- `75%120` se passe d'espace après le `%`. Avec `120 120`, la même image prend 136 caractères.
- Sans toute la marge de body (117 caractères), les 8px par défaut du navigateur s'appliquent, et body couvre presque tout html : 15 676 pixels changent.
- `5pc` prend un caractère de moins que `80px`, et il est là trois fois. Avec `80px` à chaque fois, la même image prend 138 caractères.
- `border-radius:0 0 0 5pc` est plus court que de nommer le coin. Avec `border-end-start-radius:5pc`, la même image prend 139 caractères. Sans aucun arrondi (111 caractères), le quart de disque est un carré, et 1 456 pixels changent.
- L'étalement doit seulement être assez grand. `1in`, soit 96px, laisse du violet foncé aux bords du canevas, et 18 224 pixels changent. Avec `576px` à la place de `6in`, la même image prend 137 caractères.
- Pas d'espace avant un `#`. Avec un espace avant les deux qui sont dans les ombres, la même image prend 137 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 141 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 144 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son fond est `#b7ebe7`, et non `#b6ebe7`. Pour comparer, je donne à chaque pixel la plus proche des trois couleurs. Dans mon Chrome (version 159 au moment d'écrire), 43 pixels diffèrent alors de la cible. Ils sont tous sur le coin arrondi, à moins de 0,4px de la courbe. Les bords rectilignes sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 27 480 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 120px de haut, body fait 0px de haut, et 8 144 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

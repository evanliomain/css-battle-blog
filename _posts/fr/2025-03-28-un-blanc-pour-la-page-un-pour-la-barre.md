---
title: "Un blanc pour la page, un pour la barre : un carré encadré en 99 caractères"
ref: 2025-03-28
permalink: /fr/2025/03/28/un-blanc-pour-la-page-un-pour-la-barre/
description: "Comment deux marges et deux ombres sans décalage dessinent le carré encadré et la barre de la cible CSS Battle du 28 mars 2025."
target: /assets/targets/2025-03-28.png
target_url: https://cssbattle.dev/play/BzBanlpDbbOvAqL43zQg
colors: ["#fff", "#1a353c", "#00b0c8"]
player: levito
chars: 99
score: 755.69
match: 100
code: |
  <style>*{margin:40-100;background:#FFF}&{margin:25%150;box-shadow:0 0 0 5vw#1A353C,0 0 0 2in#00B0C8
---

La cible du 28 mars montre un carré blanc au cadre bleu très sombre, sur un fond turquoise. Une fine barre blanche le traverse et dépasse des deux côtés. Tout est centré. Veit Lehmann n'utilise aucun élément à part html et body. Deux ombres de html peignent le cadre et le turquoise, tout autour d'un carré vide. body est la barre.

Les **Couleurs pédagogiques** permettent de distinguer les deux blancs, et la **Vue large** montre jusqu'où va la seconde ombre.

{% include animations/2025-03-28.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 40-100;               /* ne reste que sur body : 300 × 20px */
  background: #FFF              /* la page, et la barre */
}
& {                             /* html */
  margin: 25%150;               /* 100 × 100px, au centre */
  box-shadow:
    0 0 0 5vw#1A353C,           /* le cadre, 20px */
    0 0 0 2in#00B0C8            /* le turquoise, 192px */
```

## Comment ça marche

### 1. Deux boîtes, deux marges

Le navigateur ajoute html, head et body. La balise `<style>` va dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

`*` donne la même marge aux deux. Ensuite `&`, en dehors de toute autre règle, vise html et lui donne une autre marge. Les deux sélecteurs ont le même poids, zéro, c'est donc le dernier qui gagne. Si on échange les deux règles, `*` reprend html.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 150 à 250 | 100 à 200 | 100 × 100px |
| body | 50 à 350 | 140 à 160 | 300 × 20px |

### 2. html est un carré au centre

Une marge en % est une part de la largeur, même en haut et en bas. `25%` fait 25 % de 400 : 100px. Avec 150px de chaque côté, il reste 400 − 2 × 150 = 100px de large.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 100 = 100px.

### 3. body est la barre

Sur les côtés, la marge est négative, body devient donc plus large que html : 100 + 2 × 100 = 300px. En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges : 100 − 2 × 40 = 20px.

Les marges de html ne fusionnent jamais avec celles de ses enfants. Le haut de html reste à y = 100, avec ou sans les 40px de body.

### 4. Deux ombres, aucun décalage

Les trois zéros de chaque ombre sont le décalage horizontal, le décalage vertical et le flou. La quatrième longueur est l'étalement : l'ombre grandit d'autant de chaque côté.

- `5vw` fait 5 % des 400px de large : 20px. C'est le cadre, de x = 130 à 270 et de y = 80 à 220.
- `2in` fait 2 × 96 = 192px. Les bords du canevas sont à 150px sur les côtés, et à 100px en haut et en bas. Le turquoise couvre tout.

La première ombre de la liste est peinte au-dessus. La sombre doit donc venir en premier, sinon le turquoise la cacherait.

### 5. Un blanc pour la page, un pour la barre

Le fond de html va à toute la page, pas seulement à sa boîte. Une ombre n'est pas peinte sous sa propre boîte. Les deux ombres laissent donc un trou de 100 × 100px, et on voit la page au travers : c'est le carré blanc. Si je peins html en rouge, le carré devient rouge, sauf là où la barre le traverse.

body est peint après les ombres de html. La barre passe devant le cadre et devant le turquoise. Dans le carré, elle est blanche sur du blanc.

body ne garde son fond que parce que html en a un aussi. Sinon, le fond de body irait à la page, et la barre disparaîtrait. J'ai vérifié avec un fond rouge sur body seul : le carré devient rouge, et il n'y a pas de barre.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| carré | 150 à 250 | 100 à 200 | 100 × 100px |
| cadre, bord extérieur | 130 à 270 | 80 à 220 | 140 × 140px |
| barre | 50 à 350 | 140 à 160 | 300 × 20px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `*` donne le fond à html et body d'un coup. Avec `&>*` à sa place (101 caractères), seul body le reçoit. Ce fond va à la page, la barre disparaît, et 4 000 pixels changent.
- La marge de html remplace celle du `*`, body n'a donc pas besoin de sa propre règle. Avec sa marge dans un `*{margin:40-100` imbriqué, la même image prend 101 caractères.
- `&` vient en dernier. Avec les deux règles échangées (99 caractères aussi), html prend la marge de body et devient plus large que le canevas. 90 000 pixels changent.
- `25%150` se passe d'espace après le `%`. `100 150` donne la même image en 100 caractères.
- `40-100` se passe d'espace avant le signe moins. Avec un espace, la même image prend 100 caractères.
- Sans les -100px, avec `margin:40` (95 caractères), body ne fait que 20px de large. Il se perd dans le carré blanc, et 4 000 pixels changent.
- Le cadre est une ombre, pas une bordure. Avec `border:5vw solid#1A353C`, html grandit et il lui faut `margin:80 130`. La même image prend 106 caractères.
- Un contour (`outline`) ne convient pas ici : il est peint par-dessus body. Avec `outline:5vw solid#1A353C` (107 caractères), le cadre coupe la barre, et 800 pixels changent.
- `5vw` prend un caractère de moins que `20px`.
- `2in` fait plus qu'il n'en faut, mais c'est court. `150px` donne la même image en 101 caractères. Avec `149px`, une ligne blanche de 1px apparaît à gauche et à droite : 600 pixels changent. `1in` est trop petit : 34 576 pixels changent.
- L'ordre des ombres compte. Si on les échange (99 caractères aussi), le turquoise cache le cadre, et 8 800 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut remettre un espace avant le signe moins, et la même image prend 106 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 108 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 71 200 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 40px de haut, body n'a plus de hauteur, et 14 400 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

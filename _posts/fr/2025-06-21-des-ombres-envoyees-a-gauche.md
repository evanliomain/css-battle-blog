---
title: "Des ombres envoyées à gauche : un poisson à l'œil blanc en 133 caractères"
ref: 2025-06-21
permalink: /fr/2025/06/21/des-ombres-envoyees-a-gauche/
description: "Comment html, body et une même liste de deux ombres dessinent le poisson de la cible CSS Battle du 21 juin 2025."
target: /assets/targets/2025-06-21.png
target_url: https://cssbattle.dev/play/S9P3lP0F98oHl7y6Iq2U
colors: ["#6592cf", "#f7cb71", "#ffffff"]
player: selenit
chars: 133
score: 712.6
match: 100
code: |
  .<style>*{margin:-3 210 223 70;background:#6592CF;box-shadow:150q 150q 0-45q#fff,3cm 3cm#F7CB71;*{margin:96-207-130 214;rotate:135deg
---

La cible du 21 juin montre un poisson jaune orangé sur un fond bleu. Il regarde vers la gauche. Son corps est un losange, sa queue a une entaille en V, et son œil est un petit losange blanc. Ilya Streltsyn donne les deux mêmes ombres à html et à body. L'ombre de html fait la queue. body tourne de 135°, et cela envoie ses propres ombres à gauche : elles deviennent le corps du poisson et son œil.

La **Vue large** montre où tombent les ombres de body avant la rotation. Avec les **Couleurs pédagogiques**, on distingue les deux boîtes et leurs ombres.

{% include animations/2025-06-21.html lang=page.lang %}

## Le code, aéré

```css
.                               /* un texte dans body : html garde ses 80px de haut */
<style>
* {
  margin: -3 210 223 70;        /* html : 120 × 80px */
  background: #6592CF;          /* le canevas, et la couleur qui cache */
  box-shadow:
    150q 150q 0 -45q #fff,      /* l'œil, seulement avec body */
    3cm 3cm #F7CB71;            /* la queue, puis le corps du poisson */
  * {                           /* body */
    margin: 96 -207 -130 214;   /* 113 × 114px */
    rotate: 135deg              /* fait aussi tourner les ombres */
```

## Comment ça marche

### 1. Deux boîtes

Le point est un texte : le navigateur ouvre donc body pour le contenir, et `<style>` se retrouve aussi dans body. head et style ne sont pas affichés. Il reste deux boîtes : html, et body dedans.

`*` vise tous les éléments. Le `*` imbriqué se lit `* *` : un élément dans un autre. Il vise donc body, mais pas html. body reçoit ses propres marges et la rotation. Il garde le fond et les ombres de la première règle.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges n'ont pas besoin d'unité, et html et body remplissent la hauteur disponible, moins leurs marges :

- html fait 400 − 70 − 210 = 120px de large et 300 + 3 − 223 = 80px de haut. Il commence en (70 ; -3).
- body fait 120 − 214 + 207 = 113px de large et 80 − 96 + 130 = 114px de haut. C'est presque un carré. Il commence en (284 ; 93), son centre est donc en (340,5 ; 150).

### 2. html fait la queue

`3cm` vaut 113,39px. L'ombre jaune de html est une copie de sa boîte, de 120 × 80px, décalée d'autant à droite et en bas. Elle va de x = 183,39 à 303,39 et de y = 110,39 à 190,39.

La boîte de html elle-même est bleue sur bleu, en haut du canevas.

### 3. La même ombre blanche, présente ou non

La quatrième longueur d'une ombre est son étalement. Avec `-45q`, l'ombre perd 42,52px de chaque côté, soit 85,04px dans chaque sens.

- Pour html, 80 − 85,04 est sous 0 : il ne reste rien à peindre. Sans les ombres de body, je ne compte aucun pixel blanc dans le rendu.
- Pour body, 113 − 85,04 = 27,96px et 114 − 85,04 = 28,96px. Il reste un petit carré blanc.

Une seule liste donne donc une ombre à html et deux à body.

### 4. La rotation envoie les ombres

Une rotation fait tourner tout le dessin d'une boîte, ombres comprises. Avant elle, les ombres de body tombent en bas à droite : la blanche est tout entière hors du canevas, et la jaune n'y laisse qu'une mince bande.

Avancer de la même distance à droite et en bas, c'est suivre une diagonale, à 45°. Avec 135° de plus, cela fait 180° : tout droit vers la gauche. Les distances sont celles de la diagonale :

- 113,39 × √2 = 160,35px pour l'ombre jaune. Son centre arrive à x = 180,15.
- 141,73 × √2 = 200,44px pour la blanche. Son centre arrive à x = 140,06.

Les deux centres sont à y = 150, comme celui de body. Et ces 135° posent aussi les carrés sur un angle : ils deviennent des losanges.

html ne tourne pas, la queue reste donc droite.

### 5. body entaille la queue

body est peint après html, il couvre donc l'ombre de html. Après la rotation, body est aussi un losange, de x = 260,24 à 420,76. Il a la couleur du canevas. Sa pointe gauche découpe un V au bout de la queue.

body cache aussi les 3 derniers pixels de la queue : ses deux pointes s'arrêtent donc près de x = 300. De l'autre côté, l'ombre jaune de body couvre le début de la queue, avec le même jaune.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| corps du poisson | 100 à 260 | 70 à 230 |
| queue | jusqu'à 300 | 110 à 190 |
| fond de l'entaille | 260 | 150 |
| œil | 120 à 160 | 130 à 170 |

### 6. À quoi sert le point

Le point donne un contenu à body. Sans lui, html fait 176px de haut au lieu de 80px dans mon Chrome : 96px de plus, autant que la marge haute de body. La queue descend alors jusqu'à y = 286.

Le point est noir, mais il ne se voit pas. Il est en haut à gauche de body, et la rotation emmène cet angle à droite, après le bord du canevas. La boîte du texte commence à x = 405,2.

## Notes de golf

Ci-dessous, un pixel compte comme changé dès qu'il diffère de mon rendu du code officiel.

- Le point coûte un caractère. Sans lui (132 caractères), la queue est trop haute, et 11 392 pixels changent.
- Les ombres sont écrites une fois pour deux boîtes. Le `*` intérieur est imbriqué : il n'a besoin ni de `* *`, ni d'une accolade fermante devant lui. Avec deux règles côte à côte, `}* *{`, la même image prend 135 caractères.
- L'étalement trie les ombres. Sans `0-45q` (127 caractères), html reçoit aussi une ombre blanche, l'œil couvre presque tout le poisson, et 17 243 pixels changent.
- La première ombre d'une liste est au-dessus, la blanche vient donc en premier. Dans l'autre ordre (133 caractères aussi), la jaune cache l'œil, et 879 pixels changent.
- `45deg` a un caractère de moins que `135deg`, mais les ombres partent alors tout droit vers le bas, et 13 867 pixels changent.
- La première marge est `-3`, pas `0`. Avec `0` (132 caractères), html et body perdent 3px de haut, et 2 068 pixels changent.
- Les marges négatives de body lui donnent sa taille. Avec `0` à droite (131 caractères), il fait 0px de large, et 10 728 pixels changent. Avec `0` en bas (131 caractères), il ne fait que 18px de haut, et 13 425 pixels changent.
- `3cm` a 2 caractères de moins que `113px`, et ce n'est pas tout à fait la même longueur. Avec `113px 113px` (137 caractères), 898 pixels changent, le long des bords.
- Un signe moins suffit à finir un nombre, et un `#` à finir une longueur. Avec un espace dans `0 -45q`, la même image prend 134 caractères.
- `#fff` a 3 caractères de moins que `#ffffff`. Avec la forme longue, la même image prend 136 caractères.
- En mode quirks, les marges n'ont pas besoin d'unité. Avec `px` partout, la même image prend 151 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 143 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les formes sont au bon endroit, mais les bords ne sont pas lissés exactement comme sur la cible. 744 pixels diffèrent de plus de 8 sur un canal. Ils sont tous à moins d'un pixel d'un bord. Le blanc de l'œil est `#ffffff` dans mon rendu et `#fefeff` sur la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 18 081 pixels changent. Ajouter `px` ne suffit pas : html fait 0px de haut, body fait 18px de haut, et 15 926 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

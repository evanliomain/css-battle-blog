---
title: "Une bordure de 5px étirée 52 fois : deux blocs bleu nuit en 101 caractères"
ref: 2026-01-09
permalink: /fr/2026/01/09/une-bordure-de-5px-etiree-52-fois/
description: "Comment deux boîtes minuscules avec la même bordure, étirées par un seul scale, dessinent la cible CSS Battle du 9 janvier 2026."
target: /assets/targets/2026-01-09.png
target_url: https://cssbattle.dev/play/ovIjmZr8PqZQPyBINrTa
colors: ["#2b2a4a", "#ede4df"]
player: emohdaziz
chars: 101
score: 752.75
match: 100
code: |
  <style>&{scale:52 5}*{border:6Q solid#2b2a4a;margin:2-41 257 427;*{background:#7312;margin:46 4-99-13
---

La cible du 9 janvier montre deux grands blocs bleu nuit sur un fond beige clair, un en haut et un en bas. Une bande fine part du bloc du haut vers la droite, et une autre du bloc du bas vers la gauche. Mohamed Ali dessine le tout avec une seule bordure de 5px, sur deux boîtes minuscules : html et body. Un seul `scale` les rend 52 fois plus larges et 5 fois plus hautes. Les bordures verticales deviennent les blocs, et les horizontales deviennent les bandes.

La **Vue large** montre les deux boîtes, qui dépassent largement du canevas. Les **Couleurs pédagogiques** séparent les bordures.

{% include animations/2026-01-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                            /* html */
  scale: 52 5;                 /* 52 fois plus large, 5 fois plus haut */
}
* {                            /* html et body */
  border: 6Q solid #2b2a4a;    /* 5px après arrondi : blocs et bandes */
  margin: 2 -41 257 427;       /* html : 14 × 41px */
  * {                          /* body */
    background: #7312;         /* le beige de tout le canevas */
    margin: 46 4 -99 -13;      /* body : 13 × 84px */
```

## Comment ça marche

### 1. Deux boîtes, trois règles

Seuls html et body sont affichés : head et style ne le sont pas. `&`, en dehors de toute autre règle, désigne html. `*` désigne les deux boîtes. Le second `*` est imbriqué dans le premier, il lui faut donc un élément placé dans un autre : il désigne body, mais pas html.

body reçoit les deux déclarations `margin`. Les deux règles ont le même poids, et c'est donc la dernière qui gagne. La bordure n'a pas de rivale, et les deux boîtes la gardent.

### 2. html : 14 × 41px

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges se passent d'unité, et html remplit la hauteur de la fenêtre moins ses marges :

- largeur : 400 − 427 + 41 = 14px. La marge droite négative fait de la place pour la boîte ;
- hauteur : 300 − 2 − 257 = 41px.

`6Q` valent 5,67px, et mon Chrome arrondit cette bordure à 5px, vers le bas. Deux bordures de 5px laissent un vide de 4 × 31px au milieu.

### 3. body : 13 × 84px

body part de ce vide de 4 × 31px, et ses marges négatives l'agrandissent :

- largeur : 4 − 4 + 13 = 13px ;
- hauteur : 31 − 46 + 99 = 84px. En mode quirks, body remplit la hauteur de html.

Avant l'étirement, je mesure :

| | x | y | largeur | hauteur |
| --- | --- | --- | --- | --- |
| html | 427 | 2 | 14px | 41px |
| body | 419 | 53 | 13px | 84px |

À ce stade, les deux boîtes sont hors du canevas, à sa droite.

### 4. Un étirement pour deux

`scale:52 5` est sur html. Il agit autour du centre de sa boîte, en (434 ; 22,5). body est dans html, il est donc étiré aussi, autour du même point. Après l'étirement, je mesure :

| | x | y | largeur | hauteur |
| --- | --- | --- | --- | --- |
| html | 70 à 798 | −80 à 125 | 728px | 205px |
| body | −346 à 330 | 175 à 595 | 676px | 420px |

Les bordures sont étirées comme le reste. Une bordure verticale passe de 5px à 5 × 52 = 260px de large. Une bordure horizontale passe de 5px à 5 × 5 = 25px de haut.

### 5. Un bloc et une bande par boîte

Dans le canevas, chaque boîte montre deux de ses bordures :

| | bloc, x de 70 à 330 | bande |
| --- | --- | --- |
| html | bordure gauche, y de 0 à 125 | bordure du bas, x de 330 à 400, y de 100 à 125 |
| body | bordure droite, y de 175 à 300 | bordure du haut, x de 0 à 70, y de 175 à 200 |

Les deux bordures d'une boîte se rejoignent dans un coin, le long d'une diagonale. Elles ont la même couleur, et cela ne se voit donc pas. Les autres bordures sont hors du canevas.

Les deux formes ne se chevauchent pas : il reste entre elles un vide de 50px de haut. Tournée de 180° autour du centre du canevas, l'une tombe exactement sur l'autre.

### 6. Un brun qui devient beige

html n'a pas de fond. Celui de body passe donc à tout le canevas, et l'étirement ne se voit pas sur une couleur unie. Le milieu des deux boîtes n'a pas de couleur à lui : on y voit le canevas.

`#7312` est l'abrégé de `#77331122`, un brun dont l'opacité est de 34 / 255, soit 13 %. Sur le blanc de la page, je mesure `#ede4df`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure pour deux boîtes. Si tout ce qui concerne html est dans la règle `&`, avec `border:inherit` pour body, la même image prend 114 caractères.
- Le second `*` est imbriqué. Avec une règle `&>*` à part, la même image prend 103 caractères.
- `scale` a besoin de sa propre règle. Dans la règle `*`, il fait gagner 2 caractères, mais body est alors étiré deux fois, et 34 700 pixels changent.
- `scale:52 5` à la place de `transform:scale(52,5)` : avec `transform`, la même image prend 112 caractères.
- `6Q` prend un caractère de moins que `5px`, pour la même image. `5Q` et `7Q` ne conviennent pas : ils donnent des bordures de 4px et de 6px, et 26 360 et 13 940 pixels changent.
- `#7312` fait 5 caractères, et la couleur opaque `#ede4df` en fait 7. Avec elle, la même image prend 103 caractères.
- Le fond est dans la règle intérieure. Dans l'autre, la longueur est la même, mais body peint aussi sa propre boîte, par-dessus le canevas. Le beige est alors plus foncé dans le vide de body, et 7 000 pixels changent.
- Pas d'unité dans les marges. Avec `px`, la même image prend 120 caractères.
- Pas d'espace avant un `#` ou un signe moins. Avec ces quatre espaces, la même image prend 105 caractères.
- `&` à la place de `html` : avec `html`, la même image prend 104 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 111 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), chaque bord tombe sur le même pixel que dans la cible. La cible est une image JPEG, et ses couleurs ne sont pas parfaitement unies : 1 632 pixels diffèrent de mon rendu de plus de 8 niveaux sur un canal, tous à 8px ou moins d'un bord. Le bleu nuit est le même. Le beige est à un niveau près sur chaque canal : `#ede4df` dans mon rendu, `#ece3de` dans la plus grande partie de la cible.

Les boîtes étirées dépassent de la fenêtre, il faut donc masquer les barres de défilement : quand elles sont visibles, 55 380 pixels changent. La page ne doit pas non plus avoir de doctype. Avec un doctype, et avec des unités dans les marges, html et body ne font que 10px de haut avant l'étirement, et 52 920 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

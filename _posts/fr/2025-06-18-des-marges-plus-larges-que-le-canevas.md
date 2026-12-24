---
title: "Des marges plus larges que le canevas : un E à l'envers en 98 caractères"
ref: 2025-06-18
permalink: /fr/2025/06/18/des-marges-plus-larges-que-le-canevas/
description: "Comment des marges trop larges réduisent body à ses bordures, et comment trois p vides montent pour dessiner le E à l'envers de la cible CSS Battle du 18 juin 2025."
target: /assets/targets/2025-06-18.png
target_url: https://cssbattle.dev/play/1mmGpHvUAIxTZ5xSLujV
colors: ["#fade8b", "#d24444"]
player: beo
chars: 98
score: 757.19
match: 100
code: |
  <p><p><p><style>*>*{background:#FADE8B;border:solid+5vw#D24444;margin:40 215;p{margin:160 0-290-90
---

La cible du 18 juin montre un E rouge, tourné à l'envers, sur un fond jaune pâle. Une épaisse barre verticale se dresse à droite, et trois barres courtes en partent vers la gauche. Beo le dessine avec quatre boîtes sans intérieur : on ne voit que leurs bordures. Les marges de body sont plus larges que le canevas : ses deux côtés se touchent et font la barre verticale. Trois p vides font les barres courtes, en commençant par celle du bas.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** montre où iraient les p sans règle à eux.

{% include animations/2025-06-18.html lang=page.lang %}

## Le code, aéré

```css
<p><p><p>                       /* trois p vides, dans body */
<style>
*>* {                           /* body et les trois p, pas html */
  background: #FADE8B;          /* le canevas, grâce à body */
  border: solid+5vw#D24444;     /* 20px */
  margin: 40 215;               /* body : 40 × 220px, tout en bordure */
  p {
    margin: 160 0-290-90        /* 90 × 40px, chacun 90px plus haut */
```

## Comment ça marche

### 1. Une règle pour tous, sauf html

`*>*` vise un élément qui est l'enfant d'un autre. html n'a pas d'élément parent, la règle le laisse donc de côté. Elle vise body et les trois p. Elle vise aussi head et `<style>`, qui ne sont pas affichés.

html n'a pas de fond à lui, le navigateur prend donc celui de body et le peint sur tout le canevas. C'est le seul endroit où l'on voit le jaune. Les quatre boîtes n'ont pas de place pour lui à l'intérieur.

### 2. body n'est que bordure

`5vw` fait 5 % des 400px du canevas : 20px. Les marges de body prennent 215px de chaque côté, soit 430px, plus que le canevas. L'intérieur de body ne peut pas être plus étroit que 0, sa largeur est donc 0. La bordure gauche et la bordure droite se touchent, de x = 215 à x = 255.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 40 = 220px. C'est la barre verticale du E, de 40 × 220px.

### 3. Chaque p fait 90px de large

La règle `p{…}` est imbriquée dans la première. Le premier sélecteur, `*>*`, a une spécificité de zéro : nommer p suffit pour gagner. Seules les marges changent, les p gardent la bordure.

Les p sont dans body, où la largeur est 0, à x = 235. La marge droite vaut 0 et la gauche -90px. Une boîte de largeur automatique remplit ce que ses marges lui laissent, donc 0 + 90 = 90px. Cela donne 20px de bordure, 50px d'intérieur et 20px de bordure, de x = 145 à x = 235.

Les p sont vides, l'intérieur fait donc 0px de haut. La bordure du haut et celle du bas se touchent : chaque p est un bloc rouge plein de 90 × 40px. Ses 20 derniers pixels sont sur la bordure gauche de body, il en dépasse donc de 70px.

### 4. Les barres montent

L'intérieur de body commence à y = 40 + 20 = 60. La bordure garde la marge du premier p dans body, ce p commence donc à 60 + 160 = 220. C'est la barre du bas.

Entre deux p, la marge du bas de l'un et la marge du haut du suivant fusionnent. Quand l'une est positive et l'autre négative, elles s'additionnent : 160 − 290 = -130px. Chaque p commence donc 130px plus haut que le bas du précédent. Comme un p fait 40px de haut, cela fait un pas de 90px vers le haut.

| | x | y | taille |
| --- | --- | --- | --- |
| body | 215 à 255 | 40 à 260 | 40 × 220px |
| premier p | 145 à 235 | 220 à 260 | 90 × 40px |
| deuxième p | 145 à 235 | 130 à 170 | 90 × 40px |
| troisième p | 145 à 235 | 40 à 80 | 90 × 40px |

Sur la cible, je retrouve les mêmes bords : le E va de x = 145 à x = 255 et de y = 40 à y = 260, et les espaces entre les barres font 50px de haut.

### 5. Pourquoi commencer par le bas

Il reste une marge sous le dernier p. Ici, ce p est en haut, et sa marge vaut -290px : elle ne demande aucune place, et body garde ses 220px.

De haut en bas, les marges pourraient être `-20 0 70-90`. Les trois barres tombent aux mêmes endroits. Mais le dernier p est alors en bas, avec 70px de marge en dessous. body s'allonge pour les contenir, et finit à y = 350 au lieu de 260.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `*>*` laisse html de côté pour deux caractères de plus que `*`. Avec `*` (96 caractères), html reçoit aussi la bordure et les marges, body se décale vers la droite, et 10 400 pixels changent. Avec `body,p`, la même image prend 101 caractères.
- Un seul fond pour les quatre boîtes suffit au canevas. Avec une règle `body{background:#FADE8B}` à part, la même image prend 103 caractères.
- Il n'y a ni `width` ni `height`. Les bordures et les marges donnent toutes les tailles.
- `-90` règle à la fois la place et la largeur des p. Sans lui, avec `margin:160 0-290` (95 caractères), chaque p fait 40px de large et commence à x = 235, du mauvais côté. 10 800 pixels changent.
- `-290` remonte le p suivant. Avec 0 à la place, `160 0 0-90` (96 caractères), le deuxième et le troisième p passent sous le canevas, body s'allonge, et 7 200 pixels changent.
- C'est l'ordre de bas en haut qui garde body court. Avec `-20 0 70-90` (97 caractères), body dépasse le bas du canevas, et 1 600 pixels changent.
- Chaque `<p>` prend 3 caractères pour une barre. Avec deux seulement (95 caractères), il manque la barre du haut, soit 2 800 pixels.
- `5vw` prend un caractère de moins que `20px`. Avec `20px`, la même image prend 99 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 109 caractères.
- Sans unité, un signe moins suffit pour commencer le nombre suivant : `0-290-90`. Avec des espaces, `0 -290 -90`, la même image prend 100 caractères. Avec les unités, le dernier espace est nécessaire : `-290px-90px` est lu comme une seule valeur, la règle est ignorée, et 10 000 pixels changent.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 99 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 108 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun bord ne bouge : chaque pixel de la cible plus proche du rouge que du jaune est rouge dans mon rendu, et inversement. Les couleurs ne sont pas exactement les mêmes. La cible est un JPEG : elle a 493 couleurs différentes, mon rendu 2, et son rouge uni est `#d24443`, à un cran de celui du code. 1 244 pixels diffèrent de plus de 8 niveaux sur 255 sur un canal de couleur, 39 au maximum. Ils sont tous à moins de 8px d'un bord du E.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 59 920 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur et s'arrête à y = 80, et 5 600 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

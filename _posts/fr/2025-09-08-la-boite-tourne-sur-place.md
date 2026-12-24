---
title: "La boîte tourne sur place, ses ombres changent de côté : deux escaliers en 111 caractères"
ref: 2025-09-08
permalink: /fr/2025/09/08/la-boite-tourne-sur-place/
description: "Comment html et body, à la même place, partagent trois ombres, et comment un demi-tour donne les deux escaliers de la cible CSS Battle du 8 septembre 2025."
target: /assets/targets/2025-09-08.png
target_url: https://cssbattle.dev/play/Eec4Lu4jHQeMKhlkhhTK
colors: ["#fae29e", "#4a9a86"]
player: velmurugan
chars: 111
score: 738.87
match: 100
code: |
  <style>*{background:#FAE29E;margin:25%185;color:4A9A86;box-shadow:69q 0,95px -32q,132q -63q;*{margin:0;scale:-1
---

La cible du 8 septembre montre deux escaliers bleu-vert sur un fond jaune pâle. Celui de gauche est plus bas que celui de droite, et les deux montent vers la droite. Velmurugan Sivaprakasam met html et body à la même place, au milieu du canevas, avec les trois mêmes ombres. Celles de html font l'escalier de droite. Un demi-tour envoie celles de body à gauche.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html et celles de body.

{% include animations/2025-09-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                      /* html et body */
  background: #FAE29E;   /* jaune pâle */
  margin: 25%185;        /* html : 30 × 100px, au centre */
  color: 4A9A86;         /* bleu-vert, sans le # ; les ombres le prennent */
  box-shadow:
    69q 0,               /* à droite */
    95px -32q,           /* plus loin, une marche plus haut */
    132q -63q;           /* encore plus loin, deux marches plus haut */
  * {                    /* body, dans html */
    margin: 0;           /* la même boîte que html */
    scale: -1            /* un demi-tour */
```

## Comment ça marche

### 1. Une boîte au centre

`margin:25%185` donne 25 % en haut et en bas, et 185px à gauche et à droite. Une marge en % se compte sur la largeur, même en haut et en bas. Le canevas fait 400px de large : `25%` vaut donc 100px, et pas 75.

Sur les côtés, il reste 400 − 2 × 185 = 30px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 100 = 100px. La boîte de html va de x = 185 à x = 215, et de y = 100 à y = 200.

### 2. Trois ombres font un escalier

Chaque ombre est une copie de la boîte, 30 × 100px, sans flou. Aucune couleur n'est écrite dans `box-shadow` : les ombres prennent celle du texte, donnée par `color`. `1q` est un quart de millimètre, soit 0,945px.

| | Vers la droite | Vers le haut |
| --- | --- | --- |
| `69q 0` | 65,2px | 0 |
| `95px -32q` | 95px | 30,2px |
| `132q -63q` | 124,7px | 59,5px |

D'une ombre à la suivante, il y a environ 30px vers la droite, la largeur de la boîte. Les trois colonnes sont donc côte à côte. Il y a aussi environ 30px vers le haut : ce sont les marches, en haut et en bas.

Les valeurs exactes se chevauchent un peu. La première ombre finit à x = 280,2 et la deuxième commence à x = 280. La deuxième finit à x = 310 et la troisième commence à x = 309,7. Aucune ligne jaune n'apparaît entre elles.

### 3. body, à la même place

Dans la première règle, `*{…}` vise tout ce qui est dans html. Parmi ces éléments, seul body est affiché. Avec `margin:0`, il remplit html : je mesure la même boîte, 30 × 100px, à partir de (185 ; 100).

Le premier `*` vise aussi body, qui a donc les trois mêmes ombres. Sans `scale`, elles couvriraient celles de html, et il n'y aurait qu'un seul escalier.

### 4. Le demi-tour

`scale:-1` retourne body horizontalement et verticalement. Cela revient à un demi-tour autour de son centre, ici (200 ; 150), le centre du canevas. La boîte retombe exactement à sa place. Ses ombres tournent avec elle : elles vont à gauche au lieu de la droite, et vers le bas au lieu du haut.

Un escalier qui monte vers la droite monte toujours vers la droite après un demi-tour. C'est pour cela que les deux formes penchent du même côté.

En px, les ombres arrivent ici :

| | x | y | bords de la cible |
| --- | --- | --- | --- |
| html, première | 250,2 à 280,2 | 100 à 200 | 250 à 280 ; 100 à 200 |
| html, deuxième | 280 à 310 | 69,8 à 169,8 | 280 à 310 ; 70 à 170 |
| html, troisième | 309,7 à 339,7 | 40,5 à 140,5 | 310 à 340 ; 40 à 140 |
| body, première | 119,8 à 149,8 | 100 à 200 | 120 à 150 ; 100 à 200 |
| body, deuxième | 90 à 120 | 130,2 à 230,2 | 90 à 120 ; 130 à 230 |
| body, troisième | 60,3 à 90,3 | 159,5 à 259,5 | 60 à 90 ; 160 à 260 |

### 5. Les boîtes ne se voient pas

Le fond de html va à tout le canevas : c'est le jaune pâle. body a le même fond, sa boîte est donc invisible. Avec un fond rouge sur body, 3 000 pixels deviennent rouges : un rectangle de 30 × 100px, entre les deux escaliers. Il ne couvre aucune ombre. Les plus proches commencent à 35px de là.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres sert deux fois. Sans la règle de body (91 caractères), il ne reste que l'escalier de droite, et 9 119 pixels changent. Avec les six ombres sur html, en ajoutant `,-69q 0,-95px 32q,-132q 63q`, le code prend 118 caractères.
- `scale:-1` est l'écriture courte d'un demi-tour. Avec `rotate:180deg` ou `rotate:.5turn`, la même image prend 116 caractères.
- `margin:0` est nécessaire. Sans cette déclaration (102 caractères), body a aussi 185px de chaque côté, dans un html qui ne fait que 30px de large. Il se retrouve à 0px de large, ses ombres disparaissent, et 9 119 pixels changent.
- `25%` n'a pas besoin d'un espace avant la valeur suivante. Avec `25% 185`, ou avec `100 185`, la même image prend 112 caractères.
- Les deux valeurs de la marge comptent. Avec `margin:185` (108 caractères), html fait 0px de haut et les deux escaliers disparaissent. Avec `margin:25%` (108 caractères), html fait 200px de large, et 40 526 pixels changent.
- La couleur est écrite une seule fois, dans `color`. Avec `#4A9A86` dans chacune des trois ombres à la place, la même image prend 119 caractères.
- `color` accepte ici une couleur sans son `#`, parce que la page est en mode quirks. Avec le `#`, la même image prend 112 caractères. `background` ne l'accepte pas : avec `background:FAE29E` (110 caractères), la déclaration est ignorée et le canevas est blanc.
- `69q`, `-32q`, `132q` et `-63q` prennent chacun un caractère de moins que `65px`, `-30px`, `125px` et `-60px`. Avec ces quatre valeurs en px, le code prend 115 caractères.
- La règle de body est imbriquée. Avec deux règles côte à côte, `*{…}*>*{…`, la même image prend 113 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 121 caractères.

## Si vous l'essayez chez vous

La cible est un JPEG, et ses couleurs sont un peu décalées : le fond est `#fae19e` au lieu de `#fae29e`. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel n'est donc strictement identique, mais la plupart ne sont qu'à un niveau d'écart sur 255. 1 057 pixels ont plus de 10 niveaux d'écart.

Une partie vient des bords en `q`, qui ne tombent pas sur des pixels entiers. Avec `65px 0,95px -30px,125px -60px`, 346 pixels ont encore plus de 10 niveaux d'écart.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et la couleur sont ignorées, html fait 0px de haut, et il n'y a plus d'escaliers. Ajouter le `px` et le `#` ne suffit pas : html fait toujours 0px de haut. Le juge de CSS Battle donne 100 % au code officiel.

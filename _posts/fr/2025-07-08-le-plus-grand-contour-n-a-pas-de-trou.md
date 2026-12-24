---
title: "Le plus grand contour n'a pas de trou : deux barres et deux montants en 88 caractères"
ref: 2025-07-08
permalink: /fr/2025/07/08/le-plus-grand-contour-n-a-pas-de-trou/
description: "Comment un seul contour en tirets, avec des trous sur html et sans trou sur body, dessine les deux barres et les deux montants de la cible CSS Battle du 8 juillet 2025."
target: /assets/targets/2025-07-08.png
target_url: https://cssbattle.dev/play/jqh9M1Oh1Op5Mrl02Dq9
colors: ["#8cb457", "#085328"]
player: eguiluz
chars: 88
score: 772.9
match: 100
code: |
  <style>*{Background:#8cb457;outlinE:48q dashed#085328;zOom:2;margin:75-5;*{margin:-30 15
---

La cible du 8 juillet montre quatre formes vert clair qui se touchent, sur un fond vert foncé : une barre en haut, une barre en bas, et deux montants verticaux entre les deux. Les montants sont un peu en retrait, les côtés sont donc ouverts. David Eguiluz donne le même contour en tirets (`outline`) à html et à body. Autour de html, il a deux trous, et ce sont les montants. Autour de body, `zoom` le rend deux fois plus épais, et les trous disparaissent.

Les **Couleurs pédagogiques** permettent de distinguer les deux contours, et la **Vue large** montre jusqu'où ils dépassent du canevas.

{% include animations/2025-07-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body (head et style sont cachés) */
  Background: #8cb457;          /* clair : le canevas */
  outlinE: 48q dashed#085328;   /* foncé : 90px sur html, 181px sur body */
  zOom: 2;                      /* ×2 sur html, ×4 sur body */
  margin: 75-5;                 /* html : 420 × 0px, à y = 150 */
  * {                           /* body */
    margin: -30 15              /* body : 300 × 240px */
```

## Comment ça marche

### 1. Le vert foncé est dessiné, le vert clair est le fond

Le fond de html va à tout le canevas, le canevas est donc vert clair. Le vert foncé, qui remplit la plus grande partie de la cible, vient seulement des deux contours. Les barres et les montants sont les endroits que les contours laissent visibles.

body a le même fond clair. Avec un body transparent, aucun pixel ne change.

### 2. Un zoom qui compte deux fois

`zoom:2` est sur html et sur body, et body est dans html. Les deux zooms se multiplient. Les longueurs de html comptent deux fois, celles de body comptent quatre fois :

| | dans le code | sur le canevas |
| --- | --- | --- |
| marge de html | 75 ; -5 | 150px ; -10px |
| marge de body | -30 ; 15 | -120px ; 60px |
| contour de html | 48q | 90px |
| contour de body | 48q | 181px |

1q est un quart de millimètre, 48q font donc 45,35px. Cela donne 90,7px et 181,4px. Mon Chrome garde des pixels entiers : 90 et 181.

### 3. html est une ligne

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 150 = 0px. Sa largeur est de 400 + 2 × 10 = 420px. html est donc une ligne sans hauteur, à y = 150, au milieu du canevas.

Un contour se dessine à l'extérieur de la boîte. Autour de cette ligne, il fait un bloc de 420 + 2 × 90 = 600px sur 2 × 90 = 180px, de x = -100 à x = 500 et de y = 60 à y = 240.

### 4. Trois tirets, deux trous

Dans mon Chrome, les tirets sont deux fois plus longs que l'épaisseur du contour : 2 × 90 = 180px. Trois tirets prennent 540px sur les 600px. Les 60px qui restent font deux trous de 30px :

| | x |
| --- | --- |
| tiret de gauche | -100 à 80 |
| trou | 80 à 110 |
| tiret du milieu | 110 à 290 |
| trou | 290 à 320 |
| tiret de droite | 320 à 500 |

Le bloc fait 180px de haut, exactement la longueur d'un tiret : il n'a donc pas de trou dans ce sens. Les deux trous vont de y = 60 à y = 240 : ce sont les montants.

### 5. body dépasse de 30px

Sur les côtés, il reste à body 420 − 2 × 60 = 300px. En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges. Elles sont négatives, elles s'ajoutent donc : 0 + 2 × 120 = 240px. body va de x = 50 à x = 350, et de y = 30 à y = 270.

Le contour de html est peint par-dessus body. Il en cache le milieu, sauf dans les deux trous. En haut et en bas, 30px de body dépassent : ce sont les barres.

### 6. Un contour trop épais pour avoir des trous

Autour de body, le contour va de x = -131 à x = 531, et de y = -151 à y = 451. Il couvre tout le canevas autour de body. Celui-ci n'a aucun trou dans mon rendu, alors qu'il est en tirets lui aussi. À cette épaisseur, un tiret ferait 2 × 181 = 362px de long. Il faut 724px pour en mettre deux, et le côté le plus long fait 662px.

Ce contour peint les bandes foncées du haut et du bas, et les zones foncées à côté des bouts des barres. Sans lui, 30 000 pixels changent.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barres | 50 à 350 | 30 à 60, 240 à 270 | 300 × 30px chacune |
| montants | 80 à 110, 290 à 320 | 60 à 240 | 30 × 180px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `zoom:2;` prend 7 caractères, mais il double le contour de body, ce qui en ferme les trous. Sans lui, avec `96q`, `150-10` et `-120 60` (84 caractères), les deux contours font 90px d'épaisseur. Celui de body a des trous, et 7 200 pixels changent. Ajouter `outline-width:4in` pour body redonne la même image, en 102 caractères.
- Un seul `outline` sert à deux boîtes, parce que la première règle est sur `*`. Avec `&` à la place (88 caractères aussi), body n'a plus ni contour, ni zoom, ni fond, et 30 000 pixels changent.
- Avec `solid` à la place de `dashed` (87 caractères), les trous se ferment, les deux montants disparaissent, et 10 800 pixels changent.
- `48q` prend un caractère de moins que `45px`, qui donne la même image. Avec `47q`, 2 368 pixels changent. Avec `49q`, 2 432 changent.
- Le -5 règle la largeur des trous. Avec `75 0` (88 caractères aussi), html fait 400px de large, les trous ne font plus que 20px, body perd 20px, et 4 800 pixels changent.
- `75-5` n'a pas besoin d'espace : le signe moins sépare les deux nombres. Avec un espace, la même image prend 89 caractères.
- Il n'y a pas non plus d'espace avant le `#` du contour. Avec un espace, la même image prend 89 caractères.
- La deuxième règle est imbriquée dans la première. Écrite après elle, avec `* *{`, la même image prend 90 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 97 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 98 caractères.
- Les majuscules de `Background`, `outlinE` et `zOom` ne changent rien. Tout en minuscules, l'image et la longueur sont les mêmes.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 42 360 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il fait 0px de haut, et 33 060 pixels changent.

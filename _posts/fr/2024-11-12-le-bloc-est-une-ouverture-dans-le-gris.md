---
title: "Le bloc est une ouverture dans le gris : deux bandes et deux colonnes rouges en 107 caractères"
ref: 2024-11-12
permalink: /fr/2024/11/12/le-bloc-est-une-ouverture-dans-le-gris/
description: "Comment trois ombres partagées par html et body dessinent le bloc, les bandes et les colonnes rouge corail de la cible CSS Battle du 12 novembre 2024, sans aucun fond."
target: /assets/targets/2024-11-12.png
target_url: https://cssbattle.dev/play/XjYXtgKEqGq0aZdq4838
colors: ["#f0f0f0", "#e05947"]
player: ajaymalhi
chars: 107
score: 744.26
match: 100
code: |
  <style>*{color:E05947;box-shadow:inset 0 0 0 122q#F0F0F0,inset 9in 0,0 0 0 58q;margin:-50 20;*{margin:190 0
---

La cible du 12 novembre montre deux larges bandes rouge corail sur un fond gris très clair. Au centre, un bloc dépasse au-dessus et en dessous, et une fine colonne rouge longe chaque bord. Ajay Malhi dessine le tout avec trois ombres, données à html et à body. Sur html, une ombre grise avance depuis les bords et laisse une ouverture au milieu, avec du rouge derrière : c'est le bloc. Sur body, une ligne de 20px, une autre ombre de la liste fait les deux bandes.

Les **Couleurs pédagogiques** montrent quelle boîte peint quoi, et la **Vue large** montre jusqu'où html dépasse du canevas.

{% include animations/2024-11-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                               /* html, puis body */
  color: E05947;                  /* le rouge des deux dernières ombres */
  box-shadow:
    inset 0 0 0 122q#F0F0F0,      /* gris, 115,3px vers l'intérieur */
    inset 9in 0,                  /* rouge, sous le gris */
    0 0 0 58q;                    /* rouge, 54,8px vers l'extérieur */
  margin: -50 20;                 /* html : 360 × 400px */
  * {                             /* body */
    margin: 190 0                 /* 360 × 20px */
```

## Comment ça marche

### 1. Une boîte haute et une boîte fine

Le premier `*` vise tous les éléments, en commençant par html. Le `*` imbriqué ne vise que les éléments placés dans un autre. head et style ne sont pas affichés, il est donc là pour body.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité y est en pixels. html remplit la hauteur de la fenêtre moins ses marges, et body fait de même dans html. Les marges de html sont négatives en haut et en bas, il devient donc plus haut que le canevas :

- html : 400 − 2 × 20 = 360px de large, 300 + 2 × 50 = 400px de haut ;
- body : 360px de large aussi, et 400 − 2 × 190 = 20px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 20 à 380 | -50 à 350 | 360 × 400px |
| body | 20 à 380 | 140 à 160 | 360 × 20px |

Aucune des deux boîtes n'a de fond. Tout ce qu'on voit est une ombre.

### 2. Du gris autour, du rouge dans l'ouverture

La première ombre est `inset`, avec seulement un étalement. Elle part des quatre bords de html et avance vers l'intérieur, sur `122q`. Un `q` est un quart de millimètre, soit 0,945px, ce qui donne 115,3px. Il reste une ouverture au milieu :

- 360 − 2 × 115,3 = 129,4px de large ;
- 400 − 2 × 115,3 = 169,4px de haut.

La deuxième ombre est `inset` aussi, mais elle a un décalage et pas d'étalement. `9in 0` la déplace de 9 × 96 = 864px vers la droite. Elle peint une bande de cette largeur à partir du bord gauche, elle couvre donc toute la boîte.

Dans une liste d'ombres, la première est au-dessus. Le gris couvre le rouge, et le rouge ne se voit que dans l'ouverture. C'est le bloc central.

### 3. Les colonnes viennent de l'extérieur de html

La troisième ombre n'a pas de `inset` : elle va vers l'extérieur, sur `58q`, soit 54,8px. Elle fait un cadre rouge autour de html.

En haut et en bas, html s'arrête déjà 50px en dehors du canevas, cette partie du cadre ne se voit donc jamais. À gauche et à droite, il reste 20px de canevas. Ce sont les deux colonnes.

### 4. body n'a pas d'ouverture

body reçoit les trois mêmes ombres. La grise avance encore de 115,3px vers l'intérieur, mais la boîte ne fait que 20px de haut. L'ombre la remplit. La deuxième ombre est là aussi, cachée sous le gris. body est une ligne grise, de y = 140 à y = 160.

La troisième ombre va 54,8px au-dessus et en dessous de cette ligne. Ce sont les deux bandes. Sur les côtés, elle dépasse du canevas, les bandes touchent donc les deux bords.

body est peint par-dessus html. Sa ligne et ses bandes couvrent le milieu du bloc.

### 5. Pourquoi html fait 400px de haut

Les deux bandes et la ligne grise font ensemble 54,8 + 20 + 54,8 = 129,6px de haut. L'ouverture de html fait 169,4px de haut. Elle dépasse de 20px au-dessus et en dessous : c'est ce qui donne sa forme à l'image.

Sans le -50, html ferait 300px de haut, et son ouverture 300 − 2 × 115,3 = 69,4px. J'ai essayé, avec `0 20` pour html et `140 0` pour body, ce qui laisse body à la même place. Le bloc est entièrement derrière body, et il ne reste que les bandes et les colonnes.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| colonnes | 0 à 20, 380 à 400 | 0 à 300 |
| bande du haut | 0 à 400 | 85 à 140 |
| bande du bas | 0 à 400 | 160 à 215 |
| bloc | 135 à 265 | 65 à 235 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les trois ombres sont écrites une seule fois, pour deux boîtes. Chacune a un rôle sur html, et la première et la dernière en ont un autre sur body.
- Le rouge est écrit une seule fois, dans `color`. Une ombre sans couleur prend celle du texte. Avec `#E05947` dans chacune des deux ombres rouges et sans `color`, la même image prend 108 caractères.
- `color:E05947` n'a pas de `#`, car le mode quirks l'accepte à cet endroit. Avec le `#`, la même image prend 108 caractères. Celui du gris doit rester : avec un espace à sa place (107 caractères aussi), tout le `box-shadow` est ignoré, et la page est blanche.
- Le rouge du bloc est une ombre, pas un fond. Avec `background:#E05947` à la place de `color` et de la deuxième ombre, et `#E05947` dans la dernière, la même image prend 108 caractères.
- Sans la deuxième ombre (95 caractères), les parties du bloc au-dessus et en dessous des bandes sont blanches, et 5 460 pixels changent.
- Le décalage doit traverser le gris, puis l'ouverture : 115,3 + 129,4 = 244,7px. `9in` est une grande longueur en trois caractères. Avec `245px`, la même image prend 109 caractères. Avec `1in`, aussi court que `9in`, le rouge reste sous le gris, et 5 460 pixels changent là aussi.
- Un décalage est plus court qu'un étalement ici. Avec `inset 0 0 0 9in`, la même image prend 111 caractères.
- Le gris est le premier de la liste. Si on échange les deux premières ombres (107 caractères aussi), le rouge couvre le gris sur les deux boîtes. Tout le canevas est rouge, et 64 000 pixels changent.
- `122q` prend un caractère de moins que `115px`, et `58q` un de moins que `55px`.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 113 caractères.
- Pas d'espace avant le `#` du gris. Avec un espace, la même image prend 108 caractères.
- Les règles sont imbriquées. Avec `}*>*{` pour body, la même image prend 109 caractères. Avec `}body{`, elle en prend 110.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 136 pixels diffèrent de la cible, dont 336 d'un seul niveau de couleur. Ils sont tous sur les bords extérieurs des deux bandes et du bloc, à moins de 0,3px. Cela vient des deux longueurs en `q` : avec `115px` et `55px` à la place (109 caractères), aucun pixel ne diffère.

html descend 50px sous le canevas, la page peut donc défiler. Mes rendus cachent les barres de défilement. Avec une barre visible, de 15px de large, html ne fait plus que 345px de large, et 8 052 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées. Il ne reste qu'une bande noire en haut d'une page blanche. Ajouter les `px` et le `#` ne suffit pas : body n'a plus aucune hauteur, et 52 330 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

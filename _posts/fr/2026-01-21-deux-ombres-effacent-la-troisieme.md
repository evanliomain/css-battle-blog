---
title: "Deux ombres effacent la troisième : un demi-disque à trou de serrure en 129 caractères"
ref: 2026-01-21
permalink: /fr/2026/01/21/deux-ombres-effacent-la-troisieme/
description: "Comment trois ombres d'un cercle invisible dessinent un demi-disque violet à trou de serrure dans la cible CSS Battle du 21 janvier 2026."
target: /assets/targets/2026-01-21.png
target_url: https://cssbattle.dev/play/E5JO0LTyOjN3mFLQf7Mq
colors: ["#b0acd5", "#6a5885"]
player: gabriele19
chars: 129
score: 716.98
match: 100
code: |
  <body bgcolor=B0ACD5 text=B0ACD5 style=border-radius:7in;margin:110+160;box-shadow:0+295q+0+5cm,0+47q+0-31q,0+52.7q+0+63q#6A5885>
---

La cible du 21 janvier montre un demi-disque violet sur un fond lavande. Il a un trou rond au milieu et une fente étroite sous le trou, comme une serrure. Gabriele utilise une seule balise, avec trois ombres sur body. Une ombre dessine un grand disque violet. Les deux autres ont la couleur du fond, et elles effacent ce qui est en trop.

Activez les **Couleurs pédagogiques** pour voir les deux ombres qui effacent. En **Vue large**, on voit la taille de la première.

{% include animations/2026-01-21.html lang=page.lang %}

## Le code, aéré

```css
<body
  bgcolor=B0ACD5             /* le lavande, sur tout le canevas */
  text=B0ACD5                /* le même lavande pour le texte et les ombres */
  style="
    border-radius: 7in;      /* un cercle */
    margin: 110 160;         /* laisse 80 × 80px */
    box-shadow:
      0 295q 0 5cm,          /* cache le bas */
      0 47q 0 -31q,          /* ouvre la fente */
      0 52.7q 0 63q #6A5885  /* le disque violet */
">
```

## Comment ça marche

### 1. Des plus à la place des espaces

La valeur de `style` n'a pas de guillemets. Sans guillemets, un espace termine la valeur d'un attribut HTML. Le code n'a donc aucun espace après `style=`.

En CSS, un signe commence un nouveau nombre. `110+160` se lit 110, puis +160. `0+295q+0+5cm` se lit comme quatre longueurs : 0, 295q, 0 et 5cm. Dans `0-31q`, le signe moins de la longueur négative suffit déjà.

### 2. Une boîte de 80 × 80px

Il n'y a pas de doctype, la page est donc en mode quirks. Une marge peut se passer d'unité, et body remplit la hauteur du canevas.

Les marges sont de 110px en haut et en bas, et de 160px à gauche et à droite. Il reste 300 − 220 = 80px de haut et 400 − 320 = 80px de large. La boîte va de x = 160 à 240 et de y = 110 à 190. Son centre est (200 ; 150).

### 3. Un cercle qu'on ne voit pas

`7in` vaut 672px. C'est trop pour la boîte : le navigateur réduit le rayon à 40px, la moitié du côté. La boîte est un cercle.

html n'a pas de fond, celui de body va donc sur tout le canevas. Le cercle n'a rien à montrer lui-même. Mais il donne sa forme aux trois ombres, et au trou.

### 4. Le disque violet

La dernière ombre de la liste est `0 52.7q 0 63q #6A5885`. 1q est un quart de millimètre, soit 0,945px.

- Elle descend de 52,7q, soit 49,8px. Son centre est à y = 199,8.
- Elle grandit de 63q, soit 59,5px, de chaque côté. Son rayon est de 99,5px.

Une ombre n'est jamais peinte sous sa propre boîte. Le cercle de body reste donc vide, et on y voit le lavande du canevas. C'est le trou rond.

### 5. La fente

La deuxième ombre est `0 47q 0 -31q`. La dernière longueur est négative : l'ombre est plus petite que la boîte. Son rayon est de 40 − 29,3 = 10,7px, et son centre est à y = 194,4.

Elle n'a pas de couleur, elle prend donc celle du texte. Avec `text=B0ACD5`, c'est la même que celle du fond.

Ce petit disque va de y = 183,7 à 205,1. Son haut est dans le trou, où rien n'est peint, et son bas est dans la zone cachée par la première ombre. Entre les deux, il coupe le violet.

### 6. Le bas

La première ombre est `0 295q 0 5cm`, elle aussi de la couleur du texte. Elle descend de 278,7px et grandit de 189px. Dans mon Chrome, c'est un cercle de 229px de rayon, et presque tout est sous le canevas. Son point le plus haut est à y = 199,8, presque là où la cible place le bord bas du demi-disque : y = 200.

La première ombre d'une liste est peinte au-dessus. Celle-ci couvre donc les deux autres, et le bas du disque violet disparaît.

| Forme | Sur la cible |
| --- | --- |
| Demi-disque | de x = 100 à 300 et de y = 100 à 200 |
| Trou | de x = 160 à 240, haut à y = 110 |
| Fente | de x = 190 à 210, jusqu'à y = 200 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un plus prend un caractère, comme un espace, mais il évite les guillemets. Avec des espaces et des guillemets, la même image prend 131 caractères.
- `bgcolor` et `text` acceptent une couleur sans son `#`. Avec les deux `#`, la même image prend 131 caractères.
- `text` donne sa couleur à deux ombres d'un coup. Sans lui, et avec `#B0ACD5` dans chacune des deux ombres, la même image prend 131 caractères. Sans aucune couleur pour elles (117 caractères), elles sont noires.
- Avec les attributs, pas besoin de `<style>` ni de sélecteur. J'ai écrit la même règle dans un `<style>`, avec `&>*` pour body et rien de fermé à la fin : la même image prend 133 caractères.
- Les marges n'ont pas besoin d'unité. Avec `110px+160px`, la même image prend 133 caractères.
- `7in` a un caractère de moins que `40px`, le vrai rayon.
- `5cm` a deux caractères de moins que `189px`, qui est presque la même longueur : 80 pixels changent, de 8 au plus sur chaque canal.
- L'ordre compte. Avec l'ombre violette en premier dans la liste (129 caractères aussi), elle couvre les deux autres : il n'y a plus de fente, on voit le bas du disque, et 14 585 pixels changent.
- Aucun espace n'est nécessaire entre `63q` et `#6A5885`.
- body n'est jamais fermé. Avec `</body>`, la même image prend 136 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le bord du bas n'est pas droit. Il suit le cercle de la première ombre : y = 199,8 au milieu, et 221,4 là où il rejoint le bord du disque violet. Sur la cible, ce bord est droit, à y = 200. Je n'ai pas pu reproduire le bord droit avec ce code.

Les côtés de la fente sont aussi un peu ronds dans mon rendu, et droits sur la cible. Une ligne à peine visible apparaît en bas du trou, là où la fente commence.

2 580 pixels diffèrent de la cible de plus de 8 sur un canal. 1 506 sont sous y = 200, dans les deux pointes violettes que la courbe laisse. Les 1 074 autres sont à moins de 10px du bord d'une forme. La cible est une image JPEG, avec de petites variations de couleur autour des bords : un dessin net des formes du tableau en diffère encore sur 868 pixels.

Avec un doctype, les marges sans unité sont ignorées, et il ne reste qu'une bande violette en haut. Le juge de CSS Battle donne 100 % au code officiel.

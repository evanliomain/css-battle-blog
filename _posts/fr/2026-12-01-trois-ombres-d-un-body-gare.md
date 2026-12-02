---
title: "Trois ombres d'un body garé : un 7 dans un carré en 103 caractères"
lang: fr
ref: 2026-12-01
permalink: /fr/2026/12/01/trois-ombres-d-un-body-gare/
description: "Comment un body garé hors du bord gauche et trois ombres box-shadow dessinent la cible CSS Battle du 1er décembre 2026 : un 7 bleu marine dans un carré jaune, avec une seule balise et sans élément style."
target: /assets/targets/2026-12-01.png
target_url: https://cssbattle.dev/play/47nRNMqhS0WnfqCHUX9W
colors: ["#b0bfda", "#dcd281", "#323a6f"]
player: gabriele19
chars: 103
score: 749.87
match: 100
code: |
  <body bgcolor=B0BFDA text=DCD28 style=margin:50+88%50-92;box-shadow:182q+5vw+0-5vw,2in+0#323A6F,267q+0>
---

La cible du 1er décembre est un carré de 200 × 200 sur un fond lavande. Il est jaune, avec un 7 bleu marine dedans : une bande en haut et une colonne un peu à droite du milieu. La solution de Gabriele tient en une seule balise `<body>`. Ses marges poussent le body presque entièrement hors du bord gauche du canevas, en une boîte de 140 × 200. Trois ombres box-shadow recopient cette boîte vers la droite : une jaune, une bleu marine par-dessus, et une jaune plus petite par-dessus les deux. Le 7, c'est ce que la dernière copie laisse du bleu marine.

Utilisez **Vue large** pour voir le body, et **Couleurs pédagogiques** pour distinguer les trois ombres.

{% include animations/2026-12-01.html lang=page.lang %}

## Le code, aéré

```css
<body
  bgcolor=B0BFDA            /* fond #b0bfda : il peint tout le canevas */
  text=DCD28                /* couleur du texte #dcd280 : prise par les ombres sans couleur */
  style=
    margin: 50 +88% 50 -92; /* body de 140 × 200, de x = -92 à 48 */
    box-shadow:
      182q 5vw 0 -5vw,      /* 1re, au-dessus : 172px à droite, 20px plus bas, 20px plus petite : bloc jaune */
      2in 0 #323A6F,        /* 2e : 192px à droite : bleu marine */
      267q 0                /* 3e, tout en dessous : 252,3px à droite : jaune */
>
```

## Comment ça marche

### 1. Une balise, en mode quirks

Il n'y a pas de doctype, donc la page est en mode quirks. Le code en a besoin deux fois. Les nombres sans unité de `margin` sont lus comme des px. Et le body vide est étiré sur la hauteur de la fenêtre, moins ses marges.

J'ai vérifié avec `<!doctype html>` devant : la marge est ignorée (le body garde ses 8px par défaut), et le body fait 0px de haut.

L'attribut `style` n'a pas de guillemets, donc sa valeur s'arrête à la première espace. Le code n'en a aucune. Dans `50+88%50-92`, le `+` et le `-` commencent de nouvelles valeurs : `+88%` est juste 88 % avec un signe, et `-92` un nombre négatif.

### 2. Un body hors du canevas

`margin:50+88%50-92` donne quatre valeurs : 50px en haut, 88 % à droite, 50px en bas, −92px à gauche. Une marge en pourcentage est une part de la largeur du parent : 88 % de 400 = 352px. Le body fait 400 − 352 + 92 = 140px de large, de x = −92 à 48. Il fait 300 − 50 − 50 = 200px de haut, de y = 50 à 250.

Je l'ai mesuré dans Chrome : une boîte de 140 × 200 en (−92 ; 50), avec des marges de 50px, 352px, 50px et −92px.

Le body ne peint rien lui-même. `bgcolor=B0BFDA` règle son fond, mais `html` n'en a pas, donc le fond du body sert pour tout le canevas. Sans `bgcolor`, le canevas est blanc.

### 3. Des couleurs en attributs

`text=DCD28` règle la couleur du body. Le vieil analyseur de couleurs HTML complète une valeur comme celle-ci à droite par des zéros, jusqu'à un multiple de 3 chiffres : `DCD28` devient `DCD280`, puis `#dcd280`. Chrome donne `rgb(220, 210, 128)`. La cible est #dcd281, à 1 près sur le bleu.

Deux des ombres n'ont pas de couleur : elles prennent `currentColor`, c'est-à-dire cette couleur. Sans `text`, ces deux ombres sont noires.

### 4. Trois ombres, de bas en haut

Une ombre box-shadow est une copie de la boîte, déplacée par ses décalages, puis agrandie ou réduite de chaque côté par son étalement. Avec plusieurs ombres, la première est peinte au-dessus et la dernière tout en dessous. Les unités : 1Q vaut un quart de millimètre, 0,945px ; 1in vaut 96px ; 1vw vaut 4px sur un canevas de 400px de large.

- `267q+0`, la dernière : 267Q = 252,3px vers la droite. Un rectangle jaune de 140 × 200, de x = −92 + 252,3 = 160,3 à 300,3.
- `2in+0#323A6F` : 2in = 192px vers la droite. Un rectangle bleu marine de 140 × 200, de x = 100 à 240, par-dessus le jaune. Le jaune ne se voit plus que de x = 240 à 300.
- `182q+5vw+0-5vw`, la première : 182Q = 172px vers la droite, 5vw = 20px vers le bas, et un étalement de −5vw = −20px. La copie est 40px plus petite dans chaque sens : 100 × 160. Elle va de (100 ; 90) à (200 ; 250).

J'ai rendu chaque ombre seule. Elles couvrent exactement ces rectangles : x de 100 à 200, de 100 à 240 et de 160,3 à 300,3.

### 5. Le 7

Le bloc jaune couvre le bas et la gauche du rectangle bleu marine. Le bleu marine qui reste visible est une bande de 140 × 40 de (100 ; 50) à (240 ; 90), et une colonne de 40 × 160 de (200 ; 90) à (240 ; 250) : le 7. À sa droite, le jaune de la dernière ombre se voit de x = 240 à 300.

Une seule boîte règle donc toutes les tailles. Le rectangle bleu marine et le jaune de droite sont le body lui-même, 140 × 200. Le bloc jaune, c'est le body moins 20px de chaque côté.

Une ombre box-shadow n'est jamais peinte sous sa propre boîte. Ici, le body est loin à gauche, de x = −92 à 48, et chaque copie est décalée de plus de 140px vers la droite. Rien du dessin n'est sous le body.

## Notes de golf

- Une balise, pas de `<style>` : les couleurs sont des attributs et le CSS est dans un `style` sans guillemets, avec `+` à la place des espaces.
- `88%` et `352` font tous deux 3 caractères, mais `%` termine la valeur : `88%50` se passe de séparateur. Avec `352`, la marge devient `50+352+50-92`, et le code fait 104 caractères. Le rendu est le même.
- `-92` se passe aussi de séparateur : le signe moins commence une nouvelle valeur.
- `text=DCD28` colore deux ombres. Le cinquième chiffre est omis : l'analyseur ajoute un 0, ce qui donne #dcd280 au lieu de #dcd281.
- Les unités sont choisies pour leur longueur : `182q` fait 171,97px en 4 caractères, `2in` fait 192px en 3, `267q` fait 252,28px en 4. En px, les décalages s'écriraient `172px` et `252px`, un caractère de plus chacun.
- `5vw` reste nécessaire pour 20px. La règle du mode quirks pour les nombres sans unité ne couvre pas `box-shadow` : avec `172+20+0-20`, `192+0` et `252+0`, les ombres sont ignorées.
- L'étalement `-5vw` tire le troisième rectangle de la même boîte, sans second élément.

## Si vous l'essayez chez vous

Dans mon Chrome, le bord droit du carré tombe à x = 300,28, et le bloc jaune s'arrête à x = 199,97. Les pixels de ces deux colonnes sont un peu fondus (344 pixels). Le site donne 100 % au code.

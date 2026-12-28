---
title: "La barre est l'intérieur d'un disque : une lettre i en 89 caractères"
ref: 2024-11-15
permalink: /fr/2024/11/15/la-barre-est-l-interieur-d-un-disque/
description: "Comment un seul dégradé radial, lu avec deux zooms, dessine le point et la barre de la cible CSS Battle du 15 novembre 2024."
target: /assets/targets/2024-11-15.png
target_url: https://cssbattle.dev/play/9PkePO0aJG6P67SHuLYz
colors: ["#ea9a52", "#a82973"]
player: eguiluz
chars: 89
score: 771.26
match: 100
code: |
  <style>*{background:radial-gradient(1Q,#a82973 7vw,#ea9a52)0-26vw;*{margin:21 43%9;zoom:6
---

La cible du 15 novembre montre une lettre i violette sur un fond orange : un disque au-dessus d'un rectangle vertical de la même largeur. David Eguiluz donne le même dégradé, un disque violet sur de l'orange, à html et à body. Sur html, le disque est le point du i. Sur body, il est six fois plus grand, bien trop grand pour sa boîte. body n'en montre que l'intérieur, et cela fait une barre toute violette.

Les **Couleurs pédagogiques** distinguent le disque de html de celui de body, et la **Vue large** montre html qui descend sous le canevas.

{% include animations/2024-11-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                     /* html et body */
  background:
    radial-gradient(
      1Q,               /* un cercle */
      #a82973 7vw,      /* violet jusqu'à 28px, ou 168 sur body */
      #ea9a52           /* orange au-delà */
    )
    0 -26vw;            /* 104px plus haut, ou 624 sur body */
  * {                   /* body seulement */
    margin: 21 43% 9;   /* 126px, 172px, 54px */
    zoom: 6             /* chaque longueur × 6, pas les % */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second est imbriqué dedans, il ne vise donc que ce qui se trouve dans un autre élément : parmi les deux boîtes, c'est body.

`zoom:6` multiplie par 6 les longueurs de body. `21` devient 126px et `9` devient 54px. `43%` est une part de la largeur de html, et le zoom n'y touche pas : 172px de chaque côté.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et body remplit la hauteur qu'on lui laisse. Voici ce que je lis :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 372 | 400 × 372px |
| body | 172 à 228 | 126 à 246 | 56 × 120px |

body est déjà la barre de la cible. Il lui reste à être tout violet.

### 2. html est plus haut que le canevas

html fait 372px de haut, et le canevas seulement 300px. Cela vient des marges de body. J'ai lu la hauteur de html avec d'autres valeurs :

| marges de body à l'écran, haut et bas | html | body |
| --- | --- | --- |
| 0 et 0 | 300px | 0 à 300 |
| 126px et 126px | 300px | 126 à 174 |
| 126px et 54px | 372px | 126 à 246 |
| 126px et 0 | 426px | 126 à 300 |

Dans les trois dernières lignes, html fait 300px, plus la marge du haut, moins celle du bas. Ici : 300 + 126 − 54 = 372.

### 3. Le point

Le dégradé est centré dans html, donc à y = 186. `7vw` fait 28px : le disque fait 56px de large, exactement comme body.

`1Q` est un quart de millimètre, 0,945px. C'est le rayon du dégradé, mais le disque va bien plus loin. Il sert à deux choses :

- une seule longueur demande un cercle, et pas une ellipse ;
- l'orange n'a pas de position, il serait donc au bout du rayon, à 0,945px. Il ne peut pas être avant le violet, le navigateur le ramène donc à 28px. Le violet s'arrête là et l'orange y commence, sans fondu.

`-26vw` remonte l'image de 104px. Le centre du disque passe de y = 186 à y = 82.

L'image est aussi haute que html, 372px, elle s'arrête donc maintenant à y = 268. La copie suivante prend le relais, et son haut est tout orange. Avec `no-repeat` sur html seulement, les 32 dernières lignes du canevas sont blanches.

### 4. La barre

body a le même dégradé, mais le zoom s'y applique aussi. Le rayon du disque est de 6 × 28 = 168px. L'image a la taille de body, 56 × 120px, et ses angles sont à 66px de son centre. Ils sont loin à l'intérieur du disque : toute l'image est violette.

L'orange de body ne se voit jamais. Avec du rouge à sa place, sur body seulement, aucun pixel ne change.

### 5. Cinq copies plus bas

Le zoom multiplie aussi le décalage : 6 × 104 = 624px vers le haut. L'image de body ne fait que 120px de haut, elle sort donc complètement de la boîte. Ses copies prennent sa place :

| copie | y | ce que body en montre |
| --- | --- | --- |
| cinquième | 102 à 222 | 126 à 222 |
| sixième | 222 à 342 | 222 à 246 |

Pour le vérifier, j'ai réduit le disque de body à un rayon de 24px. Son centre est à y = 162, le milieu de la cinquième copie. Et avec `background-repeat:no-repeat` sur body, la barre disparaît.

Il y a un raccord à y = 222, en pleine barre. Les deux copies sont toutes violettes, il ne se voit donc pas.

### 6. Une marge, deux effets

La marge du bas place le bas de la barre. Elle change aussi la hauteur de html, elle déplace donc le point, de la moitié. Avec `8` à la place de `9`, la barre s'arrête 6px plus bas, et le disque descend de 3px.

La marge du haut fait pareil. Avec `20` à la place de `21`, la barre commence 6px plus haut, et le disque monte de 3px. `-26vw` va donc avec ces marges-là. Avec `-25vw`, le disque est 4px trop bas.

### 7. Sur la cible

| | x | y | taille |
| --- | --- | --- | --- |
| disque | 172 à 228 | 54 à 110 | 56 × 56px |
| barre | 172 à 228 | 126 à 246 | 56 × 120px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le zoom économise un second fond. Avec `margin:126 43%54;background:#a82973` sur body, la même image prend 103 caractères.
- Sans le zoom, et avec des marges de la même taille à l'écran, `126 43%54` (84 caractères), body a lui aussi un petit disque. Il tombe dans la barre, de y = 174 à y = 230, sur de l'orange, et 4 248 pixels changent.
- En retirant seulement `zoom:6` (82 caractères), body est bien plus haut, et son disque tombe exactement sur celui de html. Il ne reste qu'un disque, au mauvais endroit : 9 920 pixels changent.
- Le zoom doit être assez grand pour que le disque couvre les angles de l'image. Avec `margin:63 43%27;zoom:2` (90 caractères), son rayon est de 56px, et un vide orange coupe la barre en deux : 720 pixels changent. `margin:42 43%18;zoom:3` donne la même image en 90 caractères.
- Avec 6, les deux marges sont des nombres entiers courts. `margin:14 43%6;zoom:9` marche aussi : même image, même longueur.
- Le zoom n'est que sur body. Sur les deux boîtes (89 caractères aussi), tout le canevas est orange, et 9 192 pixels changent.
- Le `%` met les marges des côtés à l'abri du zoom, et il n'a pas besoin d'espace après lui. Sans lui, il faut diviser 172 par 6 : avec `21 28.7 9`, la même image prend 91 caractères.
- La troisième marge est nécessaire. Sans `9` (88 caractères), celle du bas fait 126px aussi : la barre ne fait que 48px de haut, le point monte de 36px, et 7 776 pixels changent.
- `7vw` prend un caractère de moins que `28px`, et `-26vw` un de moins que `-104px`. Chacun des deux donne la même image en 90 caractères.
- Sans `0-26vw` (83 caractères), le point est caché derrière la barre, et 2 472 pixels changent.
- `1Q` est plus court que `circle`, et l'orange se passe de position. Avec `circle` (93 caractères), le violet s'efface peu à peu jusqu'aux angles de l'image, et 110 805 pixels changent. Il faut un `0` après l'orange, et la même image prend alors 95 caractères.
- Sans taille, et avec le `0` après l'orange (88 caractères), le dégradé est une ellipse, aux proportions de html. Le disque ne fait que 52px de haut, et 176 pixels changent.
- `)0-26vw` se passe d'espace. Avec un espace après le `0`, la même image prend 90 caractères.
- Les règles sont imbriquées. Avec `}* *{` pour la seconde, la même image prend 91 caractères. Avec un `body{` imbriqué, elle en prend 92.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 93 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 99 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs varient donc un peu autour de celles du code. Pour comparer, je donne à chacun de ses pixels la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 38 pixels diffèrent alors, tous sur le bord du disque. Dans mon rendu, ce bord n'est pas lissé, et celui de la cible l'est. Sur la barre, aucun pixel ne diffère.

Cachez les barres de défilement : html est plus haut que la fenêtre, la page défile donc. Avec une barre visible de 15px, html est moins large, et la lettre se décale vers la gauche.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sont ignorées parce que `21` et `9` n'ont pas d'unité, et 8 030 pixels changent. Ajouter `px` ne suffit pas : body n'a plus de hauteur, il n'y a pas de barre, et 4 584 pixels changent. Avec `height:20px` sur body en plus, la barre revient. Mais html ne fait que 300px de haut, le point est donc 36px trop haut. En ajoutant `-17vw` à la place de `-26vw`, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

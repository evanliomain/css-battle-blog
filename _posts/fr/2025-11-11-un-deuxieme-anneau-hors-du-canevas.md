---
title: "Un deuxième anneau hors du canevas : un anneau entre deux barres en 138 caractères"
ref: 2025-11-11
permalink: /fr/2025/11/11/un-deuxieme-anneau-hors-du-canevas/
description: "Comment un dégradé qui se répète et une ombre, partagés par html et body, dessinent l'anneau et les deux barres de la cible CSS Battle du 11 novembre 2025."
target: /assets/targets/2025-11-11.png
target_url: https://cssbattle.dev/play/81oY2i4INFJNZIYBRkuT
colors: ["#050044", "#f3ead2", "#a4215d"]
player: selenit
chars: 138
score: 707.36
match: 100
code: |
  <style>*{background:radial-gradient(1q,#050044 53q,#F3EAD2 0 5lh,#050044)0-321q;margin:-54%50 90;box-shadow:0 5ch#A4215D;*{margin:0 20 160
---

La cible du 11 novembre montre un anneau crème sur un fond bleu nuit, entre deux barres rose prune. La barre du haut cache le sommet de l'anneau, et l'anneau touche juste la barre du bas, plus large. Ilya Streltsyn écrit un seul dégradé et une seule ombre, que html et body reçoivent tous les deux. L'anneau de html se voit sur le canevas. body a aussi un anneau, mais il est au-dessus du canevas, et il ne reste que le bleu autour pour cacher le sommet du premier.

La **Vue large** montre l'anneau de body, et les **Couleurs pédagogiques** permettent de distinguer ce qui vient de html et ce qui vient de body.

{% include animations/2025-11-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body aussi */
  background: radial-gradient(
    1q,                         /* un cercle minuscule : 0,94px */
    #050044 53q,                /* bleu jusqu'à 50,08px */
    #F3EAD2 0 5lh,              /* crème jusqu'à 90px dans mon Chrome */
    #050044                     /* bleu ensuite */
  ) 0 -321q;                    /* 303,31px plus haut, et ça se répète */
  margin: -54% 50 90;           /* html : 300 × 426px */
  box-shadow: 0 5ch #A4215D;    /* une barre de 40px sous chaque boîte */
  * {                           /* body */
    margin: 0 20 160            /* 260 × 266px */
```

## Comment ça marche

### 1. Deux boîtes qui commencent au-dessus du canevas

Il n'y a pas de doctype, la page est donc en mode quirks : une marge sans unité est lue en px, et html et body remplissent la hauteur disponible, moins leurs marges.

Le pourcentage d'une marge se calcule sur la largeur, même en haut. `-54%` fait -216px, sur 400px. html commence donc 216px au-dessus du canevas, et il fait 300 + 216 − 90 = 426px de haut.

Le deuxième `*` vise ce qui est dans html. head et style ne sont pas affichés, seul body compte. Il commence en haut de html, et il fait 426 − 160 = 266px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 50 à 350 | -216 à 210 | 300 × 426px |
| body | 70 à 330 | -216 à 50 | 260 × 266px |

### 2. Un anneau avec un dégradé

Le dégradé a trois couleurs : bleu jusqu'à `53q`, crème de là jusqu'à `5lh`, puis bleu. `q` est un quart de millimètre, `53q` fait donc 50,08px. `5lh` fait cinq fois la hauteur de ligne, 90px dans mon Chrome. Le `0` devant `5lh` est plus petit que `53q` : le crème commence donc juste à `53q`, avec un bord net.

Le dernier bleu n'a pas de position. Il prend celle par défaut, 100 %, c'est-à-dire le rayon du dégradé. `1q` donne un rayon de 0,94px. C'est moins que 90px, le bleu commence donc juste à 90px, avec un bord net lui aussi.

### 3. La copie qui arrive dans le canevas

Le fond de html va sur tout le canevas, mais sa taille et sa place viennent toujours de la boîte de html. Une tuile fait 300 × 426px, et son centre est en (200 ; -3).

`-321q` la monte de 303,31px, encore plus loin du canevas. Mais un fond se répète. La tuile suivante est 426px plus bas, et son centre est à −3 − 303,31 + 426 = 119,69px. C'est l'anneau que je vois. Aucune autre copie n'atteint le canevas.

### 4. La barre du bas

`0 5ch` est une ombre décalée de 40px vers le bas (`5ch` fait cinq fois la largeur d'un 0), sans flou. Une ombre n'est jamais peinte sous sa propre boîte : seul ce qui dépasse se voit. Pour html, c'est une barre de 300 × 40px, de y = 210 à y = 250.

L'anneau s'arrête juste au-dessus : 119,69 + 90 = 209,69px. La barre touche l'anneau et ne cache rien.

### 5. body cache le sommet de l'anneau

body a le même dégradé et le même `-321q`, mais sa tuile est plus petite, 260 × 266px. Ses anneaux sont espacés de 266px. L'un a son centre à y = -120,31 : il va de y = -210 à y = -30, entièrement au-dessus du canevas. Le suivant commencerait à y = 55,69, et body s'arrête à y = 50.

Ce qui reste de body sur le canevas, de y = 0 à y = 50, est tout bleu. L'anneau de html commence à y = 29,69 : body en couvre le sommet. Avec `background:none` sur body, 1 658 pixels changent, tous entre y = 29 et y = 50.

L'ombre de body fait la barre du haut, de y = 50 à y = 90. Elle cache l'anneau sur 40px de plus.

Sur la cible, je mesure :

| | x | y | dessiné par |
| --- | --- | --- | --- |
| barre du haut | 70 à 330 | 50 à 90 | ombre de body |
| anneau, partie visible | 110 à 290 | 90 à 210 | fond de html |
| barre du bas | 50 à 350 | 210 à 250 | ombre de html |

Le centre de l'anneau est en (200 ; 120). Son trou a un rayon de 50px, et son bord extérieur un rayon de 90px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé et l'ombre sont écrits une fois et servent deux fois. Avec l'ombre dans la règle intérieure seulement (138 caractères aussi), html perd sa barre, et 12 000 pixels changent.
- `1q` donne sa place à la dernière couleur. Avec `circle`, le dernier bleu a besoin d'un `0`, et la même image prend 144 caractères. Sans aucune taille (135 caractères), le dégradé devient une ellipse, le dernier bleu part très loin, et 81 626 pixels changent.
- La position doit convenir à deux tuiles. `0 130q` (138 caractères aussi) met l'anneau de html à y = 119,83, presque au même endroit. Mais un anneau de body arrive à y = 39,83, et 4 564 pixels changent.
- La hauteur de html éloigne les copies. Avec `margin:0 50 90` et `0 16q` (135 caractères), l'anneau de html est à peu près au même endroit, mais html ne fait que 210px de haut et body 50px. Des morceaux d'autres anneaux se voient en haut et en bas : 10 534 pixels changent.
- Le 160 de body est nécessaire. Avec `margin:0 20` (134 caractères), body est aussi haut que html, la barre du haut disparaît, l'anneau se voit en entier, et 12 058 pixels changent.
- `-54%50` se passe d'espace après le `%`. Avec `-216 50`, la même image prend 139 caractères.
- Un signe moins peut suivre un nombre directement, comme dans `0-321q`, et un `#` peut suivre une unité, comme dans `5ch#A4215D`. Avec un espace à ces deux endroits, un après le `%` et un avant le `0` de `0-321q`, la même image prend 142 caractères.
- `5lh` prend un caractère de moins que `90px`, et `5ch` un de moins que `40px`. Chacune de ces deux valeurs donne la même image en 139 caractères. `50px` à la place de `53q` prend aussi 139 caractères, et 24 pixels changent.
- Le `0` devant `5lh` évite d'écrire `53q` une deuxième fois. Avec `53q` à cet endroit, la même image prend 140 caractères.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 140 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 146 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 148 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 426 pixels diffèrent de la cible. Ils sont tous sur les deux bords de l'anneau, à moins de 1px de la courbe. Les barres sont identiques. Avec `50px`, `90px`, `303px` et `40px` à la place de `53q`, `5lh`, `321q` et `5ch`, 300 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 40 990 pixels changent. Ajouter `px` ne suffit pas : body n'a plus de hauteur, html ne fait que 160px de haut, et 48 176 pixels changent. Avec en plus `height:426px` sur html et `height:266px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

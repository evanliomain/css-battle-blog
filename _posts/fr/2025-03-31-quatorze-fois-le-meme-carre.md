---
title: "Quatorze fois le même carré : cinq pièces orange en 147 caractères"
ref: 2025-03-31
permalink: /fr/2025/03/31/quatorze-fois-le-meme-carre/
description: "Comment html et body, au même endroit, dessinent les cinq pièces de la cible CSS Battle du 31 mars 2025 avec une seule liste de sept ombres et scale:-1."
target: /assets/targets/2025-03-31.png
target_url: https://cssbattle.dev/play/nkcT6TW01L46qKmGOZ8r
colors: ["#436f9b", "#e38f66"]
player: ludvig
chars: 147
score: 698.53
match: 100
code: |
  <STYLE>*{margin:135 185;background:#436F9B;color:E38F66;box-shadow:inset 0 5ch,0-26q,0-79q,30px -79q,63q -79q,74q -79q,74q -26q;*{margin:0;scale:-1
---

La cible du 31 mars montre cinq pièces orange sur un fond bleu acier : une barre verticale au centre, une barre horizontale et un petit carré en haut à droite, et les deux mêmes pièces en bas à gauche. Après un demi-tour, l'image est la même. Ludvig part d'une boîte de 30 × 30px et lui donne sept ombres, donc sept carrés orange. body reçoit la même liste, et `scale:-1` la retourne.

Les **Couleurs pédagogiques** montrent quels carrés viennent de html et lesquels viennent de body.

{% include animations/2025-03-31.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {                      /* html, et body aussi */
  margin: 135 185;       /* html : 30 × 30px, au centre */
  background: #436F9B;   /* le canevas */
  color: E38F66;         /* la couleur des ombres */
  box-shadow:
    inset 0 5ch,         /* remplit la boîte */
    0 -26q,              /* haut de la barre verticale */
    0 -79q,              /* barre horizontale, 1er carré */
    30px -79q,           /* 2e carré */
    63q -79q,            /* 3e carré */
    74q -79q,            /* 4e carré */
    74q -26q;            /* petit carré à droite */
  * {                    /* body */
    margin: 0;           /* la même boîte que html */
    scale: -1            /* un demi-tour, avec ses ombres */
```

## Comment ça marche

### 1. Deux boîtes au même endroit

Le premier `*` vise tous les éléments : html, head, body et la balise `<STYLE>`. Le `*` imbriqué vise seulement ce qui se trouve dans un autre élément, donc pas html. head et `<STYLE>` ne sont pas affichés. Il reste deux boîtes, html et body.

185px de chaque côté de html laissent 400 − 2 × 185 = 30px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 135 = 30px.

body reçoit `margin:0`. En mode quirks, il remplit html lui aussi, c'est donc le même carré : de x = 185 à 215, et de y = 135 à 165. Son centre est celui du canevas, (200 ; 150).

### 2. Une ombre intérieure peint la boîte

La boîte doit être orange, mais son fond est bleu. `inset 0 5ch` est une ombre à l'intérieur de la boîte, décalée vers le bas de cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px, plus que les 30px de la boîte. L'ombre la couvre en entier.

Aucune ombre n'a de couleur. Elles prennent toutes celle du texte, `color:E38F66`.

### 3. Six autres carrés autour

Les six autres ombres n'ont ni flou ni étalement : chacune est une copie de la boîte, de 30 × 30px, déplacée. 1q fait un quart de millimètre, environ 0,945px.

| ombre | décalage | x | y | pièce |
| --- | --- | --- | --- | --- |
| `0-26q` | 0 ; -24,57px | 185 à 215 | 110,43 à 140,43 | barre verticale |
| `0-79q` | 0 ; -74,65px | 185 à 215 | 60,35 à 90,35 | barre horizontale |
| `30px -79q` | 30px ; -74,65px | 215 à 245 | 60,35 à 90,35 | barre horizontale |
| `63q -79q` | 59,53px ; -74,65px | 244,53 à 274,53 | 60,35 à 90,35 | barre horizontale |
| `74q -79q` | 69,92px ; -74,65px | 254,92 à 284,92 | 60,35 à 90,35 | barre horizontale |
| `74q -26q` | 69,92px ; -24,57px | 254,92 à 284,92 | 110,43 à 140,43 | petit carré |

Une ombre extérieure n'est pas peinte sous sa propre boîte. La première s'arrête à y = 135, là où la boîte commence, et l'ombre intérieure prend la suite dans la même couleur.

La barre horizontale fait 100px de long. Trois carrés de 30px ne suffisent pas, il y en a donc quatre, et les deux derniers se chevauchent sur presque 20px.

### 4. Un demi-tour pour body

`scale:-1` retourne body dans les deux sens, de gauche à droite et de haut en bas. Cela revient à un demi-tour autour de son centre. La boîte retombe sur elle-même, mais ses ombres changent de côté : ce qui était au-dessus passe en dessous, et ce qui était à droite passe à gauche.

body dessine donc le bas de la barre verticale, le petit carré de gauche et la barre horizontale du bas. La barre verticale est maintenant complète, de y = 110,43 à y = 189,57.

### 5. Ce qui est au-dessus

Le fond de html va à tout le canevas. body est peint par-dessus html, et sa boîte couvre celle de html. L'orange du centre est celui de body : sans son ombre intérieure, son fond bleu apparaît, et 900 pixels changent, les 30 × 30px de la boîte.

Quatorze carrés sont peints, sept par boîte, et treize sont visibles.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barre du haut | 185 à 285 | 60 à 90 | 100 × 30px |
| carré de droite | 255 à 285 | 110 à 140 | 30 × 30px |
| barre verticale | 185 à 215 | 110 à 190 | 30 × 80px |
| carré de gauche | 115 à 145 | 160 à 190 | 30 × 30px |
| barre du bas | 115 à 215 | 210 à 240 | 100 × 30px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La liste d'ombres est écrite une fois et sert deux fois. Sans `scale:-1` (138 caractères), body reste sur html, la moitié en bas à gauche manque, et 5 190 pixels changent.
- `scale:-1` est plus court que `rotate:.5turn`, qui donne la même image en 152 caractères.
- `inset 0 5ch` évite d'écrire une deuxième fois la couleur. Sans cette ombre, et avec `background:#E38F66` sur body, la même image prend 154 caractères.
- `5ch` doit seulement être au moins aussi long que la boîte. Avec `30px`, la même image prend 148 caractères.
- `color:E38F66` n'a pas de `#` : le mode quirks l'accepte pour `color`. Avec le `#`, la même image prend 148 caractères.
- Le `#` du fond doit rester. Le mode quirks n'accepte pas `background:436F9B` : le canevas devient blanc. `background-color:436F9B` fonctionne, mais la même image prend 152 caractères.
- Les décalages en `q` ne tombent pas sur des pixels entiers, mais ils sont courts. Avec `25px`, `75px`, `60px` et `70px` à la place, le code prend 156 caractères, et son rendu est identique à la cible.
- Le troisième carré ferme la barre horizontale. Sans `63q -79q` (138 caractères), un trou de presque 10px s'ouvre dans chaque barre horizontale, et 762 pixels changent.
- `0-26q` et `0-79q` n'ont pas besoin d'espace avant le signe moins. Avec un espace, la même image prend 149 caractères. Dans `30px -79q`, l'espace doit rester : sans lui (146 caractères), toute la liste est invalide et il ne reste rien d'orange.
- `margin:0` remet body sur html. Sans cette déclaration (138 caractères), body a les marges de html, html fait 15 × 135px, body fait 0 × 0px, et 13 299 pixels changent.
- La règle de body est imbriquée. Avec `}*>*{` à la place de `;*{`, la même image prend 149 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 151 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 157 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 816 pixels diffèrent de la cible. Ils viennent des décalages en `q` : avec des pixels entiers, aucun ne diffère. Les bords des pièces sont à moins d'un demi-pixel de ceux de la cible :

- les barres horizontales sont 0,35px trop près du centre ;
- les petits carrés et les bouts de la barre verticale sont 0,43px trop près du centre, en hauteur ;
- sur les côtés extérieurs, les barres horizontales et les petits carrés sont 0,08px trop près du centre.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et il ne reste rien d'orange. Ajouter `px` et le `#` ne suffit pas : html et body font alors 0px de haut, et leurs ombres aussi. Le juge de CSS Battle donne 100 % au code officiel.

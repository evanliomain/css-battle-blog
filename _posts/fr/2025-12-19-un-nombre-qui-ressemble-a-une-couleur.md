---
title: "Un nombre qui ressemble à une couleur : deux équerres emboîtées en 149 caractères"
ref: 2025-12-19
permalink: /fr/2025/12/19/un-nombre-qui-ressemble-a-une-couleur/
description: "Comment trois ombres partagées par html et body, et une couleur à un niveau du fond, dessinent la cible CSS Battle du 19 décembre 2025."
target: /assets/targets/2025-12-19.png
target_url: https://cssbattle.dev/play/PGbERCTxzKMLkBImphKz
colors: ["#7e6293", "#7f6293", "#e8ba79"]
player: h_blierzt
chars: 149
score: 696.67
match: 100
code: |
   <stylE>*{margin:35;color:7F6293;box-shadow:-5vw 5vw 0 5ch inset#E8BA79,37q -217q 0 5vh,323q -37q 0 5vh;*{background:#7E6293;margin:90 90 0 0;font:0'
---

La cible du 19 décembre montre de fines barres beiges sur un fond violet : un grand cadre dont les barres de gauche et du bas dépassent, une équerre plus petite à l'intérieur, et un petit carré en haut à droite. H_Bliertz dessine tout avec une seule liste de trois ombres, partagée par html et body. La première fait les barres. Les deux autres ont presque la couleur du fond, et cachent ce qui est en trop.

Les **Couleurs pédagogiques** montrent ces deux ombres, et la **Vue large** montre jusqu'où elles vont.

{% include animations/2025-12-19.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<stylE>                       /* un vrai espace insécable : 1 caractère */
* {                                 /* html et body */
  margin: 35;                       /* html : 330 × 230px */
  color: 7F6293;                    /* la couleur des deux dernières ombres */
  box-shadow:
    -5vw 5vw 0 5ch inset#E8BA79,    /* les barres beiges */
    37q -217q 0 5vh,                /* cache le haut */
    323q -37q 0 5vh;                /* cache la droite */
  * {                               /* body */
    background: #7E6293;            /* le canevas */
    margin: 90 90 0 0;              /* body : 240 × 140px */
    font: 0'                        /* 5ch vaut 0 dans body */
```

## Comment ça marche

### 1. Deux boîtes

Il n'y a pas de doctype, la page est donc en mode quirks : une marge sans unité est lue en px.

Le premier `*` vise html et body. La balise style n'est pas affichée, et head non plus. Le `*` imbriqué demande un parent : de ces deux boîtes, il ne vise que body, et sa marge remplace celle de 35.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 35 à 365 | 35 à 265 | 330 × 230px |
| body | 35 à 275 | 125 à 265 | 240 × 140px |

Aucune hauteur n'est écrite. En mode quirks, html et body remplissent la hauteur disponible, moins leurs marges : 300 − 70 = 230px, puis 230 − 90 = 140px.

### 2. À quoi sert l'espace insécable

Pour l'analyseur HTML, un espace insécable n'est pas un blanc. Il ouvre body et y reste comme du texte, et `<stylE>` arrive aussi dans body (HTML ignore la casse des noms de balises).

Sans lui, body est vide. Dans mon Chrome, html fait alors 320px de haut au lieu de 230px : 90px de plus, autant que la marge du haut de body. Sa barre du bas sort du canevas.

Le texte a une taille de 0 : il ne prend pas de place et ne se voit pas.

### 3. Un cadre décalé dans html

`inset` peint l'ombre à l'intérieur de la boîte, autour d'un trou. L'étalement de `5ch` donne l'épaisseur : html a la taille de police par défaut, 16px, et `5ch` y vaut 40px.

Ensuite, le décalage déplace le trou de -20px et 20px, car `5vw` vaut 20px. Le cadre n'est plus régulier :

- à gauche et en bas, 40 − 20 = 20px ;
- en haut et à droite, 40 + 20 = 60px.

### 4. La même ombre dans body

`font:0'` met la police de body à 0. `ch` dépend de la police, donc `5ch` y vaut 0. Il ne reste que le décalage : une barre de 20px en haut, une barre de 20px à droite, et rien sur les deux autres côtés. C'est la petite équerre.

html n'a pas de fond, celui de body va donc à tout le canevas et n'est pas peint dans la boîte de body. C'est important : les barres de gauche et du bas de html passent dans cette boîte. Si je donne à html son propre fond, body peint le sien par-dessus ces barres, et 6 400 pixels changent.

### 5. Deux ombres qui cachent

Le cadre de html fait 60px d'épaisseur en haut et à droite, mais la cible n'a que des barres de 20px. Les deux dernières ombres de body couvrent le reste. Elles ont la taille de body, plus `5vh`, soit 15px, de chaque côté : 270 × 170px.

| | décalage | x | y |
| --- | --- | --- | --- |
| deuxième ombre | 34,96px ; −205,04px | 54,96 à 324,96 | −95,04 à 74,96 |
| troisième ombre | 305,20px ; −34,96px | 325,20 à 595,20 | 75,04 à 245,04 |

body est peint après html, ses ombres passent donc sur le cadre de html. La deuxième commence à 20px du bord gauche, ce qui laisse la barre verticale, et s'arrête 20px au-dessus du trou. La troisième laisse 20px à droite du trou. Les deux se touchent presque par un angle, près de (325 ; 75). Entre elles, un carré de 40 × 40px reste visible : c'est aussi un morceau du cadre.

html a les deux mêmes ombres, de 360 × 260px chacune. Mais une ombre extérieure n'est pas peinte sous sa propre boîte : elles ne cachent rien du cadre. Elles ne tombent que sur le fond.

### 6. Un nombre ou une couleur

Les deux dernières ombres n'ont pas de couleur, elles prennent donc celle du texte. Il faudrait celle du fond, `#7E6293`. En mode quirks, `color` accepte une couleur hexadécimale sans son `#`. Mais `7E6293` se lit aussi comme un nombre en notation scientifique : 7 × 10 puissance 6293. Mon Chrome le refuse comme couleur, et les deux ombres deviennent noires.

`7F6293` ne se lit pas comme un tel nombre. C'est une couleur, à un niveau de rouge du fond.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barre de gauche | 35 à 55 | 35 à 265 | 20 × 230px |
| barre du haut | 35 à 325 | 75 à 95 | 290 × 20px |
| barre de droite | 305 à 325 | 75 à 265 | 20 × 190px |
| barre du bas | 35 à 365 | 245 à 265 | 330 × 20px |
| carré | 325 à 365 | 35 à 75 | 40 × 40px |
| petite équerre, haut | 35 à 275 | 125 à 145 | 240 × 20px |
| petite équerre, droite | 255 à 275 | 125 à 265 | 20 × 140px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change par rapport à mon rendu du code officiel.

- `7F6293` économise le `#`. Avec `#7F6293`, la même image prend 150 caractères. Avec `7E6293` (149 caractères), les ombres sont noires, et 37 175 pixels changent.
- Les deux ombres partagent la couleur du texte. Avec `#7E6293` écrit dans chacune, et sans `color`, le code prend 150 caractères.
- Le fond garde son `#` : le raccourci `background` n'accepte pas une couleur sans lui. Avec `7F6293` à cet endroit (148 caractères), le fond est blanc, et 55 775 pixels changent.
- `5ch` vaut 40px sur html et 0 dans body. Avec `40px` (150 caractères), body a aussi un cadre épais, et 10 400 pixels changent.
- `font:0'` ouvre une chaîne que la fin du fichier referme : un nom de police vide suffit. `font:0` seul (148 caractères) n'est pas valide, et les mêmes 10 400 pixels changent. Avec `font:0 a`, la même image prend 150 caractères, et avec `font-size:0`, 153.
- L'espace insécable coûte un caractère. Sans lui (148 caractères), 9 360 pixels changent. Un espace simple (149 caractères) est ignoré par l'analyseur, et les mêmes 9 360 pixels changent. Une lettre `a` (149 caractères) donne la même image : à la taille 0, elle ne se voit pas.
- `5vw` fait un caractère de moins que `20px`. Avec `-20px 20px`, la même image prend 151 caractères. Avec `15px` à la place des deux `5vh`, elle en prend aussi 151.
- `q` est un quart de millimètre, soit 0,945px. Avec `35px -205px` et `305px -35px`, le code prend 153 caractères. Les bords tombent alors sur des pixels entiers, et 703 pixels changent, de 24 niveaux au plus.
- La marge de body a besoin de ses quatre valeurs. Avec `90 90 0` (147 caractères), la marge de gauche fait aussi 90px, body ne fait plus que 150px de large, et 11 915 pixels changent.
- Les règles sont imbriquées. Avec `}*>*{` à la place de `;*{`, la même image prend 151 caractères.
- Pas d'espace avant le `#` de la première ombre. Avec un espace, la même image prend 150 caractères.
- Rien n'est refermé à la fin. Avec `'}}</style>` en plus, la même image prend 160 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 37 105 pixels diffèrent de la cible. 36 507 d'entre eux sont à un seul niveau près : les deux ombres sont en `#7f6293`, et la cible n'a qu'un violet, `#7e6293`. Les 598 autres sont sur les bords des ombres, qui ne tombent pas sur des pixels entiers, et le plus grand écart est de 25 niveaux sur 255. Avec `#7E6293` comme couleur de texte et les ombres en `px`, plus aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur du texte sont ignorées, et 65 105 pixels changent. Avec les `px` et le `#` en plus, 53 660 pixels changent encore : body fait 0px de haut. Avec aussi `height:230px` sur html et `height:140px` sur body, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

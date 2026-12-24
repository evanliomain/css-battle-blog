---
title: "body est html à l'envers : une barre, deux colonnes et quatre carrés en 147 caractères"
ref: 2025-11-12
permalink: /fr/2025/11/12/body-est-html-a-l-envers/
description: "Comment deux carrés invisibles aux quatre mêmes ombres, dont un retourné par scale:-1, dessinent la cible CSS Battle du 12 novembre 2025."
target: /assets/targets/2025-11-12.png
target_url: https://cssbattle.dev/play/fBpKM6PKNpl0aUjyeWK3
colors: ["#bde4c1", "#9f6766"]
player: ludvig
chars: 147
score: 698.53
match: 100
code: |
   <STYLE>*{margin:4%102 46%198;background:#BDE4C1;color:9F6766;box-shadow:5ch 0,0 72q,32mm -37q 0-37q,32mm 37q 0-37q;*{margin:168 96-168-96;scale:-1
---

La cible du 12 novembre montre des blocs brun rosé sur un fond vert pâle : une barre horizontale au centre, une colonne et deux petits carrés en haut à droite, et les mêmes en bas à gauche. Après un demi-tour, l'image est la même. Ludvig se sert de html et de body comme de deux carrés invisibles. Les deux ont les quatre mêmes ombres, et `scale:-1` met body à l'envers.

Le code commence par un caractère qu'on ne voit pas : un espace insécable (U+00A0). Il compte dans les 147 caractères, et l'étape 7 montre à quoi il sert. Activez **Couleurs pédagogiques** pour voir quelles ombres viennent de html et lesquelles viennent de body.

{% include animations/2025-11-12.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;<STYLE>                 /* un vrai espace insécable : 1 caractère */
* {                           /* html, et body aussi */
  margin: 4% 102 46% 198;     /* html : 100 × 100px */
  background: #BDE4C1;        /* le canevas */
  color: 9F6766;              /* la couleur des ombres */
  box-shadow:
    5ch 0,                    /* la colonne */
    0 72q,                    /* la moitié de la barre */
    32mm -37q 0 -37q,         /* un petit carré, en haut */
    32mm 37q 0 -37q;          /* un petit carré, en bas */
  * {                         /* body */
    margin: 168 96 -168 -96;  /* 100 × 100px aussi, en bas à gauche */
    scale: -1                 /* un demi-tour, avec ses ombres */
```

## Comment ça marche

### 1. Deux carrés de 100px

Il n'y a pas de doctype, la page est donc en mode quirks : une marge sans unité est lue en px, et html remplit la hauteur de la fenêtre, moins ses marges.

Les pourcentages d'une marge se calculent sur la largeur, même en haut et en bas. `4%` fait 16px et `46%` fait 184px, sur 400px. html fait donc 400 − 198 − 102 = 100px de large et 300 − 16 − 184 = 100px de haut.

Son fond va sur tout le canevas. Le carré lui-même ne se voit pas.

### 2. Une colonne et la moitié de la barre

Les ombres n'ont pas de couleur, elles prennent donc celle du texte, `9F6766`. En mode quirks, `color` accepte une couleur hexadécimale sans son `#`. Il n'y a pas de flou.

- `5ch 0` : `5ch` est cinq fois la largeur d'un 0, soit 40px dans mon Chrome. L'ombre est une copie de html, 40px plus à droite.
- `0 72q` : `q` est un quart de millimètre, `72q` fait donc 68,03px. Cette copie est 68,03px plus bas.

Une ombre n'est jamais peinte sous sa propre boîte. Seul ce qui dépasse se voit : une colonne de 40 × 100px à droite, et une bande de 100 × 68px en dessous.

### 3. Deux petits carrés

Les deux dernières ombres ont une quatrième valeur, l'étalement. `-37q` retire 34,96px de chaque côté, et il reste 100 − 2 × 34,96 = 30,08px.

`32mm` fait 120,94px, vers la droite. Ensuite, `-37q` monte une ombre de 34,96px, et `37q` descend l'autre de 34,96px. C'est la même longueur que l'étalement. Le carré du haut s'aligne donc sur le haut de html, et l'autre sur le bas.

### 4. La même boîte pour body

Le second `*` est dans le premier : il vise ce qui est à l'intérieur de html, donc body. Il vise aussi head et style, mais ils ne sont pas affichés.

body garde le fond, la couleur et les ombres. Il reçoit de nouvelles marges et `scale:-1`. Les marges vont par paires : 96 et -96 sur les côtés, 168 et -168 en haut et en bas. La somme de chaque paire est 0, body garde donc la taille de html, 100 × 100px. Il se déplace seulement, de 96px vers la gauche et de 168px vers le bas :

| | x | y |
| --- | --- | --- |
| html | 198 à 298 | 16 à 116 |
| body | 102 à 202 | 184 à 284 |

### 5. Un demi-tour

`scale:-1` retourne body de gauche à droite et de haut en bas. C'est un demi-tour autour de son centre, (152 ; 234). Le carré reste au même endroit, mais ses ombres changent de côté : la droite devient la gauche, et le bas devient le haut.

html n'est pas retourné. `scale` n'est que dans la règle intérieure, body est donc retourné une seule fois.

Sur la cible, je mesure :

| | x | y | taille | dessiné par |
| --- | --- | --- | --- | --- |
| colonne, en haut à droite | 298 à 338 | 16 à 116 | 40 × 100px | html |
| carrés, en haut à droite | 354 à 384 | 16 à 46, 86 à 116 | 30 × 30px chacun | html |
| barre, partie droite | 198 à 298 | 116 à 184 | 100 × 68px | html |
| barre, partie gauche | 102 à 202 | 116 à 184 | 100 × 68px | body |
| colonne, en bas à gauche | 62 à 102 | 184 à 284 | 40 × 100px | body |
| carrés, en bas à gauche | 16 à 46 | 184 à 214, 254 à 284 | 30 × 30px chacun | body |

Les deux parties de la barre se chevauchent sur 4px, de x = 198 à x = 202. Elles ont la même couleur, je vois donc une seule barre de 196 × 68px.

Le carré de body a aussi un fond, de la couleur du canevas. Il ne couvre aucune partie des formes.

### 6. Le caractère invisible

Pour l'analyseur HTML, un espace insécable n'est pas un blanc. Il ouvre body, et la balise style se retrouve elle aussi dans body. L'espace crée une ligne de texte, de 18px de haut dans mon Chrome, où il n'y a rien à voir.

Sans lui, la balise style va dans head et body est vide. body garde sa place et sa taille, mais html passe à 268px de haut dans mon Chrome. C'est 168px de trop, la marge du haut de body. Avec une marge du haut de 100, je mesure 100px de trop.

Toutes les ombres de html s'étirent avec lui. La colonne descend jusqu'à y = 284, et les deux petits carrés deviennent deux bandes qui se chevauchent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change par rapport à mon rendu du code officiel.

- L'espace insécable coûte un caractère. Sans lui (146 caractères), 21 452 pixels changent. Un espace simple (147 caractères) est ignoré par l'analyseur, et les mêmes 21 452 pixels changent. Une lettre `a` (147 caractères) crée aussi une ligne, mais elle se voit : 49 pixels changent.
- `scale:-1` évite une seconde liste d'ombres. Avec `box-shadow:-5ch 0,0-72q,-32mm 37q 0-37q,-32mm -37q 0-37q` à sa place, le code prend 195 caractères, et 278 pixels changent d'un seul niveau sur 255.
- `scale:-1` est plus court que `rotate:180deg`, qui donne la même image en 152 caractères.
- Il doit être dans la règle intérieure. Dans l'autre (147 caractères aussi), html est retourné et body l'est deux fois : 34 384 pixels changent.
- Les ombres partagent la couleur du texte. Avec `#9F6766` écrit dans chacune, et sans `color`, la même image prend 162 caractères.
- `9F6766` économise le `#`. Avec lui, la même image prend 148 caractères. Le fond garde le sien : avec `BDE4C1` (146 caractères), la ligne `background` n'est pas valide, le canevas est blanc, et 95 192 pixels changent.
- `4%102 46%198` n'a pas besoin d'espace après le `%`. Avec `16 102 184 198`, la même image prend 149 caractères.
- Un signe moins peut suivre directement un nombre, comme dans `96-168-96` et `0-37q`. Avec les espaces écrits à ces endroits et après chaque `%`, la même image prend 153 caractères.
- L'espace dans `32mm -37q` est nécessaire. Sans lui (146 caractères), `mm-37q` se lit comme une seule unité, toute la liste est invalide, et toutes les formes disparaissent : 25 368 pixels changent.
- `q` et `mm` sont plus courts que `px` ici. Avec `68px`, `121px` et `35px`, et `40px` à la place de `5ch`, le code prend 155 caractères. Les bords tombent alors sur des pixels entiers, et 560 pixels changent.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 149 caractères.
- Rien n'est refermé à la fin. Avec `}}</style>` en plus, la même image prend 157 caractères.

## Si vous l'essayez chez vous

Copiez aussi le premier caractère. S'il se perd, ou si un espace simple le remplace, html fait 268px de haut.

Dans mon Chrome (version 159 au moment d'écrire), 560 pixels diffèrent de la cible, de 12 niveaux sur 255 au plus. Ils sont tous sur les bords des formes, car `72q`, `32mm` et `37q` ne tombent pas sur des pixels entiers. Avec les valeurs en px ci-dessus, plus aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur sont ignorées, et 37 554 pixels changent. Avec les `px` et le `#` en plus, 24 028 pixels changent encore : html et body ne remplissent plus la hauteur, et ne font que 18px de haut. Avec aussi `height:100px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

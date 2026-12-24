---
title: "Trois coins sur quatre dans une variable : un grand 5 en 190 caractères"
ref: 2025-07-10
permalink: /fr/2025/07/10/trois-coins-sur-quatre-dans-une-variable/
description: "Comment deux boîtes à bordure, un border-radius avec une valeur de repli et une ombre verte dessinent le grand 5 blanc de la cible CSS Battle du 10 juillet 2025."
target: /assets/targets/2025-07-10.png
target_url: https://cssbattle.dev/play/lE3H9aNN7mjyxaUAm7Ij
colors: ["#ffffff", "#7aa70a"]
player: ludvig
chars: 190
score: 665.4
match: 100
code: |
  <STYLE>*{margin:30%115 40;border:5ch solid#FFF;*{background:#7AA70A;margin:-120-40 60;border-width:40 0 0 40;--r:5ch 5ch 32q;box-shadow:-1in 60px#7AA70A}border-radius:5ch var(--r,74q 74q 5ch
---

La cible du 10 juillet montre un grand 5 blanc sur un fond vert olive. Le trait fait 40px d'épaisseur, et les angles extérieurs sont arrondis. Ludvig le dessine avec deux boîtes seulement : body fait le haut du 5, html fait le bas. La même déclaration `border-radius` donne des coins différents à chaque boîte, grâce à une variable avec une valeur de repli. Une ombre verte efface ensuite le côté qu'un 5 n'a pas.

Les **Couleurs pédagogiques** permettent de distinguer html, body et l'ombre.

{% include animations/2025-07-10.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {                               /* html (et body, pour ce qu'il garde) */
  margin: 30% 115 40;             /* html : 170 × 140px */
  border: 5ch solid#FFF;          /* 40px dans mon Chrome */
  * {                             /* body */
    background: #7AA70A;          /* part sur le canevas */
    margin: -120 -40 60;          /* 170 × 120px, dépasse de html */
    border-width: 40 0 0 40;      /* en haut et à gauche seulement */
    --r: 5ch 5ch 32q;             /* trois des quatre coins de body */
    box-shadow: -1in 60px#7AA70A  /* cache une partie de html */
  }
  border-radius: 5ch var(--r, 74q 74q 5ch   /* html n'a pas de --r : repli */
```

## Comment ça marche

### 1. html est le bas du 5

Le premier `*` vise tous les éléments. Celui qui est imbriqué vise tout élément placé dans un autre : body, mais pas html. head et style ne sont pas affichés. Il reste donc deux boîtes.

Les marges de html sont `30%115 40`. Une marge en % est une part de la largeur, même en haut : 30 % de 400px font 120px. Sur les côtés, il reste 400 − 2 × 115 = 170px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 120 − 40 = 140px. Avec sa bordure de 40px, html est un cadre fermé. Sa bordure du haut est la barre du milieu du 5, et sa bordure du bas est la barre du bas.

### 2. body est le haut du 5

L'intérieur de html fait 90 × 60px. Les marges de body sont négatives sur trois côtés : il s'élargit de 40px de chaque côté, et il monte de 120px.

- largeur : 90 + 2 × 40 = 170px, comme html ;
- hauteur : 60 + 120 − 60 = 120px.

body reçoit aussi la bordure blanche, mais `border-width:40 0 0 40` ne garde que le haut et la gauche. Cette ligne vient après la bordure partagée, c'est donc elle qui gagne.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 115 à 285 | 120 à 260 | 170 × 140px |
| body | 115 à 285 | 40 à 160 | 170 × 120px |

Les deux boîtes se chevauchent entre y = 120 et y = 160, là où se trouve la barre du milieu.

### 3. Un seul arrondi, deux jeux de coins

Les deux boîtes lisent la même déclaration : `border-radius:5ch var(--r,74q 74q 5ch`. La première valeur, le coin en haut à gauche, est la même pour les deux. Les trois autres viennent de la variable.

body a un `--r`, il s'en sert donc. html n'en a pas : une variable descend vers les enfants, elle ne remonte jamais vers le parent. html prend donc ce qui suit la virgule.

| coin | html | body |
| --- | --- | --- |
| en haut à gauche | `5ch` = 40px | `5ch` = 40px |
| en haut à droite | `74q` = 69,92px | `5ch` = 40px |
| en bas à droite | `74q` = 69,92px | `5ch` = 40px |
| en bas à gauche | `5ch` = 40px | `32q` = 30,24px |

1q est un quart de millimètre, soit 0,945px.

- Le coin en haut à gauche de html ne se voit pas : il est sous la bordure gauche de body, ou sous l'ombre de body.
- Le coin en bas à droite de body n'a pas de bordure. Seule l'ombre, qui a les mêmes coins que body, le montre.

La courbe à l'intérieur du 5 est gratuite : l'arrondi intérieur est l'arrondi extérieur moins la bordure, 69,92 − 40 = 29,92px. Dans le coin en haut à gauche de body, 40 − 40 = 0, l'angle intérieur reste donc droit.

### 4. Le fond quitte body

Le vert est écrit sur body, pas sur html. Quand html n'a pas de fond, celui de body va à tout le canevas, et body lui-même ne peint rien.

C'est important ici, car body couvre la barre du milieu. Avec le même fond sur les deux boîtes, body peint le sien : la barre du milieu disparaît à droite de la bordure gauche.

### 5. L'ombre ouvre le 5

html est un cadre fermé : sa bordure gauche relie la barre du milieu et celle du bas. Un 5 est ouvert à cet endroit.

L'ombre de body a la même taille que body. Elle se décale de `-1in`, soit 96px vers la gauche, et de 60px vers le bas. Elle va de x = 19 à x = 189, et de y = 100 à y = 220. Elle a la couleur du canevas, et elle est peinte par-dessus html :

- elle cache la bordure gauche de html entre y = 160 et y = 220, soit 40 × 60px ;
- elle s'arrête à y = 220, juste là où commence la barre du bas ;
- en bas à gauche de body, elle cache aussi le blanc de html à l'extérieur du coin arrondi.

Une ombre n'est pas dessinée à l'intérieur de sa propre boîte. La barre du milieu, qui est dans body, reste donc visible même là où l'ombre la couvrirait.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barre du haut | 115 à 285 | 40 à 80 |
| côté gauche | 115 à 155 | 40 à 160 |
| barre du milieu | 115 à 285 | 120 à 160 |
| côté droit | 245 à 285 | 120 à 260 |
| barre du bas | 115 à 285 | 220 à 260 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Pour les autres variantes, je compte les pixels qui changent de plus de 1 niveau sur 255.

- Avec un `border-radius` complet par boîte, `5ch 74q 74q 5ch` et `5ch 5ch 5ch 32q`, la même image prend 196 caractères.
- Le premier `5ch` est en dehors de la variable. Avec les quatre valeurs dans la variable et dans son repli, la même image prend 194 caractères.
- `border-radius` est écrit en dernier, après la règle imbriquée. Le code s'arrête là, la parenthèse de `var()` n'est donc jamais fermée. Placé avant la règle imbriquée, il lui faut un `)`, et la même image prend 191 caractères.
- C'est la variable qui permet cet ordre. Les deux sélecteurs ont le même poids, la dernière déclaration gagne donc. Avec `border-radius:5ch 5ch 5ch 32q` dans la règle imbriquée et `border-radius:5ch 74q 74q 5ch` à la fin, body prend les coins de html, et 1 085 pixels changent.
- La bordure, elle, doit rester avant la règle imbriquée. Placée après (190 caractères aussi), body retrouve ses quatre bordures, et 2 496 pixels changent.
- Le fond est seulement dans la règle imbriquée. Placé dans la première (190 caractères aussi), il est sur les deux boîtes, et 4 179 pixels changent.
- Sans l'ombre (162 caractères), le côté gauche de html revient, et 2 586 pixels changent : les 40 × 60px, et 186 pixels autour du coin arrondi de body.
- `60px` garde son unité : le mode quirks n'aide pas les ombres. Avec `60`, l'ombre est ignorée, et les mêmes 2 586 pixels changent.
- `30%115` n'a pas besoin d'espace après le `%`. Avec `120 115`, la même image prend 191 caractères.
- `-1in` prend un caractère de moins que `-96px`, pour la même image.
- `5ch` prend un caractère de moins que `40px`, cinq fois. Avec `40px`, la même image prend 195 caractères.
- `74q` prend un caractère de moins que `70px`. Avec `70px` deux fois (192 caractères), 205 pixels changent, tous le long des coins arrondis.
- Les règles sont imbriquées. Avec `* *{` écrit après la première règle, la même image prend 193 caractères.
- Les marges et `border-width` n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 205 caractères.
- Rien n'est fermé à la fin. Avec `)}</STYLE>` en plus, la même image prend 200 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), dans une fenêtre de 400 × 300, 818 pixels diffèrent de la cible, mais 209 d'entre eux de 1 niveau seulement sur 255. Parmi les 609 autres, 603 sont le long des coins arrondis, à moins de 1px de la courbe. Les 6 derniers sont alignés à y = 219, de x = 149 à x = 154. Le coin en bas à droite de l'ombre est arrondi, et il laisse voir un mince bout de la bordure gauche de html.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et les épaisseurs de bordure sans unité sont ignorées, et 54 403 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, html ne fait que 80px de haut, et 16 524 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

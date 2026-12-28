---
title: "Rond dehors, carré dedans : deux cadres emboîtés en 108 caractères"
ref: 2024-10-29
permalink: /fr/2024/10/29/rond-dehors-carre-dedans/
description: "Comment une bordure, un padding et un clip-path arrondi, lus par body et par un p vide, dessinent les deux cadres emboîtés de la cible CSS Battle du 29 octobre 2024."
target: /assets/targets/2024-10-29.png
target_url: https://cssbattle.dev/play/Wzydzu5eFq7D6q1ZGDBP
colors: ["#6255aa", "#d96e9f"]
player: selenit
chars: 108
score: 742.9
match: 100
code: |
  <p><style>&{background:#6255AA;margin:42 92;*{border:solid 27q#D96E9F;padding:25;clip-path:inset(0 round 20%
---

La cible du 29 octobre montre deux cadres carrés roses sur un fond violet, l'un dans l'autre. Leurs coins sont ronds à l'extérieur, mais carrés à l'intérieur. Ilya Streltsyn les dessine avec une seule règle, lue par body et par un p vide. Les cadres sont des bordures, et un `clip-path` arrondi coupe leurs coins extérieurs. Rien ne touche aux coins intérieurs, ils restent donc carrés.

Les **Couleurs pédagogiques** permettent de distinguer les deux boîtes et de voir leurs paddings.

{% include animations/2024-10-29.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide : le petit cadre */
<style>
& {                             /* html */
  background: #6255AA;          /* le canevas */
  margin: 42 92;                /* il reste 216 × 216px */
  * {                           /* body et p */
    border: solid 27q#D96E9F;   /* 25px, le cadre */
    padding: 25;                /* 25px, l'espace vide */
    clip-path: inset(0 round 20%  /* coupe les coins extérieurs */
```

## Comment ça marche

### 1. Deux boîtes, une règle

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

En dehors de toute autre règle, `&` vise html. Le `*` imbriqué vise ce qui est dans html. À l'écran, ce sont body et p. Ils reçoivent la même bordure, le même padding et la même découpe.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 92 à 308 | 42 à 258 | 216 × 216px |
| body | 100 à 300 | 50 à 250 | 200 × 200px |
| p | 150 à 250 | 100 à 200 | 100 × 100px |

html n'a pas de bordure. Il donne seulement le violet, qui va à tout le canevas, et les marges. body garde sa marge par défaut de 8px, qui s'ajoute : 92 + 8 = 100px sur les côtés, 42 + 8 = 50px en haut et en bas.

### 2. Un cadre et un vide

Un `q` est un quart de millimètre, `27q` fait donc 25,51px. Mon Chrome arrondit cette bordure à 25px, vers le bas. C'est le seul nombre entier de `q` qui convient : `26q` donne 24px, et `28q` donne 26px.

Ensuite, `padding:25` laisse 25px où l'on voit le fond. La page n'a pas de doctype, elle est donc en mode quirks, où un nombre sans unité est lu en pixels dans `margin` et dans `padding`.

### 3. p devient un carré

Le code ne donne aucune taille à p.

- Sa largeur vient de body : 200 − 2 × (25 + 25) = 100px.
- Sa hauteur vient de p lui-même. Il est vide, il n'a donc que ses deux bordures et ses deux paddings : 4 × 25 = 100px.

Les deux calculs donnent le même nombre, p est donc un carré. À l'intérieur de sa bordure, il reste 50 × 50px de fond.

### 4. Les marges de p ne comptent pas

Par défaut, un p a une marge de 16px en haut et en bas, et le code ne la retire pas. Pourtant, p commence à y = 100, juste sous le padding de body, et il est exactement au centre.

Cela vient du mode quirks. Dans ce mode, Chrome ignore les marges par défaut d'un p qui est seul dans body. Elles reviennent dès qu'elles sont écrites dans le code, même avec la même valeur :

| marges de p | haut de p | hauteur de body |
| --- | --- | --- |
| celles par défaut, 16px | 100 | 200px |
| `margin-top:1em` ajouté, 16px | 116 | 216px |
| `margin-bottom:1em` ajouté, 16px | 100 | 216px |
| `margin:1em 0` ajouté, 16px | 116 | 232px |

### 5. La découpe suit la taille

`inset(0` garde toute la boîte, bordures comprises. `round 20%` arrondit les coins de la découpe. Le pourcentage compte sur la taille de chaque boîte :

- sur body, 20 % de 200 = 40px ;
- sur p, 20 % de 100 = 20px.

Une seule valeur donne donc deux rayons, et le petit cadre est le grand en deux fois plus petit, sauf pour l'épaisseur de la bordure.

### 6. L'intérieur reste carré

`border-radius:20%` donnerait les mêmes coins extérieurs. Mais il arrondit aussi l'intérieur d'une bordure : le rayon intérieur est le rayon extérieur moins l'épaisseur. Pour body, cela fait 40 − 25 = 15px, et quatre petits coins roses apparaissent dans le grand cadre. Pour p, 20 − 25 est inférieur à zéro, son intérieur est donc carré de toute façon.

`clip-path` agit après la peinture. Il coupe la boîte finie depuis l'extérieur, sans tenir compte de la bordure. Sur la cible, les deux intérieurs sont carrés :

| | extérieur | rayon | intérieur |
| --- | --- | --- | --- |
| grand cadre | 200 × 200px | 40px | 150 × 150px, coins carrés |
| petit cadre | 100 × 100px | 20px | 50 × 50px, coins carrés |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `clip-path:inset(0 round 20%` est plus long que `border-radius:20%`, mais c'est lui qui convient. Avec `border-radius:20%` (98 caractères), 639 pixels changent. 258 d'entre eux sont dans les quatre coins intérieurs du grand cadre. Les autres sont sur les courbes extérieures, et changent de 27 niveaux sur 255 au maximum.
- Sans aucune découpe (80 caractères), tous les coins sont carrés, et 1 974 pixels changent.
- Le pourcentage évite une deuxième valeur. Avec `40px` (109 caractères), p a lui aussi des coins de 40px, et 1 268 pixels changent.
- p peut rester tel quel parce que ses marges ne comptent pas. `<dl>` a les mêmes marges par défaut, mais Chrome n'ignore que celle du haut : body fait 216px de haut, et 5 880 pixels changent (109 caractères).
- `<dt>` et `<div>` n'ont pas de marge du tout. Ils donnent la même image, en 109 et 110 caractères.
- p est un bloc, il prend donc toute la largeur. Avec `<b>` (108 caractères aussi), la boîte est en ligne : elle commence tout en haut de body, elle fait 118px de haut, et 6 981 pixels changent.
- Sans p (105 caractères), body garde sa taille, mais le petit cadre disparaît. 7 218 pixels changent.
- Sans le padding (97 caractères), p fait 150 × 50px et touche la bordure de body. 9 880 pixels changent.
- `26q` et `28q` sont aussi courts que `27q`. Avec `26q`, la bordure fait 24px, p fait 102 × 98px, et 1 684 pixels changent. Avec `28q`, elle fait 26px, p fait 102 × 102px, body fait 204px de haut, et 3 217 pixels changent.
- La première règle porte sur `&`, pas sur `*`. Avec `*` (108 caractères aussi), body et p reçoivent eux aussi les marges de 42px et de 92px, et 27 663 pixels changent.
- La marge par défaut de body fait une partie du travail. Avec `margin:50 100` sur html et `margin:0` dans la règle imbriquée, la même image prend 118 caractères.
- La deuxième règle est imbriquée dans la première. Avec `}* *{` à la place, la même image prend 110 caractères.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 114 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 109 caractères.
- Rien n'est fermé à la fin, pas même la parenthèse. Avec `)}}</style>`, la même image prend 119 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 435 pixels diffèrent de la cible, de 90 niveaux sur 255 au maximum. Ils sont tous sur les bords des coins arrondis extérieurs, à moins de 1px de la courbe. Les bords rectilignes et les coins intérieurs sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 44 408 pixels changent. Ajouter `px` ne suffit pas : les marges de p comptent de nouveau. p descend de 16px, body fait 232px de haut, et 14 285 pixels changent. Avec `margin:0` sur p en plus, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

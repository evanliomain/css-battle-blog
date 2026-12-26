---
title: "Trois côtés, droits puis courbés : un cadre et un demi-anneau en 125 caractères"
ref: 2024-12-15
permalink: /fr/2024/12/15/trois-cotes-droits-puis-courbes/
description: "Comment une bordure à trois côtés, droite sur html et arrondie sur body, dessine le cadre et le demi-anneau de la cible CSS Battle du 15 décembre 2024."
target: /assets/targets/2024-12-15.png
target_url: https://cssbattle.dev/play/q2glq64E99SHqBhO4tfa
colors: ["#f0f0f0", "#e05947"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>*{border:solid 32q#E05947;margin:50 75;border-right:0;*{background:#2221;margin:-30 0-30 120;border-radius:2in 0 0 2in
---

La cible du 15 décembre montre un cadre rouge-orangé sur un fond gris très clair. Le cadre est ouvert à droite, et un demi-anneau de la même épaisseur est posé contre son ouverture. Il est ouvert à droite lui aussi, et ses deux bouts se fondent dans la barre du haut et dans celle du bas. Ilya Streltsyn dessine les deux avec une seule bordure, qui n'a que trois côtés. Sur html, les côtés sont droits : voilà le cadre. Sur body, deux coins arrondis les courbent en demi-anneau.

Les **Couleurs pédagogiques** montrent où body recouvre html, et où html reparaît autour du demi-anneau.

{% include animations/2024-12-15.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  border: solid 32q#E05947;     /* 30px au final */
  margin: 50 75;                /* html : 250 × 200px */
  border-right: 0;              /* il reste trois côtés */
  * {                           /* body */
    background: #2221;          /* part sur le canevas : gris clair */
    margin: -30 0 -30 120;      /* 100 × 200px, contre le bord droit */
    border-radius: 2in 0 0 2in  /* 192px, réduits à 100px */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes : html, et body dedans.

Le premier `*` vise les deux, et leur donne la même bordure. Le `*` imbriqué vise ce qui se trouve dans un autre élément. Des deux boîtes, c'est seulement body. Il reçoit un fond, d'autres marges et des coins arrondis.

| | x | y | taille avec les bordures | rayon à gauche |
| --- | --- | --- | --- | --- |
| html | 75 à 325 | 50 à 250 | 250 × 200px | 0 |
| body | 225 à 325 | 50 à 250 | 100 × 200px | 100px |

### 2. html : un cadre à trois côtés

Les marges de gauche et de droite laissent 400 − 2 × 75 = 250px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit aussi la hauteur de la fenêtre, moins ses marges : 300 − 2 × 50 = 200px.

`32q`, ce sont 32 quarts de millimètre, soit 30,24px. Mon Chrome arrondit une bordure au pixel entier inférieur : 30px. `border` règle les quatre côtés, puis `border-right:0` en enlève un. À l'intérieur de html, il reste 220 × 140px.

### 3. body : aussi haut que html

`-30 0-30 120`, ce sont quatre valeurs : -30px en haut, 0 à droite, -30px en bas, 120px à gauche.

- Les 120px laissent 220 − 120 = 100px pour la largeur.
- En mode quirks, body remplit aussi la hauteur de html, moins ses marges. Elles sont négatives, elles s'ajoutent donc : 140 + 2 × 30 = 200px.

La bordure de html fait 30px d'épaisseur, et body passe 30px par-dessus à chaque bout. Les deux boîtes ont donc le même haut, le même bas, et aussi le même bord à droite. Sans les coins arrondis, les bordures du haut et du bas de body tombent exactement sur celles de html.

### 4. 192px qui deviennent 100px

`2in` fait 2 × 96 = 192px. Le côté gauche de body ne fait que 200px de haut, et les deux rayons y demandent 384px. Dans ce cas, le navigateur réduit tous les rayons dans la même proportion : 200/384. Ils tombent à 100px.

C'est aussi la largeur de body. Les deux quarts de cercle prennent donc toute la boîte, et se rejoignent à mi-hauteur, à y = 150. body est exactement un demi-disque, avec son centre en (325 ; 150), sur son bord droit.

### 5. La même épaisseur partout

Le bord intérieur d'une bordure a son propre rayon : celui de l'extérieur, moins l'épaisseur de la bordure. Ici, il fait 100 − 30 = 70px, en largeur comme en hauteur. Les deux bords sont des cercles de même centre, le demi-anneau fait donc 30px d'épaisseur partout.

La bordure de droite manque, rien ne ferme donc le demi-anneau de ce côté. Il s'arrête simplement à x = 325, là où le cadre s'arrête aussi.

Le cercle intérieur va de y = 150 − 70 = 80 à y = 150 + 70 = 220. Ce sont les bords intérieurs des deux barres de html. Le cercle les touche juste au bout des barres, et il n'y a pas de marche au raccord.

### 6. html reparaît dans les coins

Hors du demi-disque, body ne peint rien. Dans ses deux coins de gauche, on revoit les barres de html, et elles sont du même rouge. Le bord extérieur de l'anneau ne sort des barres qu'à y = 80 et y = 220, à x = 253,6.

### 7. Un gris clair fait de gris foncé

`#2221` a quatre chiffres : 2, 2, 2 pour le rouge, le vert et le bleu, et 1 pour l'opacité. C'est `#222222` à 1/15. html n'a pas de fond, celui de body part donc sur tout le canevas. Sur la page blanche, cela donne `#f0f0f0`, le gris de la cible.

body ne peint alors aucun fond dans sa propre boîte. Sinon, le gris serait plus foncé dans le demi-anneau.

Sur la cible, je mesure :

| | position |
| --- | --- |
| cadre, à l'extérieur | x = 75 à 325, y = 50 à 250 |
| cadre, à l'intérieur | à partir de x = 105, y = 80 à 220 |
| demi-anneau, à y = 150 | x = 225 à 255 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure fait tout. Sans celle de body, le demi-anneau disparaît, et 5 438 pixels changent. Sans celle de html, c'est le cadre, et 16 347 pixels changent.
- `border-right:0` ouvre les deux boîtes d'un coup, pour 15 caractères avec son point-virgule. Sans lui (110 caractères), html a un côté droit, body ne fait que 70px de large, et 9 221 pixels changent.
- Il doit venir après `border`, qui règle les quatre côtés. Placé avant (125 caractères aussi), le côté droit revient, et le même nombre de pixels changent.
- Les trois côtés peuvent s'écrire autrement. Avec `border:solid#E05947;border-width:30 0 30 30`, la même image prend 130 caractères.
- `32q` prend un caractère de moins que `30px`, pour la même image. `31q` est dessiné sur 29px, et 1 750 pixels changent.
- `2in` laisse le navigateur trouver les 100px. Avec `100px 0 0 100px`, la même image prend 129 caractères. `1in` est juste trop court : les rayons restent à 96px, et 1 121 pixels changent.
- Avec `50%0 0 50%` (124 caractères), les coins font 50px de large et 100px de haut. Ce sont des ellipses, et 2 781 pixels changent.
- Les deux `0` du rayon comptent. Avec `2in` seul (117 caractères), les quatre coins sont arrondis, de 50px seulement, et 4 045 pixels changent.
- Le -30 amène body jusqu'aux bords de html. Avec `0 0 0 120` (122 caractères), body fait 140px de haut, ses rayons font 70px, et 4 203 pixels changent.
- Avec `-30 0` (118 caractères), la marge de gauche vaut 0. body fait 220px de large, le demi-anneau part à gauche, et 10 876 pixels changent.
- `#2221` prend deux caractères de moins que `#F0F0F0`, qui donne la même image en 127 caractères.
- Le fond doit être dans la règle imbriquée. Dans la première (125 caractères aussi), html donne le sien au canevas, et body ajoute une deuxième couche dans sa boîte. L'intérieur du demi-anneau passe à `#e2e2e2`, et 7 793 pixels changent.
- Les règles sont imbriquées. Avec `}* *{` après la première, la même image prend 127 caractères. Avec `}body{`, elle en prend 128.
- `0-30` se passe d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 126 caractères. C'est pareil avec un espace avant le `#` de la bordure.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 136 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 135 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 607 pixels diffèrent de la cible, dont 425 de plus d'un niveau sur 255. Tous sont à 0,7px au plus de l'une des deux courbes. Les bords droits et le gris sont identiques.

La page ne défile pas, et la police par défaut ne change rien.

Elle ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 50 229 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, ils ne font que 60px de haut, et 20 268 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

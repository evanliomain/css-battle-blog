---
title: "body tombe dans les vides de html : une colonne dentée en 95 caractères"
ref: 2024-10-22
permalink: /fr/2024/10/22/body-tombe-dans-les-vides-de-html/
description: "Comment une seule bordure double sur html et body, 50px plus bas et 40px plus large sur body, dessine la colonne dentée de la cible CSS Battle du 22 octobre 2024."
target: /assets/targets/2024-10-22.png
target_url: https://cssbattle.dev/play/26hmpofkkVJ2WnK4Btit
colors: ["#434b92", "#f3ac3c"]
player: levito
chars: 95
score: 761.74
match: 100
code: |
  <style>*{margin:-25 105;border-block:50vh double#F3AC3C;*{margin:-100-20-200;background:#434B92
---

La cible du 22 octobre montre une large colonne jaune orangé sur un fond bleu foncé. Elle traverse le canevas de haut en bas, avec trois dents carrées de chaque côté, comme une pellicule de film. Veit Lehmann donne la même bordure double à html et à body. Chaque boîte est une suite de lignes de 50px, avec 50px de vide entre elles. body est 50px plus bas que html, ses lignes tombent donc juste là où html est vide. body est aussi 40px plus large, et cela fait les dents.

Les **Couleurs pédagogiques** permettent de distinguer les lignes de html de celles de body, et la **Vue large** montre où finissent les deux boîtes.

{% include animations/2024-10-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                    /* html et body */
  margin: -25 105;                     /* html : 190 × 350px */
  border-block: 50vh double#F3AC3C;    /* 150px : une ligne, un vide, une ligne */
  * {                                  /* body seulement */
    margin: -100-20-200;               /* 230 × 350px, 50px plus bas */
    background: #434B92                /* va à tout le canevas */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Celui qui est imbriqué vise ce qui se trouve dans un autre élément. Parmi les deux boîtes, c'est seulement body.

| | x | y | taille avec les bordures | intérieur |
| --- | --- | --- | --- | --- |
| html | 105 à 295 | -25 à 325 | 190 × 350px | 190 × 50px |
| body | 85 à 315 | 25 à 375 | 230 × 350px | 230 × 50px |

### 2. Une bordure coupée en trois

`border-block` règle la bordure du haut et celle du bas. `50vh` fait la moitié des 300px du canevas : 150px. Une bordure `double` est faite d'une ligne, d'un vide et d'une ligne, et ici chaque partie fait 50px.

Une boîte dessine donc quatre lignes : deux en haut, deux en bas.

### 3. html : un milieu aussi haut que les vides

105px de chaque côté laissent 400 − 2 × 105 = 190px.

Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Ici les marges sont négatives, elles s'ajoutent donc : 300 + 2 × 25 = 350px. Les deux bordures en prennent 2 × 150 = 300px. Il reste 50px au milieu, autant que dans un vide de la bordure.

C'est à cela que sert le `-25`. De haut en bas, html est maintenant parfaitement régulier : ligne, vide, ligne, milieu, ligne, vide, ligne, et tout fait 50px de haut.

### 4. body : la même boîte, 50px plus bas

`-100-20-200`, ce sont trois valeurs : -100px en haut, -20px sur les côtés, -200px en bas.

L'intérieur de html commence à y = -25 + 150 = 125. Les -100px font remonter body à partir de là, jusqu'à y = 25. C'est 50px plus bas que le haut de html.

En mode quirks, body remplit l'intérieur de html, moins ses propres marges : 50 + 100 + 200 = 350px. C'est la hauteur de html, avec les mêmes bordures. Il reste donc les mêmes 50px au milieu.

Les deux boîtes ont le même rythme, et l'une est 50px plus bas. Chaque ligne de body tombe là où html est vide, et chaque ligne de html tombe là où body est vide :

| y | html | body |
| --- | --- | --- |
| -25 à 25 | ligne | |
| 25 à 75 | vide | ligne |
| 75 à 125 | ligne | vide |
| 125 à 175 | milieu | ligne |
| 175 à 225 | ligne | milieu |
| 225 à 275 | vide | ligne |
| 275 à 325 | ligne | vide |
| 325 à 375 | | ligne |

Aucune ligne n'en recouvre une autre. J'ai vérifié avec un orange à moitié transparent, `#F3AC3C80` : toute la colonne garde une seule teinte.

### 5. Les dents

Les -20px de chaque côté élargissent body : 190 + 2 × 20 = 230px. Ses trois lignes visibles dépassent de celles de html, de 20px à gauche et de 20px à droite.

Le canevas coupe le reste. La moitié de la première ligne de html est au-dessus, et la moitié de sa dernière ligne est en dessous. La dernière ligne de body, de y = 325 à y = 375, est entièrement dehors.

### 6. Un fond que body ne peint pas

body est par-dessus html. S'il peignait son fond, il cacherait les lignes de html dans ses vides et dans son milieu.

Mais html n'a pas de fond. Dans ce cas, celui de body va à tout le canevas, et body ne peint rien lui-même. Les lignes de html restent visibles.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bandes étroites | 105 à 295 | 0 à 25, 75 à 125, 175 à 225, 275 à 300 |
| bandes larges | 85 à 315 | 25 à 75, 125 à 175, 225 à 275 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est écrite une fois pour deux boîtes. Écrite une fois pour html et une fois pour body, la même image prend 127 caractères.
- `border-block` ne touche pas aux côtés. Avec `border:double#F3AC3C;border-width:50vh 0`, la même image prend 104 caractères. Avec `border` seul (89 caractères), les deux bordures latérales ont besoin de 300px, html passe à 300px de large, et 43 000 pixels changent.
- `double` donne deux lignes par bordure. Avec `solid` (94 caractères), les vides sont remplis, les deux premières dents se rejoignent, la troisième descend jusqu'au bord du canevas, et 3 000 pixels changent.
- `50vh` prend un caractère de moins que `150px`, qui donne la même image en 96 caractères.
- Le fond doit être dans la règle imbriquée. Dans la première, la longueur est la même (95), mais html le reçoit aussi. body peint alors le sien, cache les lignes de html, et 23 750 pixels changent.
- Le `-25` garde le milieu de html ouvert. Avec `margin:0 105` (93 caractères), les bordures prennent la totalité de ses 300px, sa deuxième et sa troisième ligne se touchent, body commence à y = 50, et 6 000 pixels changent.
- Le `-200` est nécessaire. Avec `-100-20` (91 caractères), la marge du bas fait aussi -100px. body ne fait plus que 300px de haut et ses deux dernières lignes remontent de 50px. Les deux dernières de html descendent de 50px, et 5 000 pixels changent.
- Il est exact au pixel près : avec `-199` ou `-201`, 270 pixels changent.
- Le `-20` fait les dents. Avec `-100 0-200` (94 caractères), body est aussi large que html, la colonne a des côtés tout droits, et 6 000 pixels changent.
- La règle imbriquée ne contient que ce qui change. Avec `}* *{` après la première, la même image prend 97 caractères. Avec `}body{`, elle en prend 98.
- `-100-20-200` se passe d'espaces : chaque signe moins commence un nouveau nombre. Avec des espaces, la même image prend 97 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 96 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut remettre des espaces entre les trois valeurs de body, et la même image prend 107 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 105 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : aucun pixel ne diffère. body descend jusqu'à y = 375, la page est donc plus haute que le canevas et elle peut défiler.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 58 648 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, il ne leur reste rien au milieu, et 5 000 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

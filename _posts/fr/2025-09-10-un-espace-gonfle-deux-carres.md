---
title: "Un espace gonfle deux carrés : une double flèche en 153 caractères"
ref: 2025-09-10
permalink: /fr/2025/09/10/un-espace-gonfle-deux-carres/
description: "Comment une bordure sur trois boîtes, un espace insécable et un huitième de tour dessinent la double flèche de la cible CSS Battle du 10 septembre 2025."
target: /assets/targets/2025-09-10.png
target_url: https://cssbattle.dev/play/1UsNSfamUsiKsDiRCKi1
colors: ["#b0c0ef", "#3e5aa9"]
player: gunnar
chars: 153
score: 693.06
match: 100
code: |
  <dl><p> <style>dl{margin:-130-40;font:3em/2.5'';rotate:45deg}p{margin:10}&{margin:33%92;background:#57d7;*{border:solid.63em#3E5AA9;clip-path:inset(-200%
---

La cible du 10 septembre montre une longue flèche bleue sur un fond bleu lavande. Elle pointe des deux côtés, avec un double chevron à chaque bout et une barre au milieu. Gunnar Bittersmann ne dessine aucun chevron : ce sont deux cadres carrés, l'un dans l'autre, posés sur une pointe, dont le haut et le bas sont coupés. Un seul espace insécable donne leur hauteur aux carrés.

Les **Couleurs pédagogiques** permettent de distinguer les trois cadres, et la **Vue large** montre les pointes qui dépassent du canevas.

{% include animations/2025-09-10.html lang=page.lang %}

## Le code, aéré

```css
<dl><p>&nbsp;                     /* un vrai espace insécable : 1 caractère */
<style>
dl {
  margin: -130-40;                /* dépasse de body de tous les côtés */
  font: 3em/2.5'';                /* police de 48px, ligne de 120px */
  rotate: 45deg                   /* p tourne avec lui */
}
p { margin: 10 }                  /* l'écart entre les deux cadres */
& {                               /* html */
  margin: 33%92;                  /* 132px et 92px : il reste 216 × 36px */
  background: #57d7;              /* translucide, sur du blanc */
  * {                             /* body, dl et p */
    border: solid.63em#3E5AA9;    /* 10px sur body, 30px sur dl et p */
    clip-path: inset(-200%        /* sur body : 40px au-dessus et en dessous */
```

## Comment ça marche

### 1. Trois cadres, l'un dans l'autre

`<dl>` est dans body, et `<p>` est dans dl. La balise `<style>` se retrouve dans p, et elle n'est pas affichée. La règle sur `*` donne la même bordure à body, dl et p. html n'a pas de bordure : il fixe seulement la place et le fond.

Voici les boîtes que je mesure, avec dl et p avant la rotation :

| | x | y | taille | bordure |
| --- | --- | --- | --- | --- |
| html | 92 à 308 | 132 à 168 | 216 × 36px | aucune |
| body | 100 à 300 | 140 à 160 | 200 × 20px | 10px |
| dl | 70 à 330 | 20 à 280 | 260 × 260px | 30px |
| p | 110 à 290 | 60 à 240 | 180 × 180px | 30px |

### 2. body est la barre

Une marge en pourcentage se compte sur la largeur, même en haut et en bas. 33 % de 400px font 132px, et il reste 300 − 2 × 132 = 36px pour la hauteur de html. Sur les côtés, il reste 400 − 2 × 92 = 216px.

Le code ne touche pas à la marge de body, qui garde donc les 8px donnés par le navigateur. Il reste 200 × 20px. Sa police fait 16px, sa bordure fait donc 0,63 × 16 = 10,08px, dessinés comme 10px. La bordure du haut et celle du bas remplissent les 20px : body n'a plus d'intérieur, et ressemble à une barre pleine.

### 3. La même bordure, trois fois plus épaisse

`3em` rend la police de dl trois fois plus grande : 48px. p en hérite. La bordure est écrite en `em`, elle suit donc : 0,63 × 48 = 30,24px, dessinés comme 30px.

### 4. L'espace insécable fait les carrés

`/2.5` fixe la hauteur de ligne : 2,5 × 48 = 120px. Pour s'en servir, p a besoin d'une ligne. Un espace normal, seul, disparaîtrait. Un espace insécable est du vrai texte : p reçoit donc une ligne de 120px. Avec ses deux bordures, 120 + 2 × 30 = 180px.

Sans cet espace, ou avec un espace normal, p ne fait que 60px de haut, dl en fait 140, et 19 200 pixels changent.

Les largeurs correspondent à ces hauteurs :

- body a 180px de place entre ses bordures, et dl prend 40px de plus de chaque côté : 180 + 2 × 40 = 260px ;
- entre les bordures de dl, il reste 200px. Moins les marges de p, cela fait 200 − 2 × 10 = 180px.

En hauteur, dl contient les 180px de p, ses deux marges de 10px et ses propres bordures : 260px. Les deux cadres sont des carrés, avec un écart de 10px entre eux.

Les marges verticales de dl, deux fois -130px, annulent exactement ces 260px. Pour body, dl n'a aucune hauteur, et la barre reste donc fine. dl est aussi centré sur elle, en (200 ; 150).

### 5. Un huitième de tour

`rotate:45deg` fait tourner dl autour de son centre, et p tourne avec lui. Un carré de 260px a une demi-diagonale de 130 × √2 = 183,8px. Les pointes extérieures arrivent à x = 16,2 et x = 383,8. Pour p, 90 × √2 = 127,3px place les pointes intérieures à x = 72,7 et x = 327,3.

La barre ne tourne pas : c'est une bordure de body, pas de dl. Ses deux bouts, à x = 100 et x = 300, sont cachés sous le cadre de p, qui a la même couleur.

### 6. body coupe les carrés

Un `clip-path` sur body coupe body et tout ce qu'il contient. Avec un `inset` négatif, la découpe est en dehors de la boîte. `-200%` se compte sur la taille de body :

- 200 % de 20px font 40px, l'image est donc gardée de y = 140 − 40 = 100 à y = 160 + 40 = 200 ;
- 200 % de 200px font 400px, rien n'est donc coupé sur les côtés.

La pointe du haut et celle du bas des carrés ont disparu. Il reste de chaque cadre un chevron à gauche et un chevron à droite.

dl et p reçoivent aussi ce `clip-path`, mais leurs boîtes sont bien plus grandes : il n'y coupe rien.

### 7. Un fond translucide

`#57d7` est un bleu d'une opacité de 7/15, environ 47 %. Sur le blanc de la page, je mesure `#b0c0ef`. Ce fond est sur html, il couvre donc tout le canevas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'espace insécable prend un caractère, et il se sert de la hauteur de ligne de `font`. Sans espace, avec `font:3em''` sur dl et `height:120` sur p, la même image prend 159 caractères.
- `em` donne deux épaisseurs avec une seule bordure. Avec `30px` pour tous, `10px` à nouveau pour body et `height:120` sur p, le code prend 169 caractères. Les formes sont les mêmes : seuls 1 360 pixels des bords obliques changent, de 2 niveaux sur 255 au plus.
- `.63em` est une valeur arrondie. La valeur exacte, `.625em`, donne la même image en 154 caractères. Avec `.6em` (152 caractères), les bordures font 9px et 28px, et 5 551 pixels changent.
- `font` a besoin d'un nom de police, et `''` est la chaîne la plus courte. Sans elle (151 caractères), la déclaration est ignorée, toutes les bordures font 10px, et 17 907 pixels changent.
- Un seul `-200%` donne 40px sur un axe et 400px sur l'autre. Avec des longueurs, `inset(-5ch -1in`, la même image prend 157 caractères. Avec `-5ch` seul (152 caractères), les chevrons extérieurs perdent leur pointe, et 4 367 pixels changent.
- Le `clip-path` reste dans la règle `*`. Dans une règle pour body seul, `}>*{`, le code prend 156 caractères, et les mêmes 1 360 pixels changent de 2 niveaux au plus.
- La marge de 8px de body est gratuite. Avec `margin:0` dans la règle `*` (162 caractères), body fait 36px de haut, la barre est creuse, et 26 001 pixels changent.
- Le deuxième -130px, en bas de dl, compte aussi. Avec `margin:-130-40 0` (155 caractères), body fait 150px de haut, et 32 693 pixels changent.
- `33%92` se passe d'espace après le `%`. Avec `132 92`, la même image prend 154 caractères.
- `#57d7` prend 5 caractères. Avec `#b0c0ef` (155 caractères), le fond est le même, et 760 pixels des bords obliques changent d'un seul niveau.
- `rotate` est une propriété à part entière. Avec `transform:rotate(45deg)`, la même image prend 164 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 162 caractères.
- Pas d'espace avant un signe moins, un point, un `#` ou un guillemet, ni après un `%`. Avec ces cinq espaces, la même image prend 158 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 164 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le fond est `rgb(176, 192, 239)`, et celui de la cible `rgb(176, 193, 240)` : un niveau d'écart en vert et en bleu, que je ne vois pas à l'œil. À part cela, 1 250 pixels diffèrent de la cible. Ils sont tous sur les bords obliques, à moins de 1px du bord. Les bords droits sont au même endroit.

L'espace insécable doit survivre à la copie. S'il devient un espace normal, les carrés sont aplatis. La page ne doit pas non plus avoir de doctype : avec un doctype, les marges sans unité sont ignorées, et 48 669 pixels changent. Avec `px` en plus, l'image est la même avec ou sans doctype. Le juge de CSS Battle donne 100 % au code officiel.

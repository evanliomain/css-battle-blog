---
title: "5ch compte double sur le h1 : un carré, deux rectangles et deux disques en 147 caractères"
ref: 2025-04-23
permalink: /fr/2025/04/23/5ch-compte-double-sur-le-h1/
description: "Comment une seule liste de deux ombres, partagée par body et un h1, dessine les deux rectangles et les deux disques de la cible CSS Battle du 23 avril 2025."
target: /assets/targets/2025-04-23.png
target_url: https://cssbattle.dev/play/8jh2NqE46ZNyYdSUq0cs
colors: ["#68d0df", "#ffffff", "#9a5dcb"]
player: selenit
chars: 147
score: 698.53
match: 100
code: |
  <h1><style>&{margin:-58-8;border:solid 8em#68D0DF;color:9A5DCB;*{margin:60 25%;box-shadow:5ch -5pc,-5ch 5pc;*{height:40;scale:1-1;border-radius:1in
---

La cible du 23 avril montre un carré blanc au centre d'un fond bleu ciel. Deux rectangles violets couvrent son coin en haut à droite et son coin en bas à gauche. Deux disques violets sont centrés sur ses deux autres coins. Ilya Streltsyn donne les deux mêmes ombres à body et à un h1. Celles de body sont les rectangles, celles du h1 sont les disques. Le texte d'un h1 est deux fois plus gros, ses `5ch` vont donc deux fois plus loin.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de body de celles du h1.

{% include animations/2025-04-23.html lang=page.lang %}

## Le code, aéré

```css
<h1>                          /* son texte fait 32px, pas 16px */
<style>
& {                           /* html */
  margin: -58-8;              /* 416 × 416px, dépasse du canevas */
  border: solid 8em#68D0DF;   /* 128px : il reste un carré blanc de 160px */
  color: 9A5DCB;              /* la couleur de toutes les ombres */
  * {                         /* body et h1 */
    margin: 60 25%;           /* body : 80px de large, h1 : 40px */
    box-shadow:
      5ch -5pc,               /* body : 40px -80px, h1 : 80px -80px */
      -5ch 5pc;               /* body : -40px 80px, h1 : -80px 80px */
    * {                       /* h1 */
      height: 40;             /* un carré */
      scale: 1-1;             /* ses deux ombres changent de côté */
      border-radius: 1in      /* un disque */
```

## Comment ça marche

### 1. Trois boîtes, deux niveaux

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans le h1. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et h1.

- `&` vise html.
- Le premier `*` vise tout ce qui est dans html, donc body et h1.
- Le deuxième `*` descend d'un niveau de plus. Il vise h1, mais pas body.

h1 reçoit donc la marge et les ombres du premier `*`, plus la hauteur, le scale et les coins ronds du deuxième.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge ou une hauteur sans unité est lue en pixels, et une couleur peut perdre son `#`.

### 2. La bordure de html laisse un carré blanc

Les marges négatives poussent les bords de html hors du canevas. Sa largeur est de 400 + 2 × 8 = 416px. En mode quirks, html remplit la hauteur de la fenêtre, moins ses marges : 300 + 2 × 58 = 416px. C'est un carré, de x = -8 à 408 et de y = -58 à 358.

`8em` font 8 × 16 = 128px. La bordure couvre tout le canevas, sauf le contenu de html : 416 − 2 × 128 = 160px de côté. Aucune boîte n'a de fond, le carré montre donc le blanc de la page vide.

### 3. Deux boîtes transparentes au centre

`25%` est une part de la largeur du parent, la même marge donne donc deux tailles :

- body : 25 % de 160px font 40px. Il reste 160 − 2 × 40 = 80px.
- h1 : 25 % de 80px font 20px. Il reste 80 − 2 × 20 = 40px.

En mode quirks, body remplit la hauteur de html, moins ses marges : 160 − 2 × 60 = 40px. Le h1 fait aussi 40px de haut. Sa marge du haut, de 60px, fusionne avec celle de body : rien ne les sépare, elles ne comptent donc qu'une fois. Les deux boîtes commencent à la même hauteur.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -8 à 408 | -58 à 358 | 416 × 416px |
| body | 160 à 240 | 130 à 170 | 80 × 40px |
| h1 | 180 à 220 | 130 à 170 | 40 × 40px |

body et h1 ne peignent rien à leur propre place. Seules leurs ombres se voient.

### 4. Les ombres de body : deux rectangles

Une ombre sans flou est une copie de la boîte. Ici, elle n'a pas de couleur, elle prend donc celle du texte. html la fixe, body et h1 en héritent.

`5pc` font 5 × 16 = 80px. `ch` est la largeur d'un 0. Dans body, le texte fait 16px et un 0 fait 8px de large, `5ch` font donc 40px. Une copie va 40px à droite et 80px plus haut. L'autre va 40px à gauche et 80px plus bas.

### 5. Les ombres du h1 : deux disques

`1in` fait 96px, bien plus que ce que la boîte peut contenir. Le navigateur réduit le rayon à 20px, la moitié du côté du carré : le h1 est un disque, et ses ombres aussi.

Le navigateur donne au h1 un texte de 2em, donc de 32px. Un 0 fait maintenant 16px de large, et `5ch` font 80px. Le gras n'y change rien : avec `font-weight:400`, aucun pixel ne change. `5pc` ne dépend pas du texte et reste à 80px. Le h1 a le même centre que body, mais ses ombres vont deux fois plus loin sur les côtés.

### 6. Le retournement

Avec ces ombres seules, un disque irait en haut à droite et l'autre en bas à gauche. Ils seraient centrés sur les deux coins qui ont déjà un rectangle.

`scale:1-1` contient deux valeurs, 1 et -1. La largeur ne change pas, et la hauteur est multipliée par -1. Le h1 est retourné de haut en bas, autour de son propre centre. Le disque lui-même ne change pas d'aspect, mais ses ombres se retournent avec lui : celle qui était 80px au-dessus passe 80px en dessous, et inversement.

Aucune des quatre ombres n'en touche une autre. Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| carré blanc | 120 à 280 | 70 à 230 |
| rectangle en haut à droite | 200 à 280 | 50 à 90 |
| rectangle en bas à gauche | 120 à 200 | 210 à 250 |
| disque en haut à gauche | 100 à 140 | 50 à 90 |
| disque en bas à droite | 260 à 300 | 210 à 250 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le h1 est là pour son gros texte. Avec `<p>` (146 caractères), `5ch` font 40px pour les deux boîtes, les disques sont 40px trop près du centre, et 5 272 pixels changent. Un p avec `font:2em a` donne la même image en 157 caractères.
- `5ch` est plus court que `40px`, et peut avoir deux tailles. Avec `40px` (149 caractères), les mêmes 5 272 pixels changent.
- `25%` a aussi deux tailles. Avec `60 40` (146 caractères), il ne reste plus de largeur au h1, les disques disparaissent, et 2 636 pixels changent. Avec `margin:0 20` en plus pour le h1, la même image prend 158 caractères.
- `scale:1-1` évite une deuxième liste d'ombres. Avec `box-shadow:5ch 5pc,-5ch -5pc` à sa place sur le h1, le code prend 166 caractères, et 130 pixels changent, de 3 niveaux au plus.
- Sans le retournement (137 caractères), 4 077 pixels changent. Avec `scale:-1` (146 caractères), 4 037 pixels changent : la largeur est retournée aussi, et les deux disques ne font qu'échanger leurs places.
- Sans la hauteur (137 caractères), le h1 fait 0px de haut, les disques disparaissent, et 2 636 pixels changent.
- `1in` prend un caractère de moins que `20px`, qui donne la même image. L'unité est nécessaire : `border-radius:20` (146 caractères) est ignoré, les disques sont des carrés, et 848 pixels changent.
- `8em` prend deux caractères de moins que `128px`, et `5pc` un de moins que `80px`. La même image prend 149 caractères dans chaque cas : `5pc` est écrit deux fois.
- La couleur est écrite une fois, pour quatre ombres. Écrite dans les deux ombres, avec le `#` qu'il lui faut là, la même image prend 148 caractères.
- `color:9A5DCB` n'a pas de `#`. Avec lui, la même image prend 148 caractères. La bordure a besoin de son `#`, mais pas d'un espace avant : avec cet espace, cela fait aussi 148 caractères.
- `-58-8` et `1-1` n'ont pas besoin d'espace : le signe moins commence un nouveau nombre. Avec les deux espaces, la même image prend 149 caractères.
- Les -58px gardent le carré au milieu. Avec `margin:-8` (144 caractères), tout ce qui est à l'intérieur de la bordure descend de 50px, et 26 354 pixels changent.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `h1{`, la même image prend 150 caractères.
- Les marges et la hauteur n'ont pas d'unité. Avec `px`, la même image prend 156 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 158 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel dessine les mêmes formes que la cible, aux mêmes endroits. L'image de la cible est un JPEG, et ses couleurs varient un peu autour des formes. 1 918 pixels en diffèrent de plus de 8 dans un canal, tous à 9,1px au plus d'un bord. Les 65 qui diffèrent de plus de 40 sont tous sur les bords des disques, à moins de 1px des cercles.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, et la couleur sans `#` aussi. 36 953 pixels changent. Avec les `px` et le `#` ajoutés, aucun pixel ne change. Le juge de CSS Battle donne 100 % au code officiel.

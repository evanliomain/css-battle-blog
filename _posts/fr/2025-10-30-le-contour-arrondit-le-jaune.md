---
title: "Le contour arrondit le jaune : deux pilules en 129 caractères"
ref: 2025-10-30
permalink: /fr/2025/10/30/le-contour-arrondit-le-jaune/
description: "Comment un seul contour sur html et body, et une bordure jaune en haut de body, dessinent les deux pilules croisées de la cible CSS Battle du 30 octobre 2025."
target: /assets/targets/2025-10-30.png
target_url: https://cssbattle.dev/play/8SRTkAguDNQ3qvVK322W
colors: ["#fade8b", "#00b1d4", "#000000"]
player: kieron
chars: 129
score: 716.98
match: 100
code: |
  <style>*{margin:26 26 226;border-radius:9lh;outline:4vw solid;*{border-top:53Q solid#fade8b;background:#00b1d4;margin:0 300-200 0
---

La cible du 30 octobre montre deux pilules au contour noir épais, une couchée et une debout, sur un fond cyan. Elles partagent leur bout en haut à gauche, et cette partie commune est remplie de jaune pâle. Kieron n'utilise aucune autre balise que `<style>` : html est la pilule couchée, body la pilule debout, et le jaune est la bordure du haut de body. Cette bordure se termine par une ligne droite. Le contour de html passe par-dessus et arrondit son dernier coin.

Les **Couleurs pédagogiques** permettent de distinguer les deux contours.

{% include animations/2025-10-30.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html et body */
  margin: 26 26 226;               /* html : 348 × 48px */
  border-radius: 9lh;              /* trop grand exprès : 24px en pratique */
  outline: 4vw solid;              /* 16px, noir, hors de la boîte */
  * {                              /* body seulement */
    border-top: 53Q solid#fade8b;  /* le jaune : 50px */
    background: #00b1d4;           /* va à tout le canevas */
    margin: 0 300-200 0            /* body : 48 × 248px */
```

## Comment ça marche

### 1. Deux règles, deux boîtes

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : body dans html.

`*` vise les deux. Le `*` imbriqué vise ce qui est à l'intérieur d'un autre élément : html est donc exclu, et il ne reste que body. body reçoit l'arrondi et le contour de la première règle, et ses propres marges remplacent celles de cette règle.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 26 à 374 | 26 à 74 | 348 × 48px |
| body | 26 à 74 | 26 à 274 | 48 × 248px |

### 2. Les marges font le L

`margin:26 26 226` donne 26px en haut, 26px de chaque côté et 226px en bas. La largeur de html est de 400 − 2 × 26 = 348px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 26 − 226 = 48px.

En mode quirks, body remplit aussi html, moins ses propres marges. `0 300-200 0` donne 0 en haut, 300px à droite, -200px en bas et 0 à gauche :

- la largeur est de 348 − 300 = 48px ;
- la marge négative s'ajoute à la hauteur : 48 + 200 = 248px.

Les deux boîtes commencent en (26 ; 26), et les deux ont 48px d'épaisseur.

### 3. Un arrondi trop grand

`9lh` fait neuf fois la hauteur d'une ligne, soit 162px dans mon Chrome. Les boîtes n'ont que 48px d'épaisseur. Le navigateur réduit l'arrondi jusqu'à ce que deux coins tiennent sur le même côté, ce qui laisse 48 ÷ 2 = 24px. Chaque bout est un demi-cercle, sur les deux boîtes.

### 4. Un contour pour les deux

`4vw` fait 4 % des 400px du canevas : 16px. Le contour n'a pas de couleur, il prend donc celle du texte, le noir. Il suit les coins arrondis, et il est dessiné hors de la boîte. Son rayon extérieur est de 24 + 16 = 40px.

| | x | y | taille avec le contour |
| --- | --- | --- | --- |
| pilule couchée | 10 à 390 | 10 à 90 | 380 × 80px |
| pilule debout | 10 à 90 | 10 à 290 | 80 × 280px |

Ce sont les bords que je mesure sur la cible.

### 5. Le jaune est une bordure

Le contour laisse les bordures libres. La bordure du haut de body remplit le début de sa boîte. `53Q` fait 50,08px, et Chrome dessine 50px, de y = 26 à y = 76. Les deux coins du haut suivent l'arrondi de body. Le bas de la bordure est une ligne droite : elle s'arrête bien avant le bout rond de body.

Sur la cible, le jaune va de x = 26 à x = 74 et de y = 26 à y = 74. Trois de ses coins sont ronds, et celui en bas à droite est à angle droit.

### 6. Le contour de html passe au-dessus

J'ai donné une couleur différente aux deux contours : partout où ils se croisent, celui de html est au-dessus, alors que html est le parent. Il est aussi dessiné par-dessus la bordure de body. Il cache les 2 derniers pixels du jaune, et il coupe son coin en bas à gauche en suivant le bout rond de la pilule couchée. C'est le troisième coin rond.

### 7. Le fond va au canevas

html n'a pas de fond. Dans ce cas, le fond de body sert à tout le canevas. L'intérieur des deux pilules, c'est le canevas, vu à travers html et sous body.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `outline` et un seul `border-radius` servent aux deux boîtes. Avec le contour écrit une deuxième fois pour body, la même image prend 147 caractères.
- Les règles sont imbriquées. Avec `* *{` dans une règle à part, après la première, la même image prend 131 caractères.
- `9lh` doit seulement faire 24px ou plus. Avec `24px`, la même image prend 130 caractères. Avec `23px`, 856 pixels changent.
- `4vw` prend un caractère de moins que `16px`, et `53Q` un de moins que `50px`. Chacune de ces deux valeurs donne la même image en 130 caractères.
- La hauteur du jaune a un peu de marge, car sa fin est sous le contour. `48px` et `55px` donnent tous les deux la même image. Avec `47px`, 30 pixels changent le long de son bord du bas.
- Le contour n'a pas de couleur. Avec `#000` en plus, la même image prend 133 caractères.
- La troisième valeur de `margin:26 26 226` fixe la hauteur de html. Avec `margin:26` (122 caractères), html fait 248px de haut, body 448px, et 21 480 pixels changent.
- Les -200px font la pilule debout. Avec `margin:0 300 0 0` (127 caractères), body ne fait que 50px de haut, et 9 016 pixels changent.
- Le dernier 0 de `0 300-200 0` est nécessaire. Sans lui (127 caractères), la marge de gauche fait aussi 300px, body n'a plus de largeur, et 17 967 pixels changent.
- Le signe moins sépare `300` de `-200`, et le `#` sépare `solid` de la couleur. Un espace à l'un de ces deux endroits donne la même image en 130 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 140 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 139 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 726 pixels diffèrent de la cible. Ils sont tous sur les bords des bouts ronds, à moins de 1px de la courbe. Les bords rectilignes sont identiques. Avec `24px` à la place de `9lh`, les mêmes 726 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 37 107 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 50px de haut, et 18 726 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

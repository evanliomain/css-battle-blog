---
title: "Une boîte efface, ses ombres dessinent : un carré et un crochet en 147 caractères"
ref: 2025-10-16
permalink: /fr/2025/10/16/une-boite-efface-ses-ombres-dessinent/
description: "Comment un anneau sur html, et un body vide avec deux ombres, dessinent le carré et le crochet de la cible CSS Battle du 16 octobre 2025."
target: /assets/targets/2025-10-16.png
target_url: https://cssbattle.dev/play/MV6r17xbvSiWNq3K5knT
colors: ["#b67024", "#3b240c"]
player: gunnar
chars: 147
score: 698.53
match: 100
code: |
  <style>&{border-radius:9in;border:32q solid;margin:0 170 30%70}*{background:#B67024;color:3B240C;*{margin:-80-60 50 0;box-shadow:-3cm 0,0 85q 0-53q
---

La cible du 16 octobre montre un carré brun foncé dans l'angle en haut à gauche d'un fond ocre. Un crochet épais part de dessous, tourne vers la droite en demi-cercle, et finit par une barre plate qui revient vers la gauche, comme un G. Gunnar Bittersmann dessine un anneau avec la bordure de html. Ensuite body, vide et de la couleur du fond, efface le haut de l'anneau. Ses deux ombres ajoutent le carré et la barre.

Les **Couleurs pédagogiques** permettent de distinguer l'anneau, body et les deux ombres, et la **Vue large** montre ce qui dépasse du canevas.

{% include animations/2025-10-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  border-radius: 9in;           /* 864px, ramenés à 80px */
  border: 32q solid;            /* 30px, de la couleur du texte */
  margin: 0 170 30%70           /* 160 × 180px */
}
* {                             /* html et body */
  background: #B67024;          /* le canevas, et la couleur qui efface */
  color: 3B240C;                /* la bordure et les ombres */
  * {                           /* body */
    margin: -80-60 50 0;        /* 160 × 150px, sur le haut de l'anneau */
    box-shadow:
      -3cm 0,                   /* le carré */
      0 85q 0-53q               /* la barre */
```

## Comment ça marche

### 1. html est une boîte avec une bordure

En dehors de toute autre règle, `&` vise html. Les marges de gauche et de droite laissent 400 − 70 − 170 = 160px. Une marge en % se calcule sur la largeur, même en bas : 30 % de 400 font 120px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 120 = 180px. html va de x = 70 à x = 230, et de y = 0 à y = 180.

`32q` fait 30,24px. Dans mon Chrome, la bordure fait 30px d'épaisseur. Elle n'a pas de couleur, elle prend donc celle du texte. C'est `*` qui donne cette couleur, `3B240C` : le mode quirks l'accepte sans `#`.

### 2. Le rayon est trop grand

`9in` fait 9 × 96 = 864px. Deux coins d'un même côté demanderaient 1 728px, et html ne fait que 160px de large. Le navigateur réduit tous les coins du même facteur, jusqu'à ce que deux d'entre eux tiennent dans la largeur : 80px chacun.

Le haut et le bas de html sont maintenant des demi-cercles, avec 20px de côtés verticaux entre les deux. À l'intérieur, le rayon fait 80 − 30 = 50px. Le demi-cercle du bas a son centre en (150 ; 100).

### 3. body efface le haut

Entre les bordures de html, il reste 100 × 120px. body remplit cet espace, moins ses marges, et celles qui sont négatives l'agrandissent :

- en largeur, 100 + 60 = 160px : il dépasse de 60px à droite ;
- en hauteur, 120 + 80 − 50 = 150px : il monte de 80px, et s'arrête 50px au-dessus de l'intérieur de la bordure.

body va de x = 100 à x = 260, et de y = -50 à y = 100. Il est peint après html, et il a la couleur du canevas. Avec un body transparent, 5 598 pixels changent : le haut et le côté droit de l'anneau reviennent.

### 4. La première ombre est le carré

`-3cm 0` place une copie de body 113,4px plus à gauche, de x = -13,4 à x = 146,6. Une ombre n'est pas dessinée sous sa propre boîte, elle s'arrête donc à x = 100, le bord gauche de body. Dans le canevas, il reste un carré de 100 × 100px.

Cette ombre est peinte par-dessus la bordure de html. Elle couvre le côté gauche de l'anneau, jusqu'à y = 100, dans la même couleur.

### 5. La deuxième ombre est la barre

`0 85q 0-53q` contient quatre longueurs : aucun décalage sur le côté, 80,3px vers le bas, pas de flou, et une étendue négative. L'étendue retire 50,1px de chaque côté de la copie. La largeur passe de 160 à 59,8px, et la hauteur de 150 à 49,8px.

Cette petite copie va de x = 150,1 à x = 209,9, et de y = 80,4 à y = 130,2. Son haut est sous body, il n'est donc pas dessiné. Les 30px qui dépassent font la barre. À droite, la barre finit dans l'anneau.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| carré | 0 à 100 | 0 à 100 |
| crochet | 70 à 230 | 100 à 180 |
| barre | de 150 à l'anneau | 100 à 130 |

Le bas de body, à y = 100, donne le haut plat du crochet, et c'est aussi le bas du carré.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La couleur foncée est écrite une seule fois, pour la bordure et les deux ombres. Avec `#3B240C` dans chacune des trois, et plus de `color`, la même image prend 155 caractères.
- `color` se passe du `#` : avec lui, la même image prend 148 caractères. `background` en a besoin : sans le `#`, le fond est ignoré, et 102 731 pixels changent.
- `9in` prend un caractère de moins que `80px`, pour la même image. `50%` a la même longueur que `9in`, mais les coins deviennent des ellipses de 80px de large et 90px de haut, et 891 pixels changent.
- Sans le rayon (129 caractères), le crochet a des angles vifs, et 3 961 pixels changent.
- `30%` se passe de l'espace que `120` demande avant `70`. Avec `120 70`, la même image prend 148 caractères.
- `32q` prend un caractère de moins que `30px`, pour la même image.
- La première ombre n'a pas besoin d'un décalage exact. Avec `-100px` ou `-160px`, l'image est la même, en 149 caractères. `-3cm` est entre les deux, et prend deux caractères de moins.
- Sans la première ombre (140 caractères), 8 138 pixels changent. Sans la deuxième (135 caractères), 1 512 pixels changent.
- Sans l'étendue, avec `0 85q` (141 caractères), la deuxième ombre est aussi grande que body, et 6 996 pixels changent.
- Les -60px à droite sont nécessaires. Avec `margin:-80 0 50` (144 caractères), body ne fait que 100px de large, et 3 867 pixels changent.
- La règle de body est imbriquée dans `*{`. Avec `* *{` après une règle fermée, la même image prend 149 caractères.
- La règle de html vient en premier, car c'est elle qu'il faut fermer. Placée à la fin, elle demande deux accolades avant elle au lieu d'une, et la même image prend 148 caractères.
- Pas d'espace dans `30%70`, `-80-60` et `0-53q`. Avec les trois espaces, la même image prend 150 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 158 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 157 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées partout. Pour comparer, je range chaque pixel avec la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 79 pixels diffèrent alors de la cible. Ils sont tous sur les deux courbes de l'anneau, à moins de 0,5px de la courbe. Les bords rectilignes sont au même endroit.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 35 570 pixels changent. Ajouter `px` et le `#` ne suffit pas : html et body ne remplissent plus la hauteur, et 23 874 pixels changent. Avec en plus une hauteur de 120px sur html et de 150px sur body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

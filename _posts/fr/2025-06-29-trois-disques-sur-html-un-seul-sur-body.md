---
title: "Trois disques sur html, un seul sur body : un disque et deux moitiés en 164 caractères"
ref: 2025-06-29
permalink: /fr/2025/06/29/trois-disques-sur-html-un-seul-sur-body/
description: "Comment un fond partagé et une variable CSS vide dessinent un disque blanc, deux demi-disques et quatre couleurs pour la cible CSS Battle du 29 juin 2025."
target: /assets/targets/2025-06-29.png
target_url: https://cssbattle.dev/play/nJyGqyDaZqTbG2DG8qrC
colors: ["#394257", "#48bf7d", "#d24444", "#fade8b", "#ffffff"]
player: levito
chars: 164
score: 683.8
match: 100
code: |
  <style>*{background:radial-gradient(1q,#FFF 5ch,#0000)var(--x,5q/138q)fixed,conic-gradient(#48BF7D 25%,#FADE8B 0 50%,#D24444 0 75%,#394257 0)fixed;*{--x:;height:142
---

La cible du 29 juin est coupée en quatre rectangles de même taille : bleu nuit, vert, rouge et jaune. Un disque blanc est posé au centre. Deux demi-disques blancs pendent sous la ligne du milieu, un de chaque côté. Veit Lehmann donne le même fond à html et à body. Une variable vide change une seule chose : html a une rangée de trois disques, body n'en a qu'un. body couvre la moitié haute du canevas, il cache donc le haut des deux disques des côtés.

Les **Couleurs pédagogiques** permettent de distinguer les disques de html et celui de body, et la **Vue large** montre la rangée qui continue hors du canevas.

{% include animations/2025-06-29.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  background:
    radial-gradient(1q, #FFF 5ch, #0000)  /* un disque blanc, rayon de 40px dans mon Chrome */
      var(--x, 5q/138q)         /* html : position / taille ; body : rien */
      fixed,                    /* calé sur le canevas */
    conic-gradient(             /* quatre quarts, depuis le haut, sens horaire */
      #48BF7D 25%,
      #FADE8B 0 50%,
      #D24444 0 75%,
      #394257 0
    ) fixed;
  * {                           /* body */
    --x:;                       /* la variable existe, mais elle est vide */
    height: 142                 /* de y = 8 à y = 150 */
```

## Comment ça marche

### 1. Quatre couleurs avec un dégradé conique

Le dégradé conique tourne autour du centre dans le sens des aiguilles d'une montre, en partant du haut. Chaque couleur prend un quart de tour : vert, jaune, rouge, puis bleu nuit. Un `0` au début d'une couleur veut dire « juste là où la précédente s'arrête », les bords sont donc nets. Sur une image de 400 × 300px, chaque quart est un rectangle de 200 × 150px.

### 2. Un disque au bord net

`1q` est le rayon du dégradé radial. Une seule longueur donne un cercle. 1q fait 0,945px, bien moins que le disque, mais le blanc continue jusqu'à `5ch`. Dans mon Chrome, 5ch fait 40px. La fin transparente devrait arriver à 1q, avant la fin du blanc. Le navigateur la repousse à 5ch, et le blanc s'arrête d'un coup.

### 3. Une valeur de secours pour html

`var(--x,5q/138q)` lit la variable `--x`. Rien ne la définit sur html, c'est donc la valeur de secours qui sert. `5q/138q` est une position et une taille :

- l'image fait 138q de large, soit 130,39px, et toute la hauteur du canevas ;
- elle commence à 5q, soit 4,72px ;
- elle se répète, à gauche et à droite.

Chaque copie a un disque en son centre. Trois d'entre eux tombent dans le canevas, à x = 69,92 ; 200,31 et 330,71, tous à y = 150. Les suivants, de chaque côté, sont entièrement hors du canevas.

### 4. Rien pour body

`--x:;` donne une valeur vide à la variable. Ce n'est pas la même chose qu'une variable absente : la valeur de secours ne sert pas, et `var()` est remplacé par rien. Le navigateur prend alors la position et la taille par défaut. Dans mon Chrome, je lis ces valeurs :

| | position de l'image du disque | taille |
| --- | --- | --- |
| html | 4,72441px 50 % | 130,394px auto |
| body | 0 % 0 % | auto |

Avec `auto`, l'image prend toute la place disponible. Sur body, le canevas ne montre qu'un disque, en plein centre.

### 5. fixed ignore la boîte

body a une marge de 8px, celle du navigateur par défaut. C'est une boîte de 384 × 142px, de y = 8 à y = 150.

Sans `fixed`, ses deux images seraient centrées sur cette boîte, à y = 79. Avec `fixed`, elles se calent sur le canevas : le centre est à x = 200 et y = 150. body n'est qu'une fenêtre. Il montre la partie des images qui tombe dans sa boîte.

### 6. body coupe les disques des côtés

body est peint par-dessus html. Le bleu nuit et le vert sont au même endroit sur les deux boîtes, ses bords ne se voient donc pas. Mais body n'a pas de disque sur les côtés. Il cache tout ce qui est au-dessus de y = 150, et les deux disques des côtés perdent leur moitié haute.

Le bas de body doit tomber sur la ligne du milieu : 8 + 142 = 150.

### 7. Le disque du centre est fait à deux

La moitié haute du disque central est peinte par body, autour de x = 200. La moitié basse est celle de html, autour de x = 200,31. Les deux moitiés sont décalées de 0,31px.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| demi-disque de gauche | 30 à 110 | 150 à 190 | 80 × 40px |
| disque du centre | 160 à 240 | 110 à 190 | 80 × 80px |
| demi-disque de droite | 290 à 370 | 150 à 190 | 80 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite d'écrire le fond deux fois. Avec `1.752%/138q fixed` à la place de la variable et de son `fixed`, et `background-size:auto` sur body, la même image prend 176 caractères. Avec `5q/138q fixed`, il faut aussi un `background-position:0` sur body, et elle prend 194 caractères.
- `--x:;` ne prend que 5 caractères. Sans cette déclaration (159 caractères), body a les trois mêmes disques que html. Les disques des côtés sont entiers, et 5 220 pixels changent.
- `--x:initial` (171 caractères) donne cette même image fausse : la variable compte comme absente, et la valeur de secours revient.
- Sans la hauteur (153 caractères), body descend jusqu'à y = 292 et cache complètement les disques des côtés. 5 220 pixels changent aussi : cette fois, les moitiés basses.
- `height:142` tient compte de la marge de 8px par défaut. Avec `margin:0 0 150`, la même image prend 168 caractères. Avec `height:150` (164 caractères), body s'arrête à y = 158, les demi-disques perdent 8px, et 1 312 pixels changent.
- Les deux `fixed` comptent. Sans le premier (159 caractères), le disque de body remonte à y = 79, et 7 088 pixels changent. Sans le second (159 caractères), le rouge et le jaune de body commencent à y = 79, et 24 752 pixels changent.
- `1q` donne un cercle en deux caractères. Sans lui et sans sa virgule (161 caractères), le dégradé est une ellipse étirée qui s'efface lentement, et 110 609 pixels changent.
- `5ch` prend un caractère de moins que `40px`, qui donne la même image en 165 caractères.
- `5q/138q` prend deux caractères de moins que `5px/130px`. Avec des pixels (166 caractères), les trois disques de html sont centrés sur x = 70, 200 et 330, et 280 pixels changent sur leurs bords.
- Le `0` du dégradé conique fait gagner deux caractères à chaque fois. Avec `25%`, `50%` et `75%` en entier, la même image prend 170 caractères.
- Pas besoin d'espace après les parenthèses fermantes, avant `var` et `fixed`. Avec ces trois espaces, la même image prend 167 caractères.
- Les règles sont imbriquées. Écrites côte à côte, avec `*{` et `* *{`, la même image prend 166 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 174 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 456 pixels diffèrent de la cible. Ils sont tous sur les bords ronds des trois disques, à moins de 2px de la courbe. Les bords rectilignes sont identiques. Une partie vient du petit décalage de la rangée sur html : avec `5px/130px`, 246 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, `height:142` n'a pas d'unité et est ignoré. body n'a plus de hauteur, les trois disques sont entiers, et 5 220 pixels changent. Avec `142px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

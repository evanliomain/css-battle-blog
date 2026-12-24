---
title: "Le fond est une bordure : une visière bombée en 138 caractères"
ref: 2025-12-06
permalink: /fr/2025/12/06/le-fond-est-une-bordure/
description: "Comment une seule bordure, de 160px sur html et 50px sur body, dessine le fond bleu marine et la bande courbe de la cible CSS Battle du 6 décembre 2025."
target: /assets/targets/2025-12-06.png
target_url: https://cssbattle.dev/play/b5L7Ec46bHmIsLhI7v0Z
colors: ["#243d83", "#f0cd48"]
player: selenit
chars: 138
score: 707.36
match: 100
code: |
  <style>*{border:solid 10em#243D83;border-radius:211q;margin:-85-35;*{background:#F0CD48;margin:35-118-290;font:5px a;clip-path:inset(0%8pc
---

La cible du 6 décembre montre un carré jaune aux coins arrondis, au milieu d'un fond bleu marine. Une bande bleu marine traverse le carré, presque d'un bord à l'autre. Ses bords du haut et du bas sont tous les deux bombés vers le haut, comme la visière d'un casque. Ilya Streltsyn dessine tout le bleu avec une seule bordure, partagée par html et body. Celle de html est si épaisse qu'elle devient le fond. Celle de body est un demi-anneau, coupé des deux côtés, et elle fait la bande.

Les **Couleurs pédagogiques** permettent de distinguer les deux bordures, et la **Vue large** montre jusqu'où elles dépassent du canevas.

{% include animations/2025-12-06.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body aussi */
  border: solid 10em#243D83;    /* 160px sur html, 50px sur body */
  border-radius: 211q;          /* 199,4px */
  margin: -85-35;               /* html : 470 × 470px */
  * {                           /* body */
    background: #F0CD48;        /* finit sur tout le canevas */
    margin: 35-118-290;         /* body : 386 × 405px */
    font: 5px a;                /* 10em ne fait plus que 50px */
    clip-path: inset(0%8pc      /* 128px coupés à gauche et à droite */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

La page ne contient qu'une balise `<style>`. Le navigateur la met dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

`*` vise les deux. Le `*` imbriqué vise ce qui est dans html, donc body. body reçoit la bordure et le rayon de la première règle, et sa propre marge remplace la première.

| | x | y | taille | bordure |
| --- | --- | --- | --- | --- |
| html | -35 à 435 | -85 à 385 | 470 × 470px | 160px |
| body | 7 à 393 | 110 à 515 | 386 × 405px | 50px |

### 2. La bordure de html sert de fond

`margin:-85-35` se lit `-85 -35` : un signe moins suffit pour commencer un nouveau nombre. Les marges négatives rendent html plus grand que le canevas. En largeur, 400 + 2 × 35 = 470px. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit aussi la hauteur de la fenêtre : 300 + 2 × 85 = 470px.

La police de html fait 16px, donc `10em` fait 160px. La bordure laisse 470 − 2 × 160 = 150px dans chaque sens : un trou carré de 150px, de (125 ; 75) à (275 ; 225). Tout ce qui l'entoure est bleu marine.

### 3. Un rayon pour l'extérieur et l'intérieur

Un `q` est un quart de millimètre, donc `211q` fait 199,4px. C'est le rayon de l'extérieur de html. L'intérieur de la bordure a un rayon plus petit : 199,4 − 160 = 39,4px. Ce sont les coins arrondis du carré jaune.

La courbe extérieure passe tout près des coins du canevas. Dans mon Chrome, elle manque chacun d'eux de 0,9px.

### 4. Le jaune vient de body

Le trou de html est transparent. Quand html n'a pas de fond, celui de body sert pour tout le canevas, et body ne le peint plus lui-même. Le jaune est donc derrière html, et on le voit par le trou.

### 5. La boîte de body

`margin:35-118-290` se lit `35 -118 -290` : haut, côtés, bas. body part du trou de 150px de html :

- 35px plus bas que le haut du trou, à y = 110 ;
- 150 + 2 × 118 = 386px de large ;
- 150 − 35 + 290 = 405px de haut, car en mode quirks body remplit html aussi.

`font:5px a` ne sert qu'à la taille, et `a` est juste un nom de police, que la syntaxe impose. Dans body, `10em` fait maintenant 10 × 5 = 50px.

### 6. Un demi-anneau

Deux rayons de 199,4px demandent 398,7px, et body ne fait que 386px de large. Le navigateur réduit alors tous les rayons de la même façon, jusqu'à ce qu'ils tiennent : 386 ÷ 2 = 193px. Le haut de body est un demi-cercle, de centre (200 ; 303), juste sous le canevas.

La bordure fait 50px d'épaisseur, son intérieur a donc un rayon de 193 − 50 = 143px. Au milieu, l'anneau va de y = 110 à y = 160.

### 7. Les côtés sont coupés

Sans découpe, l'anneau traverse tout le carré et cache aussi ses bords gauche et droit. `inset(0%8pc)` ne coupe rien en haut et en bas, et 8pc sur les côtés. Un `pc` fait 16px, cela donne 128px. body garde 386 − 2 × 128 = 130px, de x = 135 à x = 265, et 10px de jaune restent visibles de chaque côté.

Sur la cible, je mesure :

| | x | y | |
| --- | --- | --- | --- |
| carré jaune | 125 à 275 | 75 à 225 | 150 × 150px |
| bande, au milieu | 200 | 110 à 160 | 50px de haut |
| bande, aux deux bouts | 135 et 265 | 120 à 174 | 54px de haut |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `10em` donne deux épaisseurs avec une seule bordure. `font:5px a` est plus court qu'une deuxième épaisseur : avec `border-width:50` à la place, la même image prend 143 caractères.
- Sans `font:5px a` (127 caractères), la bordure de body fait 160px elle aussi. Le bas de la bande disparaît, et 7 755 pixels changent.
- Le fond doit être dans la règle imbriquée. Dans la première règle (138 caractères aussi), html a un fond lui aussi. body peint alors son propre jaune, qui dépasse sous le carré, et 10 027 pixels changent.
- `211q` prend un caractère de moins que `200px`, qui change 331 pixels. `5cm` prend un caractère de moins que `211q`, mais les coins du carré n'ont plus qu'un rayon de 29px, et 1 296 pixels changent.
- La troisième valeur de `margin:35-118-290` rend body assez haut pour un demi-cercle. Avec `35-118` (134 caractères), body se réduit à ses deux bordures, 100px de haut, html gagne 20px de haut, et 9 646 pixels changent.
- Les signes moins remplacent les espaces dans les deux marges. Avec les espaces, la même image prend 141 caractères.
- `0%8pc` n'a pas besoin d'espace : le `%` termine le premier nombre. `0 8pc` donne la même image, en 138 caractères aussi. Mais le `0` et le `8` ne peuvent pas se toucher : `08pc` (137 caractères) fait 8pc sur les quatre côtés, la bande disparaît, et 6 816 pixels changent.
- `8pc` prend deux caractères de moins que `128px`, avec lequel la même image prend 140 caractères.
- Sans le `clip-path` (116 caractères), la bande traverse tout le carré, et 2 106 pixels changent.
- La règle de body est imbriquée. Écrite après la première, avec `&>*{`, la même image prend 140 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 151 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 139 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 149 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 629 pixels diffèrent de la cible :

- 336 sont le long des deux courbes de la bande. Les courbes sont à la bonne hauteur au milieu, mais elles descendent un peu plus sur les côtés : à x = 135, la bande va de 121,1 à 175,3 dans mon rendu, et de 120,1 à 174 sur la cible ;
- 284 sont le long des bords du carré jaune, à moins de 1px ;
- 9 sont dans les coins du canevas, où un peu de jaune apparaît en dehors des coins arrondis de html.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 31 775 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, et 45 510 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

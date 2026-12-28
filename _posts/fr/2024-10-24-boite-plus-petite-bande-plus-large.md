---
title: "Boîte plus petite, bande plus large : une croix en escalier en 111 caractères"
ref: 2024-10-24
permalink: /fr/2024/10/24/boite-plus-petite-bande-plus-large/
description: "Comment les quatre coins d'une seule border-image, peints sur html puis sur un body zoomé, dessinent la croix en escalier de la cible CSS Battle du 24 octobre 2024."
target: /assets/targets/2024-10-24.png
target_url: https://cssbattle.dev/play/eqm6iJjO6KGCtiDfItnT
colors: ["#f3ac3d", "#434b92"]
player: jrojko
chars: 111
score: 738.87
match: 100
code: |
  <style>*{margin:-50 0;background:#F3AC3D;border-image:conic-gradient(#434B92 0 0)50%/186q;*{margin:405;zoom:.26
---

La cible du 24 octobre montre une croix jaune orangé sur un fond bleu foncé. Elle touche les quatre bords du canevas, et elle s'élargit vers le centre, marche après marche. Juraj Rojko donne à html et à body le même fond jaune et les mêmes quatre coins bleus. Ce qui reste entre les coins est une croix. Sur body, `zoom:.26` fait rétrécir les coins bien plus que la boîte : la plus petite boîte a donc la croix la plus large.

Les **Couleurs pédagogiques** permettent de distinguer html et body, et la **Vue large** montre les parties de html au-dessus et au-dessous du canevas.

{% include animations/2024-10-24.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: -50 0;                /* html : 400 × 400px */
  background: #F3AC3D;          /* jaune : ce que les coins laissent */
  border-image:
    conic-gradient(
      #434B92 0 0               /* une couleur unie */
    )
    50%                         /* découpe : il ne reste que les coins */
    /186q;                      /* 175,7px, puis 45,7px sur body */
  * {                           /* body seulement */
    margin: 405;                /* 105,3px une fois zoomé */
    zoom: .26
```

## Comment ça marche

### 1. Ce que demande la cible

Sur la cible, je mesure deux croix jaunes, toutes les deux centrées en (200 ; 150) :

| | x | y |
| --- | --- | --- |
| croix fine, bande verticale | 175 à 225 | 0 à 300 |
| croix fine, bande horizontale | 0 à 400 | 125 à 175 |
| croix large, bande verticale | 150 à 250 | 55 à 245 |
| croix large, bande horizontale | 105 à 295 | 100 à 200 |

L'image est donc faite de deux croix, l'une sur l'autre. La fine a des bandes de 50px. La large a des bandes de 100px, et elle tient dans un carré de 190px.

### 2. Deux boîtes, deux niveaux de `*`

Le code ne contient qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le second, imbriqué dans le premier, ne vise que ce qui est à l'intérieur d'un autre élément : body, mais pas html. body a donc le même fond et la même image que html, mais sa propre marge et son zoom.

### 3. Quatre coins et rien d'autre

Aucune des deux boîtes n'a de bordure. L'image s'affiche quand même, parce que `border-image` donne sa propre épaisseur, `186q`. Un `q` est un quart de millimètre, soit 0,945px : cela fait 175,7px.

Le dégradé n'a qu'une couleur, avec deux positions, `0 0` : l'image est d'un bleu uni. Une image de bordure est découpée en neuf morceaux : quatre coins, quatre côtés et un milieu. Ici, les découpes sont à `50%` de chaque bord, elles se rejoignent donc au centre. Il ne reste rien pour les côtés, ni pour le milieu. Seuls les quatre coins sont peints, par-dessus le fond jaune.

Chaque boîte est donc un rectangle jaune avec quatre carrés bleus dans ses coins. Ce qu'on voit entre eux est une croix jaune.

### 4. html doit être carré

La page n'a pas de doctype, elle est donc en mode quirks. Les marges sans unité sont lues en pixels, et html remplit la hauteur de la fenêtre, moins ses marges. Elles sont négatives ici, elles s'ajoutent donc : 300 + 2 × 50 = 400px. html est un carré de 400px, de y = -50 à y = 350.

Les coins ont besoin de cette place. Sans la marge, html ne fait que 300px de haut, et deux coins demandent 351,5px. Le navigateur les réduit alors tous jusqu'à ce qu'ils tiennent. Je mesure 150px en largeur et en hauteur. Il reste 100px entre les coins de gauche et ceux de droite, mais ceux du haut et du bas se touchent : la bande horizontale a disparu.

Avec 400px dans les deux sens, les coins gardent leur taille. Chrome les peint à 175px, sans la fraction : avec `175.9px`, j'obtiens la même image, et avec `176px`, ils gagnent un pixel. Les bandes font 400 − 2 × 175 = 50px, dans les deux sens.

### 5. body, à travers le zoom

`zoom:.26` multiplie les longueurs de body par 0,26 : ses marges, et l'épaisseur de son image.

| | écrit | sur body |
| --- | --- | --- |
| marge | 405 | 105,3px |
| coins | 186q | 45,7px |

En mode quirks, body remplit html, moins ses marges. Il reste 400 − 2 × 105,3 = 189,4px, en largeur et en hauteur. Chrome peint la boîte sur des pixels entiers, de x = 105 à x = 295 et de y = 55 à y = 245 : un carré de 190px. Les coins sont peints à 45px, là encore sans la fraction.

### 6. Boîte plus petite, bande plus large

body n'est pas une petite copie de html. Les coins sont à 26 % de leur taille, mais pas la boîte : sa taille est ce que les marges laissent.

| | boîte | coin | bande |
| --- | --- | --- | --- |
| html | 400px | 175px | 50px |
| body | 190px | 45px | 100px |

La boîte est un peu plus de deux fois plus petite. Les coins sont presque quatre fois plus petits. La bande de body est donc deux fois plus large que celle de html.

### 7. L'escalier

body est peint après html. Son carré jaune couvre un bout de chaque coin bleu de html, 70 × 70px. Puis ses propres coins remettent 45 × 45px de bleu.

En haut à gauche, le bord du jaune passe de x = 175 à 150, puis 105, et de y = 55 à 100, puis 125. Les deux marches font 25 et 45px de large, et 45 et 25px de haut. L'escalier reste le même si on échange les deux directions.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La règle imbriquée dessine la croix large avec 22 caractères. Sans elle (89 caractères), 27 500 pixels changent.
- Le zoom règle deux tailles à la fois. Avec les vraies tailles sur body, `margin:105;border-image-width:48q`, la même image prend 125 caractères.
- Il faut deux décimales. Avec `.25`, 3 008 pixels changent. Avec `.27`, 2 912. Avec `.3` (110 caractères), 10 867.
- La marge de body a un peu de jeu. Avec 402, 403 ou 404 à la place de 405, j'obtiens la même image. Avec 401, 564 pixels changent, et avec 406, 556.
- La marge de html est nécessaire. Sans elle (98 caractères), la bande horizontale disparaît, et 25 000 pixels changent.
- Le `0` doit rester aussi. Avec `margin:-50` (109 caractères), html fait 500px de large. La bande verticale fait alors 150px de large, et 25 000 pixels changent.
- `186q` prend un caractère de moins que `175px`, qui donne la même image. Avec `185q` ou `187q`, 640 pixels changent.
- L'épaisseur a besoin de son unité. Un nombre seul est un multiple de la bordure, donc un multiple de zéro. Avec `186` (110 caractères), le bleu disparaît, et 76 000 pixels changent.
- `50%` est la plus petite découpe qui ne laisse rien pour les côtés. Avec `49%`, les côtés sont peints aussi, et 34 000 pixels changent.
- Une découpe en pixels serait zoomée elle aussi. Avec `200`, la moitié de html, l'image de html est bonne. Mais sur body, la découpe tombe à 52px sur 189, les côtés apparaissent, et 18 000 pixels changent.
- `0 0` permet un dégradé d'une seule couleur. Avec la couleur écrite deux fois, `#434B92,#434B92`, la même image prend 115 caractères.
- `conic-gradient` prend un caractère de moins que `linear-gradient`. Avec une couleur unie, l'image est la même.
- Les règles sont imbriquées. Avec `*{` et `* *{` écrits l'un après l'autre, la même image prend 113 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 115 caractères.
- Pas d'espace entre la `)` et `50%`. Avec un espace, la même image prend 112 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 121 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords sont exactement à leur place. Le bleu est identique. Le jaune est `#f3ac3d` dans mon rendu et `#f3ac3c` dans la cible : un niveau de bleu, sur 44 000 pixels. Avec `#F3AC3C` dans le code, aucun pixel ne diffère.

html descend jusqu'à y = 350, la page peut donc défiler de 50px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 75 996 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body n'a plus aucune hauteur, et 70 384 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

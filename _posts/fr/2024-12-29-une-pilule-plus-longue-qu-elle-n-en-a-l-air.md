---
title: "Une pilule plus longue qu'elle n'en a l'air : un interrupteur en 120 caractères"
ref: 2024-12-29
permalink: /fr/2024/12/29/une-pilule-plus-longue-qu-elle-n-en-a-l-air/
description: "Comment une pilule de 270px cache son bout droit dans le vert du fond, dans la cible CSS Battle du 29 décembre 2024."
target: /assets/targets/2024-12-29.png
target_url: https://cssbattle.dev/play/2HeCYxDP8hLbNLg9TMVE
colors: ["#7c9a81", "#fff9c5", "#efcb5c"]
player: jrojko
chars: 120
score: 727.45
match: 100
code: |
  <style>*{background:radial-gradient(1q,#EFCB5C 37q,#7C9A81 0 81em,#FFF9C5)74q;*{margin:105 65;font:5%a;border-radius:53q
---

La cible du 29 décembre ressemble à un interrupteur, sur un fond vert grisé. Une pilule jaune très pâle est ronde à gauche et creusée à droite par un cercle. Un disque jaune est posé dans ce creux. Juraj Rojko dessine une pilule bien plus longue, qui continue au-delà du disque. Son bout droit est là, mais il est peint dans le vert du fond.

Les **Couleurs pédagogiques** montrent le bout caché de la pilule, et la **Vue large** montre la tuile qui remplit son côté gauche.

{% include animations/2024-12-29.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                        /* html et body */
  background:
    radial-gradient(
      1q,                  /* un cercle minuscule : seule sa forme compte */
      #EFCB5C 37q,         /* le disque jaune, rayon de 35px */
      #7C9A81 0 81em,      /* vert, jusqu'à 1296px sur html, 64,8px sur body */
      #FFF9C5)             /* jaune pâle ensuite */
    74q;                   /* la tuile part à droite de 69,9px */
  * {                      /* body */
    margin: 105 65;        /* 270 × 90px, au milieu */
    font: 5% a;            /* 1em = 0,8px */
    border-radius: 53q     /* des bouts ronds */
```

## Comment ça marche

### 1. Deux boîtes, un seul centre

Il n'y a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Celui qui est imbriqué ne vise que ce qui est dans html : seul body reçoit les marges, la petite police et les bouts ronds.

La page n'a pas de doctype, elle est donc en mode quirks. Les marges y marchent sans unité, et html et body remplissent la hauteur, moins leurs marges.

| | x | y | taille | 1em |
| --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px | 16px |
| body | 65 à 335 | 105 à 195 | 270 × 90px | 0,8px |

Les marges sont les mêmes des deux côtés, les deux boîtes ont donc le même centre, (200 ; 150).

### 2. Un disque, peint deux fois

Un `q` est un quart de millimètre, 0,945px. `74q` fait 69,9px. Cette valeur est seule après le dégradé, c'est donc la position horizontale. En hauteur, la tuile est alors centrée.

Elle décale la tuile de chaque boîte de la même distance. Les deux boîtes ont le même centre, donc les deux dégradés aussi : x = 200 + 69,9 = 269,9 et y = 150.

`37q`, 35px, ne dépend pas de la police. html et body peignent donc le même disque jaune au même endroit. Celui de body couvre celui de html.

### 3. Le vert qui se resserre

Après le jaune, le vert continue jusqu'à `81em`. Cette longueur suit la police.

- Sur html, cela fait 81 × 16 = 1296px. Tout est vert autour du disque, et ce fond va à tout le canevas.
- Sur body, `font:5%a` demande 5 % de 16px, et 81 × 0,8 = 64,8px. Le vert est un cercle autour du disque, et le reste est jaune pâle.

Si je demande la taille de police de body, mon Chrome répond 6px : c'est son minimum. Mais le `em` du dégradé suit toujours les 0,8px : dans le dégradé calculé, je lis `64.8px`. Avec un minimum de 12px dans les réglages, aucun pixel ne change.

Le vert demande la position 0. Une position ne peut pas venir avant la précédente, elle est donc repoussée à 37q, et le bord du disque est net. Le jaune pâle n'a pas de position. Il serait au bout du rayon, `1q`. Il est repoussé à 81em, et ce bord est net lui aussi.

### 4. La gauche vient de la tuile d'à côté

Une tuile a la taille de body : 270 × 90px. `74q` la décale vers la droite, elle commence donc à x = 134,9. À sa gauche, le fond se répète. Quand je coupe la répétition sur body, il ne reste rien de pâle entre x = 65 et x = 135.

Cette deuxième tuile a son propre disque et son propre cercle vert, centrés 270px plus à gauche, à x = −0,1. Ils restent hors de body, on ne voit donc que la partie pâle.

### 5. Deux bords, un seul point de la tuile

body a exactement la largeur d'une tuile. Son bord gauche et son bord droit montrent donc le même point de la tuile. Les deux sont à 65,1px d'un centre :

- le bord droit, x = 335, du centre situé à 269,9 ;
- le bord gauche, x = 65, du centre situé à −0,1.

`81em` fait 64,8px, le vert s'arrête donc 0,3px avant chaque bord. Avec `82em`, 65,6px, il va 0,5px trop loin. À droite, ce ne serait pas gênant. À gauche, ces mêmes 0,5px entament la pointe de la pilule : 8 pixels y deviennent presque verts, de y = 146 à y = 153.

### 6. Le rayon enlève les deux derniers coins

Le cercle vert atteint presque le bord droit au milieu, mais pas dans les coins. Ils sont à 79px de son centre. Sans le rayon, il reste deux coins pâles à droite.

`border-radius:53q` demande 50,1px. Deux rayons dépassent les 90px de la hauteur, le navigateur les réduit donc à 45px. Les deux bouts de body deviennent des demi-disques. Celui de gauche est le bout rond qu'on voit. Celui de droite enlève les deux coins pâles.

body est maintenant une pilule entière, de 270px de long. Sur la ligne y = 150, elle est pâle sur 140px, puis verte et jaune sur 130px. Ce vert est celui de html, la pilule semble donc s'arrêter à x = 205.

Je donne à chaque pixel de la cible la plus proche des trois couleurs. La cible et mon rendu changent de couleur aux mêmes endroits :

| | cible | mon rendu |
| --- | --- | --- |
| pointe gauche de la pilule, sur y = 150 | x = 65 | x = 65 |
| fond du creux, sur y = 150 | x = 205 | x = 205 |
| disque, sur y = 150 | x = 235 à 305 | x = 235 à 305 |
| disque, sur x = 270 | y = 115 à 185 | y = 115 à 185 |
| pilule, sur x = 150 | y = 105 à 195 | y = 105 à 195 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul fond fait deux travaux. Avec `#7C9A81` seul dans la première règle et le dégradé dans la seconde, la police ne sert plus : `radial-gradient(1q,#EFCB5C 37q,#0000 0 69q,#FFF9C5`. Ce code prend 127 caractères, et 109 pixels changent.
- Le vert doit s'arrêter en `em`. Avec `65px` (120 caractères aussi), html a son propre cercle vert, le canevas devient jaune pâle, et 94 757 pixels changent.
- La police doit être sur body seulement. Dans la première règle (120 caractères aussi), elle réduit aussi le `em` de html, et 101 402 pixels changent.
- `font` a besoin d'une taille et d'un nom, et `a` suffit. Sans lui (119 caractères), la déclaration est ignorée, il n'y a pas de pilule, et 12 374 pixels changent. Avec `font-size:5%`, la même image prend 124 caractères.
- Le `%` termine le nombre, le nom peut donc le toucher. Avec un espace, `5% a`, la même image prend 121 caractères.
- Avec `4%a`, le cercle vert est trop petit, et 2 566 pixels changent. Avec `6%a`, il est trop grand, et 1 877 pixels changent.
- `74q` prend un caractère de moins que `70px`, qui change 266 pixels. Avec `at 76%` dans le dégradé à la place (124 caractères), chaque boîte a son propre centre. Le disque de html dépasse alors du bout droit de body, et 527 pixels changent.
- Sans `74q` (117 caractères), le disque est au milieu de la pilule, avec un bout pâle de chaque côté, et 15 140 pixels changent.
- `37q` prend un caractère de moins que `35px`, pour la même image.
- Le `0` rend net le bord du disque. Sans lui (118 caractères), le jaune se fond dans le vert, et 104 045 pixels changent. Avec `37q` à sa place, la même image prend 122 caractères.
- `1q` permet au jaune pâle de se passer de position. Avec `circle` (124 caractères), le vert se fond dans le jaune pâle, et 12 374 pixels changent. Il faut alors un `0` après le jaune pâle, et la même image prend 126 caractères. Avec `0` à la place de `1q` (119 caractères), mon Chrome peint tout le canevas en jaune pâle.
- Le rayon doit seulement faire 45px ou plus. Avec `48q`, `99q` ou `1in`, j'obtiens la même image, en 120 caractères aussi. `47q` est un peu trop petit, et 213 pixels changent. Avec `45px`, la même image prend 121 caractères.
- `50%` donnerait des ellipses : 2 056 pixels changent, en 120 caractères aussi.
- Un seul rayon pour les quatre coins suffit. Avec `53q 0 0 53q` (128 caractères), les deux coins pâles reviennent à droite, et 609 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 124 caractères.
- Les règles sont imbriquées. Avec `*{` et `* *{` écrits l'un après l'autre, la même image prend 122 caractères. Avec `body{` à la place du `*{` imbriqué, elle en prend 123.
- Pas d'espace entre la `)` et `74q`. Avec un espace, la même image prend 121 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 130 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son vert est surtout `#7c9a82`, et son jaune `#efcb5b`. En donnant à chaque pixel la plus proche des trois couleurs, 117 pixels diffèrent de la cible dans mon Chrome (version 159 au moment d'écrire). Ils sont tous sur les courbes, à moins de 0,5px des bords.

En zoomant, on peut retrouver le bout de la pilule. Dans mon Chrome, les 0,3px laissés par `81em` font une ligne pâle très discrète près de x = 334, entre y = 129 et y = 170 : 45 pixels ne sont pas exactement verts. Avec `83em`, il n'en reste aucun, mais le vert entame la pointe gauche. La cible n'a pas cette ligne. Je ne l'ai pas mise dans l'animation.

La page n'a pas de texte, mais le cercle vert dépend de la taille de police par défaut. Avec 20px sur html au lieu de 16px, son rayon est de 81px, et 2 379 pixels changent. La police elle-même ne change rien : avec du monospace en 16px, j'obtiens la même image.

Tout tient dans la fenêtre, la page ne défile donc pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 29 868 pixels changent. Avec `px`, body n'a toujours pas de hauteur, et 21 353 pixels changent. Avec en plus des hauteurs de 300px et 90px, j'obtiens à nouveau la même image. Le juge de CSS Battle donne 100 % au code officiel.

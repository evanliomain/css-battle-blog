---
title: "Un décalage, deux tailles de boîte : deux anneaux sur une croix en 140 caractères"
ref: 2025-10-31
permalink: /fr/2025/10/31/un-decalage-deux-tailles-de-boite/
description: "Comment html et body, avec la même bordure et le même dégradé décalé, dessinent la croix et les deux anneaux de la cible CSS Battle du 31 octobre 2025."
target: /assets/targets/2025-10-31.png
target_url: https://cssbattle.dev/play/YEQNjn1SCZNiEFG89TBU
colors: ["#37a76f", "#000"]
player: h_blierzt
chars: 140
score: 705.33
match: 100
code: |
  <stylE>*{background:radial-gradient(#37A76F,32q,#000 0 74q,#37A76F 0)5cm 5cm;margin:-92%45%130-318;border:solid 5ch;*{margin:458-378-378 458
---

La cible du 31 octobre montre une croix noire sur un fond vert. Un anneau noir épais est collé à elle en haut à gauche, et un autre en bas à droite. H_Bliertz donne à html et à body la même bordure et le même dégradé. Chaque boîte pose un de ses coins sur le canevas, et les deux coins font la croix. Le dégradé dessine un anneau dans chaque boîte, et un seul décalage de 5cm amène les deux anneaux contre la croix.

La **Vue large** montre les deux boîtes, bien plus grandes que ce que le canevas laisse voir, et les **Couleurs pédagogiques** permettent de les distinguer.

{% include animations/2025-10-31.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                             /* html et body */
  background: radial-gradient(
    #37A76F, 32q,               /* vert jusqu'à 30,24px */
    #000 0 74q,                 /* noir jusqu'à 69,92px */
    #37A76F 0                   /* vert à nouveau */
  ) 5cm 5cm;                    /* 189px vers la droite, 189px vers le bas */
  margin: -92% 45% 130 -318;    /* html : 538 × 538px */
  border: solid 5ch;            /* 40px dans mon Chrome, en noir */
  * {                           /* body */
    margin: 458 -378 -378 458   /* 378 × 378px */
```

## Comment ça marche

### 1. html est un grand carré

Une marge en % se calcule sur la largeur, même pour le haut. Le canevas fait 400px de large, donc `-92%` fait -368px et `45%` fait 180px.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Une marge négative s'ajoute :

- largeur : 400 − 180 + 318 = 538px ;
- hauteur : 300 + 368 − 130 = 538px.

Le coin en bas à droite de html est en (220 ; 170). Le reste dépasse largement du canevas, en haut et à gauche.

### 2. Deux coins font la croix

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px. La bordure n'a pas de couleur, elle prend donc celle du texte : le noir.

À l'intérieur de ses bordures, html va de (-278 ; -328) à (180 ; 130). body commence 458px plus loin sur chaque axe, en (180 ; 130). C'est là que la bordure de droite et celle du bas de html se croisent. Les marges de -378px donnent ensuite à body une largeur de 458 − 458 + 378 = 378px, et autant en hauteur.

| | x | y | à l'intérieur des bordures |
| --- | --- | --- | --- |
| html | -318 à 220 | -368 à 170 | 458 × 458px |
| body | 180 à 558 | 130 à 508 | 298 × 298px |

Le canevas ne voit que les bordures de droite et du bas de html, et les bordures du haut et de gauche de body. Les deux coins se superposent sur un carré de 40 × 40px, au centre du canevas. Cela fait les quatre bras de la croix.

### 3. Un anneau dans le dégradé

1q est un quart de millimètre, soit 0,945px. Le dégradé a trois zones unies :

- du vert jusqu'à `32q`, 30,24px ;
- du noir jusqu'à `74q`, 69,92px ;
- du vert ensuite.

Les zones ne se fondent pas l'une dans l'autre. Une position de `0` est plus petite que la précédente, le navigateur la remonte donc à celle-ci. La couleur change d'un coup.

Le premier `32q` est seul entre deux virgules. C'est un indice de couleur (*color hint*) : il dit où placer le milieu du fondu entre le vert et le noir. Ici, il est tout au bout du fondu, le vert reste donc uni jusqu'à 30,24px.

### 4. Deux carrés, deux cercles

Sans mot-clé, un dégradé radial est une ellipse aux proportions de sa boîte. Les longueurs en `q` ne fixent que le rayon horizontal. Il faut donc des boîtes carrées pour avoir des cercles, et elles le sont : 458 × 458px et 298 × 298px.

Si j'enlève la dernière marge de body, sa largeur passe à 1 214px pour la même hauteur, et son anneau est écrasé.

### 5. Un décalage pour deux places

Sans position, chaque anneau est au centre de sa boîte : (-49 ; -99) pour html et (369 ; 319) pour body. `5cm 5cm` les déplace tous les deux de 188,98px sur chaque axe.

- **html** : l'anneau arrive en (140 ; 90), 40px avant le bord intérieur des bordures.
- **body** : l'anneau arrive en (558 ; 508), hors du canevas. Mais un fond se répète, ici tous les 298px. Il y a une copie 298px plus tôt, en (260 ; 210), 40px après le bord intérieur des bordures.

Le même décalage amène donc un anneau à la fin de sa boîte, et l'autre au début. Le fond de html couvre tout le canevas, mais ses copies suivantes sont à 458px : aucune n'est visible.

Les bordures sont peintes par-dessus les fonds. Elles couvrent la partie de chaque anneau qui touche la croix.

Sur la cible, je mesure :

| | centre | trou | bord extérieur |
| --- | --- | --- | --- |
| anneau en haut à gauche | (140 ; 90) | 60px de large | à 70px du centre |
| anneau en bas à droite | (260 ; 210) | 60px de large | à 70px du centre |

La barre verticale va de x = 180 à x = 220, et la barre horizontale de y = 130 à y = 170.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Tout est sur `*`. body n'a besoin que de sa propre marge. Sans cette règle (115 caractères), body sort du canevas, et 20 361 pixels changent : la moitié de la croix et l'anneau en bas à droite disparaissent.
- `*{…;*{` atteint body sans le nommer. Avec `}body{`, la même image prend 143 caractères, et avec `}&>*{` elle en prend 142.
- `5cm 5cm` place les deux anneaux. Sans lui (133 caractères), 19 741 pixels changent. Avec `4cm 4cm` (140 caractères aussi), 21 534 pixels changent.
- La répétition compte. Avec `no-repeat` en plus, l'anneau en bas à droite disparaît, et le vert aussi sur une bande à droite du canevas : 16 691 pixels changent.
- `5cm` prend deux caractères de moins que `189px`. Les deux ne sont pas tout à fait égaux : avec `189px 189px` (144 caractères), 817 pixels changent, tous sur les bords des anneaux.
- `#000 0 74q` donne deux positions à une seule couleur. Avec `#000 0,#000 74q`, la même image prend 145 caractères.
- Les positions `0` reprennent la précédente. Avec `#000 32q 74q`, ou avec `#37A76F 74q` à la fin, la même image prend 142 caractères.
- `32q` et `74q` prennent un caractère de moins que `30px` et `70px`. Avec ces valeurs (142 caractères), 344 pixels changent sur les bords des anneaux.
- `-92%45%` se passe d'espace après un `%`. Avec `-368 180 `, la même image prend 142 caractères.
- Pas besoin d'espace non plus avant un signe moins. Avec un espace devant chacune des trois autres marges négatives, la même image prend 143 caractères.
- Le `130` garde html carré. Avec `0` (138 caractères), html fait 668px de haut, les anneaux deviennent ovales, et 34 366 pixels changent.
- Le dernier `458` garde body carré. Sans lui (136 caractères), 15 408 pixels changent.
- `5ch` prend un caractère de moins que `40px` ou `10vw`. Chacune de ces deux valeurs donne la même image en 141 caractères.
- La bordure ne dit pas sa couleur. Avec `solid 5ch#000`, la même image prend 144 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 155 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 150 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 839 pixels diffèrent de la cible. Ils sont tous à moins de 1,2px du bord d'un anneau. Les bords rectilignes de la croix sont identiques. Avec `189px` à la place de `5cm`, 424 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 63 518 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 240px de haut, et 35 002 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

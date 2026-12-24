---
title: "Une bande blanche qui rétrécit avec la police : trois disques reliés en 184 caractères"
ref: 2025-09-21
permalink: /fr/2025/09/21/une-bande-blanche-qui-retrecit-avec-la-police/
description: "Comment un seul fond, lu avec deux tailles de police puis reflété, dessine les trois disques reliés de la cible CSS Battle du 21 septembre 2025."
target: /assets/targets/2025-09-21.png
target_url: https://cssbattle.dev/play/otGhmtVlOzmtMHEgsqWr
colors: ["#ffffff", "#5aa4b7", "#30383f"]
player: gunnar
chars: 184
score: 669.25
match: 100
code: |
  <style>*{background:conic-gradient(#FFF)0/52em 38q no-repeat,radial-gradient(1q,#FFF 1.67lh,#5AA4B7 0 53q,#30383F 0 52ch,#0000);*{margin:0 50%0 0;-webkit-box-reflect:right;font:2q/8pt'
---

La cible du 21 septembre montre trois disques turquoise alignés sur un fond gris-bleu foncé. Une bande blanche les relie. Elle finit en arrondi dans les deux disques des côtés, et elle traverse celui du milieu, où elle s'élargit en un cercle plus grand. Gunnar Bittersmann donne le même fond à html et à body. Le disque du milieu vient de html. Celui de gauche vient de body, où une police minuscule rétrécit une partie du dessin. Un reflet fait celui de droite.

Les **Couleurs pédagogiques** permettent de distinguer html, body et le reflet.

{% include animations/2025-09-21.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                   /* html et body */
  background:
    conic-gradient(#FFF)              /* la bande, blanc uni */
      0/52em 38q no-repeat,           /* à gauche, centrée en hauteur */
    radial-gradient(1q,               /* le disque, sous la bande */
      #FFF 1.67lh,                    /* centre blanc */
      #5AA4B7 0 53q,                  /* turquoise, jusqu'à 50,08px */
      #30383F 0 52ch,                 /* foncé, visible sur html seulement */
      #0000);                         /* puis transparent */
  * {                                 /* body */
    margin: 0 50%0 0;                 /* la moitié gauche */
    -webkit-box-reflect: right;       /* et son image en miroir */
    font: 2q/8pt'                     /* em, lh et ch plus petits */
```

## Comment ça marche

### 1. Deux boîtes, un seul fond

La page n'a pas de doctype, elle est donc en mode quirks, et html remplit le canevas : 400 × 300px. body remplit aussi la hauteur. Sa marge droite fait 50 % de 400px : il fait donc 200px de large et occupe la moitié gauche.

`*` donne le même fond aux deux. Le `*{…}` intérieur ne vise que ce qui est dans html. Il donne à body sa marge, son reflet et sa police.

Les deux couches utilisent deux sortes d'unités :

- `q` est fixe : 1q fait un quart de millimètre, soit 0,945px ;
- `em`, `lh` et `ch` suivent la police de chaque boîte.

| | html | body |
| --- | --- | --- |
| taille de police | 16px | 2q = 1,89px |
| hauteur de ligne | 18px | 8pt = 10,67px |
| `52em` : largeur de la bande | 832px | 98,27px |
| `1.67lh` : rayon du cercle blanc | 30,06px | 17,81px |
| `52ch` : fin de la partie foncée | 416px | 48,88px |
| `38q` : hauteur de la bande | 35,91px | 35,91px |
| `53q` : rayon du disque | 50,08px | 50,08px |

Ce sont les valeurs dans mon Chrome.

### 2. html dessine le disque du milieu

Le dégradé radial est centré sur html, en (200 ; 150). Il est blanc jusqu'à 30,06px, turquoise jusqu'à 50,08px, puis foncé jusqu'à 416px. Les coins du canevas sont à 250px du centre : la partie foncée couvre donc tout, et `#0000` ne se voit jamais ici.

La bande blanche est peinte par-dessus le dégradé. Dans `0/52em 38q`, le `0` est la position horizontale. La position verticale n'est pas écrite, elle vaut donc `center` : la bande est au milieu de la hauteur. Avec 832px de large, elle traverse tout le canevas. Le cercle blanc est plus grand que la bande, il dépasse donc en haut et en bas.

### 3. body dessine le disque de gauche

body fait 200px de large, son dégradé est donc centré en (100 ; 150). Le turquoise s'arrête toujours à 50,08px. Mais le cercle blanc est plus petit, et `52ch` ne fait plus que 48,88px, moins que `53q`. Un arrêt ne peut pas revenir avant le précédent. La partie foncée n'a plus aucune largeur, et `#0000` commence juste après le turquoise.

body est donc transparent autour de son disque, et le disque de html reste visible.

La bande de body s'arrête à x = 98,27, presque au centre du disque. Le cercle blanc a un rayon de 17,81px, et la moitié de la bande fait 17,95px : ils ont presque la même hauteur. Le cercle donne à la bande son bout arrondi, près de x = 118.

Entre x = 118 et x = 150, le turquoise de body couvre la bande de html. C'est pour cela que la bande semble s'arrêter dans le disque, puis repartir derrière lui.

### 4. Le reflet dessine le disque de droite

`-webkit-box-reflect:right` ajoute une image en miroir de body juste à côté de lui, de x = 200 à x = 400. Le disque arrive en (300 ; 150), et la bande entre maintenant par la droite. L'image en miroir est transparente aux mêmes endroits que body.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disques | 53 à 147, 153 à 247, 253 à 347 à y = 131, juste au-dessus de la bande | 100 à 200 |
| bande | 0 à 118, 150 à 250, 282 à 400 à y = 150 | 132 à 168 |
| cercle du milieu | 176 à 224 à y = 131 | 120 à 180 |

### 5. Pourquoi le dégradé a une taille de 1q

Avec une seule longueur, le dégradé est un cercle de 1q de rayon. Le dernier arrêt n'a pas de position, il va donc à la fin du dégradé : 1q. C'est bien avant 53q, il est donc repoussé jusqu'à l'arrêt précédent. Le passage du disque à `#0000` est net.

Avec `circle` à la place de `1q`, la fin est le coin le plus éloigné. Dans body, la partie foncée s'efface alors lentement, jusqu'à 180px du centre, et elle voile le disque du milieu.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le fond prend 118 caractères. Il est écrit une fois et sert trois fois : sur html, sur body et dans le reflet.
- `52em` joue deux rôles. Avec `832px` (185 caractères), la bande de body traverse toute sa boîte, et 2 582 pixels changent. Avec `98px` (184 caractères), la bande de html s'arrête trop tôt, et 1 697 pixels changent.
- `1.67lh` fait la même chose pour le cercle blanc. Avec `30px` (182 caractères), les disques des côtés ont le grand cercle, et 2 682 pixels changent. Avec `18px` (182 caractères), le disque du milieu le perd, et 874 pixels changent.
- `52ch,#0000` fait disparaître la partie foncée sur body. Si le dégradé finit à `#30383F 0` (173 caractères), body et son reflet cachent le disque du milieu, et 8 126 pixels changent.
- `1q` est aussi plus court que `circle` : avec `circle`, le code prend 188 caractères, et 56 652 pixels changent. Sans aucune taille (181 caractères), les disques deviennent des ellipses, et 61 328 pixels changent.
- Une seule valeur de position suffit pour la bande. Avec `50%` à la place de `0` (186 caractères), la bande de body est centrée sur son disque, et 2 630 pixels changent.
- `conic-gradient(#FFF)` est une couleur unie avec un seul arrêt. Avec `linear-gradient(#FFF)`, la même image prend 185 caractères.
- `margin:0 50%0 0` retire la marge par défaut de body et fixe sa largeur en même temps. Avec `margin:0;width:50%`, la même image prend 187 caractères.
- `font:2q/8pt'` fixe ensemble la taille de police et la hauteur de ligne. Avec `font-size:2q;line-height:8pt`, la même image prend 200 caractères.
- `font` a besoin d'un nom de police. Le `'` seul ouvre un nom vide, et la fin du fichier le ferme. Avec un nom d'une lettre, ` a`, la même image prend 185 caractères.
- `38q` prend un caractère de moins que `36px`, et `53q` un de moins que `50px`.
- `#0000` prend six caractères de moins que `transparent` : avec ce mot, la même image prend 190 caractères.
- `*{*{` est plus court que deux règles séparées : avec `*{…}&>*{…`, la même image prend 186 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 195 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 797 pixels diffèrent de la cible. 567 d'entre eux sont sur les bords des cercles, à moins de 1px de la courbe. Les 230 autres sont sur la dernière ligne de la bande, à y = 167 : `38q` fait un peu moins de 36px, cette ligne n'est donc pas tout à fait blanche. Avec `36px`, ces 230 pixels sont identiques à la cible, et seuls des pixels sur les bords des cercles diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, tout le canevas est blanc dans mon Chrome. Le juge de CSS Battle donne 100 % au code officiel.

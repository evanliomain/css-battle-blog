---
title: "Construit à l'envers, puis retourné : un casque avec deux yeux en 231 caractères"
ref: 2025-10-02
permalink: /fr/2025/10/02/construit-a-l-envers-puis-retourne/
description: "Comment une bordure, une liste de rayons avec une variable, un reflet et scale:-1 dessinent le casque corail de la cible CSS Battle du 2 octobre 2025."
target: /assets/targets/2025-10-02.png
target_url: https://cssbattle.dev/play/3yzGbToCiX03M5ANhtv6
colors: ["#ed736e", "#fff6e4"]
player: levito
chars: 231
score: 644.25
match: 100
code: |
  <p><style>*{scale:-1;border:5ch solid#ED736E;border-radius:var(--r,0 0)5in 5in}p{--r:;margin:-90 40;scale:.15.3}&{margin:30 90 90;border-top:0;background:#FEC8;>*{--r:6in 0;margin:-60 140 70;-webkit-box-reflect:right 35vw;font:5vw'
---

La cible du 2 octobre montre un casque audio corail sur un fond crème : un arceau épais, deux grandes oreillettes, et deux petits yeux ovales au milieu, comme un fantôme. Veit Lehmann dessine l'arceau avec html, une oreillette avec body et un œil avec p. Un reflet fait l'autre oreillette et l'autre œil. Le tout est construit à l'envers, et `scale:-1` le retourne.

Les **Couleurs pédagogiques** permettent de distinguer les boîtes de leur copie, et la **Vue large** montre où elles sont avant de se retourner.

{% include animations/2025-10-02.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide : un œil */
<style>
* {                             /* html, body et p */
  scale: -1;                    /* retourné dans les deux sens */
  border: 5ch solid#ED736E;     /* 40px sur html, 50px sur body et p */
  border-radius: var(--r, 0 0)5in 5in
}
p {
  --r:;                         /* vide : il ne reste que 5in 5in */
  margin: -90 40;
  scale: .15.3                  /* 100 × 100px devient 15 × 30px */
}
& {                             /* html */
  margin: 30 90 90;             /* 220 × 180px */
  border-top: 0;                /* ouvert d'un côté */
  background: #FEC8;            /* translucide, va au canevas */
  > * {                         /* body */
    --r: 6in 0;                 /* 6in 0 5in 5in */
    margin: -60 140 70;         /* 100 × 130px */
    -webkit-box-reflect: right 35vw;  /* une copie, 140px plus loin */
    font: 5vw'                  /* 5ch vaut maintenant 50px */
```

## Comment ça marche

### 1. Trois boîtes

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p. `*` donne aux trois la même bordure, la même liste de rayons et le même `scale`.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 310 | 30 à 210 | 220 × 180px |
| body, avant tout `scale` | 270 à 370 | -30 à 100 | 100 × 130px |
| body | 30 à 130 | 140 à 270 | 100 × 130px |
| p, avant tout `scale` | 360 à 460 | -70 à 30 | 100 × 100px |
| p | 162,5 à 177,5 | 135 à 165 | 15 × 30px |

### 2. html est un U

La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges, 300 − 30 − 90 = 180px. Sa largeur fait 400 − 2 × 90 = 220px.

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px sur html. `border-top:0` retire la bordure du haut : il reste deux branches et une barre en bas.

### 3. Une liste de rayons, trois formes

`border-radius:var(--r,0 0)5in 5in` change avec `--r`. Les quatre valeurs tournent dans le sens des aiguilles d'une montre, depuis le coin en haut à gauche.

| | `--r` | la liste | la forme |
| --- | --- | --- | --- |
| html | n'existe pas : le repli | `0 0 5in 5in` | seul le bas est arrondi |
| body | `6in 0` | `6in 0 5in 5in` | un seul coin carré |
| p | vide | `5in 5in` | les quatre coins sont arrondis |

Une variable vide n'est pas une variable absente. `--r:;` existe, `var()` n'utilise donc pas le repli : il ne met rien à cet endroit.

`5in` fait 480px, beaucoup trop pour ces boîtes. Le navigateur réduit alors tous les rayons d'une boîte du même facteur, jusqu'à ce qu'ils tiennent :

- sur html, les deux coins du bas se partagent 220px : 110px chacun. L'intérieur de la bordure a un rayon de 110 − 40 = 70px ;
- sur body, les deux coins à 5in se partagent 100px : 50px chacun. Celui à 6in garde la même proportion : 60px ;
- sur p, 50px partout : un disque.

### 4. body et p ne sont que des bordures

body a une police de `5vw`, soit 20px. Dans mon Chrome, `5ch` y vaut 50px. Ses marges de 140px de chaque côté ne laissent aucune largeur, les bordures gauche et droite se touchent donc : un bloc de 2 × 50 = 100px. Pour la hauteur, body remplit les 140px de l'intérieur de html, moins ses marges : 140 + 60 − 70 = 130px.

p reprend la police de body, ses bordures font donc 50px aussi. Comme il est vide, c'est un disque de 100 × 100px. `scale:.15.3` remplace le `-1` de `*`, et écrase le disque en un ovale de 15 × 30px.

### 5. Le reflet

`-webkit-box-reflect:right 35vw` fait une copie en miroir de body à sa droite, après un vide de 140px. p est dans body, l'œil est donc copié aussi. Il s'agit de la droite de body avant son `scale`.

### 6. Retourné deux fois

`scale:-1` retourne une boîte de gauche à droite et de haut en bas, autour de son centre. Cela fait un demi-tour.

- body se retourne d'abord. Sa boîte reste en place, mais sa copie passe de droite à gauche, et les yeux descendent entre les branches du U.
- html se retourne ensuite, avec tout son contenu. Le U devient l'arceau. La boîte de body passe d'en haut à droite à en bas à gauche, et sa copie revient à droite.

body s'est retourné deux fois, il est donc à l'endroit : son coin à 6in est en haut à gauche. Les oreillettes couvrent le bout des branches de html, de y = 140 à y = 210.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| arceau | 90 à 310 | à partir de 30 |
| oreillettes | 30 à 130, 270 à 370 | 140 à 270 |
| yeux | 163 à 178, 223 à 238 | 135 à 165 |

### 7. Un fond translucide

`#FEC8`, c'est `#FFEECC` avec une opacité de 53 %. Le fond de html va à tout le canevas, par-dessus du blanc. Dans mon Chrome, cela donne `#fff6e4`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite d'écrire trois listes. Avec `border-radius:5in` sur `*`, puis une liste complète sur html et une autre sur body, la même image prend 254 caractères.
- p hérite du `--r` de body. Sans `--r:;` (226 caractères), les yeux ont aussi un coin carré, et 230 pixels changent.
- Sans le repli, avec `var(--r)` (227 caractères), toute la déclaration échoue sur html. L'arceau a des coins carrés, et 7 656 pixels changent.
- `scale:-1` met les coins arrondis de html en haut, ce qui permet à html et à body de finir leur liste par le même `5in 5in`. Sans lui, il faut `5in 5in 0 0` pour html, une liste complète et d'autres marges pour body, et le code prend 240 caractères. 694 pixels de bord changent alors, d'un niveau de couleur au plus.
- `scale` doit être aussi sur body. Sur html seulement (231 caractères aussi), l'oreillette est à l'envers, et sa copie et les yeux sont hors du canevas. 10 613 pixels changent.
- Sans le reflet (200 caractères), il manque l'oreillette droite et un œil, et 8 875 pixels changent. Avec `left` (230 caractères), la copie est hors du canevas, et 8 911 pixels changent.
- `scale` fait de vrais ovales. Avec `margin:-55 82.5;border-width:15 7.5` à la place de la marge et du scale de p (241 caractères), les rayons font 7,5px dans les deux sens. Les yeux sont des pilules aux côtés droits, et 218 pixels changent.
- `.15.3` se passe d'espace : le deuxième point commence un nouveau nombre. Avec un espace, la même image prend 232 caractères.
- `font:5vw'` ouvre un nom de police qui n'est jamais fermé. Avec `font-size:5vw`, la même image prend 235 caractères. Sans police (221 caractères), les oreillettes ne font que 80px de large, les yeux sont plus petits et plus hauts, et 6 248 pixels changent.
- `6in` arrondit davantage un coin. Avec `5in 0` (231 caractères aussi), il fait 50px comme les deux autres, et 1 046 pixels changent.
- Sans `border-top:0` (218 caractères), une barre ferme l'arceau en bas, et 12 547 pixels changent.
- `>*` vise body, mais pas p. Avec `*` (230 caractères), p a aussi son propre reflet : il y a quatre yeux, et 1 045 pixels changent. Avec `body`, la même image prend 233 caractères.
- `35vw` prend un caractère de moins que `140px`. Avec `140px`, la même image prend 232 caractères.
- `#FEC8` prend deux caractères de moins que la couleur opaque `#FFF6E4`. Avec elle (233 caractères), 694 pixels de bord changent, d'un niveau de couleur au plus.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 247 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 242 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le fond est `#fff6e4`, et celui de la cible est `#fef6e2`. Les deux sont très proches, mais tout le fond diffère : 86 426 pixels au total. Avec `background:#FEF6E2`, 1 417 pixels diffèrent encore. Ils sont tous sur les bords des formes, à moins de 2px du trait.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 57 106 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, les oreillettes ne font que 100px de haut, et 6 418 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

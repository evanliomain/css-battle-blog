---
title: "Une police plus grande, une barre plus courte : trois barres encadrées en 102 caractères"
ref: 2026-02-03
permalink: /fr/2026/02/03/une-police-plus-grande-une-barre-plus-courte/
description: "Comment body, un paragraphe et deux titres, avec une seule bordure et un zoom qui se cumule, dessinent la cible CSS Battle du 3 février 2026."
target: /assets/targets/2026-02-03.png
target_url: https://cssbattle.dev/play/a66nbgcfqlZDVHlNhQ1x
colors: ["#556d7f", "#d99795"]
player: gabriele19
chars: 102
score: 751.31
match: 100
code: |
  <p><h1><h4><style>*>*{zoom:.5;background:#556D7F;border:64q solid#D99795;margin:70 200;*{margin:80 5ch
---

La cible du 3 février montre un cadre rose, plus haut que large, sur un fond gris-bleu. Dedans, il y a trois barres roses, et celle du milieu est un peu plus courte que les deux autres. Gabriele dessine le cadre avec la bordure de body, et les barres avec trois balises vides : un paragraphe, un h1 et un h4. Elles ont toutes la même marge, `5ch` sur les côtés, mais la police du h1 est deux fois plus grande. C'est ce qui raccourcit sa barre.

Avec les **Couleurs pédagogiques**, body et les trois barres ont chacun leur couleur.

{% include animations/2026-02-03.html lang=page.lang %}

## Le code, aéré

```css
<p><h1><h4>                       /* trois boîtes vides */
<style>
* > * {                           /* body, p, h1 et h4, pas html */
  zoom: .5;                       /* 0,5 pour body, 0,25 pour les autres */
  background: #556D7F;            /* celui de body remplit le canevas */
  border: 64q solid #D99795;      /* 30px pour body, 15px pour les autres */
  margin: 70 200;                 /* body : 35px et 100px */
  * {                             /* p, h1 et h4 */
    margin: 80 5ch                /* 20px, puis 10px ou 20px */
```

## Comment ça marche

### 1. Trois boîtes qui se suivent

Aucune des trois balises n'est fermée, mais elles ne se retrouvent pas les unes dans les autres. `<h1>` ferme le paragraphe, et `<h4>` ferme le h1 : un titre ne peut pas commencer directement dans un autre titre. p, h1 et h4 sont donc trois enfants de body, l'un sous l'autre. Le `<style>` se retrouve dans le h4, et il n'est pas affiché.

`*>*` veut dire un élément qui est l'enfant d'un autre. html n'a pas d'élément parent, il ne reçoit donc rien. body, p, h1 et h4 sont concernés. Le `*` intérieur vise ce qui se trouve dans ces éléments : il change donc la marge de p, h1 et h4, mais pas celle de body.

### 2. Un zoom qui compte deux fois

`zoom:.5` divise par deux toutes les longueurs d'un élément, et il s'applique aussi à ses enfants. Ici, les enfants ont en plus leur propre `zoom:.5`. Sur le canevas, les longueurs de body sont divisées par 2, et celles des trois autres par 4.

C'est comme ça qu'une seule bordure donne deux épaisseurs. `64q` font 60,47px :

- pour body, la moitié fait 30,24px, et Chrome dessine 30px ;
- pour p, h1 et h4, le quart fait 15,12px, et Chrome dessine 15px.

### 3. body est le cadre

Les marges de body font 70 / 2 = 35px en haut et en bas, et 200 / 2 = 100px sur les côtés. Sa largeur est de 400 - 100 - 100 = 200px.

La page n'a pas de doctype, body s'étire donc pour remplir la hauteur du canevas : 300 - 35 - 35 = 230px. Le cadre va de (100 ; 35) à (300 ; 265). Avec 30px de bordure, il reste 140 × 170px à l'intérieur, de (130 ; 65) à (270 ; 235).

html n'a pas de fond, le navigateur prend donc celui de body et le peint sur tout le canevas. Le gris-bleu est le même autour du cadre et dedans.

### 4. Trois barres sans hauteur

p, h1 et h4 sont vides, leur contenu fait donc 0px de haut. Il ne reste que leurs bordures : 15px en haut et 15px en bas, qui se touchent. Chaque boîte est une barre pleine de 30px de haut.

Elles ont aussi le fond gris-bleu, mais il ne se voit pas : les bordures couvrent toute la boîte.

### 5. Les mêmes 5ch, deux largeurs

`1ch` est la largeur du caractère 0 dans la police de l'élément. Dans mon Chrome, c'est ici la moitié de la taille de la police.

- p a une police de 16px. `5ch` font 40px, donc 10px sur le canevas. La barre fait 140 - 10 - 10 = 120px de large.
- h1 a une police de 32px, la taille que lui donne le navigateur. `5ch` font 80px, donc 20px sur le canevas. La barre fait 140 - 20 - 20 = 100px de large.
- h4 est en gras, mais sa police fait 16px, comme celle de p. Dans mon Chrome, un 0 en gras a la même largeur, et la barre fait 120px de large.

### 6. Le compte des hauteurs

L'autre marge, 80px, fait 20px sur le canevas pour les trois barres. Entre deux barres, les deux marges fusionnent en une seule : l'écart est de 20px et pas de 40.

De haut en bas, l'intérieur du cadre contient 20 + 30 + 20 + 30 + 20 + 30 + 20 = 170px. C'est exactement la place disponible. Les barres commencent à y = 85, 135 et 185.

Dans mon Chrome, le résultat est identique à la cible, au pixel près.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `<h4>` ferme le h1 tout seul. Avec `<p>` à la place (101 caractères), le paragraphe se place dans le h1, qui devient un petit cadre autour de lui, et 4 120 pixels changent. Avec `</h1><p>`, la même image prend 106 caractères.
- Parmi les titres, h4 est celui qui a la taille de police d'un paragraphe. Avec `<h3>` ou `<h5>`, la dernière barre a une autre largeur, et 120 pixels changent.
- `<p>` est la balise la plus courte pour la première barre. Avec `<h4>`, la même image prend 103 caractères.
- `5ch` dépend de la police. Avec `40`, un caractère de moins, les trois barres font 120px de large, et 600 pixels changent. Avec `2.5em`, la même image prend 104 caractères.
- Le zoom est rentable. Sans lui, les barres ont besoin de leur propre épaisseur de bordure : avec `border:32q`, `margin:35 100` et `border-width:15;margin:20 1.25ch`, la même image prend 113 caractères.
- `*>*` laisse html de côté. Avec `*` (100 caractères), html devient le cadre, body devient un deuxième cadre à l'intérieur, et 6 680 pixels changent.
- `*>*` atteint aussi les trois barres. Avec `&>*`, le code a la même longueur, mais la règle s'arrête à body : p, h1 et h4 n'ont plus de bordure, et 10 200 pixels changent.
- Le `*{` imbriqué est plus court qu'une nouvelle règle. Avec `}*>*>*{`, la même image prend 106 caractères.
- `64q` font un caractère de moins que `60px`. On ne peut pas descendre plus bas, car l'épaisseur est arrondie vers le bas : avec `63q`, le cadre fait 29px d'épaisseur, les barres 28px de haut, et 3 512 pixels changent.
- Le fond est dans la règle commune, où seul celui de body se voit. Avec `<body bgcolor=556D7F>` à la place, la même image prend 104 caractères.
- Le `#` se passe d'espace devant lui, et `.5` se passe de zéro. Avec `solid #D99795` ou `zoom:0.5`, la même image prend 103 caractères.
- Sans doctype, les marges se passent d'unité. Avec `70px 200px` et `80px 5ch`, la même image prend 108 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 112 caractères.

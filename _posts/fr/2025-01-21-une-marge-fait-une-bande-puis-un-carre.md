---
title: "Une marge fait une bande, puis un carré : un œil en losange en 98 caractères"
ref: 2025-01-21
permalink: /fr/2025/01/21/une-marge-fait-une-bande-puis-un-carre/
description: "Comment une marge et un outline, lus avec deux polices, dessinent la bande et les losanges de la cible CSS Battle du 21 janvier 2025."
target: /assets/targets/2025-01-21.png
target_url: https://cssbattle.dev/play/dJMnJn8VcxOjpGcJJ97c
colors: ["#2f5a76", "#bfe33a"]
player: beo
chars: 98
score: 757.19
match: 100
code: |
  <style>*{outline:solid+5.7em#2F5A76;margin:5em.43lh;*{background:#BFE33A;rotate:45deg;font:44%/52'
---

La cible du 21 janvier montre une bande vert citron sur un fond bleu ardoise. Un épais losange creux, de la couleur du fond, coupe la bande au milieu, et un losange vert citron est posé au centre. On dirait un œil. Beo écrit une seule marge et un seul outline, pour html et pour body. body a une autre police : la même marge laisse donc une large bande sur html, et presque un carré sur body. Le vert citron n'est pas une forme : c'est le canevas, vu à travers deux boîtes vides.

Les **Couleurs pédagogiques** permettent de distinguer les deux outlines, et la **Vue large** montre jusqu'où va celui de html.

{% include animations/2025-01-21.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html, et body aussi */
  outline: solid+5.7em#2F5A76;   /* 91px sur html, 40px sur body */
  margin: 5em.43lh;              /* 80px et 7,74px, puis 35,2px et 157,22px */
  * {                            /* body */
    background: #BFE33A;         /* va au canevas entier */
    rotate: 45deg;
    font: 44%/52'                /* un petit em, un énorme lh */
```

## Comment ça marche

### 1. Le vert citron est le canevas

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le `*` imbriqué ne vise que ce qui est dans html, donc body.

html n'a pas de fond. Dans ce cas, le fond de body va au canevas entier, et body ne le peint pas sur sa propre boîte. Sans l'outline, mon rendu est une image toute vert citron.

Pour vérifier, j'ai donné un fond blanc à html. La bande devient blanche, mais le losange du centre reste vert citron : body récupère son fond.

### 2. Le bleu autour de la bande est un outline

Le bleu a l'air d'être le fond, mais il est peint par-dessus. C'est l'outline de html. Un outline est dessiné autour de la boîte et ne prend pas de place.

Sur html, un em vaut 16px. `5.7em` font 91,2px, et Chrome garde des pixels entiers : 91px. La place à couvrir est de 80px en haut et en bas, et de moins de 8px sur les côtés. L'outline dépasse donc du canevas partout. La bande est html lui-même : une boîte vide, à travers laquelle on voit le canevas.

### 3. Une marge, deux formes

`margin:5em.43lh` a deux valeurs : la première pour le haut et le bas, la seconde pour les côtés. `em` est la taille de la police, et `lh` la hauteur d'une ligne de texte. Les deux dépendent de la boîte.

`font:44%/52'` donne à body une police de 44 % de 16, soit 7,04px, et une hauteur de ligne de 52 fois cette taille, soit 366,08px. L'`em` rétrécit, et le `lh` devient environ vingt fois plus grand. Voici ce que je mesure :

| | html | body, avant de tourner |
| --- | --- | --- |
| 1em | 16px | 7,04px |
| 1lh | 18px | 366,08px |
| marges du haut et du bas, `5em` | 80px | 35,2px |
| marges des côtés, `.43lh` | 7,74px | 157,22px |
| outline, `5.7em` | 91px | 40px |
| taille | 384,53 × 140px | 70,09 × 69,63px |

(0,43 × 366,08 font 157,41px, mais mon Chrome donne 157,22px.)

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 80 = 140px. body remplit html de la même façon : 140 − 2 × 35,2 = 69,6px. En largeur, 384,53 − 2 × 157,22 font 70,09px. La bande est devenue presque un carré.

### 4. Le carré tourne

`rotate:45deg` fait tourner body autour de son centre, qui est aussi celui du canevas, (200 ; 150). L'outline tourne avec lui.

- La boîte de body est transparente. Elle laisse voir le canevas : c'est le losange vert citron. Sa diagonale mesure 98,8px.
- L'outline est le losange creux, de 40px d'épaisseur. Il est peint par-dessus la bande, et il la coupe en deux.

D'une pointe à l'autre, l'outline fait 211,9px de haut. La bande n'en fait que 140. Les pointes du haut et du bas en sortent, et passent sur l'outline de html. Elles sont bleues sur bleu, on ne les voit donc pas. Avec un outline rouge sur body, elles apparaissent.

### 5. Face à la cible

À y = 150, au milieu de la bande, j'obtiens :

| | calculé | sur la cible |
| --- | --- | --- |
| bande | x = 7,73 à 392,27 | x = 8 à 392 |
| losange creux | x = 94,03 à 305,97 | x = 94 à 306 |
| losange du centre | x = 150,6 à 249,4 | x = 151 à 249 |

La bande va de y = 80 à y = 220 dans les deux cas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule marge suffit pour deux boîtes. Avec `margin:80 8` sur les deux, `margin:35 157` sur body, et sans le `/52`, le code prend 105 caractères. 1 123 pixels changent, tous à moins de 1px des bords en biais.
- Les marges des côtés ont besoin du `lh`. Avec `.5em` à sa place (97 caractères), les marges des côtés de body ne font que 3,52px. body est un ruban de 377px de large, qui devient une bande en biais, et 14 206 pixels changent.
- Les marges du haut et du bas ont besoin de l'`em`. Avec `80px` à la place de `5em` (99 caractères), body n'a plus de hauteur, et 14 795 pixels changent.
- `5.7em` a un rôle par boîte : au moins 80px sur html, et 40px sur body. Écrite avec `5em`, et `outline-width:40px` pour body, la même image prend 115 caractères.
- La décimale est là pour body. Avec `6em` (96 caractères), son outline fait 42px d'épaisseur, et 1 677 pixels changent. Avec `5em` (96 caractères aussi), il en fait 35, et 2 942 pixels changent.
- `/52` règle la largeur de body. Avec `/51` (98 caractères aussi), 2 200 pixels changent. Sans lui (95 caractères), une ligne de body fait 8px de haut, body est un long ruban, et 14 079 pixels changent.
- `font` a besoin d'un nom de police. Le `'` tout seul ouvre un texte vide, et la fin du fichier le ferme. Avec une lettre, `52 a`, la même image prend 99 caractères. Sans aucun nom (97 caractères), le navigateur ignore tout le `font` : body garde les grandes marges et l'outline de 91px, et 22 274 pixels changent.
- `font` règle la taille et la hauteur de ligne en une fois. Avec `font-size` et `line-height`, la même image prend 114 caractères.
- Le `+` devant `5.7em` est un simple signe plus. Un espace à sa place donne la même image, en 98 caractères aussi.
- `5em.43lh` n'a pas besoin d'espace : une unité ne peut pas contenir de point, elle s'arrête donc là. Avec l'espace, la même image prend 99 caractères. Le compte est le même avec un espace devant le `#` de l'outline.
- La deuxième règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 100 caractères.
- `rotate` est une propriété à part entière. Avec `transform:rotate(45deg)`, la même image prend 109 caractères. Sans tourner (85 caractères), body reste droit, et 7 357 pixels changent.
- Rien n'est fermé à la fin. Avec `'}}</style>` à la place de la dernière apostrophe, la même image prend 108 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 141 pixels diffèrent de la cible. Ils sont tous à moins de 1px des bords en biais, et pour 573 d'entre eux, l'écart est d'au plus 8 niveaux sur 255. Les bords droits de la bande sont identiques.

`lh` dépend de la police par défaut sur html. Une ligne y fait 18px de haut avec Times, ma police par défaut, et aussi avec Arial ou Helvetica. Avec Georgia ou Verdana, elle en fait 19 : les marges des côtés de html font 8,17px, body est un peu plus étroit, et 1 390 pixels changent.

La page ne doit pas avoir de doctype. Les marges ont des unités, elles marchent donc encore avec un doctype, mais les boîtes ne remplissent plus la hauteur : html ne fait que 35px de haut et body 0px, et 60 436 pixels changent. Avec en plus `height:140px` sur html et `height:69.625px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

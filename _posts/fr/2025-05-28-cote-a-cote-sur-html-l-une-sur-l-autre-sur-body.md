---
title: "Côte à côte sur html, l'une sur l'autre sur body : trois blocs en 125 caractères"
ref: 2025-05-28
permalink: /fr/2025/05/28/cote-a-cote-sur-html-l-une-sur-l-autre-sur-body/
description: "Comment les cinq mêmes ombres sur html et body, et une police de taille 0, dessinent les trois blocs à crans de la cible CSS Battle du 28 mai 2025."
target: /assets/targets/2025-05-28.png
target_url: https://cssbattle.dev/play/qGccN77CCxzVGWGbzh0Q
colors: ["#6592cf", "#eeb850"]
player: gunnar
chars: 125
score: 721.52
match: 100
code: |
  <style>*{color:EEB850;margin:-82 165 302;box-shadow:0 97q,-6.9ch 2in,6.9ch 2in,0 309q,0 0 0 99em#6592CF;*{margin:5-55;font:0'
---

La cible du 28 mai montre trois blocs jaune orangé empilés en colonne sur un fond bleu. Dans ceux du haut et du bas, le centre dépasse un peu en haut et en bas. Dans celui du milieu, c'est le centre qui est un peu plus court. Gunnar Bittersmann donne les cinq mêmes ombres à html et à body, et range les deux boîtes au-dessus du canevas. Une police de taille 0 sur body réunit ensuite deux de ses ombres et en supprime une troisième.

Les **Couleurs pédagogiques** permettent de distinguer les copies de html et celles de body, et la **Vue large** montre les deux boîtes au-dessus du canevas.

{% include animations/2025-05-28.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body aussi */
  color: EEB850;                /* le jaune orangé, sans son # */
  margin: -82 165 302;          /* html : 70 × 80px, au-dessus du canevas */
  box-shadow:
    0 97q,                      /* 91,7px plus bas : bloc du haut */
    -6.9ch 2in,                 /* 55,2px vers la gauche, ou 0 sur body */
    6.9ch 2in,                  /* 55,2px vers la droite, ou 0 sur body */
    0 309q,                     /* 292px plus bas : bloc du bas */
    0 0 0 99em#6592CF;          /* le fond, ou rien sur body */
  * {                           /* body */
    margin: 5-55;               /* 180 × 70px */
    font: 0'                    /* police de taille 0, donc ch et em à 0 */
```

## Comment ça marche

### 1. Deux boîtes au-dessus du canevas

Le navigateur ajoute html, head et body, et range la balise style dans head. Ni head ni `<style>` ne sont affichés. Il reste deux boîtes : html et body.

`*` vise les deux. Le `*` placé dans la règle ne vise que ce qui est dans html, donc body. body reçoit la couleur et les ombres de html, avec ses propres marges et sa propre police.

165px de chaque côté laissent 400 − 2 × 165 = 70px de large à html. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 + 82 − 302 = 80px. Avec -82px en haut, la boîte s'arrête 2px au-dessus du canevas.

`5-55` se lit comme deux valeurs, 5 et -55. body a 5px en haut et en bas, et -55px sur les côtés. En mode quirks, il remplit aussi la hauteur de html. Il fait donc 70 + 2 × 55 = 180px de large et 80 − 2 × 5 = 70px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 165 à 235 | -82 à -2 | 70 × 80px |
| body | 110 à 290 | -77 à -7 | 180 × 70px |

### 2. Quatre copies jaunes de html

Les quatre premières ombres n'ont ni flou ni agrandissement. Chacune est une copie exacte de la boîte. Elles n'ont pas de couleur non plus, elles prennent donc celle du texte, `color:EEB850`.

- `0 97q` descend de 91,7px. Un `q` est un quart de millimètre, soit 0,945px.
- `-6.9ch 2in` et `6.9ch 2in` descendent de 192px, et vont de 55,2px vers la gauche et vers la droite. Sur html, la police fait 16px, et dans mon Chrome un 0 fait 8px de large : 6,9 × 8 = 55,2px.
- `0 309q` descend de 292px.

Cela donne une copie en haut, deux côte à côte au milieu, et une en bas.

### 3. La cinquième ombre fait le fond

`0 0 0 99em#6592CF` ne bouge pas. Elle s'agrandit de 99 × 16 = 1584px de chaque côté, ce qui suffit pour peindre tout le canevas en bleu.

C'est la dernière de la liste, et la première ombre d'une liste est peinte au-dessus. Le bleu passe donc sous les quatre copies jaunes.

Une ombre n'est pas peinte sous sa propre boîte, et html n'a pas de fond. C'est une raison de garder la boîte hors du canevas. Avec html descendu de 100px, `margin:18 165 202`, un trou blanc de 70 × 80px apparaît.

### 4. Une police de taille 0 sur body

`font:0'` donne à body une police de taille 0. Le raccourci font a aussi besoin d'un nom de police, et l'apostrophe en ouvre un qui n'est jamais fermé. Avec cette police, `1ch` et `1em` font tous les deux 0. Les cinq mêmes ombres donnent alors autre chose :

| | sur html | sur body |
| --- | --- | --- |
| `0 97q` | 91,7px vers le bas | 91,7px vers le bas |
| `-6.9ch 2in` | 55,2px à gauche, 192px vers le bas | 192px vers le bas |
| `6.9ch 2in` | 55,2px à droite, 192px vers le bas | 192px vers le bas |
| `0 309q` | 292px vers le bas | 292px vers le bas |
| `0 0 0 99em` | 1584px d'agrandissement | aucun agrandissement |

Les deux copies du milieu de body tombent au même endroit, au centre. La bleue garde la taille de sa boîte, au-dessus du canevas.

Ce dernier point est important. Les ombres de body sont peintes par-dessus celles de html. Si body gardait sa police de 16px, son bleu couvrirait les quatre copies de html, et son bloc du milieu ferait 180 + 2 × 55,2 = 290,4px de large.

### 5. Trois blocs

Les copies de body font 180 × 70px, celles de html 70 × 80px. Elles sont centrées à la même hauteur, html dépasse donc de 5px en haut et en bas.

En haut et en bas du canevas, il y a une copie de html, au centre du bloc. Au milieu, il y en a deux, une à chaque bout. Elles laissent 180 − 2 × 70 = 40px entre elles, où l'on ne voit que la copie de body.

Sur la cible, je mesure :

| Bloc | dû à body | dû à html |
| --- | --- | --- |
| haut | x 110 à 290, y 15 à 85 | x 165 à 235, y 10 à 90 |
| milieu | x 110 à 290, y 115 à 185 | x 110 à 180 et 220 à 290, y 110 à 190 |
| bas | x 110 à 290, y 215 à 285 | x 165 à 235, y 210 à 290 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `font:0'` remplace une seconde liste d'ombres. Avec `box-shadow:0 97q,0 2in,0 309q` écrit pour body à sa place, la même image prend 147 caractères.
- Sans `font:0'` et son point-virgule (117 caractères), le bleu de body couvre les copies de html, le bloc du milieu devient trop large, et 11 010 pixels changent.
- L'apostrophe est nécessaire. Avec `font:0` (124 caractères), la déclaration est ignorée, et les mêmes 11 010 pixels changent. `font:0 a` donne la même image en 126 caractères, et `font-size:0` en 129.
- Les ombres du milieu ont besoin d'une unité qui suit la police. Avec `55px` à la place de `6.9ch` (123 caractères), elles ne se rejoignent pas au centre sur body, et 7 740 pixels changent. Avec `3.45em`, la même image prend 127 caractères.
- La décimale de `6.9ch` compte. Avec `7ch` (121 caractères), les bouts du bloc du milieu vont 1px trop loin de chaque côté, là où html les dessine, et 180 pixels changent.
- L'agrandissement a besoin d'une telle unité, lui aussi. Avec `4in` (124 caractères), il reste présent sur body : les copies de html sont cachées, et 3 240 pixels changent.
- `9em` (124 caractères) ne fait que 144px. Le bleu ne couvre qu'une partie du canevas, et 47 614 pixels changent.
- Le bleu doit être en dernier. Écrit en premier (125 caractères aussi), il couvre les copies de html, et 3 240 pixels changent.
- L'ombre bleue prend un caractère de moins que `background:#6592CF`, qui donne la même image en 126 caractères.
- La troisième valeur de `margin:-82 165 302` fixe la hauteur. Avec `-82 165` (121 caractères), html fait 464px de haut. Il traverse tout le canevas et y laisse un trou blanc, et 33 540 pixels changent.
- `color` sert à quatre ombres. Avec `#EEB850` écrit dans chacune d'elles, la même image prend 140 caractères.
- Dans `color`, le mode quirks accepte la valeur sans son `#`. Avec le `#`, la même image prend 126 caractères. Dans `box-shadow`, le `#` ne peut pas partir. Avec un espace à sa place (125 caractères aussi), toute la déclaration est ignorée, et le canevas est blanc.
- `2in` prend deux caractères de moins que `192px`, et il est écrit deux fois. Avec `192px`, la même image prend 129 caractères.
- `97q` et `309q` prennent un caractère de moins que `92px` et `292px`. Avec `92px` (126 caractères), le bloc du haut bouge de moins de 0,4px, et 430 pixels changent légèrement.
- `5-55` se passe d'espace avant le signe moins, et `99em#6592CF` avant le `#`. Avec l'un ou l'autre de ces espaces, la même image prend 126 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 136 caractères.
- Les règles sont imbriquées. Avec la seconde écrite après la première, `}*>*{`, la même image prend 127 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` à la place de la dernière apostrophe, la même image prend 135 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 110 pixels diffèrent de la cible. Ils sont tous sur les bords des blocs. `97q`, `309q` et `6.9ch` ne tombent pas sur des pixels entiers. Chrome mélange donc les deux couleurs le long de ces bords, qui sont à moins de 0,4px de ceux de la cible. Avec `92px`, `292px` et `55px` pour html, et `0 92px,0 2in,0 292px` pour body, aucun pixel ne diffère. L'animation montre les formes là où la cible les place.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et la couleur sans `#` aussi. Deux barres noires traversent une page bleue, avec une troisième tout en bas et une blanche tout en haut, et 54 720 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne fait que 5px de haut et body n'a pas de hauteur, et 39 710 pixels changent. Avec en plus des hauteurs de 80px et 70px, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

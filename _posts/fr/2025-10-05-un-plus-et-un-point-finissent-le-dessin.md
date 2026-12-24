---
title: "Un plus et un point finissent le dessin : quatre disques et une croix en 153 caractères"
ref: 2025-10-05
permalink: /fr/2025/10/05/un-plus-et-un-point-finissent-le-dessin/
description: "Comment une seule bordure en pointillés sur body, un signe plus et un point dessinent les quatre disques et la croix de la cible CSS Battle du 5 octobre 2025."
target: /assets/targets/2025-10-05.png
target_url: https://cssbattle.dev/play/jtkTuDKSIzeMig3roFbO
colors: ["#ac5353", "#222222"]
player: h_blierzt
chars: 153
score: 693.06
match: 100
code: |
  <h1>+<p>.<stylE>&>*{background:#AC5353;font:460%a;margin:40 110;border:dotted;color:#222;border-width:60 0 180;*{margin:-64%48;*{margin:-321%21;font:1lh'
---

La cible du 5 octobre montre un grand disque presque noir sur un fond rouge brique atténué. Une croix fine est posée dessus. Il y a un disque moyen à chaque bout de sa barre horizontale, et un petit disque au sommet. H_Bliertz dessine les trois plus gros disques avec une seule bordure, en pointillés, sur body. La croix est un `+` et le petit disque est un point, tapés tous les deux dans la page.

Les **Couleurs pédagogiques** permettent de distinguer la bordure des deux caractères, et la **Vue large** montre les boîtes qui dépassent du canevas.

{% include animations/2025-10-05.html lang=page.lang %}

## Le code, aéré

```css
<h1>+                       /* la croix, en gras */
<p>.                        /* le petit disque, dans le h1 */
<stylE>
& > * {                     /* body (et head, pas affiché) */
  background: #AC5353;      /* va au canevas */
  font: 460% a;             /* 73,6px */
  margin: 40 110;           /* 180px de large */
  border: dotted;
  color: #222;              /* le texte et la bordure */
  border-width: 60 0 180;   /* haut, côtés, bas */
  * {                       /* h1 */
    margin: -64% 48;        /* monte de 115,2px, 84px de large */
    * {                     /* p */
      margin: -321% 21;     /* monte de 269,6px, 42px de large */
      /* la taille du point : une ligne du h1 */
      font: 1lh'
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

Rien n'est fermé dans le HTML. Le h1 est encore ouvert quand p commence, p va donc dans le h1, et `<style>` va dans p. style et head ne sont pas affichés.

En dehors de toute autre règle, `&` vise html. `&>*` vise donc body, le premier `*` imbriqué atteint le h1, et le `*` le plus à l'intérieur donne à p sa propre marge et sa propre police. Dans mon Chrome, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| body | 110 à 290 | 40 à 280 | 180 × 240px |
| h1 | 158 à 242 | -15,2 à 78,2 | 84 × 93,4px |
| p | 179 à 221 | -115,8 à 78,2 | 42 × 194px |

html n'a pas de fond à lui, celui de body va donc à tout le canevas.

### 2. Une bordure, trois disques

`margin:40 110` laisse 400 − 2 × 110 = 180px à body. `border:dotted` donne le style, puis `border-width:60 0 180` donne l'épaisseur : 60px en haut, rien sur les côtés, 180px en bas.

Les points d'une bordure `dotted` épaisse sont ronds, et aussi larges que la bordure est épaisse. C'est donc l'épaisseur qui fixe la taille des disques :

- en haut, deux points de 60px, avec 60px entre les deux : 3 × 60 = 180px ;
- en bas, un seul point de 180px, toute la largeur de body.

Le contenu de body ne prend pas de hauteur, comme le montrent les sections suivantes. Les deux bordures se touchent : 60 + 180 = 240px.

### 3. La croix est un signe plus

`font:460%a` fait 460 % des 16px par défaut : 73,6px. Le navigateur met un h1 en gras et le fait deux fois plus gros que son parent, le `+` fait donc 147,2px. Aucune police ne s'appelle `a` sur mon ordinateur, et mon Chrome prend Times.

Le `+`, avec le blanc qui l'entoure, fait 83,9px de large. Les marges de 48px sur les côtés laissent 180 − 2 × 48 = 84px au h1. Le caractère remplit sa boîte, et body est centré : le `+` l'est donc aussi.

Sans ses marges verticales, le h1 commencerait sous la bordure du haut, à y = 100. Sa ligne fait 169px de haut et repousserait le grand disque vers le bas. Une marge en % se compte sur la largeur du parent, même en haut : 64 % de 180px font 115,2px. Le h1 monte donc à y = -15,2. La même marge en bas reprend la place qui reste, et le contenu de body n'a de nouveau plus de hauteur.

Les bouts du `+` entrent de plus de 8px dans les deux disques moyens. On ne voit donc pas où la barre horizontale s'arrête.

### 4. Le petit disque est un point

p vient après le `+`, à la ligne suivante. `1lh`, utilisé comme taille de police, est la hauteur de ligne du parent. Dans mon Chrome, cela fait 169px. Le raccourci `font` retire aussi le gras.

p monte de 321 % de la largeur du h1 : 3,21 × 84 = 269,6px. Le point se retrouve au-dessus du `+`. Les marges de 21px sur les côtés laissent 84 − 2 × 21 = 42px, et le point fait 42,25px de large avec son blanc.

### 5. Une couleur pour le texte et la bordure

`border:dotted` n'a pas de couleur. Dans ce cas, une bordure prend la couleur du texte. `color:#222` peint donc les trois disques de la bordure, le `+` et le point.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| grand disque | 110 à 290 | 100 à 280 | 180px |
| disques moyens | 110 à 170, 230 à 290 | 40 à 100 | 60px |
| petit disque | 190 à 210 | 20 à 40 | 20px |
| barre verticale | 195 à 205 | jusqu'à 100 | 10px d'épaisseur |
| barre horizontale | 170 à 230 | 65 à 75 | 10px d'épaisseur |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure fait trois disques. Avec `border-top:60px dotted` et `border-bottom:45vw dotted`, la même image prend 166 caractères.
- `border:dotted` vient avant `border-width`, car il remet l'épaisseur à sa valeur de départ. `border-style:dotted` donne la même image, en 159 caractères.
- Le 0 de `60 0 180` retire les côtés. Avec `60 180` (151 caractères), body a des bordures de 180px à gauche et à droite, et 35 658 pixels changent.
- La couleur est écrite une seule fois. Avec `border:dotted#222` et sans `color` (146 caractères), le texte devient noir, et 2 626 pixels changent. Avec la couleur aux deux endroits, la même image prend 157 caractères.
- `<h1>` met le `+` en gras et double sa taille. Avec `<div>` (154 caractères), le `+` ne fait que 73,6px, sans gras, et 2 654 pixels changent.
- `&>*` laisse html de côté. Avec `*` (151 caractères), html reçoit aussi les marges et la bordure, chaque boîte descend d'un niveau, et 35 574 pixels changent. `body` à la place de `&>*` donne la même image en 154 caractères.
- Les règles sont imbriquées. Avec `}h1{` et `}p{`, la même image prend 154 caractères.
- Après un `%`, pas besoin d'espace : `460%a`, `-64%48`, `-321%21`. Avec `4.6em a`, la même image prend 155 caractères. Avec `-115 48`, elle en prend 154.
- `1lh` prend deux caractères de moins que `169px` : avec cette valeur, la même image prend 155 caractères. Sans police sur p (143 caractères), le point est en gras, à 147,2px, et plus haut. 749 pixels changent.
- Sans `font:460%a` (142 caractères), le `+` ne fait que 32px, et 2 327 pixels changent.
- Sans la marge de p (138 caractères), p repousse le grand disque de 132,6px vers le bas, et 20 891 pixels changent.
- Les longueurs n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 165 caractères.
- `font` a besoin d'une police après la taille. Un seul `'` ouvre une chaîne au nom vide, et la fin du code la ferme. Avec `1lh a`, la même image prend 154 caractères.
- Rien n'est fermé à la fin. Avec `'}}}</style>` en plus, la même image prend 165 caractères.

## Si vous l'essayez chez vous

Le `+` et le point viennent de la police, et celle que prend mon Chrome (version 159 au moment d'écrire) ne convient pas. 2 570 pixels diffèrent de la cible. 1 488 sont autour du `+` et du point, les 1 082 autres sont à moins de 1px du bord d'un des trois gros disques. Avec Times, les barres de mon `+` font 15px d'épaisseur et pas 10, la barre horizontale va de y = 71,3 à y = 86,4, et le point va de x = 197,1 à x = 216.

J'ai aussi essayé Times New Roman à la place des deux polices. L'image se rapproche : les barres font au plus 9,5px d'épaisseur, à partir de x = 195,5 et de y = 65,5, et le point va de x = 191 à x = 209,4. Mais son sommet est à y = 22,9 et pas 20, et 1 410 pixels diffèrent.

La page ne doit pas avoir de doctype. Avec un doctype, les longueurs sans unité sont ignorées, et 37 389 pixels changent. Avec un doctype et `px`, j'obtiens la même image que sans doctype. Le juge de CSS Battle donne 100 % au code officiel.

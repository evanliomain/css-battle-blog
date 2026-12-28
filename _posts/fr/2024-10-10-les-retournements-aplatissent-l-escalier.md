---
title: "Les retournements aplatissent l'escalier : trois disques et trois rectangles en 157 caractères"
ref: 2024-10-10
permalink: /fr/2024/10/10/les-retournements-aplatissent-l-escalier/
description: "Comment trois boîtes imbriquées, avec les deux mêmes bordures et le même retournement, dessinent les trois disques et les trois rectangles de la cible CSS Battle du 10 octobre 2024."
target: /assets/targets/2024-10-10.png
target_url: https://cssbattle.dev/play/AfhbabYvyhJcXscqCios
colors: ["#62306d", "#e38f66", "#aa445f"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 157
score: 689.58
match: 100
code: |
  <p><style>&{translate:25vw 40q;background:#62306D}*{scale:1-1;border-block:dotted 75q#E38F66;border-top:solid 110px#AA445F;height:65;width:70;*{margin:-90 65
---

La cible du 10 octobre montre deux rangées de trois formes sur un fond violet. En haut, un rectangle framboise est entre deux disques orange. En bas, c'est l'inverse : un disque entre deux rectangles. James Whitehead met trois boîtes l'une dans l'autre. Chacune contient un rectangle, un vide et un disque, et chacune est 20px plus bas que son parent. Cela fait un escalier. La même règle retourne ensuite chaque boîte, et l'escalier devient deux rangées bien droites.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre l'escalier qui dépasse du canevas.

{% include animations/2024-10-10.html lang=page.lang %}

## Le code, aéré

```css
<p>                                  /* body > p, vide : la troisième boîte */
<style>
& {                                  /* html */
  translate: 25vw 40q;               /* 100px à droite, 37,8px plus bas */
  background: #62306D                /* le canevas */
}
* {                                  /* html, body et p */
  scale: 1-1;                        /* même largeur, hauteur retournée */
  border-block: dotted 75q#E38F66;   /* en haut et en bas : un gros point */
  border-top: solid 110px#AA445F;    /* celui du haut devient un rectangle */
  height: 65;                        /* le vide entre les deux */
  width: 70;
  * {                                /* body et p */
    margin: -90 65                   /* 90px plus haut, 65px à droite */
```

## Comment ça marche

### 1. Un rectangle, un vide, un disque

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p. La règle `*` donne la même chose aux trois.

`border-block` regroupe la bordure du haut et celle du bas. Les deux sont en pointillés et orange. `border-top` vient après, et remplace celle du haut par une bordure pleine de 110px, couleur framboise.

`75q` fait 70,87px. Mon Chrome utilise 70px pour la bordure. Un point est aussi large que la bordure est épaisse, et la boîte fait aussi 70px de large : il y a la place pour un seul point. C'est le disque.

Sans les retournements, chaque boîte contient, de haut en bas :

- un rectangle de 70 × 110px ;
- un vide de 65px de haut ;
- un disque de 70px de large.

Au total, 110 + 65 + 70 = 245px. Les boîtes n'ont pas de fond, le vide reste donc violet.

### 2. Un escalier

Un enfant commence à l'intérieur des bordures de son parent. body commence donc 110px sous le haut de html, juste sous le rectangle. `margin:-90 65` le remonte de 90px : il reste 110 − 90 = 20px. Cette marge le pousse aussi de 65px à droite.

p fait la même chose dans body. J'ai retiré le `scale` pour vérifier : les trois boîtes commencent à y = 37,8, puis 57,8, puis 77,8. Les trois rectangles sont en haut, les trois disques en bas, et chaque boîte est 20px plus bas que la précédente.

### 3. Trois retournements qui s'ajoutent

`scale:1-1` contient deux valeurs, 1 et -1. La première garde la largeur. La seconde retourne la hauteur. Chaque boîte se retourne autour de son propre centre, avec tout ce qu'elle contient.

- html se retourne une fois. Il est à l'envers : son disque est en haut.
- body se retourne avec html, puis tout seul. Deux retournements : il est à l'endroit, et son rectangle est en haut.
- p se retourne avec html, avec body, puis tout seul. Trois retournements : il est de nouveau à l'envers.

Une seule règle donne donc un disque, un rectangle, un disque dans la rangée du haut, et l'inverse dans celle du bas.

### 4. La marche se retourne aussi

Les 20px de l'escalier sont dans les boîtes qui se retournent. Dans html, qui est à l'envers, 20px plus bas devient 20px plus haut : body est au-dessus de html. Dans body, qui est à l'endroit, 20px plus bas reste plus bas : p est 20px sous body, de retour à la hauteur de html.

| | x | y | en haut |
| --- | --- | --- | --- |
| html | 100 à 170 | 37,8 à 282,8 | le disque |
| body | 165 à 235 | 17,8 à 262,8 | le rectangle |
| p | 230 à 300 | 37,8 à 282,8 | le disque |

Le rectangle fait 40px de haut de plus que le disque. Comme body est 20px plus haut que les deux autres, le rectangle de la rangée du haut dépasse les disques de 20px en haut et en bas. C'est pareil dans la rangée du bas.

### 5. 5px en commun

Les boîtes font 70px de large, mais elles n'avancent que de 65px. Deux voisines partagent 5px. Un enfant est peint par-dessus son parent, la forme de droite est donc toujours devant : le rectangle du haut coupe le disque de gauche, et le disque de droite couvre le bord du rectangle.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disque de gauche | 100 à 170, visible jusqu'à 165 | 37 à 107 |
| rectangle du haut | 165 à 235 | 17 à 127 |
| disque de droite | 230 à 300 | 37 à 107 |
| rectangle de gauche | 100 à 170 | 172 à 282 |
| disque du bas | 165 à 235, visible jusqu'à 230 | 192 à 262 |
| rectangle de droite | 230 à 300 | 172 à 282 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `scale:1-1;` coûte 10 caractères et fait les deux rangées. Sans lui (147 caractères), il reste l'escalier, et 41 990 pixels changent.
- Le 1 est important. Avec `scale:-1` (156 caractères), chaque boîte est aussi retournée de gauche à droite : body passe à gauche de html, p revient sur html, et 34 957 pixels changent.
- Pas d'espace dans `1-1`. Avec un espace, la même image prend 158 caractères.
- `border-block` prend un caractère de moins que `border-bottom`, qui donne la même image en 158 caractères. La bordure du haut qu'il ajoute est remplacée juste après.
- L'ordre compte donc. Avec `border-top` avant `border-block` (157 caractères aussi), toutes les formes sont des disques, et 23 115 pixels changent.
- `border` est encore plus court, mais il met aussi une bordure en pointillés à gauche et à droite. Chaque boîte fait 210px de large (151 caractères), et 41 567 pixels changent.
- `75q` prend un caractère de moins que `70px`, qui donne la même image en 158 caractères.
- La marge est dans son propre `*` imbriqué, html ne la reçoit donc pas. Sans l'imbrication (155 caractères), html bouge aussi, de 65px à droite et de 90px vers le haut, et 50 810 pixels changent.
- Le -90 annule presque toute la bordure de 110px. Avec `margin:0 65` (155 caractères), body est 110px plus haut que html, et 14 482 pixels changent.
- Le fond est seulement pour html. Sur `*` (157 caractères aussi), body et p sont remplis de violet, et ils cachent leur parent dans les 5px partagés. 1 310 pixels changent : 741 dans ces deux bandes, et 569 autres d'un seul niveau sur 255.
- `<p>` fait un tiers de l'image pour 3 caractères. Sans lui (154 caractères), la colonne de droite disparaît, et 11 717 pixels changent.
- `25vw` prend un caractère de moins que `100px`, qui donne la même image en 158 caractères.
- La hauteur, la largeur et les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 165 caractères.
- La dernière règle est imbriquée. Écrite après l'autre, avec `}* *{`, la même image prend 159 caractères.
- Pas d'espace avant le `#` des bordures. Chacun coûterait un caractère, pour la même image en 158.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 167 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 165 pixels diffèrent de la cible. `40q` fait 37,8px, et la cible place ses formes sur des pixels entiers, 0,8px plus haut. 420 de ces pixels sont les bords du haut et du bas des rectangles. Les 745 autres sont sur les bords des disques. Avec `37px` à la place de `40q` (158 caractères), les rectangles sont identiques, et il reste 680 pixels, tous sur les bords des disques, à moins de 0,8px de la courbe.

La page ne doit pas avoir de doctype. Avec un doctype, la hauteur, la largeur et les marges sans unité sont ignorées, et 50 530 pixels changent. Avec `px` sur ces quatre valeurs, l'image est la même avec un doctype. Le juge de CSS Battle donne 100 % au code officiel.

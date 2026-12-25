---
title: "html reste sous le canevas : un bloc gris aux deux coins sombres en 99 caractères"
ref: 2025-02-18
permalink: /fr/2025/02/18/html-reste-sous-le-canevas/
description: "Comment quatre ombres d'une boîte garée sous le canevas dessinent toute la cible CSS Battle du 18 février 2025, fond compris."
target: /assets/targets/2025-02-18.png
target_url: https://cssbattle.dev/play/oUZysuJBIGYxun0huU3N
colors: ["#46ba67", "#d9d9d9", "#343d42"]
player: eguiluz
chars: 99
score: 755.69
match: 100
code: |
  <style>&{color:D9D9D9;box-shadow:0-52vw,0-92vw 0-5pc,0-3in#343d42,0 0 0 9in#46ba67;margin:97%50-328
---

La cible du 18 février montre un grand bloc gris clair sur un fond vert vif. Il descend jusqu'au bord du bas, et chacun de ses deux coins du haut est un carré sombre. David Eguiluz dessine le tout avec les ombres d'une seule boîte, html. La boîte elle-même est plus bas que le canevas, là où personne ne la voit. Ses quatre ombres font tout le travail, même le fond vert.

La **Vue large** montre où se trouve html, et les **Couleurs pédagogiques** permettent de distinguer les quatre ombres.

{% include animations/2025-02-18.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  color: D9D9D9;                /* le gris des ombres 1 et 2 */
  box-shadow:
    0-52vw,                     /* 1. le grand bloc gris, 208px plus haut */
    0-92vw 0-5pc,               /* 2. le gris entre les carrés */
    0-3in#343d42,               /* 3. les carrés sombres, 288px plus haut */
    0 0 0 9in#46ba67;           /* 4. le fond vert */
  margin: 97%50-328             /* html : 300 × 240px, dès y = 388 */
```

## Comment ça marche

### 1. Une boîte, sous le canevas

Le code n'a qu'une balise `<style>`, avec une seule règle. En dehors de toute autre règle, `&` vise html. Le navigateur ajoute aussi un body, mais il est vide et transparent.

`margin:97%50-328` a trois valeurs : le haut, les côtés, le bas.

- En haut : un pourcentage dans une marge se compte sur la largeur, même en haut. 97 % de 400px font 388px. Le canevas fait 300px de haut, html commence donc 88px plus bas.
- Sur les côtés : 400 − 2 × 50 = 300px de large.
- En bas : la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 388 + 328 = 240px.

html va de x = 50 à x = 350, et de y = 388 à y = 628. Il n'a pas de fond.

### 2. Quatre copies de la boîte

Une ombre sans flou est une copie nette de sa boîte. Les deux premiers nombres la déplacent, le troisième est le flou, et le quatrième, l'étalement, l'agrandit ou la rétrécit.

| ombre | monte de | étalement | x | y |
| --- | --- | --- | --- | --- |
| 1, grise | `52vw` = 208px | aucun | 50 à 350 | 180 à 420 |
| 2, grise | `92vw` = 368px | `-5pc` = -80px | 130 à 270 | 100 à 180 |
| 3, sombre | `3in` = 288px | aucun | 50 à 350 | 100 à 340 |
| 4, verte | 0 | `9in` = 864px | -814 à 1214 | -476 à 1492 |

`vw` vaut 1 % de la largeur du canevas, donc 4px. Un `pc` fait 16px, et un `in` fait 96px.

Les deux premières ombres n'ont pas de couleur. Elles prennent celle du texte, `color`. `D9D9D9` n'a pas de `#` : le mode quirks l'accepte.

### 3. L'étalement déplace aussi le bord du haut

La deuxième ombre monte de 368px, elle devrait donc commencer à y = 388 − 368 = 20. Mais l'étalement retire 80px de chaque côté, en haut aussi : 20 + 80 = 100. C'est le haut des deux carrés.

La taille diminue deux fois, une par côté : 300 − 2 × 80 = 140px de large, et 240 − 2 × 80 = 80px de haut.

### 4. La première ombre est devant

Dans une liste d'ombres, la première est peinte par-dessus les autres. L'image se construit donc en partant de la fin de la liste :

- le vert couvre tout le canevas ;
- la copie sombre passe par-dessus, à partir de y = 100 ;
- la petite copie grise couvre le milieu de la copie sombre ;
- la grande copie grise cache tout ce qui est plus bas que y = 180.

De la copie sombre, il ne reste que les deux coins du haut, de 80 × 80px chacun. Ce sont les carrés. Les deux copies grises ont la même couleur et se touchent à y = 180 : on ne voit qu'un seul bloc.

Avec l'ombre sombre en deuxième position, elle cache la petite copie grise, et 11 200 pixels changent : 140 × 80.

### 5. Pourquoi html est hors du canevas

Une ombre extérieure n'est jamais peinte sous sa propre boîte, même quand la boîte est transparente. Les quatre ombres ont donc un trou, juste là où se trouve html.

J'ai essayé avec html à y = 180, de la même taille, et des décalages qui mettent les ombres aux mêmes endroits. Le bas du bloc gris tombe alors juste sous html. On y voit la page blanche, sur 300 × 120px, et 36 000 pixels changent.

### 6. Pourquoi -328

La marge du bas fixe la hauteur de html, et celle de la deuxième ombre suit. Cette ombre commence à y = 100, et elle doit descendre jusqu'à y = 180, où commence le grand bloc. Il lui faut 80px, et donc 80 + 2 × 80 = 240px pour html.

Avec `-327`, il manque 1px, et une ligne sombre apparaît sur 140 pixels. Avec `-329` ou même `-999`, la deuxième ombre descend plus bas, mais la première est devant, dans le même gris. Aucun pixel ne change.

### 7. Face à la cible

| | x | y |
| --- | --- | --- |
| carrés sombres | 50 à 130, 270 à 350 | 100 à 180 |
| gris entre les deux | 130 à 270 | 100 à 180 |
| grand bloc gris | 50 à 350 | 180 à 300 |

Tous ces bords tombent sur des pixels entiers, et les trois couleurs sont celles du code. Dans mon Chrome, aucun pixel ne diffère de la cible.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le gris n'est écrit qu'une fois, dans `color`. Écrit dans les deux ombres, la même image prend 100 caractères.
- `D9D9D9` marche sans son `#`. Avec lui, la même image prend 100 caractères.
- Le vert est une ombre, pas un fond. Avec `background:#46ba67` à la place de la dernière ombre, la même image prend 101 caractères.
- `9in` suffit largement. Avec `4in` (99 caractères aussi), le vert s'arrête à 4px du bord du haut, et 1 600 pixels changent.
- Les 88px entre le canevas et html permettent d'écrire `3in` pour l'ombre sombre. Avec html juste sous le canevas, `margin:75%50-240`, les trois décalages deviennent `30vw`, `70vw` et `50vw`, et la même image prend 100 caractères.
- `3in` prend deux caractères de moins que `288px`, et `9in` deux de moins que `864px`. `52vw`, `92vw` et `5pc` en prennent chacun un de moins que `208px`, `368px` et `80px`. Avec des pixels partout dans les ombres, la même image prend 106 caractères.
- Les signes moins n'ont pas besoin d'espace devant eux. Le `%` termine aussi un nombre, et un `#` peut toucher l'unité qui le précède. Avec un espace à chacun de ces endroits, la même image prend 107 caractères.
- `388` est aussi long que `97%`, mais il lui faut un espace avant le 50. Avec lui, la même image prend 100 caractères.
- Le flou de la deuxième ombre doit être écrit, même à 0. Avec `0-92vw-5pc` (97 caractères), `-5pc` est lu comme le flou, qui ne peut pas être négatif. Toute la liste est ignorée, et la page reste blanche.
- Sans la marge du bas (95 caractères), html ne fait que 8px de haut. Il reste deux barres fines, une sombre et une grise, et 56 320 pixels changent.
- `&` prend trois caractères de moins que `html`. `*{` est aussi long que `&{`, mais body reçoit aussi les ombres : son vert couvre le reste de l'image, et 60 000 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 104 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 108 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible, au pixel près.

html se termine à y = 628, la page peut donc défiler vers le bas. Mon rendu cache les barres de défilement. Avec une barre de 15px à droite, html ne fait plus que 285px de large et commence plus haut, à y = 373,4 : les formes bougent, et 14 925 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la couleur sans `#` sont ignorées, et 63 200 pixels changent. Ajouter `px` et le `#` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 8px de haut, et 56 320 pixels changent. Avec en plus `height:240px`, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

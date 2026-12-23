---
title: "La tête reprend le fond des épaules : une personne en 170 caractères"
ref: 2026-03-25
permalink: /fr/2026/03/25/la-tete-reprend-les-epaules/
description: "Comment une seule règle de fond, partagée par html et body, dessine la cible CSS Battle du 25 mars 2026, une personne jaune sur fond violet."
target: /assets/targets/2026-03-25.png
target_url: https://cssbattle.dev/play/F5lhes5XQHEhVUqB5Qsi
colors: ["#7a60a1", "#f5db78"]
player: arraven
chars: 170
score: 679.14
match: 100
code: |
  <style>*{background:conic-gradient(at 5vw,#0000 75%,#7A60A1 0)25vw 70vh/45vw,radial-gradient(1q at bottom,#F5DB78 35vw,#7A60A1)0-5ch;*{margin:40 155 190;border-radius:1in
---

La cible du 25 mars montre une personne jaune sur un canevas violet : une tête arrondie, et un grand demi-disque pour les épaules, avec deux petites fentes violettes en bas. Arraven donne les mêmes fonds à html et à body. Sur html, ils dessinent les épaules et les fentes. Sur body, une petite boîte aux coins ronds, ils ne montrent que du jaune : c'est la tête.

La **Vue large** montre les tuiles des fonds qui dépassent du canevas, et les **Couleurs pédagogiques** distinguent les couches.

{% include animations/2026-03-25.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                         /* html et body */
  background:
    conic-gradient(at 5vw,                  /* dessus : les fentes */
      #0000 75%, #7A60A1 0)
      25vw 70vh / 45vw,                     /* position / largeur de tuile */
    radial-gradient(1q at bottom,           /* dessous : le demi-disque */
      #F5DB78 35vw, #7A60A1)
      0 -5ch;                               /* 40px plus haut */
  * {                                       /* body, pas html */
    margin: 40 155 190;                     /* haut, côtés, bas */
    border-radius: 1in
```

## Comment ça marche

### 1. Une règle, deux boîtes

Le premier `*` vise tous les éléments. Deux seulement ont une boîte dans la page : html et body. Les deux reçoivent les mêmes fonds.

Le second `*` est imbriqué dans le premier, il désigne donc « tout élément placé dans un autre ». html n'est dans rien : il ne reçoit ni marge ni coins ronds. Il reste une boîte de 400 × 300px, aussi grande que le canevas.

Quand html a un fond, ce fond peint tout le canevas, et body garde le sien dans sa propre boîte. La même règle est donc peinte deux fois, dans deux boîtes de tailles différentes.

### 2. Le demi-disque

Dans `radial-gradient(1q at bottom,…)`, le cercle est centré au milieu du bord bas, et son rayon est de 1q : 0,945px.

- Le jaune a un arrêt à `35vw`, soit 140px. Un arrêt peut aller bien au-delà du rayon.
- Le violet n'a pas de position. Comme c'est la dernière couleur, il devrait se placer à 100 % du rayon, à 0,945px. Mais un arrêt ne peut pas passer avant le précédent, il est donc repoussé à 140px aussi.

Les deux couleurs se rejoignent au même endroit, le bord est donc net. Après le dernier arrêt, la dernière couleur continue : tout le reste est violet. Sur html, la tuile fait 400 × 300px, et son bord bas coupe le cercle. Il reste un demi-disque de 280px de large.

### 3. 40px plus haut

`0-5ch` contient deux valeurs, car le signe moins commence un nouveau nombre : 0 en x, −5ch en y. Dans la police par défaut de mon Chrome, 1ch fait 8px, la couche monte donc de 40px. Le demi-disque va de y = 120 à 260.

Le fond se répète, une seconde copie commence donc à y = 260. Son demi-disque ne débute que 160px plus bas, hors du canevas. Les 40px du bas sont le violet de cette copie. J'ai vérifié avec `no-repeat` : ils deviennent blancs.

### 4. Les deux fentes

Le dégradé conique est le premier de la liste, il est donc peint au-dessus. Sa tuile fait `45vw` de large, soit 180px. La hauteur n'est pas donnée, c'est donc celle de la boîte : 300px sur html.

`at 5vw` place son centre à 20px de la gauche. L'autre axe n'est pas donné, c'est donc le milieu : 150px. Les couleurs tournent dans le sens des aiguilles d'une montre, en partant du haut. `#0000 75%` laisse trois quarts transparents. Le dernier quart, en haut à gauche, est violet : un coin de 20px de large et 150px de haut.

La position `25vw 70vh` place une tuile à x = 100, y = 210. La suivante est 180px plus loin, à x = 280. Cela donne deux barres violettes, de x = 100 à 120 et de x = 280 à 300. Elles commencent à y = 210 et finissent sous le canevas, mais seule la partie posée sur le jaune se voit : 50px, jusqu'à y = 260.

La rangée de tuiles du dessus a les mêmes coins violets, de y = −90 à 60. Autour d'eux, la couche radiale est violette aussi, ils ne se voient donc pas.

### 5. La tête

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks. Dans ce mode, une marge sans unité est en px, et un body vide s'étire pour remplir la hauteur de la page. Les marges laissent une boîte de 400 − 2 × 155 = 90px de large et 300 − 40 − 190 = 70px de haut, en (155 ; 40).

Les fonds repartent de zéro dans cette boîte, avec leurs propres tuiles :

- La tuile radiale fait maintenant 90 × 70px, mais le jaune va toujours jusqu'à 140px du centre. Le coin le plus éloigné d'une tuile est à 83px. Chaque tuile est donc toute jaune, et le décalage de 40px ne change rien.
- La tuile conique fait toujours 180px de large, et commence à 100px de la gauche de body. Les coins violets vont de 100 à 120px, et de −80 à −60px. La boîte va de 0 à 90px, aucun n'est donc peint. J'ai vérifié en colorant les deux parties du dégradé : seule la transparente est dans la boîte.

### 6. Les coins ronds

`1in` fait 96px. Deux rayons de 96px demandent 192px sur chaque côté, et la boîte fait 90 × 70px. Le navigateur réduit tous les rayons du même facteur jusqu'à ce qu'ils tiennent. C'est la hauteur qui décide : 70 / 192, ce qui donne 35px. Les côtés gauche et droit deviennent des demi-cercles, avec 20px de bord plat entre les deux, en haut et en bas.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une règle pour deux boîtes : la tête n'a besoin ni de couleur ni de fond à elle. Si seul html a les fonds, avec `html{` à la place du premier `*{` (173 caractères), la tête disparaît, et 5 318 pixels changent.
- Le `*{` imbriqué est plus court qu'une règle pour body. Avec `}body{` à la place de `;*{`, la même image prend 173 caractères.
- `1q` a deux rôles. Il donne un cercle, et il est si petit que le dernier violet n'a pas besoin de position. Avec `circle` et un ` 0` après le violet, la même image prend 176 caractères. Sans le `1q` ni le ` 0` (167 caractères), le dégradé est une grande ellipse au fondu doux, et 79 792 pixels changent.
- Dans le dégradé conique, le ` 0` est nécessaire. Sans lui (168 caractères), le violet arrive en fondu, et 640 pixels changent.
- `45vw` garde la même largeur dans les deux boîtes. `45%` fait un caractère de moins (169), et donne aussi 180px sur html. Mais sur body, il fait 40,5px : deux barres violettes traversent la moitié haute de la tête, et 1 344 pixels changent.
- Sans `/45vw` (165 caractères), la tuile est aussi large que la boîte. La fente droite disparaît, une barre violette apparaît sur la tête, et 1 626 pixels changent.
- `25vw` ne peut pas non plus devenir `25%` (169 caractères). Dans une position, un pourcentage s'applique à la place laissée par la tuile : 25 % de 400 − 180 font 55px. Les fentes passent à x = 55 et x = 235, et 3 598 pixels changent.
- L'ordre des couches compte. Avec le dégradé radial en premier, la longueur est la même, mais il cache les fentes, et 2 000 pixels changent.
- `5vw`, `25vw`, `45vw`, `35vw`, `70vh` et `-5ch` font chacun un caractère de moins que leur valeur en px. Avec `20px`, `100px`, `180px`, `140px`, `210px` ou `-40px`, la même image prend 171 caractères à chaque fois.
- `1in` est plus court que `35px`, qui donne la même image en 171. `50%` est aussi court que `1in`, mais il donne une ellipse, et 505 pixels changent.
- `#0000` donne du transparent en 5 caractères. Avec `transparent`, la même image en prend 176.
- Pas besoin d'espace après `)` ni avant un signe moins. Avec `) 25vw` ou `0 -5ch`, la même image prend 171 caractères à chaque fois.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 180 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel dessine les mêmes formes que la cible, avec les mêmes aplats, et les fentes sont au même endroit. 392 pixels diffèrent de la cible de plus de 8 dans un canal, jusqu'à 123, et tous sont à 0,56px au plus du bord de la tête ou du bord rond des épaules. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

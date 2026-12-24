---
title: "Deux huitièmes de tour : une flèche vers le bas en 108 caractères"
ref: 2026-02-25
permalink: /fr/2026/02/25/deux-huitiemes-de-tour/
description: "Comment un carré sur la pointe, une barre qui tourne deux fois et une seule liste d'ombres dessinent une flèche et deux triangles : la cible CSS Battle du 25 février 2026."
target: /assets/targets/2026-02-25.png
target_url: https://cssbattle.dev/play/0jKs4xrQSoqpJzvkCpqr
colors: ["#bde4c1", "#9f6766"]
player: emohdaziz
chars: 108
score: 742.9
match: 100
code: |
  <style>*{box-shadow:inset 2in 0#bde4c1,0 0 0 21em#9f6766;rotate:45deg;margin:25%150;*{margin:20-100;font:1q"
---

La cible du 25 février montre une large flèche vert pâle sur un canevas vieux rose. Elle descend du bord du haut, et sa pointe est en y = 220. Un petit triangle vert est posé de chaque côté, pointe vers l'extérieur. Mohamed Ali dessine le tout avec html et body. La même règle les tourne tous les deux de 45° : html est un carré sur la pointe, et body, à l'intérieur, se retrouve debout. Les deux mêmes ombres colorent les deux boîtes, mais un `em` n'a pas la même taille sur html et sur body.

Avec les **Couleurs pédagogiques**, chacune des quatre ombres a sa propre couleur.

{% include animations/2026-02-25.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html, et body aussi */
  box-shadow:
    inset 2in 0 #bde4c1,         /* vert, 192px depuis le côté gauche */
    0 0 0 21em #9f6766;          /* vieux rose, tout autour */
  rotate: 45deg;                 /* s'additionne : body est à 90° */
  margin: 25% 150;               /* html seulement : body en a une autre */
  * {                            /* ce qui est dans html : body */
    margin: 20 -100;
    font: 1q "                   /* 1em vaut maintenant 0,945px */
```

## Comment ça marche

### 1. Un carré de 100px

Il n'y a pas de doctype, donc la page est en mode quirks. Un `150` tout seul est lu en px, et html remplit la hauteur du canevas, moins ses marges.

`25%` est pris sur la largeur, 400px, même pour le haut et le bas. html fait donc 400 - 2 × 150 = 100px de large et 300 - 2 × 100 = 100px de haut. Il est au centre du canevas.

### 2. Deux ombres, dedans et dehors

- **`inset 2in 0#bde4c1`** : l'ombre entre par le côté gauche et avance de 2in, soit 192px. La boîte ne fait que 100px de large, donc l'ombre la remplit de vert.
- **`0 0 0 21em#9f6766`** : pas de décalage, pas de flou, seulement un étalement. Sur html, 1em vaut 16px, donc cette ombre dépasse de 21 × 16 = 336px de chaque côté. C'est le fond.

Une ombre extérieure n'est jamais peinte sous sa propre boîte. Le vert et le vieux rose ne se chevauchent pas.

### 3. Le premier huitième de tour

`rotate:45deg` tourne html autour de son centre, (200 ; 150). Le carré est maintenant sur la pointe : il va de x = 129,3 à 270,7 et de y = 79,3 à 220,7. Son coin du bas sera la pointe de la flèche.

L'ombre extérieure tourne aussi. Ses côtés sont à 50 + 336 = 386px du centre, et les coins du canevas sont à 250px. Elle couvre donc toujours tout.

### 4. Le second huitième de tour

Le `*` imbriqué donne à body ses propres marges, `20-100`. body fait 100 + 2 × 100 = 300px de large et 100 - 2 × 20 = 60px de haut, avec le même centre que html.

Il a lui aussi `rotate:45deg`, et il est dans html. Les deux rotations s'additionnent : 90°. Sur le canevas, body fait 60px de large et 300px de haut : de x = 170 à 230, et du bord du haut au bord du bas.

### 5. La barre et la pointe

Après un quart de tour, le côté gauche de body est en haut. Son ombre `inset` remplit 192px sur 300, de y = 0 à y = 192. C'est la barre.

Les 108 derniers px de body sont transparents, donc on voit html à travers : d'abord le coin du bas du carré vert, puis son ombre vieux rose. Sur les côtés de la barre, en x = 170 et x = 230, le carré finit en y = 190,7. La barre descend juste après ce point, donc les deux verts se rejoignent.

### 6. Un em minuscule pour les triangles

Sur body, `font:1q"` met la taille de police à un quart de millimètre, soit 0,945px. Le même `21em` ne fait plus que 19,84px. body est peint après html, donc cette ombre cache une bande du carré vert de chaque côté de la barre, de x = 150,16 à 170 et de x = 230 à 249,84.

Il ne reste du carré que ses coins de gauche et de droite. Ce sont les deux triangles.

### 7. Un guillemet que personne ne ferme

`font` demande une taille et une famille de police. Le `"` ouvre une chaîne, le code s'arrête, et CSS ferme la chaîne lui-même. La famille est une chaîne vide, et cela suffit pour une déclaration valide.

`head` et `style` sont aussi visés par `*`, mais ils ne sont pas affichés.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres pour deux boîtes. Avec une seconde liste sur body à la place de la police, `box-shadow:inset 2in 0#bde4c1,0 0 0 21q#9f6766`, la même image demande 146 caractères.
- C'est la petite police qui garde les triangles. Sans `;font:1q"` (99 caractères), l'ombre de body fait elle aussi 336px. Les triangles disparaissent, et 924 pixels changent.
- Une taille fixe ne peut pas faire les deux. Avec `20px` au lieu de `21em` (108 caractères), les bandes sont bonnes, mais html ne couvre plus le canevas, et 89 370 pixels changent.
- Le guillemet est nécessaire. Sans lui (107 caractères), la police n'est plus valide, et les mêmes 924 pixels changent.
- `font:1q"` est plus court que `font-size:1q`, qui donne la même image en 112 caractères.
- `21em` est le nombre entier le plus proche. Avec `20em`, les bandes font 18,9px de large, et 172 pixels changent. Avec `22em`, elles font 20,8px, et 164 pixels changent.
- L'ombre `inset` s'arrête, un fond non. Avec `background:#bde4c1` au lieu de l'ombre `inset` (108 caractères aussi), body est vert jusqu'au bord du bas. La pointe disparaît, et 5 668 pixels changent.
- `2in` est plus court que `192px` (110 caractères) et que `12pc` (109), pour la même image. `1in` est trop court : il laisse une bande vide dans html et une encoche de chaque côté de la barre, et 492 pixels changent. `3in` est trop long : la barre descend jusqu'à y = 288, et 4 948 pixels changent.
- Un seul `rotate` pour les deux boîtes. Sans lui (95 caractères), 17 230 pixels changent.
- `25%150` n'a pas besoin d'espace, car le `%` termine le nombre. `100 150` donne la même image en 109 caractères.
- `20-100` n'a pas besoin d'espace non plus : le signe moins commence un nouveau nombre. Avec `20-99`, le code descend à 107 caractères, mais body est trop court de 2px. Une ligne vieux rose apparaît en haut de la barre, et 64 pixels changent.
- Les marges n'ont pas d'unité, grâce au mode quirks. Avec `150px`, `20px` et `-100px`, le code demande 115 caractères.
- Un `#` commence une nouvelle valeur : il ne faut pas d'espace après `0` ni après `21em`. Un espace à l'un de ces endroits donne 109 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>`, la même image demande 119 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), le code officiel dessine les mêmes formes que la cible, aux mêmes endroits. L'image de la cible est un JPEG, et ses couleurs varient un peu autour des formes. 1 075 pixels diffèrent de plus de 8 sur un canal, tous à moins de 8px d'un bord. 23 d'entre eux diffèrent de plus de 60. 21 sont sur le côté en haut à gauche du triangle de gauche, où le vert de la cible va un pixel plus loin. Les 2 derniers sont en y = 191, aux deux côtés de la barre, qui descend un peu plus bas que le carré.

Mon Chrome compte aussi une page de 330px de haut, plus que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, l'image est déformée : avec une barre de 15px, html fait 85 × 108px, et les triangles ne sont plus à la même hauteur. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

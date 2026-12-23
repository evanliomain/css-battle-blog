---
title: "Un disque coupé en deux, puis répété : un collier de perles en 94 caractères"
ref: 2026-03-13
permalink: /fr/2026/03/13/un-disque-coupe-en-deux/
description: "Comment une seule border-image, lue par html et par body, donne la cible CSS Battle du 13 mars 2026 : cinq disques jaune pâle reliés par une fine barre."
target: /assets/targets/2026-03-13.png
target_url: https://cssbattle.dev/play/DWIV3SHIYFJ1PCA3W6et
colors: ["#fade8b", "#6d1b24"]
player: selenit
chars: 94
score: 763.29
match: 100
code: |
  <style>*{border-image:radial-gradient(1q,#FADE8B 24q,#6D1B24)51%167/70%9%round;*{margin:145 11
---

La cible du 13 mars montre cinq disques jaune pâle alignés, reliés par une fine barre, sur un fond rouge sombre. On dirait un collier de perles. Ilya Streltsyn dessine tout avec une seule `border-image`, partagée par html et body. Son image ne contient qu'un disque. Sur html, le disque est coupé en deux et répété cinq fois. Sur body, qui ne fait que 10px de haut, la même image donne la barre.

Les **Couleurs pédagogiques** permettent de distinguer les deux moitiés des disques et la barre.

{% include animations/2026-03-13.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  border-image:
    radial-gradient(
      1q,                        /* un cercle minuscule, pour un bord net */
      #FADE8B 24q,               /* jaune jusqu'à 22,7px */
      #6D1B24                    /* rouge sombre partout ailleurs */
    )
    51% 167                      /* coupes : haut et bas, gauche et droite */
    / 70% 9%                     /* épaisseurs, dans le même ordre */
    round;                       /* un nombre entier de copies */
  * {                            /* body, mais pas html */
    margin: 145 11               /* une boîte de 378 × 10px */
```

## Comment ça marche

### 1. Un disque au milieu

L'image est un dégradé radial. Elle est aussi grande que la boîte, et son centre est celui de la boîte. Sur html, l'image fait 400 × 300px.

- Le jaune va jusqu'à `24q`. `1q` est un quart de millimètre, soit 0,945px : le disque a donc un rayon de 22,7px.
- Le rouge sombre n'a pas de position. Par défaut, il est à 100 %, au bord du cercle. Le cercle a un rayon de `1q`, moins d'un pixel, et un arrêt ne peut pas passer avant le précédent. Cet arrêt est donc repoussé à 24q, et le bord du disque est net.

### 2. Des coupes qui se croisent

Une border-image coupe son image en neuf morceaux : quatre coins, quatre côtés et un milieu. `51%167` dit où. Avec deux valeurs, la première sert pour le haut et le bas, la seconde pour la gauche et la droite. Un nombre sans unité est en pixels de l'image.

- 167 depuis la gauche et 167 depuis la droite : il reste 400 − 334 = 66px entre les deux coupes. Le disque fait 45,4px de large, il y tient.
- 51 % de 300px, c'est 153px. Le morceau du haut va de 0 à 153, celui du bas de 147 à 300. Ils ont 6px en commun, et chacun garde un peu plus de la moitié du disque.

Les coupes du haut et du bas font plus de 100 % à elles deux. Il ne reste rien entre elles : le morceau de gauche, celui de droite et celui du milieu sont vides. Seuls les coins, le haut et le bas sont peints.

### 3. Des bordures trop épaisses

Après la barre oblique, `70%9%` donne l'épaisseur de la bordure : 70 % de la hauteur en haut et en bas, 9 % de la largeur à gauche et à droite. Sur html, cela fait 210px et 36px.

Mais 210 + 210 = 420px, et html ne fait que 300px de haut. Dans ce cas, le navigateur réduit toutes les épaisseurs par le même facteur, ici 300/420, soit 5/7.

- Le haut et le bas passent à 150px chacun. Ils se touchent au milieu du canevas.
- La gauche et la droite passent à 25,7px. Mon Chrome les peint sur 25px de large.

Il n'y a ni `border-style` ni `border-width` dans le code. La bordure elle-même fait 0px, mais l'image a ses propres épaisseurs, et elle est peinte quand même.

### 4. round

Le morceau du haut fait 66 × 153px. Il est réduit à 150px de haut, sa largeur passe donc à 64,7px. Il doit remplir les 350px entre les deux coins : cela fait 5,4 copies. `round` prend le nombre entier le plus proche, 5, et élargit les copies à 70px. Le bas fait la même chose.

Les moitiés se touchent à y = 150. Le disque est 6 % plus large à cause de `round`, et 6px plus haut à cause des coupes qui se croisent, moins 2 % pour la réduction. Les deux changements se compensent presque : les disques font 48,1px de large et 50,3px de haut.

### 5. Le canevas sombre

Ce n'est pas un fond. Les coins et les copies contiennent le rouge sombre du dégradé, et ensemble ils couvrent tout html. Pour le vérifier, j'ai mis un fond vert aux deux éléments : pas un seul pixel ne change.

html remplit le canevas parce que les pages de CSS Battle n'ont pas de doctype. Dans ce mode, appelé mode quirks, html est aussi haut que la fenêtre. Avec un doctype, html ne fait que 8px de haut dans mon Chrome.

### 6. La même image sur body

`margin:145 11` laisse à body une boîte de 378 × 10px. L'image est redessinée pour cette boîte : elle fait 10px de haut, on n'y trouve donc qu'une tranche horizontale du disque.

| | html | body |
| --- | --- | --- |
| Taille de l'image | 400 × 300 | 378 × 10 |
| Entre les coupes à 167 | 66px | 44px |
| Jaune dans cette partie | un disque | tout |
| Hauteur du haut et du bas | 150px | 5px |
| Côtés gauche et droit | 25,7px | 24,3px |
| Copies | 5 | 8 |

Le disque fait 45,4px de large au milieu, et encore 44,2px sur les bords haut et bas de l'image. Les 44px entre les coupes sont tous jaunes. `round` en fait 8 copies, et on ne voit qu'une barre.

Le facteur est encore 5/7, car 70 % + 70 % font 140 % quelle que soit la hauteur. Le côté gauche de body fait 24,3px de large et il est rouge sombre. La barre commence à 11 + 24,3 = 35,3px, presque là où commence le premier disque.

## Notes de golf

- La barre coûte `;*{margin:145 11`, 16 caractères, et aucune nouvelle couleur. Sans cela (78 caractères), body garde sa marge de 8px par défaut et couvre html avec sept disques plus étroits : 5 540 pixels changent.
- Le 11 compte. Avec `145 0` (93 caractères), body fait 400px de large, et il reste 66px entre les coupes, comme sur html. Les parties jaunes tombent sur les cinq disques, et la barre disparaît entre eux : 900 pixels changent.
- `167` marche en nombre, pas en pourcentage. Avec `51%41.75%` (97 caractères), html ne change pas. Mais sur body, les coupes bougent avec la largeur, le rouge sombre revient entre elles, et les mêmes 900 pixels changent.
- `167px` (96 caractères) n'est pas valide ici : ces nombres n'ont pas d'unité. La déclaration est ignorée, et le canevas est blanc.
- `70%9%` compte sur la réduction. Avec des épaisseurs qui tiennent dans la boîte, l'écriture la plus courte que j'ai trouvée pour la même image est `50%6.4%`, en 96 caractères. Avec `50%9%` (94 caractères aussi), rien n'est réduit : les côtés gardent leurs 36px, les disques sont plus serrés, et 2 828 pixels changent.
- `51%` rend les disques plus hauts. Avec `50%` (même longueur), rien ne se croise : les disques font 46px de haut au lieu de 50, et 1 560 pixels changent. Avec `52%`, les morceaux sont plus réduits, six copies tiennent au lieu de cinq, et 7 376 pixels changent.
- `round` coûte 5 caractères. Sans lui (89 caractères), une seule copie est étirée en une longue ellipse, et 6 748 pixels changent. Avec `repeat` (95 caractères), les copies gardent leur largeur et sont coupées aux deux bouts : 3 144 pixels changent. Avec `space` (94 caractères), des espaces blancs s'ouvrent entre elles : 11 578 pixels changent.
- `1q` est l'écriture courte d'un cercle net. Sans lui (91 caractères), le jaune s'efface jusqu'aux coins de l'image, et 113 915 pixels changent. Avec `circle` et un 0 à la fin, `circle,#FADE8B 24q,#6D1B24 0`, la même image prend 100 caractères.
- Il n'y a pas d'espace après `)` ni après un `%`. Avec `51% 167/70% 9% round`, la même image prend 97 caractères.
- `*{*{` atteint html, puis body. Avec `body{` pour la règle imbriquée, la même image prend 97 caractères.
- La fin du code ferme tout. Avec `}}</style>`, la même image prend 104 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 613 pixels ne sont pas identiques à la cible. Ils sont tous sur les bords ronds des cinq disques. Le haut, le bas et les côtés des formes sont au même endroit, et la barre aussi. Le juge de CSS Battle donne au code 100 % de ressemblance.

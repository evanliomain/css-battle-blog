---
title: "145°, c'est comme -35° : un X turquoise en 102 caractères"
ref: 2025-01-16
permalink: /fr/2025/01/16/145-degres-comme-moins-35/
description: "Comment html et body, deux boîtes sans largeur, deviennent deux barres épaisses et se croisent grâce à deux rotations qui s'ajoutent, pour la cible CSS Battle du 16 janvier 2025."
target: /assets/targets/2025-01-16.png
target_url: https://cssbattle.dev/play/jW7bfQ21VqOIGtnnkcfH
colors: ["#8f77da", "#a1e6e4"]
player: levito
chars: 102
score: 751.31
match: 100
code: |
  <style>*{rotate:35deg;margin:-9.8%50%19.8%;outline:38q solid#A1E6E4;*{rotate:110deg;background:#8F77DA
---

La cible du 16 janvier montre un grand X turquoise clair sur un fond violet. Le haut du canevas coupe ses deux bouts supérieurs. Veit Lehmann réduit html et body à deux traits sans largeur, exactement l'un sur l'autre. Un outline fait de chacun une barre épaisse. html tourne de 35°, et body de 145° en tout. Pour une barre, 145°, c'est comme -35° : le X est symétrique.

Les **Couleurs pédagogiques** permettent de distinguer les deux barres, et la **Vue large** montre les bouts que le canevas coupe.

{% include animations/2025-01-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  rotate: 35deg;                /* html seulement : body a le sien, plus bas */
  margin: -9.8%50%19.8%;        /* html : -39px, 200px, 79px ; body : 0 */
  outline: 38q solid#A1E6E4;    /* 35px de chaque côté d'un trait */
  * {                           /* body seulement */
    rotate: 110deg;             /* en plus des 35deg de html */
    background: #8F77DA         /* va à tout le canevas */
```

## Comment ça marche

### 1. Une boîte sans largeur

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le `*` imbriqué ne vise que ce qui est à l'intérieur de html, donc body.

`margin:-9.8%50%19.8%` a trois valeurs : le haut, les côtés, le bas. Une marge en pourcentage se compte sur la largeur du parent, même en haut et en bas. Pour html, ce sont les 400px du canevas :

- sur les côtés, 50 % font 200px, et il reste 400 − 2 × 200 = 0px ;
- en haut, -9,8 % font -39,2px : html dépasse du canevas ;
- en bas, 19,8 % font 79,2px.

La page n'a pas de doctype, elle est donc en mode quirks. html y remplit la hauteur de la fenêtre, moins ses marges : 300 + 39,2 − 79,2 = 260px.

html est donc un trait, de 0px de large et 260px de haut. Son milieu est au point (200 ; 91), arrondi au pixel.

### 2. body se pose sur le même trait

body reçoit les mêmes pourcentages, mais son parent est html, qui fait 0px de large. Un pourcentage de 0 fait 0 : dans mon Chrome, les marges de body mesurent toutes 0px. body remplit html : il a la même taille, au même endroit.

Ces zéros sont utiles. Par défaut, body a une marge de 8px. Quand je garde les pourcentages pour html seulement, body commence 8px plus à droite et 8px plus bas, il ne fait que 244px de haut, et 1 872 pixels changent.

### 3. L'outline donne la largeur

Un outline est peint autour de la boîte, et ne prend pas de place. Autour d'un trait, le côté gauche et le côté droit se touchent. Il n'y a pas de trou, seulement une barre pleine.

`38q` font 35,9px. Mon Chrome laisse tomber les décimales et peint 35px. La barre fait 2 × 35 = 70px de large et 260 + 2 × 35 = 330px de haut. Ses angles sont vifs, car les boîtes n'ont pas de `border-radius`.

À ce stade, html et body dessinent la même barre au même endroit.

### 4. 35 + 110 = 145

`rotate:35deg` fait tourner html autour de son milieu. body est à l'intérieur de html, il tourne donc avec lui. Puis il ajoute sa propre rotation, `rotate:110deg`, autour du même point : 35 + 110 = 145°.

Une barre qui fait un demi-tour retombe sur elle-même. Je peux donc enlever 180° : 145 − 180 = -35°. Une barre penche de 35° vers la droite, l'autre de 35° vers la gauche, et elles se croisent en leur milieu.

`rotate:-70deg` le dit plus directement : 35 − 70 = -35°. C'est aussi long, et l'image est la même.

L'outline de body est peint par-dessus celui de html. Ils ont la même couleur, cela ne se voit donc pas.

### 5. Le canevas coupe le haut

Le X entier va de y = -64 à y = 246. Ses bouts du haut sont complètement au-dessus du canevas : leurs angles les plus bas sont à y = -24. Les bouts du bas sont entiers.

Voici les points que je calcule à partir des boîtes, et ceux que je lis sur la cible :

| | calculé | sur la cible |
| --- | --- | --- |
| bras gauche, le long du bord haut | x = 93,7 à 179,1 | x = 94 à 180 |
| bras droit, le long du bord haut | x = 220,9 à 306,3 | x = 221 à 306 |
| creux du haut | y = 29,8 | y = 30 |
| creux du bas | y = 151,8 | y = 152 |
| creux de gauche et de droite | x = 157,3 et 242,7 | x = 157 et 243 |
| angles extérieurs, en bas | (76,7 ; 205,9) et (323,3 ; 205,9) | (77 ; 206) et (323 ; 206) |
| angles les plus bas | (134 ; 246) et (266 ; 246) | (134 ; 246) et (266 ; 246) |

### 6. Le violet est sur body

html n'a pas de fond. Dans ce cas, celui de body va à tout le canevas. De toute façon, body n'a pas de largeur, donc pas de surface à peindre. Pour vérifier, j'ai donné un fond blanc à html : tout ce qui entoure le X devient blanc, et il ne reste plus de violet.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les pourcentages sont là pour body. En pixels, `margin:-39 200 79` prend trois caractères de moins (99 caractères), mais body reçoit aussi ces marges. Il se retrouve 200px plus loin, ne fait que 220px de haut, et 25 460 pixels changent. Avec `;margin:0` à la fin pour les annuler, la même image prend 108 caractères.
- `50%` doit prendre toute la largeur. Avec `49%` (102 caractères aussi), html fait 8px de large. Sa barre est plus épaisse, avec une fente au milieu, et 5 210 pixels changent. Avec `51%`, il ne reste toujours pas de largeur, mais le X se décale de 4px vers la droite, et 4 246 pixels changent.
- La dernière valeur fait monter le X. Avec `margin:-9.8%50%` (97 caractères), le bas reçoit aussi -39,2px : les barres sont plus longues, le X est au milieu du canevas, et 37 248 pixels changent.
- Les décimales choisissent le pixel. Avec `-9.7%50%19.7%`, j'obtiens la même image. Avec `-9.9%50%19.9%`, le X est 1px plus haut, et 1 878 pixels changent. Les deux prennent 102 caractères.
- Un outline ne prend pas de place. Avec `border` (101 caractères), html fait 70px de large, body commence au bord intérieur de sa bordure et ne fait que 190px de haut. Les barres ne se croisent plus en leur milieu, et 28 184 pixels changent.
- `38q` prend un caractère de moins que `35px`, pour la même image. Avec `37q`, l'outline fait 34px d'épaisseur, et 2 286 pixels changent. Avec `39q`, il en fait 36, et 2 276 pixels changent.
- La rotation imbriquée doit être de 110deg ou de -70deg. `70deg` prend un caractère de moins (101 caractères), mais body est alors à 105°, presque couché, et 26 247 pixels changent. Sans rotation à lui (88 caractères), body reprend les 35deg de `*`, ce qui fait 70° en tout, et 28 198 pixels changent.
- `rotate` est une propriété à part entière. Avec deux fois `transform:rotate(…)`, la même image prend 124 caractères.
- La deuxième règle est imbriquée dans la première. Avec `}* *{` à la place de `;*{`, la même image prend 104 caractères.
- Pas d'espace après un `%`, ni avant le `#` de l'outline. Chacun ajouterait un caractère, pour la même image.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 112 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 278 pixels diffèrent de la cible. Ils sont tous à moins de 1px des bords penchés du X. Pour 506 d'entre eux, l'écart est de 8 niveaux au plus, sur 255.

La page ne doit pas avoir de doctype. Avec un doctype, html ne remplit plus la hauteur : les deux boîtes font 0 × 0px. Il ne reste que les pointes de deux petits carrés en haut du canevas, et 34 254 pixels changent. Avec `height:260px` en plus dans la première règle, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

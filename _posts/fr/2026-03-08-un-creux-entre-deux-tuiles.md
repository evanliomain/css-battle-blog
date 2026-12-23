---
title: "Un creux entre deux tuiles : quatre carrés en 128 caractères"
ref: 2026-03-08
permalink: /fr/2026/03/08/un-creux-entre-deux-tuiles/
description: "Comment html et body partagent un dégradé et une ombre, et comment deux tuiles côte à côte creusent un carré jaune : la cible CSS Battle du 8 mars 2026."
target: /assets/targets/2026-03-08.png
target_url: https://cssbattle.dev/play/paEsy2KXSXJDYzLhsT5Q
colors: ["#ffeaab", "#7d5e8b", "#e38f66"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:radial-gradient(1q,#FFEAAB 7lh,#7D5E8B)64q 19in;margin:270 20-950;box-shadow:0-30vw#E38F66;*{margin:-120 120
---

La cible du 8 mars montre quatre carrés de 120px sur du violet : un carré orange en haut, et une rangée de trois en dessous. Celui du milieu est jaune clair, et deux arcs creusent son bord du bas. Ilya Streltsyn donne à html et à body le même dégradé et la même ombre. Les ombres dessinent les carrés orange. Le dégradé dessine le violet, le jaune et le creux.

La **Vue large** montre jusqu'où les deux boîtes descendent sous le canevas, et les **Couleurs pédagogiques** distinguent les deux ombres.

{% include animations/2026-03-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html et body */
  background:
    radial-gradient(
      1q,                          /* un cercle, bien plus petit que le disque */
      #FFEAAB 7lh,                 /* jaune jusqu'à 126px */
      #7D5E8B                      /* puis violet, avec un bord net */
    )
    64q 19in;                      /* décale les tuiles : 60px et 1824px */
  margin: 270 20 -950;             /* html : une boîte de 360 × 980px */
  box-shadow: 0 -30vw #E38F66;     /* une copie orange, 120px plus haut */
  * {                              /* body, mais pas html */
    margin: -120 120               /* une boîte de 120 × 1220px */
```

## Comment ça marche

Quand je dis qu'un pixel change, un de ses canaux bouge de plus de 8 niveaux sur 255, par rapport à mon rendu du code officiel.

### 1. Deux boîtes très hautes

Les pages de CSS Battle n'ont pas de doctype : elles sont en mode quirks. Dans ce mode, les marges marchent sans unité, et html remplit la hauteur de la page, moins ses marges. `margin:270 20-950` a trois valeurs : 270 en haut, 20 sur les côtés, −950 en bas.

- html : 400 − 2 × 20 = 360px de large, et 300 − 270 + 950 = 980px de haut. Il va de y = 270 à y = 1250.
- body : en mode quirks, il remplit html, moins ses propres marges. Il fait 360 − 2 × 120 = 120px de large, et 980 + 2 × 120 = 1220px de haut. Il va de y = 150 à y = 1370.

Seul le haut de chaque boîte est dans le canevas : 30px pour html, et 150px pour body.

### 2. Une ombre, trois carrés orange

`30vw` représente 30 % de 400px, soit 120px. `0-30vw#E38F66` est une copie orange de la boîte, 120px plus haut, sans flou. Une ombre n'est jamais peinte sous sa propre boîte. Il ne reste que la partie qui dépasse en haut.

| | Boîte | Ce qui reste de l'ombre |
| --- | --- | --- |
| html | x = 20 à 380, à partir de y = 270 | 360 × 120, de y = 150 à y = 270 |
| body | x = 140 à 260, à partir de y = 150 | 120 × 120, de y = 30 à y = 150 |

L'ombre de body est le carré du haut. L'ombre de html est un grand rectangle, et body en cache le milieu. Il reste le carré de gauche et le carré de droite.

### 3. Un disque au bord net

Le dégradé est un cercle de rayon `1q`, un quart de millimètre. Le violet n'a pas de position : il devrait être au bout, à `1q`. Mais le jaune va jusqu'à `7lh`. Dans mon Chrome, une ligne fait ici 18px de haut, donc cela donne 126px. Une couleur ne peut pas passer avant la précédente : le violet est donc repoussé à 126px, lui aussi. Les deux couleurs changent au même endroit, et le bord est net.

Le résultat est un disque jaune de 252px de large, avec du violet tout autour.

### 4. Le même départ, deux tailles de tuile

Le dégradé n'a pas de taille : sa tuile a donc celle de la boîte, et le disque est au centre de la tuile. La tuile se répète ensuite dans toutes les directions.

body dépasse de html d'autant en haut qu'en bas. Les deux boîtes ont donc le même centre, (200 ; 760). `64q 19in` décale les deux disques de 60,5px vers la droite et de 1824px vers le bas, jusqu'à (260,5 ; 2584). À partir de là, les autres disques sont à une tuile d'écart :

- Pour html, une tuile fait 980px de haut. Deux tuiles plus haut, le disque est à y = 2584 − 2 × 980 = 624.
- Pour body, une tuile fait 1220px de haut. Deux tuiles plus haut, le disque est à y = 2584 − 2 × 1220 = 144.

### 5. Un canevas violet

Le fond de html va au canevas entier, mais ses tuiles se mesurent toujours sur la boîte de html. Le disque placé à y = 624 commence à 624 − 126 = 498, sous le canevas. Le suivant vers le haut est à y = −356, et il finit à −230, au-dessus du canevas. Entre les deux, il ne reste que du violet.

J'ai fait défiler la page pour vérifier : le disque est bien là, sous le canevas.

### 6. Deux demi-tuiles, un creux

body peint son propre fond. Ses tuiles ne font que 120px de large, moins de la moitié du disque : chaque tuile montre le milieu du disque, coupé des deux côtés.

`64q` les décale d'environ une demi-tuile. La boîte de body, de x = 140 à x = 260, montre alors la moitié droite d'une tuile et la moitié gauche de la suivante. Les centres des deux disques sont à x = 140,5 et x = 260,5, presque sur les deux côtés de la boîte.

- Sur les côtés, le jaune descend jusqu'à 144 + 126 = 270, le bas des carrés orange.
- Au milieu, à 60px de chaque centre, il s'arrête à 144 + √(126² − 60²) = 254,8.

C'est le creux. Les deux arcs se rejoignent en (200,5 ; 254,8). En dessous, body peint du violet, le même que celui du canevas : sa boîte ne se voit donc pas.

### 7. L'ordre de peinture

Le canevas vient d'abord, puis l'ombre de html, puis l'ombre de body, puis le fond de body. C'est pour cela que le carré jaune cache le milieu du grand rectangle orange. Sans le fond de body, 14 400 pixels changent : tout le carré du milieu est orange.

## Notes de golf

- Le dégradé et l'ombre sont écrits une fois pour deux éléments. body ne change que `margin`.
- `19in` n'est pas seulement court. Pour body, `604px` donne le même endroit, car 1824 − 1220 = 604. Mais le code prend alors 129 caractères, et le disque du canevas remonte à y = 384. Il commence à y = 258, et il se voit en bas du canevas : 2 331 pixels changent.
- Remonter d'une tuile au lieu de deux économiserait un caractère : avec `margin:270 20-894` et `6in`, le code prend 127 caractères. La forme jaune est la même, mais le disque du canevas est encore à y = 384, et 2 331 pixels changent.
- C'est `-950` qui rend html si haut. Avec `margin:270 20` (124 caractères), html fait 0px de haut. Le canevas est blanc, et 91 480 pixels changent.
- C'est `64q` qui fait le creux. Avec `0 19in` (126 caractères), il n'y a qu'un seul arc, plus bas au milieu, et 911 pixels changent. `60px` prend un caractère de plus (129), et 30 pixels changent.
- `7lh` remplace `126px`. Avec `126px`, la même image prend 130 caractères.
- `30vw` remplace `120px`. Avec `120px`, la même image prend 129 caractères.
- `1q` a deux rôles : il fait du dégradé un cercle, et il place le violet avant le jaune, donc le violet n'a pas besoin de position. Avec `circle` et un `0` après le violet, la même image prend 134 caractères. Avec le `0` seul (127 caractères), le disque devient une ellipse, et 4 752 pixels changent.
- Un signe moins ou un `#` suffit à séparer deux valeurs. Avec les espaces de `20 -950` et de `0 -30vw #E38F66`, la même image prend 131 caractères.
- La couleur est dans `box-shadow`. Avec `;color:E38F66` à la place, la même image prend 134 caractères.
- Les couleurs du dégradé ont besoin de leur `#`. Sans celui de `#FFEAAB` (127 caractères), tout le `background` est ignoré : il ne reste que l'orange sur du blanc, et 76 800 pixels changent.
- `*{` à l'intérieur de `*{` vise body sans écrire son nom. Avec `body{`, la même image prend 131 caractères.
- La fin du code ferme tout. Avec `}}</style>`, la même image prend 138 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 102 pixels sont à plus de 8 niveaux de la cible. Ils sont tous sur le bord courbe, en bas de la forme jaune. Dans la cible, ce bord est légèrement plus haut. Avec `125.5px` à la place de `7lh` et `60px` à la place de `64q`, il en reste 69. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

---
title: "Un cercle sur html, une ellipse plate sur body : un anneau fendu en 113 caractères"
lang: fr
ref: 2026-12-04
permalink: /fr/2026/12/04/un-cercle-et-une-ellipse-plate/
description: "Comment une seule déclaration de fond, lue sur deux boîtes, dessine la cible CSS Battle du 4 décembre 2026 : un anneau sombre fendu, avec un disque et une barre rouges au milieu."
target: /assets/targets/2026-12-04.png
target_url: https://cssbattle.dev/play/exF290cSoUPfl49RUDPM
colors: ["#dfdca3", "#474141", "#c46161"]
player: benjamintordjman
chars: 113
score: 736.25
match: 100
code: |
  <style>*{*{margin:-33%37;zoom:5}background:#658 radial-gradient(6vh 6%,#c46161 5ch,#ffac 0 90q,#3319 0 639%,#ffac
---

La cible du 4 décembre ressemble à un bouton marche-arrêt : un épais anneau sombre sur un canevas jaune pâle, coupé en haut et en bas par une fente verticale, avec un disque rouge au milieu et une barre rouge le long de la fente. La solution de Benjamin Tordjman écrit un seul fond, un dégradé radial, et le fait lire par deux boîtes. Sur `html`, c'est un cercle : le disque et l'anneau entier. Sur `body`, une fine bande zoomée, le même dégradé devient une ellipse plate : il peint la barre et la fente. Sous le dégradé, une troisième couleur, `#658`, n'est jamais visible seule : elle raccourcit les autres.

Passez en **Vue large** pour voir toute la bande du `body`, qui dépasse loin au-dessus et au-dessous du canevas.

{% include animations/2026-12-04.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                        /* html, et tous les autres éléments */
  * {                      /* les éléments dans un autre : body */
    margin: -33% 37;       /* -132px en haut et en bas, 37 × 5 = 185px à gauche et à droite */
    zoom: 5;
  }
  background: #658         /* la couleur pivot, sous le dégradé */
    radial-gradient(
      6vh 6%,              /* 18 × 18 sur html, 90 × 33,84 sur body */
      #c46161 5ch,         /* rouge : 40px sur html */
      #ffac 0 90q,         /* jaune pâle translucide, jusqu'à 85px */
      #3319 0 639%,        /* gris sombre translucide, jusqu'à 6,39 × 18 = 115px */
      #ffac                /* de nouveau jaune pâle */
    );
}
```

## Comment ça marche

### 1. Deux règles, deux boîtes

`*` vise tous les éléments, `html` compris. La règle imbriquée dedans, `*{…}`, veut dire `* *` : tout élément qui est dans un autre. `html` n'est dans aucun élément : il ne reçoit que le fond. Le `body` (et le `head`, qui n'est pas affiché) reçoit le fond, les marges et le zoom.

Il n'y a pas de doctype : la page est en mode quirks, et `37` sans unité se lit 37px.

### 2. Sur html, un cercle

Le fond de `html` est peint sur tout le canevas, 400 × 300. `6vh 6%` donne la taille de l'ellipse du dégradé : 6vh = 18px (1vh vaut 3px sur un canevas de 300px), et 6 % de la hauteur de `html` = 18px. L'ellipse est un cercle de 18 × 18, au centre (200 ; 150).

Les arrêts de couleur se mesurent sur le rayon horizontal :

- rouge `#c46161` jusqu'à `5ch` = 40px (1ch vaut 8px dans la police par défaut) : le disque ;
- jaune pâle de 40 à `90q` = 85px (1q = 0,945px) ;
- gris sombre de 85 à `639%` du rayon de 18px = 115px : l'anneau ;
- jaune pâle au-delà.

J'ai rendu ce fond sur `html` seul : un anneau entier de 85 à 115 autour d'un disque de rayon 40.

### 3. La couleur pivot

`#ffac` et `#3319` ont quatre chiffres : le dernier est l'alpha. `#ffac` est `#ffffaa` à 0,8, et `#3319` est `#333311` à 0,6. Sur un canevas blanc, elles donnent de fausses couleurs : j'ai mesuré (255, 255, 187) et (132, 132, 112).

`#658`, écrit avant le dégradé, est la couleur de fond : elle est peinte sous le dégradé. Chaque couleur translucide se mélange avec elle :

- `#ffac` sur `#658` : 0,8 × (255, 255, 170) + 0,2 × (102, 85, 136) = (224, 221, 163), pour `#dfdca3` = (223, 220, 163) dans la cible ;
- `#3319` sur `#658` : 0,6 × (51, 51, 17) + 0,4 × (102, 85, 136), rendu en (71, 64, 64), pour `#474141` = (71, 65, 65) dans la cible.

Chaque canal est à 1 près au plus, et le site donne 100 % de ressemblance. Écrites en entier, les trois couleurs pâles et sombres prendraient 21 caractères. Ici, elles en prennent 15, plus 5 pour `#658 `.

### 4. Le body, une bande de 30 × 564

`zoom:5` multiplie toutes les longueurs du `body` par 5. `37` devient 185px de chaque côté : il reste 400 − 2 × 185 = 30px de large, de x = 185 à 215.

Une marge en `%` est une part de la largeur du parent, et elle n'est pas zoomée : −33 % de 400 = −132px en haut et en bas. En mode quirks, le `body` prend la hauteur de `html` moins ses marges : 300 + 132 + 132 = 564px. J'ai mesuré la boîte : 30 × 564, de (185 ; −132) à (215 ; 432). Son centre est (200 ; 150), le centre du canevas.

### 5. Le même dégradé, aplati

Le `body` lit le même fond, et il est opaque : `#658` est aussi sous son dégradé. Mais les nombres changent :

- `6vh` est zoomé : 90px. Les arrêts aussi : `5ch` = 200px, `90q` = 425px, et `639%` de 90 = 575px.
- `6%` est une part de la hauteur de la boîte, déjà à l'écran : 6 % de 564 = 33,84px.

L'ellipse fait 90 de large et 33,84 de haut : elle est aplatie par 33,84 / 90 = 0,376. Chaque arrêt est aplati de la même façon. Le rouge s'arrête à 200px sur les côtés, mais à 200 × 0,376 = 75,2px au-dessus et au-dessous du centre.

La bande ne fait que 30px de large, bien moins que 200. Dans la bande, le rouge va donc de y = 75 à 225, sur toute la largeur. Au-dessus et au-dessous, c'est jaune pâle : la bande sombre de l'ellipse commence à 425 × 0,376 = 160px du centre, hors du canevas.

### 6. La fente et la barre

Le `body` est peint par-dessus le canevas. Dans la bande, son jaune pâle couvre le haut et le bas de l'anneau : c'est la fente. Son rouge couvre le milieu : il prolonge le disque en une barre, de y = 75 à 225.

Le bout de la barre est un morceau d'ellipse, pas une ligne droite. Sur 30px de large, il ne bombe que de 0,2px : dans mon rendu, la barre commence à y = 75 au centre comme sur les bords.

## Notes de golf

- Un seul fond pour deux boîtes. Ce qui change, les `vh`, `ch` et `q` zoomés et le `%` pris sur la hauteur, transforme un cercle en ellipse plate.
- `6vh 6%` n'est un cercle que sur `html`, parce que 6 % de 300 = 6vh. Sur le `body`, le même texte donne le rapport qui place le bout de la barre à y = 75.
- `639%` de 18 vaut 115,02px, 1 caractère de moins que `115px`.
- La couleur pivot `#658` coûte 5 caractères et en fait gagner 6 : trois couleurs à 4 chiffres au lieu de trois à 6.
- `-33%37` n'a pas besoin d'espace : le nombre commence juste après le `%`.
- `*{*{…}…}` imbrique la règle du `body` dans celle de `html` : aucun sélecteur `body` ou `html` à écrire.
- La balise style, le dégradé et les règles ne sont jamais fermés. Le navigateur les ferme à la fin de la page.

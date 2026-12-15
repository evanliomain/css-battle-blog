---
title: "Un dégradé, deux tuiles : un quart sur un disque en 110 caractères"
lang: fr
ref: 2026-12-14
permalink: /fr/2026/12/14/un-degrade-deux-tuiles/
description: "Comment un seul dégradé radial partagé par html et body, zoom:5 compté deux fois et une tuile placée par 46%90vh/81px 800% dessinent la cible CSS Battle du 14 décembre 2026 : un quart de disque ardoise sur un disque orange."
target: /assets/targets/2026-12-14.png
target_url: https://cssbattle.dev/play/COFnmhXEA8srGbDzyA6f
colors: ["#2f434e", "#cf6939", "#f8b140"]
player: evanliomain
chars: 110
score: 740.2
match: 100
code: |
  <style>*{*{margin:3 5}zoom:5;background:46%90vh/81px 800%radial-gradient(1q,#2f434e 6px,#cf6939 0 25px,#f8b140
---

La cible du 14 décembre est un grand disque orange sur fond jaune orangé, avec un quart de disque ardoise par-dessus. Le quart remplit un carré de 150 × 150 au milieu du disque, et son centre est le coin bas-droit du carré. Je dessine les deux avec un seul dégradé radial, donné à `html` et au `body`. `zoom:5` compte deux fois sur le `body` : le même dégradé est 5 fois plus grand sur `html`, et 25 fois plus grand sur le `body`. La position et la taille du fond sont choisies pour que son centre tombe au milieu du canevas sur `html`, et sur le coin du `body`.

Les **couleurs pédagogiques** séparent les deux couches : en vraies couleurs, l'orange du `body` et celui du disque sont les mêmes.

{% include animations/2026-12-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body (et le head caché) */
  * {                        /* le body */
    margin: 3 5;             /* × 25 = 75 125 : une boîte de 150 × 150 */
  }
  zoom: 5;                   /* html × 5, body × 5 × 5 = 25 */
  background: 46% 90vh / 81px 800%   /* position de la tuile / taille de la tuile */
    radial-gradient(1q,      /* un cercle */
      #2f434e 6px,           /* cœur sombre */
      #cf6939 0 25px,        /* anneau orange */
      #f8b140);              /* jaune au-delà */
}
```

## Comment ça marche

### 1. Un zoom, compté deux fois

La page n'a pas de doctype : elle tourne en mode quirks, où une longueur peut être un simple nombre. `margin:3 5` veut dire 3px et 5px. Le premier `*` touche tous les éléments : `html` et le `body` reçoivent tous deux `zoom:5` et le fond. Le `body` est dans `html`, et les zooms se multiplient : le `body` est dessiné à 5 × 5 = 25.

Le `*` imbriqué ne touche que les éléments placés dans un autre : le `body` (et le `head`, caché). Ses marges deviennent 3 × 25 = 75 et 5 × 25 = 125. En mode quirks, le `body` remplit aussi la hauteur de `html`, moins ses marges. Je l'ai mesuré en (125, 75), 150 × 150. Dans ses propres px, avant le zoom, il fait 6 × 6.

### 2. Un cercle mesuré en px

`radial-gradient(1q, …)` reçoit une seule taille : sa forme est un cercle. La taille elle-même, 1Q (environ 0,94px), ne compte pas ici : tous les arrêts sont en px, et un arrêt en px est une distance au centre, quelle que soit la taille du cercle. Sombre jusqu'à 6px, orange de 6 à 25px (le `0` fait commencer l'orange là où le sombre s'arrête), puis jaune jusqu'au bout.

Sans `1q`, le dégradé serait une ellipse à la forme de la tuile. Je l'ai retiré pour vérifier : le canevas montrait de hautes ellipses étroites.

Sur `html`, le zoom de 5 fait passer le cœur à 30 et l'anneau à 125 : un disque orange de rayon 125, avec un cœur sombre de rayon 30 que le `body` va cacher. J'ai rendu `html` seul : le disque va de 75 à 325 en largeur et de 25 à 275 en hauteur.

### 3. Pourquoi au milieu : la tuile de html

Le dégradé est dessiné dans une tuile, et son centre est le centre de cette tuile. `81px 800%` est la taille de la tuile : 81px en largeur, et 800 % de la hauteur de la boîte. `html` fait 80 × 60 dans ses propres px (400 × 300 divisé par 5) : la tuile fait 81 × 480, soit 405 × 2400 sur le canevas.

`46% 90vh` est la position de la tuile. En largeur, un pourcentage place la tuile à 46 % de l'espace libre : 0,46 × (80 − 81) = −0,46, soit −2,3 sur le canevas. La tuile va de −2,3 à 402,7, et son centre est en 200,2.

En hauteur, `90vh` vaut 270px (en le remplaçant par `270px`, j'ai obtenu la même image), et le zoom en fait 1350. La tuile commence sous le canevas. Mais un fond se répète : la copie du dessus va de 1350 − 2400 = −1050 à 1350, et son centre est en −1050 + 1200 = 150. C'est cette copie qu'on voit. Avec `no-repeat`, j'ai eu un canevas vide.

### 4. Le même fond sur le body, 25 fois plus grand

Le `body` reçoit le même fond, sur sa propre boîte de 6 × 6. Sa tuile fait 81 × 48 (800 % de 6), soit 2025 × 1200 sur le canevas.

En largeur : 0,46 × (6 − 81) = −34,5, soit −862,5 sur le canevas. Le centre est à −862,5 + 1012,5 = 150 du bord gauche de la boîte : sur son bord droit, x = 275.

En hauteur : 270 × 25 = 6750. Cinq tuiles de 1200 font 6000 : une tuile commence en 750, et la copie du dessus en −450. Son centre est à −450 + 600 = 150 du haut de la boîte : sur son bord bas, y = 225.

Les rayons sont aussi 25 fois plus grands : le cœur sombre fait 6 × 25 = 150. Centré sur le coin (275, 225), il remplit un quart de la boîte, de (125, 225) à (275, 75) : le quart de disque. J'ai coloré l'orange du `body` en rouge pour vérifier : l'arc sombre commence en x = 145 sur la ligne y = 150, le point d'un cercle de rayon 150 autour de (275, 225).

### 5. Ce que le body cache

Le cœur sombre de `html`, de rayon 30 autour du milieu, est dans la boîte du `body`, de 125 à 275 en largeur et de 75 à 225 en hauteur : on ne le voit jamais. Hors du quart, le `body` est orange jusqu'à 25 × 25 = 625px de son coin, plus que toute la boîte. Cet orange est celui du disque : la boîte n'a pas de bord visible.

## Notes de golf

- Un fond pour deux boîtes. Les pourcentages pèsent pareil sur les deux boîtes, mais les longueurs en px et en `vh` grandissent avec le zoom : × 5 sur `html`, × 25 sur le `body`. En les mélangeant, en largeur et en hauteur, une seule position et une seule taille mettent le centre à deux endroits différents.
- `zoom:5` sur `*` donne gratuitement au `body` un zoom de 25. La boîte de 150 × 150 vient de `margin:3 5` seul, sans `width`, `height` ni bordure.
- Le cœur sombre du `body` est le quart : pas de `border-radius`. Le centre du dégradé est posé sur son coin.
- `1q` est le moyen le plus court de faire du dégradé un cercle.
- Le dégradé finit le code : la parenthèse et les règles ne sont pas fermées. `46%90vh/81px 800%radial-gradient` n'a pas besoin d'espaces non plus.

---
title: "Un dégradé, deux échelles : une épingle en 137 caractères"
lang: fr
ref: 2026-11-29
permalink: /fr/2026/11/29/un-degrade-deux-echelles-une-epingle/
description: "Comment un seul radial-gradient, partagé par html et un body zoomé 25 fois, dessine la cible CSS Battle du 29 novembre 2026 : une épingle de carte olive, percée d'un trou, entre deux petits disques."
target: /assets/targets/2026-11-29.png
target_url: https://cssbattle.dev/play/ldMDRGZ78mdN16SGyFSh
colors: ["#222730", "#b1b34c"]
player: koda_pig
chars: 137
score: 708.39
match: 100
code: |
  <style>*{background:radial-gradient(1q,#222730.8px,#B1B34C 0 5vw,#222730)50%/30vw;*{border-radius:50%50%0;zoom:25;rotate:45deg;margin:3 5
---

La cible du 29 novembre est gris anthracite, avec une épingle de carte olive au milieu : une tête ronde percée d'un trou, qui finit en pointe vers le bas. Deux petits disques olive l'entourent à gauche et à droite. koda_pig dessine tout avec un seul fond. Sur `html`, le dégradé peint une rangée de petits disques. Le `body` reçoit le même dégradé, mais sous `zoom:25` : le minuscule point sombre au centre de chaque disque devient le trou de l'épingle, et l'olive couvre toute la boîte.

Passez en **Vue large** pour voir les tuiles qui se répètent au-delà des bords du canevas.

{% include animations/2026-11-29.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html et body */
  background:
    radial-gradient(1Q,            /* un cercle */
      #222730 0.8px,               /* sombre jusqu'à 0,8px (body : 20) */
      #b1b34c 0 5vw,               /* olive jusqu'à 20px (body : 500) */
      #222730)                     /* puis sombre */
    50% / 30vw;                    /* tuiles centrées, 120px de large */
  * {                              /* dans html : le body */
    border-radius: 50% 50% 0;      /* trois coins ronds, un pointu */
    zoom: 25;                      /* toutes les longueurs × 25 */
    rotate: 45deg;                 /* le coin pointu vers le bas */
    margin: 3 5;                   /* 75 125 */
  }
}
```

## Comment ça marche

### 1. Un dégradé, un disque

`radial-gradient(1q, …)` donne une taille au dégradé : une seule longueur, c'est un cercle de ce rayon. `1q` vaut un quart de millimètre, 0,24px : le cercle est minuscule. Mais les arrêts de couleur sont des longueurs, mesurées depuis le centre, quelle que soit la taille du cercle.

- `#222730 .8px` : sombre du centre jusqu'à 0,8px.
- `#B1B34C 0 5vw` : olive de 0,8px (un arrêt ne peut pas reculer, donc `0` est ramené à 0,8px) jusqu'à `5vw`, soit 20px.
- `#222730` : le dernier arrêt n'a pas de position, il serait donc à 100 % du cercle, 0,24px. C'est avant 20px : il est ramené à 20px lui aussi. Le bord du disque est net.

On obtient un disque olive de rayon 20, avec un point sombre de rayon 0,8 en son centre.

### 2. Trois disques sur le canevas

La page n'a pas de doctype : elle est en mode quirks. `html` remplit le canevas, 400 × 300, et son fond sert à tout le canevas.

`30vw` vaut 30 % de 400, soit 120px : la largeur de la tuile. La hauteur est `auto`, et un dégradé n'a pas de taille propre : la tuile prend toute la hauteur de la zone de fond, 300. J'ai mesuré `background-size: 120px auto` sur `html`.

`50%` centre une tuile : de x = 140 à 260. Les autres se répètent à côté. Chaque tuile a son disque en son centre : x = 80, 200 et 320, tous à y = 150. Les tuiles du bord ont leur disque en −40 et 440, hors du canevas. Et comme une tuile fait 300 de haut, il n'y a qu'un rang.

### 3. Le body, 25 fois plus grand

Le `*{…}` imbriqué vise les éléments placés dans un autre. Ici, celui qui se voit, c'est le `body`. Il reçoit aussi tout ce que donne le `*` extérieur : il a le même fond.

Avec `zoom:1`, il repeindrait les trois mêmes disques par-dessus le canevas, et rien ne changerait. `zoom:25` multiplie toutes ses longueurs par 25 :

- Les marges deviennent 75 en haut et en bas, 125 sur les côtés. La largeur vaut 400 − 2 × 125 = 150. En mode quirks, le `body` est aussi étiré sur la hauteur de `html` moins ses marges : 300 − 2 × 75 = 150. J'ai mesuré le `body` en (125, 75), 150 × 150.
- Les arrêts du dégradé grandissent aussi. Le point sombre de 0,8px devient un trou de rayon 20. L'olive va jusqu'à `5vw` × 25 = 500px, bien plus loin que les coins de la boîte (à 106px du centre). Pour vérifier que `vw` est bien zoomé, j'ai remplacé `5vw` par `1vw` : l'olive s'arrêtait alors à 100px, et la pointe de l'épingle était coupée.
- La tuile devient large de 3 000px, centrée sur la boîte : son disque est centré sur la boîte lui aussi, en (200, 150).

Le `body` est donc un carré olive percé d'un trou rond de rayon 20 en son milieu. Il est opaque, et il cache le disque du milieu du canevas. Les deux autres disques sont en dehors.

### 4. Trois coins ronds

`border-radius:50%50%0` donne 50 % au coin haut gauche et au coin haut droit, 0 au coin bas droit, et le coin bas gauche reprend le haut droit. Sur une boîte de 150 × 150, 50 % vaut 75 : trois coins sont des quarts de cercle, seul le coin bas droit reste pointu. Le fond est découpé à cette forme.

### 5. La pointe en bas

`rotate:45deg` tourne la boîte dans le sens des aiguilles d'une montre, autour de son centre, (200, 150). Le coin pointu était à 75 à droite et 75 sous le centre. Après la rotation, il est juste en dessous, à 75 × √2 = 106 : la pointe de l'épingle est à y = 256. Les trois coins ronds forment maintenant une seule tête ronde de rayon 75. Le trou est un cercle centré : la rotation ne le déplace pas.

## Notes de golf

- Un seul fond pour deux rôles. Les arrêts sont en `px` et en `vw`, que `zoom` multiplie : un point invisible sur le canevas devient le trou de l'épingle, et un disque de 20 devient une surface olive plus grande que la boîte.
- `1q` fait du dégradé un cercle en deux caractères. Il ramène aussi le dernier arrêt à 20px : le disque a un bord net sans écrire de position pour la dernière couleur.
- `50%/30vw` donne la taille de la tuile et la centre d'un coup. La hauteur reste `auto` : un seul rang de disques remplit le canevas, et la tuile zoomée est centrée sur le `body`.
- Le `body` n'a besoin ni de `width` ni de `height` : `margin:3 5` sous `zoom:25` donne 150 × 150, grâce au mode quirks.
- `#222730.8px` se passe d'espace : la couleur s'arrête au point. La règle n'est pas fermée, et `50%50%0` et `3 5` n'ont pas d'unité.

## Si vous l'essayez chez vous

Dans mon Chrome, les deux disques latéraux montrent un minuscule point sombre en leur centre : le point de 0,8px du dégradé du canevas, que rien ne recouvre à cet endroit. Ce sont quelques pixels, et le site donne 100 % à ce code.

---
title: "Un border-image, deux boîtes : un œil et deux barres en 127 caractères"
lang: fr
ref: 2026-11-30
permalink: /fr/2026/11/30/un-border-image-deux-boites-un-oeil/
description: "Comment une seule règle border-image, partagée par html et un body sous zoom:2.24, dessine la cible CSS Battle du 30 novembre 2026 : un œil prune coupé en deux, entre deux barres."
target: /assets/targets/2026-11-30.png
target_url: https://cssbattle.dev/play/vZUL2gpDIWTYD0imDvcJ
colors: ["#0b1e41", "#8d3f63"]
player: benjamintordjman
chars: 127
score: 719.23
match: 100
code: |
  <body bgcolor=0B1E4><style>*{zoom:2.24;border-image:radial-gradient(70Q 44Q,#8d3f63 99.5%,#0000)34 50%/51%94Q;*{margin:14.65 17
---

La cible du 30 novembre est bleu nuit, avec deux barres prune l'une au-dessus de l'autre, et entre elles un œil : une amande coupée en deux par une fine fente verticale. Benjamin Tordjman dessine tout avec une seule règle `border-image`, donnée à `html` et au `body`. Les largeurs de l'image de bordure ne tiennent pas dans les boîtes, alors Chrome les réduit. Les mêmes nombres donnent une fente large sur `html` et deux barres fines sur le `body`.

Utilisez **Couleurs pédagogiques** pour voir quelle boîte peint quoi.

{% include animations/2026-11-30.html lang=page.lang %}

## Le code, aéré

```css
<body bgcolor=0B1E4>                /* la couleur du canevas : #0b1e40 */
<style>
* {                                 /* html et body */
  zoom: 2.24;                       /* html × 2,24, body × 2,24² = 5,02 */
  border-image:
    radial-gradient(70Q 44Q,        /* une ellipse, rayons 66,1 × 41,6 */
      #8d3f63 99.5%,                /* prune jusqu'au bord */
      transparent)                  /* puis rien */
    34 50%                          /* tranches : 34 en haut et en bas, la moitié sur les côtés */
    / 51% 94Q;                      /* largeurs : 51 % en haut et en bas, 94Q sur les côtés */
  * {                               /* dans html : le body */
    margin: 14.65 17;               /* 73,5 85,3 */
  }
}
</style>
```

## Comment ça marche

### 1. Deux boîtes, une recette

`*` vise `html` et `body` : les deux reçoivent le même `border-image`. Il n'y a pas de `border` : les largeurs après le `/` suffisent à placer l'image.

`zoom:2.24` s'applique aussi aux deux. Le zoom se cumule du parent à l'enfant : le `body` est donc zoomé 2,24 × 2,24 = 5,0176. Sa marge `14.65 17` devient 73,5 en haut et 85,3 sur les côtés. La page n'a pas de doctype, elle est en mode quirks : le `body` prend la hauteur de `html` moins ses marges. J'ai mesuré le `body` en (85,3 ; 73,5), de 229,4 × 153. `html` est le canevas, 400 × 300.

### 2. Une ellipse, découpée en tranches

L'image de bordure est un dégradé : `radial-gradient(70Q 44Q, …)` est une ellipse à deux rayons, 70Q = 66,1px et 44Q = 41,6px (1Q = 0,945px). Prune jusqu'à `99.5%` du rayon, puis transparent.

Un dégradé n'a pas de taille propre : il prend celle de la zone de l'image de bordure. Chrome la fabrique à la taille de la boîte avant le zoom : pour `html`, 400 ÷ 2,24 = 178,6 sur 300 ÷ 2,24 = 133,9. Je n'ai pas pu lire cette valeur dans Chrome, mais avec elle tous les nombres qui suivent collent à ce que j'ai mesuré dans le rendu. L'ellipse est centrée, en (89,3 ; 67,0) : elle commence à 25,4 du haut.

`34 50%` est la tranche : l'image est coupée à 34 du haut, à 34 du bas, et en deux à 50 %. La tranche du haut, ce sont les 34 premières lignes. L'ellipse y entre à la ligne 25,4 : seul un petit bonnet de 8,6 est dedans.

### 3. Des largeurs qui ne tiennent pas

`51% 94Q` est la largeur de la bordure : la taille de chaque morceau dessiné. La première valeur vaut pour le haut et le bas, la seconde pour les côtés.

- Haut et bas : 51 % de 300 = 153 chacun.
- Côtés : `94Q` = 88,8px, × 2,24 = 199 chacun.

Verticalement, 153 + 153 = 306 dépasse les 300 de la boîte. Quand les largeurs ne tiennent pas, Chrome multiplie les quatre par le même facteur, le plus petit qui les fait tenir : ici 300 ÷ 306 = 0,98. Les largeurs deviennent 150 et 195.

Les quatre coins font 195 × 150. Ils laissent une fente de 400 − 2 × 195,05 = 9,9 au milieu (j'ai mesuré la fente de x = 195 à 204). Et les bords reçoivent 300 − 2 × 150 = 0 de hauteur : ils ne sont pas dessinés.

### 4. Étirés dans les coins

Chaque coin montre sa tranche, étirée pour le remplir : 195,05 ÷ 89,3 = 2,18 en largeur, et 150 ÷ 34 = 4,41 en hauteur.

Le bonnet de l'ellipse, haut de 8,6 seulement, devient haut de 38. Son sommet est à 25,4 × 4,41 = 112. Sa pointe gauche est là où l'ellipse croise la ligne 34, en x = 49 dans l'image, 49 × 2,18 = 107 sur le canevas. Les deux coins du haut font la moitié haute de l'œil, les deux du bas la moitié basse, en miroir. J'ai mesuré l'œil de x = 108 à 291 et de y = 112 à 187, avec la fente au milieu.

### 5. Le body : la même règle donne deux barres

Le `body` a les mêmes tranches, mais son image fait 229,4 ÷ 5,0176 = 45,7 sur 153 ÷ 5,0176 = 30,5. La tranche de 34 dépasse la moitié de 30,5 : les tranches du haut et du bas sont chacune l'image entière, et il ne reste rien pour les côtés. Seuls les quatre coins sont dessinés. L'image est tout entière dans l'ellipse : elle est prune pleine.

Les largeurs : `94Q` × 5,0176 = 445,7 de chaque côté, mais le `body` fait 229,4 de large. Le facteur est 229,4 ÷ (2 × 445,7) = 0,257, plus petit que le vertical (0,98), donc c'est lui qui gagne. Les largeurs du haut et du bas deviennent 78,0 × 0,257 = 20,1, et celles des côtés 114,7 : la moitié de la boîte chacune. Les quatre coins font 114,7 × 20,1 : ils se rejoignent en deux barres de 229,4 de large, à y = 73,5 et 206,4. Je les ai mesurées aux lignes 74 à 93 et 207 à 226.

Pour vérifier, j'ai mis la tranche à `10` : les côtés ont alors une source, et le `body` se remplit en bloc plein.

### 6. Le fond

`bgcolor=0B1E4` pose le fond du `body`. Il passe au canevas, parce que `html` n'en a pas. La vieille règle des couleurs complète les cinq chiffres à droite avec un zéro : `0B1E40`, soit `#0b1e40`.

## Notes de golf

- Une règle pour deux rôles. `*` donne le même `border-image` à `html` et au `body`, et le `*` imbriqué ajoute seulement la marge.
- `zoom:2.24` agit sur trois choses à la fois : les largeurs (`94Q` devient 199, juste sous la moitié du canevas), la marge du `body`, et la taille de l'image, si bien que la tranche de 34 ne touche que le bonnet de l'ellipse. Le `body` est zoomé deux fois, c'est pourquoi ses nombres sont différents.
- Pas besoin de `border` : les largeurs après le `/` placent l'image.
- `99.5%` et `#0000` : le prune finit sur un bord doux, comme celui de la cible. Avec un arrêt net, 286 pixels de bord diffèrent de la cible dans mon rendu, contre 255 ici.
- `bgcolor=0B1E4` est plus court que `background:#0b1e41`, et les cinq chiffres sont complétés en une couleur valide. La règle n'est pas fermée, et `34` et `14.65 17` n'ont pas d'unité.

## Si vous l'essayez chez vous

Dans mon Chrome, le canevas est (11, 30, 64) et la cible (11, 30, 65) : le dernier chiffre de la couleur est complété par un `0`, pas par un `1`. Aucun pixel d'aplat n'est faux, 255 pixels de bord diffèrent par anticrénelage, et le site donne 100 % à ce code.

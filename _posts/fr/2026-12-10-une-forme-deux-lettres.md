---
title: "Une forme, deux lettres : un d et un p en 132 caractères"
lang: fr
ref: 2026-12-10
permalink: /fr/2026/12/10/une-forme-deux-lettres/
description: "Comment un seul chemin border-shape, partagé par html et le body et retourné par scale:-1, dessine les deux lettres de la cible CSS Battle du 10 décembre 2026."
target: /assets/targets/2026-12-10.png
target_url: https://cssbattle.dev/play/hfkmT2JB7j7guGAECryo
colors: ["#fade8b", "#469dba"]
player: emohdaziz
chars: 132
score: 713.68
match: 100
code: |
  <style>*{background:#fade8b;border:32Q solid#469dba;scale:-1;margin:-31;border-shape:shape(from 58%0,vline to 41%,arc to 28%41%of 1Q
---

La cible du 10 décembre montre deux lettres bleues sur fond jaune pâle : un « d » en haut, et la même forme retournée, un « p », en bas. Mohamed Ali dessine le d d'un seul trait avec `border-shape` : une ligne droite, puis un demi-cercle. Une seule règle, sans sélecteur, donne ce trait à `html` et au `body`, et `scale:-1` en retourne un.

Passez en **Vue large** pour voir où commencent les deux boîtes et le chemin, au-dessus du canevas.

{% include animations/2026-12-10.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et le body */
  background: #fade8b;           /* html : tout le canevas */
  border: 32Q solid #469dba;     /* 30px de large, et la couleur du trait */
  scale: -1;                     /* demi-tour autour du centre de la boîte */
  margin: -31;                   /* html 462 × 362, body 464 × 364, tous deux centrés */
  border-shape: shape(
    from 58%0,                   /* haut de la barre, au-dessus du canevas */
    vline to 41%,                /* jusqu'au bas de la barre */
    arc to 28%41% of 1Q          /* un demi-cercle par le haut, vers la gauche */
```

## Comment ça marche

### 1. Deux boîtes, une seule règle

Il n'y a pas de doctype : la page est en mode quirks, et un nombre seul vaut des pixels. La seule règle est `*`, et les seuls éléments à l'écran sont `html` et le `body` (le `head` n'est pas affiché).

J'ai mesuré les boîtes dans mon Chrome. `32Q` vaut 30,24px (1Q = 0,945px), et la bordure est dessinée sur 30. Avec ses marges de −31, `html` déborde du cadre de 400 × 300 de 31 de chaque côté : 462 × 362, de −31 à 431. Sa boîte de contenu, dans la bordure, fait 402 × 302, depuis −1. Le `body` déborde aussi de 31 de cette boîte : 464 × 364, de −32 à 432. Les deux boîtes sont centrées en (200, 150), et leurs bordures normales resteraient juste hors du canevas.

`html` est la racine : son fond peint tout le canevas. C'est le jaune pâle.

### 2. Le chemin

`border-shape` remplace le rectangle de la bordure par une forme. Ses pourcentages se mesurent sur la boîte de bordure rentrée d'une demi-épaisseur, 15. Pour le `body`, c'est 434 × 334, depuis (−17, −17).

- `from 58%0` : x = −17 + 58 % × 434 = 234,72, y = −17. Le chemin part au-dessus du canevas.
- `vline to 41%` : une ligne verticale jusqu'à y = −17 + 41 % × 334 = 119,94.
- `arc to 28%41%` : un arc jusqu'à x = −17 + 28 % × 434 = 104,52, à la même hauteur.

Les deux bouts de l'arc sont à 130,2 l'un de l'autre. `of 1Q` demande un rayon de 0,94px, qui ne peut pas les relier : le rayon est agrandi au plus petit qui peut, la moitié de l'écart, 65,1. L'arc est un demi-cercle centré en (169,62, 119,94). Sans `cw`, il passe par le haut. J'ai vérifié les deux : `of 64.8px` donne exactement les mêmes pixels sur `html`, et `cw` fait passer l'arc par le bas.

### 3. Le trait

Avec une seule forme, la bordure est peinte comme un trait le long du chemin, centré dessus, aussi large que la bordure (30), à bouts plats. La barre va de x = 219,72 à 249,72, et l'anneau d'un rayon de 50,1 à 80,1. C'est le d. Le trait commence au-dessus du canevas : la barre touche le bord du haut.

Le fond du `body` est coupé à la forme, fermée par une ligne droite du bout de l'arc jusqu'au départ. Il reste un fin croissant entre cette ligne et l'anneau, du même jaune : il ne se voit pas. Les **Couleurs pédagogiques** le peignent en vert.

`html` a la même règle : il dessine aussi un d. Sa boîte est plus petite de 2px : barre de 219,56 à 249,56, rayon 64,8, centre (169,76, 120,12).

### 4. Deux demi-tours

`scale:-1` retourne une boîte dans les deux sens : c'est un demi-tour autour de son centre. Les deux centres sont en (200, 150), le centre du canevas.

- `html` tourne : son d devient le p, avec la barre de 150,44 à 180,44 et l'anneau centré en (230,24, 179,88).
- Le `body` est dans `html`, il tourne avec lui. Son propre `scale:-1` le remet droit, et son d reste en haut.

### 5. À moins d'un demi-pixel

Dans la cible, la barre du d va de 220 à 250 et l'anneau est centré en (170, 120). Le d du `body` est à 0,28px de là, le p de `html` à 0,44px. Dans mon Chrome, les bords droits sont fondus sur un pixel : 396 pixels le long de ces bords sont un peu différents. Le site donne 100 %.

## Notes de golf

- Ni sélecteur ni balise en plus : `*` seul atteint les deux boîtes, et chacune dessine une lettre.
- Un seul chemin dessine la barre et l'anneau, en un trait.
- `of 1Q` est le rayon le plus court qui marche : un rayon trop petit pour l'écart devient un demi-cercle.
- Pas d'espace après un `%` : `58%0`, `28%41%of`.
- `32Q` a un caractère de moins que `30px`, et il est dessiné sur 30.
- `solid#469dba` se passe d'espace avant le `#`.
- `scale:-1` fait un demi-tour en 8 caractères. Sur le `body`, il annule le demi-tour de `html`.
- La règle et `shape(` ne sont pas fermées.

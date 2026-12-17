---
title: "Une colonne qui devient rangée : trois gouttes en 126 caractères"
lang: fr
ref: 2026-12-16
permalink: /fr/2026/12/16/une-colonne-devient-rangee/
description: "Comment rotate:135deg posé sur * compte trois fois, sur html, sur le body et sur chaque goutte, pour faire d'une colonne de trois gouttes la rangée de la cible CSS Battle du 16 décembre 2026."
target: /assets/targets/2026-12-16.png
target_url: https://cssbattle.dev/play/cgq4W0qqi2TV7lAnuSYk
colors: ["#2f2f2f", "#d9d9d9"]
player: emohdaziz
chars: 126
score: 720.37
match: 100
code: |
  <p><hr><p><style>*{rotate:135deg;background:#2f2f2f;* *{border:32Q solid#d9d9d9;border-radius:50%50%0;margin:80 262}p{scale:-1
---

La cible du 16 décembre montre trois gouttes gris clair en rangée sur un fond gris foncé. Chacune est un disque de rayon 30 avec une pointe : les deux gouttes du bord pointent vers le haut, celle du milieu vers le bas. Mohamed Ali empile trois boîtes en colonne, loin à droite de la page, et laisse un seul `rotate:135deg` faire le reste. Comme il est posé sur `*`, il tourne `html`, le `body` et chaque goutte. `html` et le `body` ont le même centre : ensemble, ils tournent la colonne de 270° et en font une rangée, pile à y = 150.

La **vue large** montre le `html` de 400 × 500 avant qu'il tourne, et les **couleurs pédagogiques** distinguent le `<hr>` des deux `<p>`.

{% include animations/2026-12-16.html lang=page.lang %}

## Le code, aéré

```css
<p><hr><p>                       /* trois frères : le <hr> ferme le premier <p> */
<style>
* {                              /* html, body, et tout ce qui est dessous */
  rotate: 135deg;                /* html, body et chaque goutte tournent de 135° */
  background: #2f2f2f;           /* le fond de html est le canevas */
  * * {                          /* = * * * : le <p>, le <hr>, le <p> */
    border: 32Q solid #d9d9d9;   /* 30,24, dessiné 30 */
    border-radius: 50% 50% 0;    /* trois coins ronds, une pointe */
    margin: 80 262;              /* plus de largeur : une boîte de 60 × 60 */
  }
  p {                            /* = * p */
    scale: -1;                   /* demi-tour pour les deux gouttes du bord */
  }
}
```

## Comment ça marche

### 1. Trois boîtes en colonne

La page n'a pas de doctype : elle tourne en mode quirks, où `80` veut dire 80 px. `<p><hr><p>` donne trois frères dans le `body` : un `<p>` ne peut pas contenir de `<hr>`, donc le `<hr>` ferme le premier `<p>`.

La règle intérieure `* *` est imbriquée dans `*{…}` : elle veut donc dire `* * *`, un élément qui a au moins deux ancêtres. C'est le `<p>`, le `<hr>` et le `<p>`, mais pas le `body`, qui garde sa marge de 8 px par défaut et n'a pas de bordure.

Chacune des trois boîtes reçoit `margin:80 262`. Le `body` fait 384 de large (400 moins ses deux marges de 8). 262 + 262 dépasse cette largeur : le contenu n'a plus aucune largeur, et la boîte se réduit à sa bordure. `32Q` vaut 30,24 px, et Chrome dessine une bordure en pixels entiers : 30. Chaque boîte fait donc 60 × 60, de x 270 à 330.

Les marges de 80 entre les boîtes fusionnent en une seule : les boîtes sont espacées de 140, et leurs centres sont à y 110, 250 et 390. La première et la dernière marge traversent le `body` (il n'a ni bordure ni padding) : le `body` fait 340 de haut, et `html` 80 + 340 + 80 = 500. J'ai mesuré `html` à 400 × 500 et le `body` en (8, 80), 384 × 340, avant les rotations.

`background:#2f2f2f` est sur tous les éléments. Le fond de `html` peint tout le canevas, les autres sont sombres sur sombre.

### 2. Trois gouttes

`border-radius:50%50%0` a trois valeurs : en haut à gauche, puis en haut à droite et en bas à gauche, puis en bas à droite. Trois coins reçoivent donc un rayon de 50 %, soit 30 sur une boîte de 60, et le coin bas-droit reste carré. Une boîte de 60 × 60 avec trois coins de 30, c'est un disque de rayon 30 avec une pointe, à 30√2 = 42,4 de son centre.

### 3. Chaque goutte tourne

`rotate:135deg` est sur `*` : les trois gouttes le reçoivent aussi. Chacune tourne de 135° dans le sens horaire autour de son propre centre. La pointe part du coin bas-droit, à 45°, et finit à 180° : elle pointe à gauche.

Les deux `<p>` reçoivent en plus `scale:-1`. Une échelle de −1 dans les deux sens, c'est un demi-tour : leur pointe passe à droite. Le `<hr>` garde sa pointe à gauche.

### 4. html et body tournent aussi

`html` tourne lui aussi de 135°, autour du centre de sa boîte, (200, 250). Le `body` tourne de 135° autour de son propre centre, qui est (8 + 384 / 2, 80 + 340 / 2) = (200, 250) : le même point. Les deux rotations s'ajoutent : 270° autour de (200, 250).

Un tour de 270° dans le sens horaire, c'est un quart de tour dans l'autre sens. La colonne devient une rangée. La pointe du `<hr>`, à gauche, passe en bas. Celles des `<p>`, à droite, passent en haut.

Chaque goutte a maintenant tourné trois fois de 135° : 405°, soit 45°, pour le `<hr>`, et 225° pour les deux `<p>` avec leur demi-tour.

### 5. Pourquoi la rangée est à y = 150

Avant le tour, la colonne était à x = 8 + 262 + 30 = 300, soit 100 à droite du centre. Un quart de tour dans le sens antihoraire envoie la droite vers le haut : la rangée arrive 100 au-dessus du centre, à 250 − 100 = 150. Les 140 entre les boîtes deviennent l'écart de la rangée : x = 200 − 140 = 60, 200 et 340.

`margin:80 262` fait donc deux choses. 262 vide les boîtes et règle la hauteur de la rangée ; 80 règle l'écart entre les gouttes et la taille de `html`. J'ai vérifié le résultat : les gouttes sont centrées en (60, 150), (200, 150) et (340, 150), et les pointes atteignent y 107,6 et 192,4.

## Notes de golf

- Un seul `rotate`, écrit une fois, tourne chaque goutte trois fois. Pas besoin d'autre sélecteur pour `html` et le `body` : ils ont le même centre, leurs rotations s'additionnent.
- `* *` dans `*{…}` atteint les petits-enfants de `html` et laisse le `body` tranquille, sans nom de balise.
- `margin:80 262` dimensionne et place les boîtes sans `width`, `height` ni `position` : la boîte, c'est sa bordure.
- `32Q` vaut 30,24 px et dessine une bordure de 30 px. Le nombre sans unité du mode quirks ne marche pas dans le raccourci `border` : `border:30 solid` ne dessine rien.
- `<hr>` ferme le `<p>` qui le précède : `<p><hr><p>` donne trois frères, et seuls les deux `<p>` ont besoin de `scale:-1`.
- Le code s'arrête dans la dernière règle : pas d'accolades fermantes.

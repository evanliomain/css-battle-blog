---
title: "Deux anneaux cachés dans un point : trois anneaux ouverts en 167 caractères"
lang: fr
ref: 2026-12-29
permalink: /fr/2026/12/29/deux-anneaux-caches-dans-un-point/
description: "Comment une seule liste de couleurs, lue à deux tailles 91 fois différentes, dessine les trois anneaux ouverts de la cible CSS Battle du 29 décembre 2026."
target: /assets/targets/2026-12-29.png
target_url: https://cssbattle.dev/play/RnGF3PGoJ6cU5pXl501D
colors: ["#1d1436", "#61e8c4", "#f7f4ff", "#cb6182"]
player: evanliomain
chars: 167
score: 681.43
match: 100
code: |
  <style>*{border-image:radial-gradient(2q,#0000 8%,#cb6182 0 22%,#0000 0 1q,#61e8c4 0 64%,#0000 0 53q,#f7f4ff 0 74px,#0000)50%50%0 0/auto;*{background:#1d1436;scale:-91
---

La cible du 29 décembre, ce sont trois anneaux autour du même centre, avec un quart en moins chacun : le vert d'eau et le rose sont ouverts en haut à droite, le blanc en bas à gauche. Je les dessine avec un seul dégradé, donné à `html` et au `body`. Sur `html`, il fait l'anneau blanc, et les deux autres se perdent dans un point de 1,2px au centre. Sur le `body`, retourné et 91 fois plus grand, ce point devient les deux anneaux qui manquent.

Gardez les **couleurs pédagogiques** pour voir la boîte derrière chaque dessin, le quart vide, et une loupe sur le point.

{% include animations/2026-12-29.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                               /* html et body */
  border-image:
    radial-gradient(2q,           /* 100% = 2q = 1,89px */
      #0000 8%,
      #cb6182 0 22%,              /* rose : 0,15px à 0,42px */
      #0000 0 1q,
      #61e8c4 0 64%,              /* vert d'eau : 0,94px à 1,21px */
      #0000 0 53q,
      #f7f4ff 0 74px,             /* blanc : 50px à 74px */
      #0000)
    50% 50% 0 0                   /* tout sauf le quart en bas à gauche */
    / auto;
  * {                             /* le body seul */
    background: #1d1436;          /* part au canevas */
    scale: -91                    /* demi-tour, 91 fois plus grand */
```

## Comment ça marche

### 1. Une liste, deux tailles d'anneaux

Le dégradé est centré dans sa boîte. Chaque couleur commence à `0`, ce qui veut dire « juste là où la précédente s'arrête » : tous les bords sont nets. `#0000` est transparent : il fait les vides.

La liste contient trois anneaux, mais pas à la même taille :

| Anneau | Sur `html` | Sur le `body`, × 91 | Dans la cible |
| --- | --- | --- | --- |
| rose | 0,15 à 0,42px | 13,8 à 37,8px | 14 à 38px |
| vert d'eau | 0,94 à 1,21px | 86 à 110,1px | 86 à 110px |
| blanc | 50,1 à 74px | 4557 à 6734px | 50 à 74px |

Chaque boîte ne montre que ce qu'il faut. Sur `html`, le rose et le vert d'eau tiennent dans un point de 1,2px. Sur le `body`, l'anneau blanc est très loin dehors : les coins du canevas ne sont qu'à 250px du centre.

### 2. Trois quarts d'image

`border-image` coupe une image en neuf morceaux : quatre coins, quatre côtés et le centre. Les quatre valeurs disent où couper, depuis le haut, la droite, le bas et la gauche. Avec `50% 50% 0 0`, il n'y a que deux coupes, et elles se croisent au centre.

Il reste trois morceaux autour : le côté du haut, le coin en haut à droite et le côté droit. Ils couvrent trois quarts de la boîte. Le dernier quart, en bas à gauche, est le « centre » de l'image, et `border-image` ne le peint que si le mot `fill` est écrit.

`auto` donne à chaque morceau sa propre taille dans l'image. Sans lui, les morceaux prendraient la largeur de la bordure. Ici, il n'y a pas de bordure : on ne verrait rien.

### 3. Deux boîtes, un centre

`html` fait 400 × 300. Le `body` a une marge de 8px par défaut, donc il fait 384 × 284. Son centre ne bouge pas : (200, 150) pour les deux. Je n'ai besoin ni de marge, ni de largeur, ni de hauteur.

### 4. Le signe moins

Une échelle négative retourne la boîte de gauche à droite et de haut en bas, et cela fait un demi-tour. Le quart vide du `body` passe d'en bas à gauche à en haut à droite. C'est exactement ce que demande la cible : deux anneaux ouverts d'un côté, un anneau ouvert de l'autre.

### 5. Un fond qui reste derrière

Le `background` est dans la règle imbriquée, donc seul le `body` l'a. Quand `html` n'a pas de fond, le navigateur prend celui du `body` et en peint tout le canevas. La boîte du `body`, elle, reste transparente, et l'anneau blanc de `html` se voit entre les deux autres. Si je donne un fond à `html`, la couleur sombre reste dans le `body` géant et cache l'anneau blanc.

## Notes de golf

- Le moins de `scale:-91` coûte un caractère et remplace un demi-tour écrit à part.
- Le dégradé fait `2q` pour que `1q`, deux caractères, vaille 50 %. Trois autres arrêts tombent sur des pourcentages entiers : `8%`, `22%` et `64%`.
- `53q` vaut 50,08px, avec un caractère de moins que `50px`.
- Le dernier `#0000` n'a pas de position. Il devrait être à 100 % de `2q`, mais un arrêt ne revient jamais avant le précédent : il commence à 74px, avec un bord net.
- Aucune balise ajoutée : `html` et `body` suffisent.
- Le code s'arrête à `scale:-91` : ni `}`, ni `</style>`.

## Si vous l'essayez chez vous

En zoomant sur le centre, vous trouverez le point de `html` : 1,2px, avec son propre quart vide. Il est toujours là dans l'image finale, et le site lui donne 100 %. Le `body` géant rend aussi la page bien plus grande que la fenêtre. Si votre navigateur affiche toujours les barres de défilement, elles prennent de la place et le dessin se décale de quelques pixels en haut à gauche.

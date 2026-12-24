---
title: "Deux disques resserrés autour d'un pied : un champignon en 124 caractères"
ref: 2025-05-13
permalink: /fr/2025/05/13/deux-disques-resserres-autour-d-un-pied/
description: "Comment un seul dégradé radial, découpé de deux façons par border-image sur html et sur body, dessine le champignon rouge de la cible CSS Battle du 13 mai 2025."
target: /assets/targets/2025-05-13.png
target_url: https://cssbattle.dev/play/Gdk9p5YZo4u4tNoTYFdE
colors: ["#d95f5b", "#e3cc9e"]
player: selenit
chars: 124
score: 722.68
match: 100
code: |
  <style>*{*{--p:0 68%50%/76%70%/332q;scale:.49.332}border-image:radial-gradient(1q,#D95F5B 127q,#E3CC9E)var(--p,49.9%/50%50%0
---

La cible du 13 mai montre un champignon rouge corail sur un fond sable : un grand dôme, un lobe rond de chaque côté en dessous, et un pied vertical qui descend jusqu'en bas. Ilya Streltsyn dessine un seul disque, avec un dégradé, et le donne à html et à body comme `border-image`. Les deux boîtes le découpent de façon différente. html en fait le dôme et le pied. body en fait les deux lobes.

Les **Couleurs pédagogiques** montrent quelle boîte peint quoi, et la **Vue large** montre les deux morceaux de body qui dépassent du canevas.

{% include animations/2025-05-13.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  * {                            /* body seulement */
    --p: 0 68% 50%               /* découpes : haut, côtés, bas */
       / 76% 70%                 /* largeurs : haut et bas, côtés */
       / 332q;                   /* débord : 313,7px de chaque côté */
    scale: .49 .332              /* en largeur, puis en hauteur */
  }
  border-image:
    radial-gradient(1q,          /* un cercle, pas une ellipse */
      #D95F5B 127q,              /* rouge jusqu'à 120px */
      #E3CC9E)                   /* puis sable, sans fondu */
    var(--p,                     /* body : les valeurs ci-dessus */
      49.9%                      /* html : découpes */
      / 50% 50% 0                /* html : largeurs, rien en bas */
```

## Comment ça marche

### 1. Un disque au bord net

1q est un quart de millimètre, `127q` fait donc 120px. Le dégradé est rouge jusque-là.

Le premier `1q` est le rayon du dégradé. La deuxième couleur n'a pas de position, elle devrait donc arriver au bout de ce rayon, à 1q. Mais une couleur ne peut pas arriver avant la précédente. Elle est repoussée à 127q, et le rouge passe au sable d'un coup. Cela donne un disque de 120px de rayon, au centre de l'image.

### 2. Deux boîtes, une variable

Le premier `*` donne le `border-image` à html et à body. Le second `*`, à l'intérieur, vise body : head n'est pas affiché.

`--p` n'est définie que dans la seconde règle. Sur body, `var(--p,…)` donne donc les valeurs de `--p`. Sur html, `--p` n'existe pas, et c'est ce qui suit la virgule qui sert.

Aucune boîte n'a de bordure ici. Les largeurs écrites après le premier `/` suffisent pour que l'image soit peinte.

### 3. html : un dôme sur un rectangle

La page n'a pas de doctype, elle est donc en mode quirks, et html remplit le canevas. Son image fait 400 × 300px.

La découpe de `49.9%` coupe l'image près de son milieu, sur les quatre côtés. Les largeurs `50%50%0` placent ensuite les morceaux : 150px en haut, 200px de chaque côté, 0 en bas.

- Les deux coins du haut montrent le haut du disque, jusqu'à y = 150. C'est le dôme.
- Les deux coins du bas n'ont pas de hauteur, ils ne sont donc pas peints.
- Les morceaux de gauche et de droite remplissent le reste. Leur part de l'image est ce que les découpes laissent entre le haut et le bas : 0,2 % de 300, soit 0,6px. Elle est étirée sur 150px.

Cette fine rangée traverse le disque là où il est le plus large. Étirée, elle donne un rectangle rouge, de x = 80 à x = 320, jusqu'en bas du canevas. Avec html seul, je vois une arche de 240px de large.

### 4. body : une image bien plus grande, puis réduite

Avec sa marge par défaut de 8px, body fait 384 × 284px. Le débord de `332q` fait sortir l'image de 313,7px de chaque côté : elle fait maintenant 1011,4 × 911,4px. Le disque garde son rayon de 120px, car il est écrit en q.

`scale:.49.332` contient deux valeurs, `.49` et `.332`. Le second point commence un nouveau nombre. Elles réduisent body et son image autour du centre du canevas, à 495,6 × 302,6px. Le disque est aplati : ses rayons font 58,8 et 39,8px.

Dans le navigateur, la réduction vient après les découpes. L'animation la montre avant, car l'image est la même à la fin.

### 5. Deux morceaux qui montrent le même demi-disque

Les découpes de body sont `0 68%50%` :

- 0 en haut : la moitié haute de body n'est pas peinte, et le dôme de html reste visible ;
- 50 % en bas : les deux coins du bas reçoivent la moitié basse de l'image ;
- 68 % de chaque côté : plus de la moitié, chacun des deux coins contient donc le demi-disque entier.

Les deux découpes des côtés prennent plus de 100 % à elles deux. Il ne reste rien pour le morceau entre les deux coins, et il n'est pas peint.

### 6. Des largeurs trop grandes

`76%70%` veut dire 76 % en haut et en bas, 70 % de chaque côté. Au total, cela fait 152 % en hauteur et 140 % en largeur. Quand les largeurs ne tiennent pas, le navigateur les divise toutes par le même nombre, ici 1,52 :

- 76 ÷ 1,52 = 50 % de la hauteur pour chaque coin ;
- 70 ÷ 1,52 = 46,05 % de la largeur pour chaque coin.

68 % de l'image doivent donc tenir dans 46,05 % de la largeur. Ils sont resserrés de 46,05 ÷ 68 = 0,677. Le demi-disque aplati redevient rond : 58,8 × 0,677 = 39,8px, autant que sa hauteur. Ce resserrement éloigne aussi les deux demi-disques l'un de l'autre, et leurs centres arrivent à x = 120 et x = 280.

### 7. Le pied apparaît entre les morceaux

Les deux coins prennent 2 × 46,05 = 92,1 % de la largeur. Les 7,9 % qui restent sont une fente où body ne peint rien : 495,6 × 0,079 = 39,1px. On y voit le rectangle rouge de html. C'est le pied. Partout ailleurs dans la moitié basse, body couvre html avec ses lobes et son sable.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| dôme | 80 à 320 | 30 à 150 |
| lobe gauche | 80 à 160 | 150 à 190 |
| lobe droit | 240 à 320 | 150 à 190 |
| pied | 180 à 220 | 150 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite d'écrire le dégradé deux fois. Avec un `border-image` complet pour html et un autre pour body, la même image prend 165 caractères.
- `1q` comme rayon fait deux choses : il donne un cercle, et il permet à la deuxième couleur de se passer de position. Avec `circle` et un `0` après la dernière couleur, la même image prend 130 caractères. Avec seulement le `0` et sans rayon (123 caractères), le disque devient une ellipse, et 6 162 pixels changent.
- `49.9%` laisse la fine rangée qui fait le pied. Avec `50%` (122 caractères), il n'y a rien à étirer : le pied est blanc, et 6 064 pixels changent.
- Le dernier `0` des largeurs de html fait descendre le rectangle jusqu'en bas. Avec `50%` seul (120 caractères), html montre le disque entier, le pied s'arrête à y = 270, et 1 224 pixels changent.
- Le premier `0` des découpes de body garde le dôme. Avec `50%68%` (122 caractères), body peint aussi sa moitié haute : les lobes deviennent deux disques entiers, le dôme est caché, et 13 036 pixels changent.
- `127q` prend un caractère de moins que `120px`, pour la même image.
- `scale` accepte les deux nombres sans espace. Avec un espace, la même image prend 125 caractères. Avec `transform:scale(.49,.332)`, elle en prend 136.
- Pas d'espace après un `%`. Avec un espace après chaque `%` suivi d'un nombre, la même image prend 128 caractères.
- Rien n'est fermé à la fin, pas même la parenthèse de `var`. Avec `)}</style>` en plus, la même image prend 134 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 659 pixels diffèrent de la cible. 300 d'entre eux sont les deux colonnes de bord du pied : il fait 39,1px de large dans mon rendu, et 40px sur la cible. Les 359 autres sont sur les bords du dôme et des lobes, à moins de 1px des courbes.

La page ne doit pas avoir de doctype. Avec un doctype, html et body ne remplissent plus la hauteur, et 96 630 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

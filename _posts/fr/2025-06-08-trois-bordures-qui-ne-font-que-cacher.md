---
title: "Trois bordures qui ne font que cacher : un disque fendu en 121 caractères"
ref: 2025-06-08
permalink: /fr/2025/06/08/trois-bordures-qui-ne-font-que-cacher/
description: "Comment un dégradé et une seule bordure, partagée par body, h1 et p, dessinent le disque fendu de la cible CSS Battle du 8 juin 2025."
target: /assets/targets/2025-06-08.png
target_url: https://cssbattle.dev/play/gjq9xO63UbMIoIpic7Fg
colors: ["#f2eaa8", "#e76"]
player: jrojko
chars: 121
score: 726.24
match: 100
code: |
  <h1><p><style>&{*{margin:7.2lh 0;h1{margin:-78%160}border:solid.63em#F2EAA8}background:radial-gradient(1q,#e76 25vw,#DC26
---

La cible du 8 juin montre un disque corail sur un fond jaune pâle. Deux fentes horizontales fines et deux fentes verticales plus larges le coupent. Il reste quatre morceaux dans les coins et quatre bandes droites, et le centre est vide. Juraj Rojko dessine le disque entier avec un dégradé sur html. Ensuite, body, h1 et p reçoivent la même bordure, de la couleur du fond. Ces bordures ne dessinent rien : elles cachent seulement des parties du disque.

Les **Couleurs pédagogiques** montrent les trois bordures, et la **Vue large** montre jusqu'où h1 dépasse du canevas.

{% include animations/2025-06-08.html lang=page.lang %}

## Le code, aéré

```css
<h1><p>                         /* body > h1 > p, sans texte */
<style>
& {                             /* html */
  * {                           /* tout ce qui est dans html */
    margin: 7.2lh 0;            /* 129,6px sur body, 266,4px sur p */
    h1 {
      margin: -78%160           /* -296,4px en haut et en bas, 160px sur les côtés */
    }
    border: solid.63em#F2EAA8   /* 10px sur body, 20px sur h1 et p */
  }
  background: radial-gradient(1q, #e76 25vw, #DC26   /* le disque et la page */
```

## Comment ça marche

### 1. Le disque et la page, dans un seul dégradé

`1q` est un quart de millimètre, 0,945px. C'est le rayon du dégradé. La première couleur a une position, `25vw` : un quart des 400px, donc 100px. La dernière couleur n'a pas de position, elle se place donc au bout du rayon, à 0,945px. C'est avant 100px, et un arrêt ne peut pas passer avant le précédent. Il est donc repoussé à 100px, lui aussi. Le corail s'arrête là, avec un bord net, et la dernière couleur remplit le reste.

`#DC26` a quatre chiffres : `#DC2`, un jaune, et `6` pour l'opacité, 6/15 = 40 %. Derrière, il n'y a que le blanc de la page. Le mélange donne un jaune pâle : dans mon Chrome, chaque canal est à 2 niveaux au plus (sur 255) de `#F2EAA8`. Avec une couche noire ajoutée dessous, la page devient olive foncé : ce qui est derrière passe donc bien au travers.

### 2. Trois boîtes, une règle

En dehors de toute autre règle, `&` vise html. À l'intérieur de `&{…}`, `*` vise tout ce qui est dans html, mais pas html lui-même. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : body, h1 et p. Toutes les trois reçoivent la marge et la bordure. h1 reçoit ensuite sa propre marge.

Le `background` vient après la règle imbriquée. Il appartient quand même à `&`, donc à html.

`em` et `lh` dépendent de la police. h1 a une police de 32px, le double des 16px de body, et p en hérite. Dans mon Chrome :

| | police | `.63em` | bordure peinte | `7.2lh` |
| --- | --- | --- | --- | --- |
| body | 16px | 10,08px | 10px | 129,6px |
| h1 | 32px | 20,16px | 20px | pas utilisé |
| p | 32px | 20,16px | 20px | 266,4px |

### 3. body fait les fentes fines

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 129,6 = 40,8px. Sa bordure cache 10px du disque en haut et 10px en bas. Entre les deux, le corail reste visible.

body est aussi large que le canevas. Ses bordures gauche et droite sont tout au bord, sur la couleur de la page : elles ne se voient pas.

### 4. p rend h1 très haut

h1 a la largeur de l'intérieur de body, 380px, moins 160px de chaque côté : 60px. Sa bordure laisse 20px au milieu.

p n'a pas de contenu, il ne reste donc que ses deux bordures : 40px. Ses marges restent à l'intérieur de la bordure de h1. h1 fait donc 2 × 266,4 + 40 + 40 = 612,8px de haut, plus de deux fois le canevas. C'est ce qui permet aux fentes verticales de traverser tout le disque.

### 5. -78 % remet tout en place

Dans une marge, un pourcentage se calcule sur la largeur, même en haut et en bas. Ici, 78 % de 380px font 296,4px.

En haut, la marge négative fait remonter h1. Il va de y = -156,8 à y = 456, et p arrive à y = 129,6, exactement sur le haut de body.

En bas, la marge retire 296,4px à la place que h1 demande. 612,8 − 2 × 296,4 = 20px : cela tient dans body, qui garde ses 40,8px. C'est important aussi pour le disque, car le dégradé est centré sur html. Avec `0 160`, html fait 892px de haut et le centre du disque descend à y = 446, sous le canevas.

### 6. p ferme le centre

L'intérieur de h1 et l'intérieur de body se croisent au milieu, sur 20 × 20px. Le disque y serait visible. p devrait faire 20px de large, mais ses deux bordures de côté en demandent 40 : il dépasse donc à droite, sur la bordure de h1. Ces bordures couvrent le carré : avec une bordure transparente sur p, exactement 400 pixels deviennent corail.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disque | 100 à 300 | 50 à 250 |
| fentes horizontales | tout le disque | 130 à 140, 160 à 170 |
| fentes verticales | 170 à 190, 210 à 230 | tout le disque |
| centre vide | 170 à 230 | 130 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Pour les autres variantes, je compte les pixels qui changent de plus de 2 niveaux sur un canal. Les écarts plus petits viennent de la couleur de la page, que mon Chrome peint avec une trame fine de tons très proches.

- `#DC26` prend deux caractères de moins que `#F2EAA8`. Avec la couleur longue, le code prend 123 caractères, et aucun pixel ne change de plus de 2 niveaux.
- La bordure a besoin de la couleur opaque. Avec `#DC26` là aussi (119 caractères), le disque se voit à travers les fentes, et 20 000 pixels changent.
- `1q` sert à être plus court que `25vw`. Sans lui (118 caractères), le corail s'efface peu à peu et 84 501 pixels changent. Avec `0` (120 caractères), mon Chrome ne peint pas de disque du tout : 20 060 pixels changent. Avec `circle` à la place, la dernière couleur a besoin d'un `0`, et la même image prend 127 caractères.
- `.63em` donne deux épaisseurs avec une seule valeur. Avec ` 10px` (121 caractères aussi), h1 et p ont aussi des bordures de 10px, et 3 948 pixels changent. Avec `.6em` (120 caractères), les bordures font 9px et 19px, et 1 308 pixels changent. Avec `.625em`, la même image prend 122 caractères.
- `-78%160` se passe d'espace après le `%`. Avec un espace, la même image prend 122 caractères.
- `7.2lh` place body. Avec `7lh` (119 caractères), body commence à y = 126 et p bouge aussi : 2 584 pixels changent.
- p coûte trois caractères. Sans lui (118 caractères), h1 ne fait que 40px de haut et se retrouve au-dessus du canevas : 7 420 pixels changent.
- La règle de h1 est imbriquée avant la bordure, son `}` sert donc aussi de `;`. Avec la bordure en premier, la même image prend 122 caractères.
- `*` est dans `&{…}` pour laisser html de côté. Avec `*{…}&{…}` côte à côte (121 caractères aussi), html reçoit la marge et la bordure, et 33 734 pixels changent. Avec `& *{…}h1{…}&{…}`, la même image prend 123 caractères.
- Le fond vient en dernier, sa parenthèse reste donc ouverte. Placé en premier, il a besoin de `);`, et la même image prend 122 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 131 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bords droits tombent sur les mêmes pixels que la cible. La couleur de la page en est à 2 niveaux au plus. Au-delà, 241 pixels diffèrent, tous sur le bord du disque, à moins de 1px du cercle : le dégradé le coupe sans lissage.

La page ne doit pas avoir de doctype. Avec un doctype, le `160` sans unité rend la marge de h1 invalide, et le disque sort du canevas : 20 060 pixels changent. Avec `160px`, 158 pixels changent encore : body ne remplit plus la fenêtre, html fait 299,2px de haut au lieu de 300, et le disque remonte un peu. Le juge de CSS Battle donne 100 % au code officiel.

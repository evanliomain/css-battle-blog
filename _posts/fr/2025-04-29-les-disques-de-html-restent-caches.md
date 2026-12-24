---
title: "Les disques de html restent cachés : une croix bleu marine à deux disques blancs en 136 caractères"
ref: 2025-04-29
permalink: /fr/2025/04/29/les-disques-de-html-restent-caches/
description: "Comment une bordure très épaisse, trouée en forme de pilule, et un body au dégradé en tuiles dessinent la cible CSS Battle du 29 avril 2025."
target: /assets/targets/2025-04-29.png
target_url: https://cssbattle.dev/play/Y0af1NBMZjuPEX46qo7a
colors: ["#ffffff", "#243d83", "#f7ec7d"]
player: beo
chars: 136
score: 709.43
match: 100
code: |
  <style>*{border-radius:9in;margin:80-80;background:-21q/57%radial-gradient(1q,#FFF,32q,#243D83)}&{margin:-141-11;border:solid+4cm#F7EC7D
---

La cible du 29 avril montre une croix bleu marine sur un fond jaune. Ses quatre branches ont le bout arrondi : c'est une pilule verticale croisée par une pilule horizontale. Il y a un disque blanc dans la branche gauche et un autre dans la branche droite. Beo dessine le jaune avec une bordure très épaisse sur html. Le trou de cette bordure est la pilule verticale. body est la pilule horizontale, devant. Les deux ont le même dégradé, mais seuls les disques de body se voient.

Les **Couleurs pédagogiques** permettent de distinguer la bordure, le fond et body, et la **Vue large** montre jusqu'où html dépasse du canevas.

{% include animations/2025-04-29.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  border-radius: 9in;           /* le plus rond possible */
  margin: 80-80;                /* pour body : 280 × 120px */
  background:
    -21q / 57%                  /* tuiles décalées à gauche, larges de 57% */
    radial-gradient(
      1q,                       /* une seule longueur : un cercle */
      #FFF,                     /* blanc, à partir de 0 */
      32q,                      /* un indice : pas de couleur à lui */
      #243D83)                  /* bleu marine, juste après 32q */
}
& {                             /* html seulement */
  margin: -141-11;              /* 422 × 582px, dépasse du canevas */
  border: solid+4cm#F7EC7D      /* 151px dans mon Chrome */
```

## Comment ça marche

### 1. Une règle pour les deux boîtes, une pour html

`*` vise tous les éléments, et `&`, en dehors de toute autre règle, vise html. `*` vise aussi head et style, mais ils ne sont pas affichés. Il reste deux boîtes : html et body.

Les deux règles fixent la marge de html. `*` et un `&` hors de toute règle ont la même spécificité, zéro, c'est donc la dernière qui gagne : html reçoit `-141-11`, et body garde `80-80`. Un signe moins commence un nouveau nombre, il n'y a donc pas besoin d'espace.

La page n'a pas de doctype, elle est donc en mode quirks. Les nombres sans unité sont lus en pixels, et html et body remplissent la hauteur disponible.

| | x | y | taille |
| --- | --- | --- | --- |
| html, avec sa bordure | -11 à 411 | -141 à 441 | 422 × 582px |
| trou de la bordure | 140 à 260 | 10 à 290 | 120 × 280px |
| body | 60 à 340 | 90 à 210 | 280 × 120px |

### 2. Le jaune est une bordure

4cm font 151,18px. Mon Chrome arrondit la bordure à 151px. Deux fois 151 font 302px, le trou fait donc 422 − 302 = 120px de large et 582 − 302 = 280px de haut. C'est la taille de la pilule verticale.

Le `+` est le signe du nombre 4. Il sépare aussi `solid` de `4cm`, comme le ferait un espace.

### 3. Le trou est une pilule

`9in` fait 864px. C'est trop grand pour les deux boîtes, le navigateur le réduit donc jusqu'à ce que deux coins tiennent côte à côte :

- sur html, 422 / 2 = 211px ;
- sur body, 120 / 2 = 60px.

L'intérieur d'une bordure a un rayon plus petit : celui de l'extérieur moins l'épaisseur. Pour html, 211 − 151 = 60px. C'est la moitié de la largeur du trou, ses deux bouts sont donc des demi-cercles.

body est dans html, il est donc peint après la bordure, par-dessus. Il dépasse du trou de 80px de chaque côté et fait la pilule horizontale.

### 4. Un dégradé sans fondu

Dans `radial-gradient(1q,…)`, `1q` est le rayon d'un cercle, 0,945px. Le blanc n'a pas de position, il commence donc au centre. Le bleu marine n'en a pas non plus, il devrait donc être au bout du rayon, à 0,945px.

Entre les deux, `32q` est seul entre deux virgules. C'est un indice de couleur (« color hint ») : il déplace le milieu du fondu. Mais une position ne peut pas être plus petite que la précédente, le bleu marine est donc repoussé à 32q, soit 30,24px. L'indice et le bleu marine sont au même endroit, et il ne reste pas de place pour un fondu. Le blanc reste uni jusqu'à 30,24px. Si j'écris `#243D83 32q`, aucun pixel ne change.

### 5. Deux disques sur body

Dans `-21q/57%`, la première valeur est la position et la seconde la taille. Chacune n'a qu'une valeur :

- la position verticale est alors `center` ;
- la hauteur est alors `auto`. Un dégradé n'a pas de hauteur à lui, la tuile prend donc toute celle de la boîte : 120px.

57 % de 280px font 159,6px. `-21q` place la première tuile 19,84px à gauche de body. Son centre est à 60 − 19,84 + 79,8 = 119,96px. Le suivant est 159,6px plus loin, à 279,56px. Le troisième serait à 439,16px, au-delà du bord droit de body. Il y a donc exactement deux disques.

Sur la cible, les disques vont de x = 90 à 150 et de x = 250 à 310, et de y = 120 à 180. Leurs centres sont à x = 120 et x = 280.

### 6. Les disques de html

html a le même dégradé, mais ses tuiles se mesurent sur le trou, à l'intérieur de la bordure. 57 % de 120px ne font que 68,4px. Le fond de html va à tout le canevas, il y a donc une rangée de sept disques d'un bord à l'autre, le premier et le dernier coupés par les bords.

Aucun ne se voit. La bordure couvre le fond partout en dehors du trou. Dans le trou, les disques vont de y = 120 à y = 180, et body couvre tout de y = 90 à y = 210. Si je rends body transparent, deux disques blancs apparaissent dans la pilule verticale, et celui de gauche est coupé par la bordure.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé fait deux choses : le bleu marine de la pilule verticale, et la pilule horizontale avec ses disques. Avec le dégradé sur `body` seulement et `#243D83` sur `*`, la même image prend 160 caractères.
- Les deux marges sont dans des règles séparées : `80-80` va aussi à html, et `&` la remplace. Avec la marge de body dans un `*{…}` imbriqué à la fin de `&`, la même image prend 138 caractères.
- L'ordre compte. Avec la règle `&` en premier (136 caractères aussi), html reçoit `80-80` lui aussi, et 74 498 pixels changent.
- `1q` fait du dégradé un cercle, et le bleu marine n'a pas besoin de position. Sans lui, `radial-gradient(#FFF 32q,#243D83 0)` gagne un caractère (135), mais les disques deviennent des ellipses. Celles de html sont assez hautes pour dépasser au-dessus et en dessous de body, et 10 350 pixels changent. Avec `circle,` devant, la même image prend 142 caractères.
- Sans l'indice `32q,` (132 caractères), les disques disparaissent, et 5 816 pixels changent.
- Le rayon doit faire au moins 211px. `9in` prend deux caractères de moins que `211px`. Avec `2in`, soit 192px, les bouts du trou sont moins ronds, et 1 995 pixels changent.
- `4cm` prend deux caractères de moins que `151px`, qui donne la même image en 138 caractères.
- `57%` peut toucher le mot `radial-gradient`, car le `%` termine la valeur. Avec un espace à cet endroit, la même image prend 137 caractères.
- `80-80` et `-141-11` n'ont pas besoin d'espace. Avec un espace dans chacun, la même image prend 138 caractères.
- `solid+4cm` est aussi long que `solid 4cm`. Sans rien entre les deux (135 caractères), `solid4cm` est un seul mot, le navigateur ignore la bordure, et 80 654 pixels changent.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 137 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 213 pixels diffèrent de la cible :

- 883 sont sur les bouts arrondis des deux pilules, à moins de 1px de la courbe ;
- 318 sont sur les bords des disques, à moins de 1,2px de la courbe. Le disque de droite est centré à 279,56px, et non à 280px ;
- 12 sont dans les coins du canevas, trois dans chacun. L'extérieur de la bordure est arrondi lui aussi, avec un rayon de 211px, et il manque les coins de peu. Le fond de html s'y voit : avec `background:red` sur html, ces pixels deviennent rougeâtres.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body n'a aucune hauteur, et 65 941 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "1px de marge, 100px de hauteur : un I bleu clair en 88 caractères"
ref: 2024-10-11
permalink: /fr/2024/10/11/1px-de-marge-100px-de-hauteur/
description: "Comment une marge, deux ombres et un scale, partagés par html et body, dessinent le I bleu clair de la cible CSS Battle du 11 octobre 2024."
target: /assets/targets/2024-10-11.png
target_url: https://cssbattle.dev/play/SpSS86OrOPfH8kFaNf2s
colors: ["#eeb850", "#243d83", "#6592cf"]
player: levito
chars: 88
score: 772.9
match: 100
code: |
  <style>*{margin:73 80;box-shadow:-5em 0#EEB850,5em 0#243D83;background:#6592CF;scale:1 5
---

La cible du 11 octobre montre un grand I bleu clair entre deux formes, une jaune à gauche et une bleu marine à droite. On dirait deux pièces de puzzle qui se touchent presque. Veit Lehmann dessine tout avec une seule règle, pour html et pour body : la même marge, les deux mêmes ombres, le même `scale`. body ne fait que 8px de haut. Il est étiré deux fois par 5, et finit à 200px. La marge doit donc être juste au pixel près.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de html de celles de body, et la **Vue large** montre jusqu'où html dépasse du canevas.

{% include animations/2024-10-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                       /* html et body */
  margin: 73 80;          /* html : 240 × 154px, body : 80 × 8px */
  box-shadow:
    -5em 0#EEB850,        /* jaune, 80px à gauche */
    5em 0#243D83;         /* bleu marine, 80px à droite */
  background: #6592CF;    /* le canevas : le bleu du I */
  scale: 1 5              /* 5 fois plus haut, et deux fois pour body */
```

## Comment ça marche

### 1. La même marge, deux fois

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. `*` vise les deux.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est en pixels, et html remplit la hauteur de la fenêtre, moins ses marges. body remplit html de la même façon. Avant le `scale` :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 80 à 320 | 73 à 227 | 240 × 154px |
| body | 160 à 240 | 146 à 154 | 80 × 8px |

Les deux boîtes ont le même centre, qui est aussi celui du canevas.

### 2. Deux ombres de chaque côté

Les ombres n'ont pas de flou, chacune est donc une simple copie de sa boîte. La première part à gauche, la seconde à droite. `5em` fait 5 × 16 = 80px.

Une ombre n'est jamais peinte sous sa propre boîte :

- html fait 240px de large. 160px de chaque ombre sont dessous, et les 80px restants dépassent : jaune de x = 0 à x = 80, bleu marine de x = 320 à x = 400 ;
- body fait 80px de large, comme le décalage. Ses ombres sont juste à côté de lui, en entier : jaune de x = 80 à x = 160, bleu marine de x = 240 à x = 320.

Les deux ombres de html se croisent de x = 160 à x = 240. C'est sous html, ce n'est donc pas peint.

### 3. Les deux étirements se multiplient

`scale:1 5` garde la largeur et multiplie la hauteur par 5, depuis le centre de la boîte. Les ombres sont étirées avec leur boîte. Elles n'ont pas de décalage vertical, elles restent donc à sa hauteur.

- **html** : 154 × 5 = 770px, de y = -235 à y = 535. Il couvre toute la hauteur du canevas.
- **body** est dans html, il est donc étiré avec lui : 8 × 5 = 40px. Puis son propre `scale` s'applique : 40 × 5 = 200px, de y = 50 à y = 250.

### 4. Pourquoi 73

La marge retire quatre fois 73px à la hauteur de body : en haut et en bas de html, puis en haut et en bas de body. Ce qui reste est multiplié par 25 :

(300 − 4 × 73) × 25 = 200px

1px de marge vaut donc 4 × 25 = 100px de hauteur :

| marge | body avant le `scale` | body sur le canevas |
| --- | --- | --- |
| 72 | 12px | 300px |
| 73 | 8px | 200px |
| 74 | 4px | 100px |

Avec 72, les barres du I disparaissent. Avec 74, elles font 100px de haut au lieu de 50px.

### 5. Pourquoi 5

Sans le `scale`, une marge de 25px donne la bonne hauteur à body : 300 − 4 × 25 = 200px. Mais html commence à y = 25 et s'arrête à y = 275. Il laisse une bande bleue au-dessus et en dessous du jaune et du bleu marine.

Avec un `scale`, les marges peuvent être bien plus grandes, et html dépasse quand même du canevas. Encore faut-il bien choisir le nombre. body doit faire 200px de haut après deux étirements. Par 2, la marge serait de 62,5px. Par 3, 4 ou 6, elle ne serait pas entière non plus. Par 5, elle fait exactement 73px.

### 6. Le bleu est le canevas

Le fond de html va à tout le canevas, pas à sa boîte. Les deux barres du I sont le canevas, vu à travers html.

body a aussi un fond, de la même couleur. Il se confond avec le reste : avec un body transparent, aucun pixel ne change. Le I est la place que laissent les quatre ombres.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barres du I | 80 à 320 | 0 à 50, 250 à 300 |
| barre verticale | 160 à 240 | 50 à 250 |
| jaune | 0 à 80, puis 0 à 160 au milieu | 0 à 300, 50 à 250 |
| bleu marine | 320 à 400, puis 240 à 400 au milieu | 0 à 300, 50 à 250 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle suffit pour les deux boîtes. `;scale:1 5` coûte 10 caractères, et c'est ce qui rend cela possible. Sans lui, `margin:25 80` prend 78 caractères, et 8 000 pixels changent : les bandes bleues au-dessus et en dessous de html.
- Avec `72 80` ou `74 80` (88 caractères aussi), 16 000 pixels changent.
- Avec `scale:1 4` (88 caractères aussi), body fait 128px de haut, et 11 520 pixels changent. Avec `scale:1 6`, il fait 288px de haut, et 14 080 pixels changent.
- `scale:1 2` demande `margin:62.5 80`. Cela prend 90 caractères, et 800 pixels changent.
- Le `1` garde les largeurs. Avec `scale:5` (86 caractères), html fait 1 200px de large, ses ombres sont hors du canevas, et tout est bleu : 80 000 pixels changent.
- `scale:1 5` est bien plus court que `transform:scaleY(5)`, qui donne la même image en 98 caractères.
- `5em` prend un caractère de moins que `80px`. Avec `-80px` et `80px`, la même image prend 90 caractères.
- L'ordre des deux ombres est libre : avec la bleu marine en premier, c'est la même image, en 88 caractères.
- `0#EEB850` n'a pas besoin d'espace avant le `#`. Avec un espace dans chaque ombre, la même image prend 90 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 92 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 97 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), tous les bords sont au bon endroit. Les couleurs sont très légèrement différentes : mon rendu a celles du code, et l'image de la cible a `#edb850`, `#253d83` et `#6591ce` dans ses aplats, à un niveau près sur un ou deux canaux. Pour 2 320 pixels, l'écart dépasse un niveau, et il est de 11 au plus. Ils sont tous dans les lignes de y = 48 à y = 55 et de y = 248 à y = 255. Si je remplace chaque pixel de la cible par la plus proche des trois couleurs du code, j'obtiens exactement mon rendu.

html fait 770px de haut, la page défile donc, de 235px. Mes rendus cachent la barre de défilement. Avec une barre visible, de 15px de large dans mon Chrome, html ne fait plus que 225px de large et body 65px. Les barres du I font alors 225px de large, et sa barre verticale 95px, car l'ombre jaune de body ne touche plus body.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, tout le canevas est bleu, et 80 000 pixels changent. Ajouter `px` ne suffit pas : body a une hauteur de 0, html ne fait que 365px de haut après le `scale` et s'arrête à y = 292, et 33 280 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

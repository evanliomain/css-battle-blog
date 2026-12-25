---
title: "Deux fentes autour de body, une dedans : un ruban sinueux en 113 caractères"
ref: 2025-01-20
permalink: /fr/2025/01/20/deux-fentes-autour-de-body-une-dedans/
description: "Comment la même bordure ouverte sur html et body, un demi-tour et une marge de -26px dessinent le ruban sinueux de la cible CSS Battle du 20 janvier 2025."
target: /assets/targets/2025-01-20.png
target_url: https://cssbattle.dev/play/0uCOueFkt38UK4dLaR5Y
colors: ["#594c94", "#f9ddc6"]
player: levito
chars: 113
score: 736.25
match: 100
code: |
  <style>*{margin:11 90;border:solid#F9DDC6;border-width:50 26 50 0;background:#594C94;*{scale:-1;margin:26-26 26 0
---

La cible du 20 janvier montre un bloc crème sur un fond violet. Trois fentes le coupent, ouvertes à gauche, puis à droite, puis encore à gauche. Il reste un large ruban qui serpente d'un côté à l'autre. Veit Lehmann le dessine avec deux boîtes qui ont la même bordure, ouverte d'un côté. Deux des fentes sont l'espace laissé autour de body, la troisième est l'intérieur de body.

Les **Couleurs pédagogiques** permettent de distinguer html et body : dans les vraies couleurs, leurs bordures sont du même crème.

{% include animations/2025-01-20.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                          /* html et body */
  margin: 11 90;             /* html : 220 × 278px */
  border: solid#F9DDC6;
  border-width: 50 26 50 0;  /* haut, droite, bas, gauche */
  background: #594C94;       /* le canevas, et l'intérieur de body */
  * {                        /* body seulement */
    scale: -1;               /* un demi-tour */
    margin: 26 -26 26 0      /* 26px dessus et dessous, 26px de plus à droite */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Le navigateur ajoute html, head et body. head et style reçoivent aussi les règles, mais ils ne sont pas affichés. Il reste deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux. Le `*` imbriqué vise ce qui se trouve dans un autre élément, donc body et pas html. Voici ce que Chrome calcule :

| | marge | bordure | fond | scale |
| --- | --- | --- | --- | --- |
| html | 11px 90px | 50px 26px 50px 0 | `#594c94` | aucun |
| body | 26px -26px 26px 0 | 50px 26px 50px 0 | `#594c94` | -1 |

La bordure n'a pas de côté gauche. Chaque boîte est ouverte à gauche, avant tout demi-tour.

### 2. html est l'extérieur

Les marges laissent 400 − 2 × 90 = 220px de large. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 11 = 278px.

Sa bordure forme la barre du haut, la barre du bas et tout le côté droit. À l'intérieur, il reste 194 × 178px, de x = 90 à 284 et de y = 61 à 239.

### 3. body passe par-dessus le côté droit

En mode quirks, body remplit aussi la hauteur de html. Ses marges prennent 26px en haut et 26px en bas : 178 − 2 × 26 = 126px.

En largeur, l'intérieur de html fait 194px. La marge de droite vaut -26px, donc body va 26px plus loin, par-dessus le côté droit de html : 194 + 26 = 220px. Il est exactement aussi large que html.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 310 | 11 à 289 | 220 × 278px |
| body | 90 à 310 | 87 à 213 | 220 × 126px |
| intérieur de html | 90 à 284 | 61 à 239 | 194 × 178px |
| intérieur de body | 116 à 310 | 137 à 163 | 194 × 26px |

### 4. Un demi-tour change le côté ouvert

`scale:-1` retourne body de gauche à droite et de haut en bas. Cela fait un demi-tour autour de son centre, (200 ; 150). body reste à la même place, mais son côté de 26px passe de droite à gauche. body est maintenant ouvert à droite.

Les bordures du haut et du bas font toutes les deux 50px, donc seul le retournement de gauche à droite se voit. `scale:-1 1`, qui ne fait que celui-là, donne la même image.

### 5. Deux fentes autour de body

body laisse 26px libres au-dessus de lui, et 26px en dessous. Ce sont ses marges. On y voit l'intérieur de html, qui a la couleur du canevas. Les deux fentes sont ouvertes à gauche, et le côté droit de html les ferme.

### 6. Une fente dans body

body fait 126px de haut, et ses deux bordures en prennent 100. Il reste 26px : c'est la fente du milieu.

Le côté droit de html passe derrière body, il devrait donc fermer cette fente aussi. Le fond de body le cache. html a son propre fond, et c'est celui-là qui va sur le canevas. body garde donc le sien, et le peint dans sa boîte, par-dessus html.

Je l'ai vérifié en laissant le fond sur html seulement : un carré crème ferme la fente du milieu, de x = 284 à 310. Cela fait 26 × 26 = 676 pixels.

### 7. Sept niveaux

De haut en bas, des barres de 50px et des fentes de 26px alternent : 4 × 50 + 3 × 26 = 278px, la hauteur de html. Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bloc entier | 90 à 310 | 11 à 289 |
| première fente | 90 à 284 | 61 à 87 |
| deuxième fente | 116 à 310 | 137 à 163 |
| troisième fente | 90 à 284 | 213 à 239 |

Les côtés qui ferment les fentes font aussi 26px de large : de x = 284 à 310 pour la première et la troisième, de x = 90 à 116 pour la deuxième.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `scale:-1` évite une deuxième liste d'épaisseurs. Avec `border-width:50 0 50 26` à la place, la même image prend 128 caractères.
- `scale:-1` est plus court que `rotate:180deg` ou `rotate:.5turn`, qui donnent tous les deux la même image en 118 caractères.
- Sans `scale:-1` (104 caractères), la fente du milieu est ouverte à gauche, comme les deux autres. 1 352 pixels changent : deux carrés de 26 × 26.
- La marge de droite doit être négative. Avec `margin:26 0` (107 caractères), body s'arrête à x = 284, le côté de html n'est pas couvert, et 676 pixels changent.
- Le 0 de la fin est nécessaire. Avec `margin:26-26` (108 caractères), body dépasse aussi html de 26px à gauche, et 3 952 pixels changent.
- Le fond est écrit une fois pour les deux boîtes. Dans la règle imbriquée (113 caractères aussi), il va sur le canevas et body ne le peint plus : les mêmes 676 pixels changent.
- `border` doit venir avant `border-width`, car il remet les épaisseurs à leur valeur par défaut. Dans l'autre ordre (113 caractères aussi), chaque côté fait 3px d'épaisseur, et 43 196 pixels changent.
- `border` ne donne pas d'épaisseur, puisque la ligne suivante les fixe toutes. Avec `26px solid#F9DDC6`, la même image prend 118 caractères.
- La règle imbriquée doit venir en dernier. Placée en premier (113 caractères aussi), sa marge est remplacée par `11 90`, et 19 608 pixels changent.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 115 caractères.
- Les marges et les bordures n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 130 caractères.
- `26-26` n'a pas besoin d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 114 caractères. C'est pareil avec un espace avant le `#` de la bordure.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 123 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), le code officiel donne exactement la cible : aucun pixel ne diffère. Tout tient dans la fenêtre, la page ne défile donc pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et les épaisseurs sans unité sont ignorées, et 46 868 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, chacun perd 26px de haut, la fente du milieu disparaît, et 20 852 pixels changent. Avec `height:178px` sur html et `height:26px` sur body en plus, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

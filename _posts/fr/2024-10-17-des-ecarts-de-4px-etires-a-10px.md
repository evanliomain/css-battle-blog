---
title: "Des écarts de 4px, étirés à 10px : neuf briques crème en 92 caractères"
ref: 2024-10-17
permalink: /fr/2024/10/17/des-ecarts-de-4px-etires-a-10px/
description: "Comment les bordures en tirets de trois p vides, dessinées trop étroites puis étirées, font les neuf briques de la cible CSS Battle du 17 octobre 2024."
target: /assets/targets/2024-10-17.png
target_url: https://cssbattle.dev/play/MdCdiqZeArKYW6EWvXXd
colors: ["#e38f66", "#f7f3d7"]
player: beo
chars: 92
score: 766.44
match: 100
code: |
  <p><p><p><style>*{background:#E38F66}p{border:dashed+5vw#F7F3D7;margin:80 128-70;scale:250%1
---

La cible du 17 octobre montre neuf rectangles crème sur un fond orange, en trois rangées de trois, comme un petit mur de briques. Beo dessine chaque rangée avec un p vide et sa bordure en tirets : trois tirets font trois briques. L'astuce est dans la largeur. Chaque p ne fait que 128px de large, pour que trois tirets seulement y tiennent, avec des écarts de 4px. Ensuite, `scale` l'étire à 320px, et les écarts passent à 10px.

Les **Couleurs pédagogiques** permettent de distinguer les bordures du haut, du bas et des côtés.

{% include animations/2024-10-17.html lang=page.lang %}

## Le code, aéré

```css
<p><p><p>                       /* trois p vides, un par rangée */
<style>
* { background: #E38F66 }       /* le canevas */
p {
  border: dashed +5vw #F7F3D7;  /* 20px, des tirets de 40px */
  margin: 80 128 -70;           /* haut, côtés, bas */
  scale: 250% 1                 /* 2,5 fois plus large, même hauteur */
```

## Comment ça marche

### 1. Trois p, un par rangée

Un p ne peut pas contenir un autre p : chaque `<p>` ferme donc le précédent. Les trois p se suivent dans body. La balise `<style>` se retrouve dans le troisième. Elle n'est pas affichée, les trois p sont donc vides.

### 2. Une rangée, ce sont deux bordures collées

`5vw` fait 5 % des 400px du canevas : 20px. Il n'y a rien dans un p, son contenu fait donc 0px de haut. La bordure du haut et celle du bas se touchent : 20 + 0 + 20 = 40px, la hauteur d'une brique.

Les deux bordures ont la même longueur, elles ont donc les mêmes tirets. Chaque tiret du haut est posé juste sur un tiret du bas. Les écarts sont alignés aussi, et le fond orange se voit au travers.

### 3. À la taille finale, les tirets ne vont pas

Une rangée du mur fait 320px de large, avec des briques de 100px et des écarts de 10px. Mais dans mon Chrome, un tiret de cette bordure fait 40px de long, le double de son épaisseur, quelle que soit la largeur du p. Pour les écarts, Chrome choisit le nombre de tirets qui les rapproche le plus de 20px, l'épaisseur de la bordure, avec un tiret entier à chaque bout. J'ai mesuré :

| largeur du p | tirets | écarts |
| --- | --- | --- |
| 384px | 7 | 17,3px |
| 320px | 6 | 16px |
| 128px | 3 | 4px |

À 320px, il y a deux fois plus de tirets que de briques.

### 4. 128px, pour trois tirets

Sur la cible, une brique fait 100px de long. Pour y arriver à partir de 40px, il faut agrandir la rangée 2,5 fois. Avant cela, les écarts doivent donc faire 10 ÷ 2,5 = 4px, et toute la rangée 320 ÷ 2,5 = 128px : 40 + 4 + 40 + 4 + 40.

body a sa marge par défaut de 8px, il fait donc 384px de large. Avec 128px de chaque côté, un p fait 384 − 2 × 128 = 128px de large. La marge et la largeur se trouvent être le même nombre.

### 5. Les bordures gauche et droite se fondent dans les tirets

Elles font 20px de large et 40px de haut, juste assez pour un tiret. Elles sont aux deux bouts du p. Dans un coin, deux bordures se partagent la place le long d'une diagonale. Chaque bordure de côté est donc un triangle, à l'intérieur du premier ou du dernier tiret, du même crème. Sans bordures gauche et droite, aucun pixel ne change.

### 6. Seule la largeur est étirée

`scale:250%1` est la version courte de `scale:250% 1` : 2,5 fois en largeur, 1 fois en hauteur. Le navigateur étire autour du centre du p, à x = 200, la rangée reste donc au milieu. Elle passe de 136–264 à 40–360. Les écarts passent de 4 à 10px, et la hauteur reste à 40px.

Après cela, tous les bords tombent sur un pixel entier. Mon rendu n'a que deux couleurs.

### 7. Les marges espacent les rangées

La page n'a pas de doctype, elle est donc en mode quirks, et une marge sans unité est en px.

- Entre le haut de body et celui du premier p, il n'y a ni bordure ni espace : leurs marges fusionnent. La plus grande gagne : 80px contre 8px. La première rangée commence à y = 80.
- Entre deux p, la marge du bas de l'un et la marge du haut du suivant fusionnent aussi. Quand l'une est négative, le navigateur les additionne : 80 − 70 = 10px.

Un p fait 40px de haut, il y a donc une nouvelle rangée tous les 50px.

Sur la cible, je mesure :

| | première | deuxième | troisième |
| --- | --- | --- | --- |
| colonnes (x) | 40 à 140 | 150 à 250 | 260 à 360 |
| rangées (y) | 80 à 120 | 130 à 170 | 180 à 220 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure dessine neuf rectangles. Aucune largeur ni hauteur n'est écrite.
- Sans `scale` (80 caractères), les briques ne font que 40px de large, et 26 400 pixels changent. Avec un p de 320px et sans `scale`, `margin:80 32-70` (79 caractères), chaque rangée a six tirets, et 7 200 pixels changent.
- `scale` a besoin de sa seconde valeur. Avec `250%` tout seul (91 caractères), les rangées font 100px de haut et se chevauchent, et 24 000 pixels changent.
- 128 règle les écarts. Avec `130` (92 caractères aussi), le p fait 124px de large, les écarts font 2px, puis 5px une fois étirés, et 2 400 pixels changent.
- Avec `solid` à la place de `dashed` (91 caractères), les écarts se remplissent, et 2 400 pixels changent.
- Chaque `<p>` coûte 3 caractères et apporte une rangée. Avec deux p (89 caractères), la dernière rangée manque, et 12 000 pixels changent.
- Le `-70` coûte 3 caractères. Sans lui (89 caractères), les rangées sont espacées de 80px, la troisième est sous le canevas, et 24 000 pixels changent.
- La bordure fait tout le tour, même si les côtés ne se voient pas. Avec `border-block`, la même image prend 98 caractères.
- Il faut quelque chose pour séparer `dashed` et `5vw`. Le `+` suffit, et un espace donne la même image en 92 caractères aussi. Avec `dashed5vw` (91 caractères), le navigateur lit un seul mot, qu'il ne connaît pas. La bordure disparaît, et les 36 000 pixels crème avec elle.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image en 93 caractères.
- `250%1` n'a pas besoin d'espace après le `%`. Avec un espace, la même image prend 93 caractères. `2.5 1` donne la même image en 92 caractères.
- `scale` est plus court que `transform`. Avec `transform:scaleX(2.5)`, la même image prend 102 caractères.
- Pas d'espace avant le `#` de la bordure, ni avant `-70`. Avec l'un ou l'autre, la même image prend 93 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 99 caractères. L'espace avant `-70px` devient alors nécessaire.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 101 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : aucun pixel ne diffère.

La page défile : body est invisible, mais il descend jusqu'à y = 362. Si la barre de défilement prend de la place, 15px dans mon test, chaque p ne fait plus que 113px de large. Deux tirets y tiennent au lieu de trois, et la colonne du milieu du mur disparaît.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 39 620 pixels changent. Avec un doctype et `px` sur les trois marges, aucun pixel ne change. Le juge de CSS Battle donne 100 % au code officiel.

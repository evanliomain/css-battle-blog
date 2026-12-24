---
title: "Chaque boîte glisse hors de son parent : un entonnoir de barres en 124 caractères"
ref: 2025-07-23
permalink: /fr/2025/07/23/chaque-boite-glisse-hors-de-son-parent/
description: "Comment cinq boîtes imbriquées, avec la même bordure rose et la même hauteur, laissent voir douze barres pâles, dans la cible CSS Battle du 23 juillet 2025."
target: /assets/targets/2025-07-23.png
target_url: https://cssbattle.dev/play/JBC3QDsdqoOG3PEaKOC7
colors: ["#c05f6a", "#f1eba7"]
player: levito
chars: 124
score: 722.68
match: 100
code: |
  <dl><dl><p><style>*{border:32q solid#C05F6A;height:210}&{border-width:45 65;background:#DC26;*{margin:30-10}p{margin:-210 10
---

La cible du 23 juillet montre douze barres jaune pâle sur un fond vieux rose, en quatre rangées de trois. Les barres du milieu ont toutes la même largeur. Celles de gauche et de droite raccourcissent vers le bas, comme un entonnoir. Veit Lehmann ne dessine aucune barre. Le fond est jaune pâle, et tout ce qui est rose est une bordure. Cinq boîtes, l'une dans l'autre, ont la même bordure et la même hauteur. Chacune glisse un peu plus bas, et la dernière remonte pour couper les rangées en trois.

Les **Couleurs pédagogiques** permettent de distinguer les cinq bordures, et la **Vue large** montre les boîtes qui dépassent en bas du canevas.

{% include animations/2025-07-23.html lang=page.lang %}

## Le code, aéré

```css
<dl><dl><p>                     /* html > body > dl > dl > p */
<style>
* {
  border: 32q solid#C05F6A;     /* 30px, sur les cinq boîtes */
  height: 210                   /* la même hauteur intérieure pour toutes */
}
& {                             /* html */
  border-width: 45 65;          /* un cadre plus épais autour du canevas */
  background: #DC26;            /* jaune pâle sur le blanc de la page */
  * {                           /* tout ce qui est dans html */
    margin: 30-10               /* 30px plus bas, 10px de plus de chaque côté */
  }
  p {
    margin: -210 10             /* remonte par-dessus les quatre rangées */
```

## Comment ça marche

### 1. Cinq boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. Un dl peut contenir un autre dl, et un dl peut contenir un p. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc cinq boîtes : html, body, dl, dl et p.

`*` leur donne à toutes la même bordure et la même hauteur. `32q` fait 30,24px, et la bordure fait 30px d'épaisseur dans mon Chrome. La hauteur ne compte pas les bordures : une boîte avec deux bordures de 30px fait 210 + 2 × 30 = 270px de haut.

Voici la place des boîtes, bordures comprises :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 55 à 345 | 75 à 345 | 290 × 270px |
| premier dl | 75 à 325 | 135 à 405 | 250 × 270px |
| second dl | 95 à 305 | 195 à 465 | 210 × 270px |
| p | 135 à 265 | 15 à 285 | 130 × 270px |

### 2. Un seul fond pâle

`#DC26` est le raccourci de `#DDCC2266` : un jaune avec une opacité de 6/15 = 40 %. Sur le blanc de la page, il donne un jaune pâle, `#f1eba7` dans mon Chrome.

Seul html a un fond, et ce fond va à tout le canevas. Il est peint une seule fois, le jaune est donc le même partout. Les quatre autres boîtes sont transparentes : elles n'ajoutent que leur bordure.

### 3. html fait le cadre

`border-width:45 65` épaissit la bordure de html : 45px en haut et en bas, 65px sur les côtés. La hauteur tombe juste : 45 + 210 + 45 = 300px, tout le canevas.

À l'intérieur, il reste une fenêtre pâle, de x = 65 à x = 335 et de y = 45 à y = 255. Toutes les barres sont dedans.

### 4. Chaque boîte glisse vers le bas

`margin:30-10` contient deux valeurs : 30px en haut et en bas, -10px sur les côtés. Cette marge s'applique à tout ce qui est dans html.

En haut, la marge laisse voir 30px de fond au-dessus de chaque boîte. C'est la hauteur d'une rangée. Vient ensuite la bordure de la boîte, 30px aussi : c'est le rose entre deux rangées. Chaque dl commence donc 30 + 30 = 60px plus bas que son parent.

Sur les côtés, chaque bordure prend 30px, et la marge en rend 10. L'intérieur de chaque boîte perd donc 30 − 10 = 20px de chaque côté par rapport à l'intérieur de son parent. Voici les rangées :

| rangée | y | au-dessus de la bordure de | x | largeur |
| --- | --- | --- | --- | --- |
| 1 | 45 à 75 | body | 65 à 335 | 270px |
| 2 | 105 à 135 | premier dl | 85 à 315 | 230px |
| 3 | 165 à 195 | second dl | 105 à 295 | 190px |
| 4 | 225 à 255 | bas de html | 125 à 275 | 150px |

Toutes les boîtes ont la même hauteur, chacune dépasse donc de son parent. Les bordures du bas de body et des deux dl sont sous y = 300, hors du canevas. La quatrième rangée est fermée par la bordure du bas de html, à y = 255.

### 5. p coupe les rangées

Sans sa marge en haut, p commencerait à y = 225, dans le second dl. Avec -210px, il commence à 225 − 210 = 15.

p dispose de 150px, moins 10px de chaque côté : il fait 130px de large. Sa bordure gauche va de x = 135 à x = 165, et sa bordure droite de x = 235 à x = 265. Elles coupent les quatre rangées, et il reste 70px entre elles pour les barres du milieu.

L'intérieur de p va de y = 45 à y = 255, comme celui de html. Ses bordures du haut et du bas tombent sur la bordure de html, rose sur rose : on ne les voit pas.

Sur la cible, je mesure :

| rangée | barre de gauche | barre du milieu | barre de droite | largeur sur les côtés |
| --- | --- | --- | --- | --- |
| 1 | 65 à 135 | 165 à 235 | 265 à 335 | 70px |
| 2 | 85 à 135 | 165 à 235 | 265 à 315 | 50px |
| 3 | 105 à 135 | 165 à 235 | 265 à 295 | 30px |
| 4 | 125 à 135 | 165 à 235 | 265 à 275 | 10px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure pour les cinq boîtes, et html ne change que son épaisseur. Avec la bordure de html écrite à part, `border:solid#C05F6A;border-width:45 65`, et la bordure de 30px écrite dans le `*` imbriqué, la même image prend 144 caractères.
- `32q` prend un caractère de moins que `30px`. Avec `30px`, la même image prend 125 caractères. Avec `31q`, les bordures font 29px d'épaisseur et 3 406 pixels changent.
- La hauteur aussi n'est écrite qu'une fois. Sans elle (113 caractères), le second dl et p ne font que 60px de haut, juste leurs deux bordures. p ne coupe plus les rangées, et 14 100 pixels changent.
- `30-10` se passe d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 125 caractères.
- La marge négative des côtés règle la pente de l'entonnoir. Avec `margin:30` (121 caractères), les boîtes rétrécissent bien plus vite, elles ne sont plus centrées, et 24 300 pixels changent.
- Il faut deux dl pour les quatre rangées. Avec un seul (120 caractères), p remonte aussi de 60px et s'élargit de 40px, et 10 800 pixels changent.
- p ne peut pas remplacer dl : un p ne peut pas contenir un autre p. Avec `<p><p><p>` (122 caractères), les trois p se suivent dans body, sans être imbriqués, et 14 400 pixels changent.
- p ne sert qu'aux deux coupes. Sans p et sans sa règle (104 caractères), les quatre rangées sont entières, et 7 200 pixels changent : deux coupes de 30px dans quatre rangées de 30px.
- La couleur translucide est plus courte. Avec `#F1EBA7`, la même image prend 126 caractères.
- Le fond est seulement sur html. Écrit dans le premier `*` (124 caractères aussi), chaque boîte ajoute sa couche de jaune, même sur les bordures des autres : 22 950 pixels changent.
- Les règles sont imbriquées. Avec `}& *{` à la place de `;*{`, la même image prend 126 caractères.
- Les nombres n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 139 caractères. `30px-10px` ne marche pas : le navigateur y lit une seule valeur, la marge est donc ignorée, et il faut un espace.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 125 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 134 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), chaque bord tombe sur le même pixel que sur la cible, et le rose est identique. Seul le jaune est légèrement différent : `#f1eba7` dans mon rendu, `#f2eaa8` sur la cible, un niveau sur 255 d'écart sur chaque canal. Il couvre 18 000 pixels. Avec `#F2EAA8` à la place de `#DC26`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles sans unité sont ignorées, et 30 096 pixels changent. Avec un doctype et `px` partout, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

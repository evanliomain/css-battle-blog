---
title: "Deux coins se partagent 190px : un symbole de branche en 179 caractères"
ref: 2025-01-09
permalink: /fr/2025/01/09/deux-coins-se-partagent-190px/
description: "Comment deux rayons trop grands pour leur boîte donnent la courbe exacte, et une variable vide les deux anneaux, dans la cible CSS Battle du 9 janvier 2025."
target: /assets/targets/2025-01-09.png
target_url: https://cssbattle.dev/play/gexpxx48RNHOb5xUuENv
colors: ["#fade8b", "#61a74f"]
player: jrojko
chars: 179
score: 672.63
match: 100
code: |
   <p><p><style>&,p{border:solid 5ch#61A74F}*{margin:15 105 55;background:#FADE8B;border-radius:var(--x,0 7pc)2in;*{margin:-60 0;*{margin:152 120-340-80;padding:20;--x:;+*{margin:70
---

La cible du 9 janvier montre le symbole de branche des outils de gestion de versions, en vert sur un fond jaune pâle. Une tige verticale descend dans un anneau, et un quart de cercle relie cet anneau à un second, en haut à droite. Juraj Rojko dessine la tige et la courbe avec la bordure de html. Ses deux coins du bas demandent plus de place qu'il n'y en a, et le navigateur les réduit tous les deux : le plus grand devient la courbe. Les deux anneaux sont des paragraphes, avec la même ligne `border-radius`.

Les **Couleurs pédagogiques** distinguent html, body et les deux paragraphes. La **Vue large** montre ce qui dépasse du canevas.

{% include animations/2025-01-09.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                              /* une ligne de texte dans body */
<p><p>                              /* les deux anneaux */
<style>
&, p {                              /* html et les deux p */
  border: solid 5ch#61A74F          /* 5ch = 40px */
}
* {                                 /* tous les éléments */
  margin: 15 105 55;                /* html : 190 × 230px */
  background: #FADE8B;
  border-radius: var(--x,0 7pc)2in; /* trois rayons, ou un seul */
  * {                               /* body */
    margin: -60 0;                  /* body remonte */
    * {                             /* les deux p */
      margin: 152 120-340-80;
      padding: 20;                  /* un trou de 40px */
      --x:;                         /* la variable est vide */
      + * {                         /* le second p */
        margin: 70
```

## Comment ça marche

### 1. Quatre boîtes

L'espace insécable est du texte, le navigateur ouvre donc body pour lui. Les deux p suivent, et `<style>` se retrouve dans le second. head et style ne s'affichent pas. Il reste quatre boîtes : html, body, et deux p l'un sous l'autre.

Les règles sont imbriquées, et chaque niveau descend d'un cran. Le premier `*` vise tout. Le deuxième a besoin d'un parent : il vise body et ce qu'il contient. Le troisième a besoin de deux niveaux au-dessus de lui : il vise les deux p. `+*` vise un élément qui suit directement l'un de ceux-là, donc le second p seulement.

En dehors de toute autre règle, `&` est html. html et les deux p ont donc une bordure, et body n'en a pas.

| | x | y | taille | marges |
| --- | --- | --- | --- | --- |
| html | 105 à 295 | 15 à 245 | 190 × 230px | `15 105 55` |
| body | 145 à 255 | -5 à 195 | 110 × 200px | `-60 0` |
| premier p | 65 à 185 | 165 à 285 | 120 × 120px | `152 120-340-80` |
| second p | 215 à 335 | 15 à 135 | 120 × 120px | `70` |

La page n'a pas de doctype, elle est donc en mode quirks. Les marges et le padding s'y passent d'unité, et html remplit la hauteur de la fenêtre, moins ses marges : 300 − 15 − 55 = 230px.

### 2. Deux coins pour 190px

La bordure de html fait 40px d'épaisseur. Son côté gauche est la tige. Son bas et son côté droit sont la courbe, et la forme vient de cette ligne :

```css
border-radius: var(--x,0 7pc)2in;
```

Sur html, rien ne définit `--x`. Le navigateur prend donc la valeur de secours et lit `0 7pc 2in`. Avec trois valeurs, la première est le coin en haut à gauche, la deuxième vaut pour le haut à droite et le bas à gauche, et la troisième est le bas à droite.

`7pc` fait 112px et `2in` fait 192px. Sur le côté du bas, les deux coins demandent 112 + 192 = 304px, et html ne fait que 190px de large. Le navigateur multiplie alors tous les rayons de la boîte par le même nombre, pour qu'ils tiennent : 190 / 304 = 0,625.

| coin | demandé | obtenu |
| --- | --- | --- |
| haut gauche | 0 | 0 |
| haut droite | 112px | 70px |
| bas droite | 192px | 120px |
| bas gauche | 112px | 70px |

Le coin en bas à droite est la courbe de la cible : 120px à l'extérieur, et 120 − 40 = 80px à l'intérieur, avec le centre en (175 ; 125). Le `7pc` ne sert donc pas qu'à ses propres coins. Il règle la part que reçoit l'autre. Avec `6pc`, le grand coin reçoit 126,7px, et 880 pixels changent.

Le coin en haut à gauche reste carré : c'est le sommet de la tige. Les deux coins de 70px ne se voient pas, un anneau couvre chacun d'eux.

### 3. body cache le côté du haut

Le cadre a un quatrième côté, et la cible n'a pas de barre en haut. body s'en charge. L'intérieur de html commence à y = 55. Avec une marge du haut de -60px, body commence à y = -5. Il est peint après html et a la couleur du fond, il couvre donc la barre, de x = 145 jusqu'à l'anneau.

body a les trois mêmes rayons, réduits pour tenir dans sa propre largeur. Son coin en bas à droite reçoit 69,5px. Cela suffit pour rester à l'intérieur de la courbe. Avec des coins carrés, body mord sur la courbe, et 880 pixels changent.

### 4. Une variable vide pour les anneaux

Les deux p reçoivent la même ligne `border-radius`, mais aussi `--x:;`. La variable existe, et il n'y a rien dedans. Pour CSS, c'est une valeur, celle de secours ne sert donc pas. Le navigateur lit `2in` tout seul : le même rayon pour les quatre coins.

Chaque p est vide, avec 20px de padding et 40px de bordure de chaque côté : 40 + 20 + 20 + 40 = 120px. `2in` est encore trop grand, et chaque coin reçoit la moitié du côté, 60px. L'extérieur est un cercle, et l'intérieur a un rayon de 60 − 40 = 20px : un anneau.

Le trou montre le fond du p. Ce fond est nécessaire : sans lui, la bordure verte de html se voit dans les deux trous.

### 5. Une marge déplace deux anneaux

Le premier p commence sous la ligne de texte, haute de 18px dans mon Chrome. Son haut est à -5 + 18 + 152 = 165. Sa gauche est à 145 − 80 = 65.

La marge de 120px à droite laisse 110 + 80 − 120 = 70px à la boîte, moins que son padding et sa bordure. Son contenu fait donc 0px de large, et la boîte garde ses 120px.

Son bas est à y = 285. Entre deux boîtes qui se suivent verticalement, une marge négative et une marge positive s'additionnent : -340 + 70 = -270px. Le second p commence à y = 285 − 270 = 15, près du haut du canevas. Sa gauche est à 145 + 70 = 215.

### 6. À quoi sert l'espace insécable

Il fait deux choses. Sa ligne pousse le premier p de 18px vers le bas. Elle sépare aussi la marge du haut de body de celle du premier p.

Sans lui, ces deux marges se touchent et fusionnent : -60 + 152 = 92px. body commence à 55 + 92 = 147, et le premier p avec lui. Les deux anneaux sont 18px trop haut, la barre du haut n'est plus couverte, et 14 245 pixels changent. Avec `padding-top:18` sur body à sa place, je retrouve la même image.

### 7. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| tige, en x | 105 à 145 | 105 à 145 |
| tige, sommet | 15 | 15 |
| anneau en bas à gauche, en x | 65 à 185 | 65 à 185 |
| anneau en bas à gauche, en y | 165 à 285 | 165 à 285 |
| anneau en haut à droite, en x | 215 à 335 | 215 à 335 |
| anneau en haut à droite, en y | 15 à 135 | 15 à 135 |
| courbe, rayon extérieur | 119,9px | 119,8px |
| courbe, rayon intérieur | 80,0px | 79,6px |

Les deux rayons de la courbe sont des moyennes, mesurées sur les bords de chaque image.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel. Quand je compte des pixels, je laisse de côté les écarts d'un ou deux niveaux sur 255, qui ne se voient pas.

- La variable évite un second rayon. Avec `border-radius:0 7pc 2in` pour tous et `border-radius:2in` pour les p, la même image prend 184 caractères.
- Sans `--x:;` (174 caractères), les p ont les trois rayons de html, et 5 157 pixels changent.
- `--x:;` doit être sur les p. Sur html (179 caractères aussi), tout le monde en hérite, la courbe et le sommet de la tige sont faux, et 3 942 pixels changent.
- `7pc` et `2in` comptent par leur rapport. Pour demander les valeurs finales, il faut `0 70px` et `120px` : 182 caractères pour la même image. `112px` à la place de `7pc`, ou `192px` à la place de `2in`, en prend 181.
- Avec `0 0` en valeur de secours (177 caractères), le grand coin ne partage plus : il reçoit 190px, et 5 944 pixels changent.
- L'espace insécable compte pour un caractère. Sans lui (178 caractères), ou avec un espace normal (179 caractères), 14 245 pixels changent. Écrit `&nbsp;`, il donne la même image en 184 caractères.
- Une balise ne ferait pas l'affaire à sa place. Un `<br>` (182 caractères) est un élément, le premier p en suit donc un aussi. Il reçoit lui aussi la marge de 70px, et 30 221 pixels changent.
- `padding:20` donne une largeur et une hauteur d'un coup. Avec `width:40;height:40`, la même image prend 187 caractères.
- `5ch` prend un caractère de moins que `40px`, pour la même image. Il lui faut son unité : avec `40` (178 caractères), la bordure est ignorée, et 32 366 pixels changent.
- Le fond est sur toutes les boîtes. Sur html et les p seulement, à côté de la bordure (179 caractères aussi), body est transparent, la barre du haut se voit, et 3 523 pixels changent.
- `120-340-80` se passe d'espaces : un signe moins commence un nouveau nombre. Avec des espaces, la même image prend 181 caractères.
- Les marges et le padding n'ont pas d'unité. Avec `px`, les espaces doivent revenir aussi, car `px-340px` serait lu comme une unité. La même image prend alors 201 caractères.
- L'imbrication est plus courte que des règles séparées. Avec `* *{`, `p{` et `p+p{` l'une après l'autre, la même image prend 182 caractères.
- `&` prend trois caractères de moins que `html`. Avec `html,p{`, la même image prend 182 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 180 caractères.
- Les p ne sont pas fermés : le second ferme le premier. Avec un `</p>` entre les deux, la même image prend 183 caractères.
- Rien n'est fermé à la fin. Avec `}}}}</style>` en plus, la même image prend 191 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 295 pixels diffèrent de la cible de plus d'un niveau. Ils sont tous sur les bords de la courbe et des anneaux, à moins de 0,9px des cercles. Les bords droits sont identiques.

Votre éditeur peut remplacer l'espace insécable par un espace normal quand vous collez le code : vérifiez-le d'abord si une barre verte se voit en haut. L'image dépend aussi de la police par défaut, à cause du `5ch` et de la ligne de texte. Avec Arial en 16px sur html, la bordure fait 44px d'épaisseur, et 10 275 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 72 293 pixels changent. Ajouter `px` (et les espaces) ne suffit pas : html ne fait que 170px de haut, et 9 904 pixels changent. Avec en plus `height:150px` sur html et `height:200px` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

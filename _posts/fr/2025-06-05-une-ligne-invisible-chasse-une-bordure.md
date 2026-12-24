---
title: "Une ligne invisible chasse une bordure : une porte devant une arche en 121 caractères"
ref: 2025-06-05
permalink: /fr/2025/06/05/une-ligne-invisible-chasse-une-bordure/
description: "Comment trois boîtes imbriquées, avec la même bordure, dessinent l'arche, la porte et la barre de la cible CSS Battle du 5 juin 2025."
target: /assets/targets/2025-06-05.png
target_url: https://cssbattle.dev/play/rhgEVf1zxiUqU50PXgFU
colors: ["#394257", "#eed8d8"]
player: jrojko
chars: 121
score: 726.24
match: 100
code: |
  <h1> <style>*{margin:160-200;background:#394257;border:solid 43q#EED8D8}&{margin:60 30;border-radius:5in;>*{margin:-70 40
---

La cible du 5 juin montre une arche rose pâle sur un fond bleu nuit. Une porte rectangulaire au cadre épais se tient devant, et monte plus haut que l'arche. Une barre horizontale traverse toute l'image en bas. Juraj Rojko donne la même bordure à html, à body et à h1. html fait l'arche, body fait la porte, h1 fait la barre. Un seul espace insécable dans h1 envoie sa bordure du bas hors du canevas.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre tout ce qui dépasse du canevas.

{% include animations/2025-06-05.html lang=page.lang %}

## Le code, aéré

```css
<h1>&nbsp;                      /* body > h1, avec une ligne de texte invisible */
<style>
* {                             /* html, body et h1 */
  margin: 160-200;              /* seul h1 la garde : 160px et -200px */
  background: #394257;          /* le canevas, et la couleur qui cache */
  border: solid 43q#EED8D8      /* 40px dans mon Chrome */
}
& {                             /* html, l'arche */
  margin: 60 30;                /* 340px de large, à partir de y = 60 */
  border-radius: 5in;           /* réduit à 170px */
  > * {                         /* body, la porte */
    margin: -70 40              /* 180px de large, à partir de y = 30 */
```

## Comment ça marche

### 1. Trois boîtes, une bordure

Le navigateur ajoute html, head et body. h1 n'est jamais fermé, la balise `<style>` se retrouve donc à l'intérieur. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et h1.

`*` leur donne à toutes le même fond et la même bordure. `1q` est un quart de millimètre, environ 0,945px. `43q` fait environ 40,63px, et mon Chrome dessine une bordure de 40px.

Les marges viennent de trois règles :

- `*` donne `160-200` aux trois boîtes. Le CSS y lit deux nombres, 160 et -200 ;
- `&`, en dehors de toute autre règle, vise html. Sa marge vient après et remplace la première ;
- `>*`, à l'intérieur de `&{…}`, vise les enfants de html, donc body. Lui aussi reçoit sa propre marge.

h1 n'est pas un enfant de html. C'est le seul qui garde `160-200`.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 30 à 370 | 60 à 517 | 340 × 457px |
| body | 110 à 290 | 30 à 547 | 180 × 517px |
| h1 | -50 à 450 | 230 à 347 | 500 × 117px |

Le canevas s'arrête à y = 300. Le bas des trois boîtes n'est jamais affiché.

### 2. html fait l'arche

30px de chaque côté laissent 400 − 2 × 30 = 340px. La boîte commence à y = 60.

`5in` fait 480px. Deux coins de 480px ne tiennent pas dans 340px de large. Le navigateur réduit alors tous les coins du même facteur, jusqu'à ce qu'ils tiennent : 340 / 2 = 170px. html fait 457px de haut, la hauteur ne les réduit donc pas davantage. Le haut de html est un demi-cercle exact, de centre y = 60 + 170 = 230.

La bordure fait 40px d'épaisseur. L'intérieur de l'arche a un rayon de 170 − 40 = 130px.

### 3. body fait la porte

Entre les bordures de html, il reste 340 − 80 = 260px. Avec 40px de chaque côté, body fait 260 − 80 = 180px de large.

L'intérieur de html commence à y = 100. La marge de -70px remonte body jusqu'à y = 30. Il passe par-dessus le haut de l'arche et dépasse de 30px. L'intérieur de la porte fait 100px de large, et commence à y = 70.

### 4. h1 fait la barre

L'intérieur de body commence à y = 70. Avec 160px de plus, h1 commence à y = 230, au niveau du centre de l'arche.

Il reste 100px entre les bordures de body. Les deux marges de -200px y ajoutent 400px : h1 fait 500px de large, 50px de plus que le canevas de chaque côté. Ses bordures gauche et droite font 40px, elles sont donc entièrement dehors.

### 5. L'espace insécable ouvre h1

Sans texte, h1 ne fait que 80px de haut : sa bordure du haut, puis celle du bas juste en dessous. La barre ferait 80px d'épaisseur.

Le caractère entre `<h1>` et `<style>` est un espace insécable. Un espace normal serait ignoré à cet endroit. Celui-ci crée une ligne de texte, de 37px de haut dans mon Chrome. La bordure du bas descend à y = 230 + 40 + 37 = 307, sous le canevas. Il ne reste que la bordure du haut sur l'image : une barre de 40px.

### 6. Les fonds cachent le reste

Chaque boîte est peinte par-dessus son parent, et elle a la couleur du canevas :

- le fond de body cache l'arche derrière la porte. Avec un body transparent, 3 396 pixels changent ;
- le fond de h1 cache les pieds de l'arche et de la porte, sous la barre. Avec un h1 transparent, 4 800 pixels changent.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| porte | 110 à 290 | 30 à 230 |
| intérieur de la porte | 150 à 250 | 70 à 230 |
| barre | 0 à 400 | 230 à 270 |
| arche, juste au-dessus de la barre | 30 à 70, 330 à 370 | jusqu'à 230 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La marge de h1 est dans `*`, h1 n'a donc pas besoin de règle. Avec sa propre règle à la fin, `;*{margin:160-200`, la même image prend 123 caractères.
- Cela marche parce que `*` vient en premier. Placée après les deux autres (122 caractères), cette règle gagne partout : les trois boîtes prennent les marges de h1, et 48 181 pixels changent.
- `>*` doit s'arrêter à body. Avec `*` seul (120 caractères), h1 reçoit aussi les marges de body, la barre disparaît, et 29 878 pixels changent.
- La règle de body est imbriquée. Avec `}&>*{` à la place de `;>*{`, la même image prend 122 caractères.
- Il suffit que le rayon soit assez grand. La valeur exacte, `170px`, donne la même image en 123 caractères. Avec `1in` (121 caractères), les coins restent à 96px, et 11 443 pixels changent.
- `43q` prend un caractère de moins que `40px`, qui donne la même image en 122 caractères.
- Sans l'espace insécable (120 caractères), la barre fait 70px d'épaisseur sur le canevas au lieu de 40px : 12 000 pixels changent. Avec un `<br>` à sa place, la même image prend 124 caractères.
- h1 a une grande police, donc une ligne haute. Avec `<p>` (120 caractères), la ligne ne fait que 18px de haut : la bordure du bas revient à y = 288, et 4 800 pixels changent.
- `160-200` se passe d'espace avant le signe moins. Avec un espace, la même image prend 122 caractères.
- Les marges n'ont pas d'unité : sans doctype, le navigateur les lit en pixels. Avec `px`, il faut remettre l'espace avant `-200px`, et la même image prend 134 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 122 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 131 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 640 pixels de l'arche diffèrent de la cible. Ils sont tous sur ses deux courbes, à moins de 1px des cercles de 170px et de 130px. Les bords rectilignes sont identiques. Le rose du fichier de la cible est `#eed9d9`, à un niveau du `#EED8D8` du code ; je ne compte pas cet écart.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 61 942 pixels changent. Avec un doctype et `px`, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Deux barres et une boîte sans hauteur : une croix aux bouts foncés en 144 caractères"
ref: 2026-01-06
permalink: /fr/2026/01/06/deux-barres-et-une-boite-sans-hauteur/
description: "Comment body, dt et p, tous centrés par offset:ray(0deg) et chacun tourné d'un quart de tour de plus, dessinent la croix rouge et vert foncé de la cible CSS Battle du 6 janvier 2026."
target: /assets/targets/2026-01-06.png
target_url: https://cssbattle.dev/play/XrZWUyRrxmJ7J8uh21xD
colors: ["#f3ead2", "#c36768", "#37493a"]
player: cubachatou
chars: 144
score: 701.39
match: 100
code: |
  <dt><p><style>*{background:#F3EAD2;*{offset:ray(0deg);width:40;height:10lh;background:#C36768;border-block:5ch solid#243D}p{width:60;font:13q/0'
---

La cible du 6 janvier montre une croix rouge sur un fond crème. Ses quatre bouts sont vert foncé, comme un carré plus large au centre. Vegy la dessine avec trois boîtes, l'une dans l'autre : body, dt et p. Les deux premières sont la même barre. La troisième n'a pas de hauteur, seulement deux bordures : c'est le carré. `offset:ray(0deg)` les pose toutes les trois au centre, et tourne chacune d'un quart de tour de plus que son parent.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2026-01-06.html lang=page.lang %}

## Le code, aéré

```css
<dt><p>                          /* body > dt > p */
<style>
* {
  background: #F3EAD2;           /* html : le canevas crème */
  * {                            /* body, dt et p */
    offset: ray(0deg);           /* au centre, un quart de tour de plus */
    width: 40;
    height: 10lh;                /* 180px, mais 0 pour p */
    background: #C36768;         /* le rouge, aussi sous les bordures */
    border-block: 5ch solid#243D /* 40px à chaque bout, 30px pour p */
  }
  p {
    width: 60;
    font: 13q/0 '                /* 12,28px, hauteur de ligne 0 */
```

## Comment ça marche

### 1. Quelle règle va où

Le navigateur ajoute html, head et body. dt va dans body, et p va dans dt. La balise `<style>` vient après `<p>`, elle se retrouve donc dans p. head et style ne sont pas affichés : il reste trois boîtes dans html.

Le `*` extérieur vise tout, mais seul html garde son fond crème. Ce fond passe à tout le canevas.

Le `*` imbriqué demande un élément placé dans un autre : il vise body, dt et p, mais pas html. Il vient après le `*` extérieur, c'est donc son rouge qui gagne. La règle `p` imbriquée nomme un élément, elle passe donc devant `*` : p y prend sa largeur.

### 2. Deux barres

body et dt ont la police par défaut, Times en 16px. Dans mon Chrome, une ligne fait 18px de haut, donc `10lh` fait 180px. Le « 0 » fait 8px de large, donc `5ch` fait 40px.

`border-block` met une bordure en haut et en bas seulement. Chaque barre fait 40px de large et 40 + 180 + 40 = 260px de haut.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, `width:40` se passe d'unité.

### 3. Une boîte sans hauteur

p reçoit les mêmes `10lh` et `5ch`, mais sa propre police change les deux. `font:13q/0'` donne une taille de 12,28px et une hauteur de ligne de 0.

- `10lh` fait dix fois 0 : p n'a aucune hauteur entre ses bordures.
- `5ch` fait maintenant 30,7px, et Chrome dessine la bordure à 30px.

Les deux bordures se touchent : 30 + 0 + 30 = 60px de haut. Avec `width:60`, p est un carré, fait seulement de bordure.

`font` a besoin d'un nom de police. L'apostrophe de la fin ouvre une chaîne que rien ne ferme : la police a un nom vide. Cela suffit pour que la déclaration soit valide.

### 4. Tout au centre

`offset` pose une boîte sur un chemin. Ici, le chemin est un rayon qui part du centre du bloc conteneur. La boîte reste au départ du rayon, tenue par son propre centre. Ses marges et sa place dans la page n'y changent rien.

| | sans `offset` | avec `offset` |
| --- | --- | --- |
| body | centre en (28 ; 138) | centre en (200 ; 150) |
| dt | centre en (28 ; 178) | centre en (200 ; 150) |
| p | centre en (38 ; 130,28) | centre en (200 ; 150) |

html est aussi grand que le canevas, son centre est donc (200 ; 150). body se pose là. dt est centré sur l'intérieur de body, et p sur l'intérieur de dt : les trois ont le même centre.

### 5. Un quart de tour de plus à chaque fois

`ray(0deg)` pointe tout droit vers le haut. Par défaut, la boîte tourne pour que son axe horizontal suive le rayon. Cet axe pointait vers la droite : elle tourne donc de −90°, vers la gauche.

Une boîte tourne aussi avec son parent, et les rotations s'additionnent :

- body est à −90° : une barre couchée, x = 70 à 330 et y = 130 à 170.
- dt est à −180° : une barre debout, x = 180 à 220 et y = 20 à 280.
- p est à −270° : un carré, x = 170 à 230 et y = 120 à 180.

J'ai vérifié les angles en donnant une couleur différente à la bordure du haut et à celle du bas de chaque boîte.

### 6. Un seul vert, trois boîtes

`#243D`, c'est `#224433` avec un peu de transparence : il est opaque à 87 %. Le fond d'une boîte passe aussi sous ses bordures, le vert est donc toujours posé sur le rouge de sa propre boîte. Dans mon Chrome, le résultat est `#37493a`.

dt est peint par-dessus body, et p par-dessus les deux. Mais chaque boîte a son propre rouge opaque sous ses bordures : rien de ce qui est dessous ne se voit. Les bouts et le carré ont le même vert.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `offset` centre et tourne les trois boîtes. Sans lui (127 caractères), les boîtes restent en haut à gauche, et 32 500 pixels changent. Avec `ray(90deg)` (145 caractères), rien ne tourne : body reste debout sous dt, et 8 240 pixels changent.
- `offset` est l'écriture courte. Avec `offset-path:ray(0deg)`, la même image prend 149 caractères.
- `dt` peut contenir un `p`. Avec `<p><p>` (143 caractères), le second p ferme le premier. Ils sont côte à côte dans body, tous les deux à −180° : la barre debout manque, et 8 199 pixels changent.
- `10lh` et `5ch` dépendent de la police, un seul `font` change donc deux tailles de p. Avec `height:180` dans la règle commune, p a besoin de `height:0`, et le `/0` peut partir : la même image prend 150 caractères.
- `/0` enlève la hauteur de p. Sans lui (142 caractères), une ligne de p fait 14px de haut : p fait alors 200px de long et se couche sur le milieu de body. 8 200 pixels changent.
- L'apostrophe est le nom de police le plus court. Avec ` a` à la place, la même image prend 145 caractères. Sans rien (143 caractères), tout le `font` est ignoré, et 7 660 pixels changent.
- `width:60` fait le carré. Sans lui (135 caractères), p fait 60 × 40px à l'écran, et 1 320 pixels changent.
- `#243D` fait 5 caractères. Avec `#37493A`, qui est opaque, le code prend 146 caractères, et 120 pixels changent, de 6 niveaux au plus. Avec `#243` (143 caractères), le vert est plus foncé, et 10 060 pixels changent.
- La deuxième règle est imbriquée. Avec `}*>*{` à la place de `;*{`, la même image prend 146 caractères.
- Pas d'unité dans les largeurs. Avec `px`, la même image prend 148 caractères.
- Pas d'espace avant le `#`. Avec lui, la même image prend 145 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 155 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les formes sont au même endroit que dans la cible, mais 10 060 pixels diffèrent.

- 9 940 d'entre eux sont le vert : `#37493a` dans mon rendu, `#38483c` dans la cible. Cela fait 2 niveaux au plus.
- Les 120 autres sont les lignes y = 120 et y = 180, aux bords du carré : elles sont mélangées. p garde sa marge par défaut, égale à la taille de sa police, 12,28px : ce n'est pas un nombre entier de pixels. Avec `margin:0` en plus pour p, les deux lignes sont nettes.

La page ne doit pas avoir de doctype. Avec un doctype, les largeurs sont ignorées, et 98 700 pixels changent. Avec les `px` en plus, html ne fait que 276px de haut, la croix est 12px trop haut, et 8 280 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Une espace insécable et une police plus petite : une icône d'info en 129 caractères"
ref: 2026-04-03
permalink: /fr/2026/04/03/une-espace-insecable-et-une-police-plus-petite/
description: "Comment une bordure en ch, deux tailles de police et un caractère invisible dessinent un i dans un anneau, dans la cible CSS Battle du 3 avril 2026."
target: /assets/targets/2026-04-03.png
target_url: https://cssbattle.dev/play/GEjs2M9Taj3W2LsuGRHO
colors: ["#262d80", "#8bb248"]
player: emohdaziz
chars: 129
score: 716.98
match: 100
code: |
  <p> <p><style>* *{background:#262d80;border:3.8ch solid#8bb248;margin:25 75;+*{border-radius:2in}p{margin:70 75-220;font:8pt/63Q"
---

La cible du 3 avril est une icône d'information : un i vert dans un anneau vert, sur un canevas bleu marine. Mohamed Ali dessine tout avec une seule bordure, écrite une fois. Son épaisseur suit la police : 30px sur body pour l'anneau, 20px sur deux paragraphes pour le i. Un caractère invisible donne sa hauteur à la barre.

Avec **Couleurs pédagogiques**, body et chaque paragraphe prennent leur propre couleur. À l'étape 5, **Vue large** montre où irait le deuxième paragraphe sans sa marge négative.

{% include animations/2026-04-03.html lang=page.lang %}

## Le code, aéré

```css
<p>&nbsp;<p>                       /* entre les deux : une espace insécable (U+00A0) */
<style>
* * {                              /* body et les deux p, mais pas html */
  background: #262d80;             /* le canevas */
  border: 3.8ch solid #8bb248;     /* 30px sur body, 20px sur les p */
  margin: 25 75;                   /* body : 250 × 250 */
  + * { border-radius: 2in }       /* body et le deuxième p */
  p {
    margin: 70 75 -220;            /* 40px de large ; le deuxième p remonte */
    font: 8pt / 63Q "              /* petite police, lignes de 59,5px */
    /* la fin du code ferme le reste */
```

## Comment ça marche

### 1. Qui reçoit quelle règle

`* *` vise tout élément placé dans un autre : tout sauf html. body et les deux `<p>` reçoivent le fond, la bordure et les marges. `<head>` et `<style>` correspondent aussi, mais ils ne s'affichent pas.

`+*` vise un élément qui vient juste après un autre. body vient après `<head>`, et le deuxième `<p>` après le premier. Ces deux-là reçoivent le rayon. Le premier `<p>` est le premier élément de body : il garde ses angles droits.

### 2. body est l'anneau

Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks, où un simple nombre compte en px. Les marges `25 75` laissent à body 400 − 2 × 75 = 250px de large. En mode quirks, body remplit aussi la hauteur de la page : 300 − 2 × 25 = 250px.

`ch`, c'est la largeur d'un zéro. Dans la police de 16px de body, elle fait 8px dans mon Chrome : `3.8ch` vaut 30,4px, et Chrome dessine une bordure de 30px. Un rayon de `2in` fait 192px, trop pour ce carré. Le navigateur le réduit à 125px, et le cadre devient un anneau.

html n'a pas de fond : celui de body s'étend donc à tout le canevas.

### 3. La même bordure, dans une police plus petite

À l'intérieur de body, il reste 250 − 2 × 30 = 190px. Avec des marges de `75` sur les côtés, un `<p>` fait 40px de large.

Sa police est de `8pt`, soit 10,67px. Là, `3.8ch` vaut 20,27px, et Chrome dessine 20px. Les bordures de gauche et de droite remplissent les 40px : un `<p>` n'est fait que de bordures, tout en vert.

### 4. Un caractère invisible fait la barre

Il y a un caractère entre les deux `<p>` : une espace insécable (U+00A0). Une espace ordinaire serait ignorée à cet endroit. Celle-ci compte comme du texte : le premier `<p>` a donc une ligne de texte, et rien à voir dessus.

La ligne fait `63Q` de haut. 1Q, c'est un quart de millimètre, environ 0,945px : cela fait 59,5px. Avec les bordures, le premier `<p>` fait 20 + 59,5 + 20 = 99,5px de haut. Il commence à 25 + 30 + 70 = 125, et Chrome le dessine jusqu'à y = 225. C'est la barre.

### 5. Le deuxième p remonte et s'arrondit

Le deuxième `<p>` ne contient que `<style>`, qui ne s'affiche pas. Il n'a pas de ligne : juste ses bordures, un carré de 40 × 40.

La marge du bas du premier `<p>` (−220) et la marge du haut du deuxième (70) fusionnent en une seule : −150px. Le deuxième `<p>` commence à 125 + 99,5 − 150 = 74,5, et Chrome le dessine à y = 75, à 10px au-dessus de la barre. `+*` lui donne un rayon de 192px, réduit à 20px : c'est le point.

### 6. Le guillemet qui ne se ferme pas

`font` demande une taille et un nom de police. Ici, le nom est `"` : une chaîne qui s'ouvre et ne se ferme jamais. La fin du code la ferme, et Chrome lit un nom vide, `""`. Aucune police ne porte ce nom, donc Chrome prend celle par défaut.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand l'un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- L'espace insécable compte pour un caractère, comme les autres. Avec une espace ordinaire à sa place (129 caractères), le premier `<p>` n'a pas de ligne : c'est un carré de 40px, le deuxième monte à y = 15, et 4 005 pixels changent. Sans aucun caractère (128 caractères), l'image est la même qu'avec l'espace ordinaire.
- Un caractère visible crée aussi une ligne. Avec un point (129 caractères), on le voit en noir, tout petit, sur la barre, et 3 pixels changent. `&nbsp;` dessine la même image que le code officiel, en 134 caractères.
- `ch` donne deux épaisseurs avec une seule bordure. Avec une bordure fixe de `32q` et `;border-width:5vw;font:0/63Q"` pour les `<p>`, le code fait 142 caractères et l'image est la même.
- Le guillemet est le nom de police le plus court. Avec le nom `a`, qui demande une espace devant lui, le code fait 130 caractères et l'image est la même. Sans nom (128 caractères), toute la ligne `font` est invalide : les bordures des `<p>` reviennent à 30px, et 4 386 pixels changent.
- `+*{…}` vaut ses trois caractères. Avec le rayon dans la règle principale (126 caractères), la barre a des bouts ronds, et 398 pixels changent.
- `* *` laisse html de côté. Avec un seul `*` (127 caractères), html reçoit aussi la bordure et les marges, et 24 946 pixels changent.
- `+*` trouve body grâce à `<head>`. Avec `body,p` au lieu de `* *` (132 caractères), body ne suit plus un élément visé par la règle : l'anneau est un cadre carré, et 21 160 pixels changent.
- L'imbrication économise un caractère. Avec trois règles séparées, `* *{…}`, `*+*{…}` et `p{…}`, le code fait 130 caractères et l'image est la même.
- `2in` fait deux caractères de moins que `125px`, qui donne la même image en 131 caractères. `99px` ne suffit pas pour l'anneau (130 caractères) : 9 798 pixels changent.
- `63Q` fait un caractère de moins que `60px`, et `8pt` un de moins que `11px`. Chaque écriture longue donne 130 caractères et la même image.
- Le `.8` est nécessaire. Avec `4ch` (127 caractères), les bordures font 32px et 21px, et 3 112 pixels changent.
- Le signe moins et le `#` séparent les valeurs. Avec une espace dans `75 -220` et dans `solid #8bb248`, le code fait 131 caractères et l'image est la même.
- Sans `-220` (125 caractères), le deuxième `<p>` tombe sous la barre, body s'étire à 409,5px, et 14 472 pixels changent.
- La fin du code ferme tout. Avec `"}}</style>` (140 caractères), l'image est la même.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), le code officiel place la barre exactement au même endroit que la cible. Seul le lissage des courbes change : 1 294 pixels diffèrent de la cible de plus de 8 sur un canal, tous à moins de 1px des cercles de l'anneau et du point. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

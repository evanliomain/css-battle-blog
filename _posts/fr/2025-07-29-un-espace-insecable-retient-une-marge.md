---
title: "Un espace insécable retient une marge : un demi-anneau sur une colonne en 171 caractères"
ref: 2025-07-29
permalink: /fr/2025/07/29/un-espace-insecable-retient-une-marge/
description: "Comment html, body et p partagent une bordure, et comment un espace insécable empêche une marge de sortir de body, dans la cible CSS Battle du 29 juillet 2025."
target: /assets/targets/2025-07-29.png
target_url: https://cssbattle.dev/play/3yXeriXrUcPNUbBsiG8t
colors: ["#d94e4e", "#010201", "#feff58"]
player: gunnar
chars: 171
score: 678.39
match: 100
code: |
   <p><style>*{color:10201;border:53q solid;margin:90 150 0;*{background:#D94E4E;margin:20-155;border-width:0 30 30;p{color:FEFF58;border-radius:9in;height:240;margin:-323 0
---

La cible du 29 juillet montre la moitié basse d'un grand anneau jaune, coupé par le haut d'un canevas rouge corail. Une colonne noire part de derrière lui et descend jusqu'en bas. Près du bas, une barre noire croise la colonne et remonte à ses deux bouts. Gunnar Bittersmann dessine chaque partie avec la bordure d'une boîte : la colonne avec html, la barre et ses deux bouts avec body, l'anneau avec p. Un espace insécable, que personne ne voit, empêche la marge de p d'entraîner body.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre le haut de l'anneau, au-dessus du canevas.

{% include animations/2025-07-29.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                        /* une ligne de texte dans body, avant p */
<p>                           /* vide : ce sera l'anneau */
<style>
* {                           /* html, body et p */
  color: 10201;               /* #010201, aussi pour la bordure */
  border: 53q solid;          /* 50px */
  margin: 90 150 0;           /* html : 100 × 210px, tout en bordure */
  * {                         /* body et p */
    background: #D94E4E;      /* le canevas, et l'intérieur de l'anneau */
    margin: 20-155;           /* body : 310 × 70px */
    border-width: 0 30 30;    /* rien en haut */
    p {
      color: FEFF58;          /* #feff58, aussi pour sa bordure */
      border-radius: 9in;     /* ramené à 125px */
      height: 240;            /* 270px avec la bordure */
      margin: -323 0          /* de y = -145 à y = 125 */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Les règles sont imbriquées de la même façon. Le premier `*` vise tous les éléments. Le deuxième vise ce qui est dans un autre élément, donc body et p. La dernière règle ne vise que p. Chaque niveau change seulement ce qu'il lui faut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 150 à 250 | 90 à 300 | 100 × 210px |
| body | 45 à 355 | 160 à 230 | 310 × 70px |
| p | 75 à 325 | -145 à 125 | 250 × 270px |

### 2. Une bordure de la couleur du texte

`border:53q solid` ne donne pas de couleur. La bordure prend alors celle du texte, `color`. La déclaration est écrite une seule fois pour les trois boîtes, et p n'a qu'à changer sa `color` pour avoir une bordure jaune.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, `color` accepte une couleur sans son `#`. `10201` n'a que cinq chiffres : Chrome ajoute un zéro devant et peint `#010201`.

### 3. html n'est que bordure

Un q est un quart de millimètre, 0,945px. `53q` fait 50,08px, et la bordure fait 50px de large.

Les marges laissent 400 − 2 × 150 = 100px à html. Les bordures gauche et droite prennent 50px chacune : il ne reste plus de place à l'intérieur, et les deux bordures se touchent. Elles forment une colonne noire pleine. En mode quirks, html remplit la hauteur de la fenêtre moins ses marges, 300 − 90 = 210px. La colonne descend jusqu'en bas du canevas.

### 4. body fait la barre et ses deux bouts

L'intérieur de html fait 0px de large. Avec -155px de chaque côté, body fait 2 × 155 = 310px de large. En mode quirks, il remplit aussi la hauteur de html : 110px entre les bordures, moins 20px en haut et en bas, donc 70px.

`border-width:0 30 30` retire la bordure du haut et laisse 30px sur les côtés et en bas. La bordure du bas est la barre, et celles des côtés sont les deux bouts qui remontent.

body a un fond rouge corail, mais html n'en a pas. Dans ce cas, le fond de body va à tout le canevas, derrière html, et body lui-même reste transparent. La colonne se voit donc encore entre ses deux côtés.

### 5. L'espace insécable retient la marge

p doit monter de beaucoup : sa marge du haut est de -323px. body n'a ni bordure ni padding en haut. Si p venait en premier dans body, leurs deux marges du haut se fondraient en une seule, et body monterait aussi. Je l'ai mesuré sans le premier caractère : body commence à y = -163 au lieu de 160, et ses deux côtés commencent au-dessus du canevas.

Le caractère placé avant `<p>` est un espace insécable (U+00A0). Il compte comme du texte et crée donc une ligne en haut de body, haute de 18px dans mon Chrome. Les deux marges ne se touchent plus. body reste à y = 160, et seul p monte :

160 + 18 − 323 = -145

### 6. p est l'anneau

p a la largeur de l'intérieur de body, 310 − 2 × 30 = 250px. Avec `height:240` et les 30px de la bordure du bas, il fait 270px de haut. Il descend jusqu'à -145 + 270 = 125.

`9in` fait 864px. C'est beaucoup trop pour la boîte, le navigateur le ramène donc à 125px, la moitié de la largeur. Le bas de p devient un demi-cercle. Son centre est à 125 − 125 = 0, juste sur le bord haut du canevas. L'intérieur de l'anneau a un rayon de 125 − 30 = 95px.

Comme body, p n'a pas de bordure en haut. Cette ouverture est au-dessus du canevas.

### 7. L'intérieur de l'anneau cache le haut de la colonne

La colonne commence à y = 90, et l'intérieur de l'anneau descend jusqu'à y = 95. Entre les deux, une fine tranche de la colonne serait visible. p a aussi le fond rouge corail, et il est peint après html : il la cache. Avec un p transparent, 230 pixels changent, entre y = 90 et y = 95.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| anneau, sur le bord du haut | 75 à 105, 295 à 325 | 0 |
| anneau, au milieu | 200 | 95 à 125 |
| colonne | 150 à 250 | jusqu'à 300 |
| les deux bouts | 45 à 75, 325 à 355 | 160 à 200 |
| barre | 45 à 355 | 200 à 230 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le premier caractère doit être un espace insécable. Sans lui (170 caractères), 18 232 pixels changent. Avec un espace ordinaire (171 caractères), le navigateur le retire, et les mêmes 18 232 pixels changent.
- Ce ne sont pas les 18px de la ligne qui comptent. Sans l'espace insécable, `margin:-305 0` (170 caractères) remet p à sa place, mais body monte encore, à y = -145, et 9 600 pixels changent.
- Les couleurs passent par `color`. Avec `border:53q solid#010201` sur `*` et `border-color:FEFF58` sur p, la même image prend 173 caractères.
- `10201` prend un caractère de moins que `010201`. Avec le zéro, la même image prend 172 caractères.
- `border-width:0 30 30` sert à body et à p. Avec `border-width:30` (166 caractères), body gagne aussi une barre en haut, p descend jusqu'à y = 185, et 25 211 pixels changent.
- Le fond est dans la deuxième règle, pas dans la première. Déplacé dans le premier `*` (171 caractères aussi), html a un fond, body garde le sien et couvre 40px de la colonne : 4 000 pixels changent.
- La troisième valeur de `margin:90 150 0` fait descendre la colonne jusqu'en bas. Avec `90 150` (169 caractères), html ne fait que 170px de haut, la colonne s'arrête à y = 260, la barre remonte à y = 160, et 15 454 pixels changent.
- `53q` prend un caractère de moins que `50px`, et `9in` deux de moins que `125px`. La même image prend 172 caractères avec `50px`, et 173 avec `125px`.
- Pas d'espace dans `20-155` : le signe moins suffit pour commencer une nouvelle valeur. Avec un espace, la même image prend 172 caractères.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `p{` écrites côte à côte, la même image prend 173 caractères.
- Les marges, les largeurs et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 188 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 182 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 803 pixels diffèrent de la cible. Ils sont tous sur les deux courbes de l'anneau, à moins de 1px d'elles. La colonne, la barre et ses deux bouts sont identiques.

Si vous copiez le code, vérifiez que le premier caractère est toujours un espace insécable. La page ne doit pas non plus avoir de doctype. Avec un doctype, les marges sans unité et les couleurs sans `#` sont ignorées, et 109 713 pixels changent. Ajouter les `px` et les `#` ne suffit pas : html et body ne remplissent plus la hauteur, la colonne s'arrête à y = 260, la barre remonte à y = 160, et 15 400 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

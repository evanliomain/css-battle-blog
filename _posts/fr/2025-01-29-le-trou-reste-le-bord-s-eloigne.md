---
title: "Le trou reste, le bord s'éloigne : un disque sur une bande creusée en 124 caractères"
ref: 2025-01-29
permalink: /fr/2025/01/29/le-trou-reste-le-bord-s-eloigne/
description: "Comment un seul dégradé radial, lu avec trois tailles de police, dessine le disque, le demi-anneau et la bande de la cible CSS Battle du 29 janvier 2025."
target: /assets/targets/2025-01-29.png
target_url: https://cssbattle.dev/play/lOlX5VElhr6skb53LvLO
colors: ["#61a74e", "#fade8b"]
player: selenit
chars: 124
score: 722.68
match: 100
code: |
  <p><style>*{background:radial-gradient(1q,#0000.04lh,#61A74E 0 5ch,#FADE8B)fixed;*{*{height:40}margin:150-5%0;font:3em/53cm'
---

La cible du 29 janvier montre une bande verte horizontale sur un fond jaune pâle. Au milieu, la bande descend et forme la moitié basse d'un anneau, avec un disque vert qui flotte au centre. Ilya Streltsyn dessine tout avec un seul dégradé, donné à html, body et p. Le vert s'arrête à une distance qui grandit avec la police. Le trou du milieu dépend de la hauteur de ligne, qui est la même dans body et dans p.

Activez **Couleurs pédagogiques** pour voir quelle boîte peint quoi.

{% include animations/2025-01-29.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p > style */
<style>
* {                             /* html, body et p */
  background:
    radial-gradient(1q,         /* un cercle */
      #0000 .04lh,              /* un trou : 0,72px, 80,13px, 80,13px */
      #61A74E 0 5ch,            /* vert jusqu'à 40px, 120px, 360px */
      #FADE8B)                  /* jaune au-delà */
    fixed;                      /* centré sur le canevas */
  * {                           /* body et p */
    * { height: 40 }            /* p seulement */
    margin: 150 -5% 0;          /* les deux commencent à y = 150 */
    font: 3em/53cm '            /* trois fois plus grand à chaque niveau */
```

## Comment ça marche

### 1. Trois boîtes

Le navigateur met le p dans body, et la balise style dans le p. La balise style n'est pas affichée. Il reste donc trois boîtes, l'une dans l'autre : html, body et p.

Les trois `*` sont imbriqués. Le premier vise tout. Le deuxième vise ce qui est dans html : body et p. Le troisième commence un niveau plus bas, donc seul p reçoit `height:40`.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | -20 à 420 | 150 à 300 | 440 × 150px |
| p | -42 à 442 | 150 à 190 | 484 × 40px |

body et p ont tous les deux une marge de 150px en haut. Ces deux marges se touchent, elles fusionnent donc en une seule : p commence à y = 150, comme body, et pas à y = 300. Le `-5%` se compte sur la largeur du parent. Cela fait 20px pour body et 22px pour p, et les deux dépassent du canevas de chaque côté.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de html, moins ses marges : 300 − 150 = 150px.

### 2. Un dégradé, trois dessins

Le dégradé a trois couleurs : rien, puis du vert, puis du jaune. Les deux distances qui les séparent dépendent de la police de la boîte. `lh` est la hauteur de ligne, et `ch` est la largeur d'un 0. Dans mon Chrome, je mesure :

| | taille de police | hauteur de ligne | trou, `.04lh` | vert jusqu'à `5ch` |
| --- | --- | --- | --- | --- |
| html | 16px | 18px | 0,72px | 40px |
| body | 48px | 2 003,15px | 80,13px | 120px |
| p | 144px | 2 003,15px | 80,13px | 360px |

- Sur html, il n'y a presque pas de trou. C'est un disque.
- Sur body, c'est un anneau de 40px d'épaisseur.
- Sur p, le vert va trop loin pour qu'on en voie la fin. Dans le canevas, le point de p le plus éloigné du centre est à 204px. p est tout vert, sauf le trou.

### 3. Le bord s'éloigne, le trou reste

`font:3em/53cm'` s'applique à body et à p. `3em` vaut trois fois la taille de police du parent. body a 3 × 16 = 48px, et p a 3 × 48 = 144px. Le 0 suit : 8, 24, puis 72px de large.

`53cm` ne dépend de rien. body et p ont donc la même hauteur de ligne, et le même trou de 80px. Il le faut : le bord intérieur de la bande et celui du demi-anneau forment une seule courbe.

### 4. fixed : le même centre pour tout le monde

Sans `fixed`, chaque dégradé serait centré sur sa propre boîte : à y = 225 pour body, et à y = 170 pour p. `fixed` cale le fond sur la fenêtre. Les trois dessins ont alors le même centre, (200 ; 150), et chaque boîte ne fait que découper sa partie.

### 5. Qui peint quoi

p est peint par-dessus body, et body par-dessus html. De l'arrière vers l'avant :

- **html** couvre le canevas : du jaune, avec le disque au milieu. Au-dessus de y = 150, il est seul.
- **body** couvre tout à partir de y = 150. Il peint la moitié basse de l'anneau, et du jaune autour.
- **p** couvre les 40 premiers pixels de body. Il y cache le jaune, à gauche et à droite, et c'est ce qui fait la bande.

Les trous de body et de p sont transparents. La moitié basse du disque, et le jaune autour, sont ceux de html.

### 6. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| bande | y = 150 à 190 | y = 150 à 190 |
| disque | y = 110 à 190 | y = 110 à 190 |
| bas du trou | y = 230,13 | y = 230 |
| bas de l'anneau | y = 270 | y = 270 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé est écrit une seule fois, et la police fait le reste. Avec trois dégradés en `ch`, `pc` et `vw`, et plus de `font`, le code prend 219 caractères, et 40 pixels changent.
- `5ch` ne peut pas être `40px`, même si html donne la même longueur. Avec `40px` (125 caractères), l'anneau et la bande disparaissent, et 19 110 pixels changent.
- `.04` est petit exprès : le trou doit être minuscule sur html. Avec `.4lh` et `53mm` (123 caractères), body et p gardent leur trou, mais celui de html est dix fois plus grand. Un point blanc apparaît au milieu du disque, et 160 pixels changent.
- `53cm` prend deux caractères de moins que `2000px`. Avec `2000px`, le code prend 126 caractères, et 36 pixels changent.
- La hauteur de ligne a besoin d'une unité. Avec `3em/42` (122 caractères), elle vaut 42 fois la taille de police, donc elle grandit de body à p. Le trou de p passe à 241,9px, la bande disparaît, et 6 706 pixels changent.
- `#0000` est ici la couleur transparente la plus courte. Avec `transparent`, la même image prend 130 caractères. Avec du jaune à la place (127 caractères), body et p cachent la moitié basse du disque, et 2 514 pixels changent.
- Pas d'espace entre `#0000` et `.04lh` : une couleur ne peut pas contenir de point, elle s'arrête donc là. Avec l'espace, la même image prend 125 caractères. Le 0 habituel avant le point casserait tout : `#00000.04lh` (125 caractères pour le code) commence par une couleur à cinq chiffres, qui n'existe pas. La page est toute blanche.
- `0 5ch` donne deux positions au vert. Le 0 est avant la fin du trou, alors le navigateur le remonte jusque-là, et le bord est net. Avec `.04lh` écrit à nouveau à sa place, la même image prend 128 caractères. Sans le 0 (122 caractères), le vert apparaît en fondu, et 24 089 pixels changent.
- `1q` donne un cercle, et sa fin est si proche que le jaune est remonté à la fin du vert. Avec `circle` et un 0 après le jaune, la même image prend 130 caractères. Sans `1q` (121 caractères), le vert passe lentement au jaune, jusqu'aux coins, et 102 390 pixels changent.
- Sans `fixed` (119 caractères), 16 324 pixels changent.
- `font` a besoin d'un nom de police. Le `'` seul ouvre une chaîne vide, et la fin du fichier la ferme. Avec `a` comme nom, la même image prend 125 caractères. Sans aucun nom (123 caractères), le navigateur ignore tout le `font`. Il ne reste que le disque, et 19 110 pixels changent.
- `*{height:40}` vient en premier, pour que `font` reste à la fin. S'il est placé après, il faut fermer la chaîne, et la même image prend 125 caractères.
- `font` règle la taille et la hauteur de ligne d'un coup. Avec `font-size` et `line-height`, la même image prend 140 caractères.
- Sans la hauteur (112 caractères), ou sans le p (121 caractères), la bande disparaît, et 6 578 pixels changent.
- `150-5%0` n'a pas besoin d'espace. Avec les deux espaces, la même image prend 126 caractères. Cela ne marche que parce que 150 n'a pas d'unité : dans `150px-5%0`, le navigateur lit une unité nommée `px-5`, et ignore la marge.
- La marge et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, et l'espace qu'il demande, la même image prend 129 caractères.
- Les règles sont imbriquées. Avec `*{`, `p{` et `* *{` l'une après l'autre, la même image prend 126 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 135 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 437 pixels diffèrent de la cible :

- 433 d'entre eux sont sur les cercles, à moins de 1px de la courbe. La cible y a des couleurs mélangées. Dans mon rendu, chaque pixel est tout vert ou tout jaune.
- Les 4 derniers sont blancs, en plein centre du disque. C'est le trou de html. Son rayon est de 0,72px, et les centres de ces quatre pixels sont à 0,71px. Avec une hauteur de ligne de 0 sur html, seuls ces 4 pixels changent : ils deviennent verts.

Chrome 134, sorti en mars 2025, donne exactement la même image. Le disque dépend aussi de la police par défaut : avec Arial sur html, `5ch` fait 44,48px, et le disque est trop grand.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et la hauteur sans unité sont ignorées. Il ne reste que le disque, et 19 110 pixels changent. Ajouter `px` ne suffit pas : body n'est alors pas plus haut que p, la partie du demi-anneau sous la bande manque, et 9 242 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

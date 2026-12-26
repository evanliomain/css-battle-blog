---
title: "Un disque quand c'est plein, une queue quand c'est vide : une lettre Q en 154 caractères"
ref: 2024-12-13
permalink: /fr/2024/12/13/un-disque-plein-une-queue-vide/
description: "Comment une seule règle dessine le disque et la queue de la lettre Q, et comment deux points donnent la hauteur de son trou, dans la cible CSS Battle du 13 décembre 2024."
target: /assets/targets/2024-12-13.png
target_url: https://cssbattle.dev/play/TEBkDcjuz3dKf283AtMs
colors: ["#61a74e", "#fade8b"]
player: selenit
chars: 154
score: 692.17
match: 100
code: |
  <dt>.</p>.<style>*{background:#61A74E;border-radius:7pc 7em;+*,p{background:#FADE8B;margin:30 110 90;padding:30 70;p{margin:118-70-94;rotate:30deg;font:0'
---

La cible du 13 décembre montre une lettre Q jaune pâle sur un fond vert : un disque percé d'une pilule verte debout, et une large queue qui descend vers la droite. Ilya Streltsyn donne le même jaune et le même padding à body et à un paragraphe vide. body a un contenu, il fait donc 180px de haut : c'est le disque. Le paragraphe n'a rien, il ne fait que 60px de haut : c'est la queue. La pilule est un `<dt>`, et deux points tapés au clavier lui donnent sa hauteur.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2024-12-13.html lang=page.lang %}

## Le code, aéré

```css
<dt>                            /* le trou, dans body */
  .                             /* une première ligne de texte */
  </p>                          /* un p vide : la queue */
  .                             /* une seconde ligne de texte */
<style>
* {                             /* tous les éléments */
  background: #61A74E;          /* vert : le canevas et dt */
  border-radius: 7pc 7em;       /* 112px partout, sauf sur p */
  + *, p {                      /* body et p */
    background: #FADE8B;        /* jaune */
    margin: 30 110 90;          /* body : 180 × 180px */
    padding: 30 70;             /* p : 180 × 60px */
    p {                         /* p seulement */
      margin: 118-70-94;        /* 118px plus bas, puis 94px plus haut */
      rotate: 30deg;
      font: 0'                  /* 7em vaut maintenant 0 */
```

## Comment ça marche

### 1. Trois boîtes à peindre

`<dt>` ouvre body. Un `</p>` sans paragraphe ouvert n'est pas ignoré : le navigateur en fait un paragraphe vide, déjà fermé. dt contient donc un point, le p vide, un second point, puis la balise `<style>`. head et style ne sont pas affichés.

Les trois règles sont imbriquées :

- `*` vise tous les éléments ;
- `+*` vise un élément placé juste après un autre : body, après head ;
- `p`, écrit à côté, vise le paragraphe ;
- le dernier `p` vise un paragraphe placé dans l'un d'eux : le nôtre, dans body.

| | html | body | dt | p |
| --- | --- | --- | --- | --- |
| fond | vert | jaune | vert | jaune |
| marges | 0 | `30 110 90` | 0 | `118-70-94` |
| padding | 0 | `30 70` | 0 | `30 70` |
| taille du texte | 16px | 16px | 16px | 0 |

Le vert de html passe à tout le canevas, ses coins ronds ne se voient donc pas.

### 2. body est le disque

La page n'a pas de doctype, elle est en mode quirks. Une longueur sans unité y est lue en pixels, et body remplit la hauteur de la fenêtre, moins ses marges. Sa largeur est de 400 − 2 × 110 = 180px, et sa hauteur de 300 − 30 − 90 = 180px, padding compris.

`7pc`, c'est 7 × 16 = 112px. Avec un texte de 16px, `7em` fait 112px aussi. Deux coins de 112px ne tiennent pas sur un côté de 180px, le navigateur les réduit donc tous à 90px. Le carré devient un disque, centré en (200 ; 120).

Le padding laisse 40 × 120px au milieu. C'est la place de dt.

### 3. p est la queue

p est dans dt, qui fait 40px de large. Ses marges de -70px sur les côtés lui donnent 40 + 2 × 70 = 180px de large, autant que body. Son padding est le même aussi, mais il n'a pas de contenu. Il ne reste que 30px en haut et 30px en bas : une barre de 180 × 60px.

`font:0'` met la taille de son texte à 0. L'apostrophe ouvre un nom de police qui reste vide, car `font` en demande un. `7em` vaut donc 7 × 0 = 0, et les deux valeurs de `border-radius` ne sont plus les mêmes :

| coin | valeur | sur p |
| --- | --- | --- |
| en haut à gauche, en bas à droite | `7pc` | 112px, réduits à 60px |
| en haut à droite, en bas à gauche | `7em` | 0 : un coin carré |

60px, c'est la hauteur de la barre : chaque coin arrondi prend tout un côté.

### 4. Deux points pour le trou

Le code ne donne pas de hauteur à dt. Elle vient de son contenu. Dans mon Chrome, une ligne de texte fait 18px de haut.

- Le premier point fait une ligne, de y = 60 à y = 78.
- La marge de 118px place p à 78 + 118 = 196. Il finit à y = 256.
- La marge du bas est de -94px. La suite remonte à 256 − 94 = 162.
- Le second point fait une ligne à cet endroit, de y = 162 à y = 180.

dt s'arrête à la fin de cette ligne. Il fait 120px de haut, juste la place libre dans body. Ses coins sont réduits à 20px, la moitié de sa largeur : c'est la pilule. p dépasse de dt par le bas, mais il ne compte plus dans sa hauteur.

Sans le premier point, la marge de p traverse le haut de dt et le pousse vers le bas. Je mesure un dt de 0px, à y = 178 : plus de trou. Sans le second, la marge négative sort par le bas de dt, qui descend jusqu'à y = 256.

### 5. La queue penche

`rotate:30deg` tourne p autour de son centre, (200 ; 226). Les deux coins carrés deviennent les deux pointes de la queue. Elles arrivent en (107 ; 207) et (293 ; 245). Le coin arrondi en bas à droite donne le point le plus bas, à y = 275.

p est peint par-dessus body, dans le même jaune. Aucune ligne ne se voit entre le disque et la queue.

### 6. Face à la cible

| | x | y |
| --- | --- | --- |
| toute la lettre | 107 à 293 | 30 à 275 |
| disque | 110 à 290 | commence à 30 |
| pilule | 180 à 220 | 60 à 180 |

Je mesure ces nombres sur la cible, et les mêmes sur mon rendu.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle habille body et p. Sans `,p` (152 caractères), p n'a ni padding ni hauteur. La queue disparaît, la pilule ne fait plus que 60px de haut, et 10 436 pixels changent.
- `</p>` fait un paragraphe déjà fermé, en 4 caractères. Avec `<p></p>`, la même image prend 157 caractères. Avec `<p>` (153 caractères), le second point tombe dans p, où le texte n'a pas de taille. La pilule descend alors jusqu'à la queue, et 697 pixels changent.
- Les deux points comptent. Sans le premier (153 caractères), 9 503 pixels changent. Sans le second (153 caractères aussi), 697.
- `7pc 7em` donne deux formes avec une seule déclaration. Avec `7em` à la place, et `border-radius:5pc 0` à la place de la police, la même image prend 162 caractères.
- Avec `7em` seul (150 caractères), les quatre coins de p sont carrés, et 1 390 pixels changent. Avec `7pc` seul (150 caractères aussi), ils sont tous ronds, et 1 407 pixels changent.
- L'ordre compte. Avec `7em 7pc` (154 caractères aussi), ce sont les deux autres coins de p qui s'arrondissent, et 2 347 pixels changent.
- `7pc` prend deux caractères de moins que `112px`, qui donne la même image en 156 caractères.
- `font:0'` est plus court que `font-size:0`, qui donne la même image en 158 caractères. L'apostrophe est nécessaire : sans elle (153 caractères), la déclaration est ignorée, et 1 407 pixels changent. Avec un nom, `font:0 a`, la même image prend 155 caractères.
- Le 90 des marges rend body carré. Avec `30 110` (151 caractères), body fait 240px de haut, le disque est étiré, et 4 838 pixels changent.
- `rotate:30deg;` coûte 13 caractères. Sans lui (141 caractères), la queue reste à plat, et 6 049 pixels changent.
- Les règles sont imbriquées. Avec `*{`, `*+*,p{` et `p{` l'une après l'autre, la même image prend 155 caractères. Avec `body` à la place de `+*`, elle en prend 156.
- Un signe moins suffit pour commencer un nouveau nombre. Avec des espaces dans `118 -70 -94`, la même image prend 156 caractères.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 172 caractères : les espaces deviennent alors nécessaires aussi.
- Rien n'est fermé à la fin. Avec `'}}}</style>` en plus, la même image prend 166 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 154 pixels diffèrent de la cible.

- Les deux points se voient : deux minuscules marques noires à gauche, près des deux bouts de la pilule. La cible ne les a pas. Quand je rends le texte transparent, 16 pixels changent.
- Il reste alors 1 140 pixels différents. Tous sont à moins de 1px d'un bord du disque, de la pilule ou de la queue, là où Chrome ne mélange pas le jaune et le vert comme la cible.

Avec deux espaces insécables à la place des points (154 caractères aussi), les marques disparaissent, et rien d'autre ne change.

La police par défaut compte, à cause des lignes et de l'unité `em`. Avec Arial, toujours à 16px, une ligne fait aussi 18px de haut : seules les deux marques changent, de 14 pixels. Avec Arial à 20px, 4 647 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les tailles sans unité sont ignorées, et 29 264 pixels changent. Avec `px` partout, le doctype ne change plus rien. Le juge de CSS Battle donne 100 % au code officiel.

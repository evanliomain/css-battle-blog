---
title: "Une image sans place, une place sans image : un demi-anneau en 83 caractères"
ref: 2024-12-07
permalink: /fr/2024/12/07/une-image-sans-place/
description: "Comment une seule border-image sur html peint un anneau entier, puis perd sa moitié basse, pour dessiner la cible CSS Battle du 7 décembre 2024."
target: /assets/targets/2024-12-07.png
target_url: https://cssbattle.dev/play/BpMaOeghQL7vSLSxKCPp
colors: ["#ffffff", "#0b2429", "#63a3a0"]
player: selenit
chars: 83
score: 781.34
match: 100
code: |
  <style>&{border-image:50%50%0/50%radial-gradient(1q,#fff 5ch,#0B2429 0 25vw,#63A3A0
---

La cible du 7 décembre est coupée en deux moitiés, gris-vert en haut et blanche en bas. Un demi-anneau très sombre est posé sur la ligne entre les deux. Ilya Streltsyn dessine tout avec une seule `border-image` sur html, et son dégradé fait un anneau complet. La moitié basse se perd en route : les morceaux qui la portent n'ont pas de place, et les places du bas du canevas n'ont pas d'image.

Les **Couleurs pédagogiques** permettent de distinguer le blanc du dégradé et celui de la page.

{% include animations/2024-12-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                       /* html : 400 × 300px, sans bordure */
  border-image:
    50% 50% 0             /* coupes : haut, côtés, bas */
    / 50%                 /* places : la moitié de html, des quatre côtés */
    radial-gradient(
      1q,                 /* un cercle minuscule, 0,945px */
      #fff 5ch,           /* blanc jusqu'à 40px dans mon Chrome */
      #0B2429 0 25vw,     /* sombre de là jusqu'à 100px */
      #63A3A0             /* gris-vert ensuite */
```

## Comment ça marche

### 1. Une boîte, pas de bordure

En dehors de toute autre règle, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks, et html remplit la fenêtre : 400 × 300px. body est là, mais rien n'est peint dessus.

Dans mon Chrome, html a un style de bordure `none` et une largeur de bordure de 0. L'image de bordure est peinte quand même, car `/50%` lui donne ses propres largeurs.

### 2. Un anneau complet

Le dégradé est aussi grand que html, et il part du centre, en (200 ; 150). Ses trois couleurs forment des anneaux :

| | de | à |
| --- | --- | --- |
| blanc | 0 | `5ch`, 40px |
| sombre | 40px | `25vw`, 100px |
| gris-vert | 100px | les bords |

`5ch` fait cinq fois la largeur d'un 0. Dans la police par défaut de mon Chrome, un 0 fait 8px de large. `25vw` est un quart des 400px du canevas.

Le `0` après `#0B2429` demande un départ avant la fin du blanc. Une couleur ne peut pas revenir en arrière, le navigateur la place donc à 40px. Le bord est net.

`1q` est le rayon du dégradé, 0,945px. Une seule longueur donne un cercle, pas une ellipse. Le gris-vert n'a pas de position, il serait donc au bout de ce rayon. C'est avant 100px, il est donc repoussé à 100px, et ce bord est net aussi.

### 3. Les coupes partagent l'image

`50%50%0` dit où couper l'image : à la moitié en partant du haut, à la moitié en partant de chaque côté, et à 0 du bas. Les deux coupes des côtés se rejoignent, il ne reste donc rien entre elles.

| morceau | partie de l'image | taille |
| --- | --- | --- |
| coins du haut | la moitié haute | 200 × 150px chacun |
| côtés gauche et droit | la moitié basse | 200 × 150px chacun |
| coins du bas | rien | 200 × 0px chacun |

Le bas de l'anneau est toujours dans l'image, mais il appartient aux côtés.

### 4. Les largeurs partagent html

`/50%` donne la même part des quatre côtés : 150px en haut et en bas, 200px à gauche et à droite.

| morceau | taille de sa place |
| --- | --- |
| coins du haut | 200 × 150px chacun |
| côtés gauche et droit | 200 × 0px chacun |
| coins du bas | 200 × 150px chacun |

Les deux tableaux ne sont d'accord que sur la première ligne :

- les coins du haut ont une image de la taille de leur place. Ils sont peints sans être étirés ;
- les côtés ont une image, mais pas de place : 300 − 2 × 150 = 0px ;
- les coins du bas ont une place, mais pas d'image.

### 5. Deux essais sur la moitié basse

Pour donner de la place aux côtés, j'ai écrit `/50%50%0`, avec 0 en bas. Les côtés font alors 150px de haut, et le bas de l'anneau revient.

Pour donner une image aux coins du bas, j'ai écrit `50%50%1` pour les coupes. Ils reçoivent alors la dernière ligne de l'image, haute de 1px et toute gris-vert. Elle est étirée sur 150px, et la moitié basse du canevas devient gris-vert.

### 6. Deux blancs différents

Le trou de l'anneau est peint : c'est le `#fff` du dégradé. La moitié basse ne l'est pas. Avec un fond rouge sur html, la moitié basse devient rouge, soit 60 000 pixels, et le trou reste blanc.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| demi-anneau | 100 à 300 | 50 à 150 | 200 × 100px, 60px d'épaisseur |
| trou | 160 à 240 | 110 à 150 | 80 × 40px |
| moitié blanche | 0 à 400 | 150 à 300 | 400 × 150px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `border-image` coupe et place l'image en 11 caractères, `50%50%0/50%`. Le dégradé, lui, ne sait rien de la coupe : c'est un simple anneau, centré dans html.
- Le `0` des coupes retire la moitié basse. Avec `50%/50%` (79 caractères), l'anneau est peint en entier, et 57 488 pixels changent. Avec `50%50%1` (83 caractères aussi), 60 000 pixels changent.
- Le `0` peut passer du côté des largeurs : `50%/50%50%0`. Les rôles sont échangés : les côtés ont une place mais pas d'image, et les coins du bas ont une image mais pas de place. La même image prend 84 caractères, car il faut un espace entre le `0` et `radial-gradient`.
- `/50%` est nécessaire. Sans lui (80 caractères), la page reste blanche, et 57 488 pixels changent.
- `/50%` est plus court que les tailles en pixels. Avec `/150px 200px`, la même image prend 92 caractères. Avec `/auto` (85 caractères), le bas n'a plus de largeur, les côtés gagnent de la place, et l'anneau revient en entier.
- Les coupes en % peuvent se toucher. Avec `150 200 0`, la même image prend 85 caractères.
- `1q` est plus court que `circle`, et la dernière couleur n'a pas besoin de position. Avec `circle` (87 caractères), le sombre se fond dans le gris-vert, et 44 285 pixels changent. Il faut alors un `0` après la dernière couleur, et la même image prend 89 caractères.
- Sans taille pour le dégradé (80 caractères), c'est une ellipse et l'extérieur est fondu : 48 696 pixels changent.
- `0` prend deux caractères de moins qu'un second `5ch`, qui donne la même image en 85 caractères. Sans rien (81 caractères), le blanc se fond dans le sombre, et 13 158 pixels changent.
- `5ch` prend un caractère de moins que `40px`, et `25vw` un de moins que `100px`. Chacune de ces deux valeurs donne la même image en 84 caractères.
- `&` prend trois caractères de moins que `html`. `*` est aussi court et donne aussi la même image : body peint sa propre image, mais sa boîte a le même centre, ses anneaux tombent donc sur ceux de html.
- Le dégradé vient en dernier, sa parenthèse peut donc rester ouverte. Écrit en premier, la même image prend 84 caractères.
- Pas d'espace après un `%`. Avec `50% 50% 0/50% radial-gradient`, la même image prend 86 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 93 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 223 pixels diffèrent de la cible. Ils sont tous sur les deux courbes, à moins de 1px : 163 sur l'extérieur de l'anneau et 60 autour du trou. Mon rendu a des bords nets à cet endroit, ceux de la cible sont lissés. La ligne droite à y = 150 est identique.

Le trou dépend de la police par défaut. Avec `font-size:20px` sur html, un 0 fait 10px de large, le rayon du trou passe de 40 à 50px, et 1 418 pixels changent. Avec `40px` à la place de `5ch`, la police ne change rien.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut, et 56 688 pixels changent. Avec `height:300px` sur html en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Le jaune passe entre les tuiles : douze disques et deux barres en 126 caractères"
ref: 2025-10-11
permalink: /fr/2025/10/11/le-jaune-passe-entre-les-tuiles/
description: "Comment un seul fond sur html et body, avec des tuiles écartées par space, dessine les douze disques et les deux barres de la cible CSS Battle du 11 octobre 2025."
target: /assets/targets/2025-10-11.png
target_url: https://cssbattle.dev/play/8GV4THuZMLIMu3I3dVnZ
colors: ["#7e6293", "#de817e", "#ebe77e"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  <style>*{padding:1.2lh 32;background:0 3%/85em 25%radial-gradient(1q,#DE817E 5vw,#7E6293)space,content-box#EBE77E;*{font:1q/9'
---

La cible du 11 octobre montre douze disques saumon sur un fond mauve, en trois colonnes de quatre. Deux grandes barres jaunes se dressent entre les colonnes. Ilya Streltsyn écrit un seul fond pour toute la page. Sur body, ce fond fait des tuiles d'un disque chacune, et `space` les écarte. Les barres jaunes sont ce qu'on voit dans les vides entre les tuiles.

La **Vue large** montre où vont les disques de html, et les **Couleurs pédagogiques** permettent de distinguer les tuiles de html et celles de body.

{% include animations/2025-10-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                        /* html et body */
  padding: 1.2lh 32;       /* en haut et en bas : 21,6px sur html, 10,1px sur body */
  background:
    0 3% / 85em 25%        /* tuiles : 1360px de large sur html, 80,3px sur body */
    radial-gradient(1q, #DE817E 5vw, #7E6293)  /* un disque de 40px par tuile */
    space,                 /* des tuiles entières, écartées */
    content-box#EBE77E;    /* du jaune sous les tuiles, pas sous le padding */
  * {                      /* body */
    font: 1q/9'            /* 1em = 0,945px, 1lh = 8,5px */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head n'est pas affiché, il reste donc deux boîtes. `*` les vise toutes les deux. Le `*` imbriqué ne vise que ce qui est dans html : sa règle va à body.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 40 à 360 | 29,6 à 270,4 | 320 × 240,8px |

La page n'a pas de doctype, elle est donc en mode quirks, et les deux boîtes remplissent la hauteur. De chaque côté, body a les 32px de padding de html, plus sa propre marge par défaut de 8px : 40px. En haut, `1.2lh` fait 1,2 ligne de html, soit 21,6px dans mon Chrome. Avec les 8px, body commence à 29,6px.

### 2. Une police, deux échelles

html garde la police par défaut de 16px. body reçoit `font:1q/9'` : une taille de `1q`, un quart de millimètre (0,945px), et une ligne de 9 fois cette taille, 8,5px. Le fond et le padding sont écrits une seule fois, en `em` et en `lh`, et chaque boîte les lit avec sa propre police :

| | html | body |
| --- | --- | --- |
| `85em` | 1360px | 80,3px |
| `1.2lh` | 21,6px | 10,1px |

Le `'` ouvre le nom de la police, que `font` exige. Ici, ce nom est vide.

### 3. Un disque par tuile

`radial-gradient(1q,#DE817E 5vw,#7E6293)` commence par une taille : un cercle de 1q de rayon. Le saumon s'arrête à `5vw`, 20px. Le mauve n'a pas de position, il devrait donc être à 100 % du rayon, 0,945px. Une couleur ne peut pas venir avant la précédente : elle recule donc à 20px aussi. Les deux couleurs se rencontrent au même endroit, et le bord est net : un disque de 40px de diamètre, avec du mauve tout autour.

### 4. html : une tuile plus large que le canevas

Une tuile de html fait 1360px de large et 25 % de la hauteur : 75px. Quatre tuiles tiennent en hauteur, mais une seule en largeur. Une tuile seule suit la position : le premier `0` la cale contre le bord gauche. Son centre est à 1360 / 2 = 680px, loin hors du canevas. Seule sa partie mauve est visible.

Le fond de html va à tout le canevas. Son mauve couvre partout son propre jaune.

### 5. body : trois colonnes et deux vides

Sur body, une tuile fait 80,3px de large et 60,2px de haut. Quatre tiennent en hauteur. Dans les 320px de largeur, il y a la place pour trois tuiles entières. `space` ne garde que des tuiles entières : il met la première et la dernière contre les bords, et partage le reste entre elles. (320 − 3 × 80,315) / 2 = 39,53px, il y a donc deux vides de presque 40px.

| tuiles | x | centre |
| --- | --- | --- |
| colonne 1 | 40 à 120,3 | 80,2 |
| colonne 2 | 159,8 à 240,2 | 200 |
| colonne 3 | 279,7 à 360 | 319,8 |

### 6. Les barres sont les vides

La deuxième couche du fond, `content-box#EBE77E`, est peinte sous les tuiles. Les tuiles sont opaques : le jaune ne se voit que dans les deux vides.

`content-box` ne peint cette couleur qu'à l'intérieur du padding. Sur body, le padding fait 10,1px en haut et en bas : le jaune va donc de y = 40 à y = 260, au lieu de 30 à 270. Dans les vides, rien n'est peint au-dessus et en dessous des barres : on voit le mauve de html. Sur les côtés, le jaune va de x = 72 à x = 328, assez large pour les deux vides.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| disques | 60 à 100, 180 à 220, 300 à 340 | 40 à 80, 100 à 140, 160 à 200, 220 à 260 |
| barres | 120 à 160, 240 à 280 | 40 à 260 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La police de body change le padding et les tuiles d'un coup. Sans elle, avec `padding:22 32` sur html et `padding:10 32;background-size:85q 25%` sur body, la même image prend 150 caractères.
- `/9` ne sert qu'au padding. Avec `font:1q'` (124 caractères), le padding de body ne fait que 1,2px de haut, les barres vont de y = 31 à y = 269, et 1 476 pixels changent. Pour retrouver la même image avec `padding:22 32` sur html et `padding:10 32` sur body, il faut 135 caractères.
- `85em` prend un caractère de plus que `85q`, mais il dépend de la police. Avec `85q` (125 caractères), html a lui aussi des petites tuiles. Ses propres disques et des bandes jaunes apparaissent autour de body, et 14 058 pixels changent.
- Le `0` de la position garde les disques de html hors de l'image. Avec `50%` à sa place, une colonne de disques se retrouve centrée derrière body et dépasse en haut et en bas : 664 pixels changent.
- Sans `space` (121 caractères), les tuiles se touchent : il y a quatre colonnes de disques, aucune barre, et 32 987 pixels changent.
- `1q` a deux rôles dans le dégradé. Il donne un cercle, et il est assez petit pour que la dernière couleur se passe de position. Avec `circle` et un `0` après la dernière couleur, la même image prend 132 caractères. Sans aucune taille (123 caractères), les couleurs se fondent l'une dans l'autre, et 91 946 pixels changent.
- Sans `content-box` (115 caractères), les barres vont de y = 30 à y = 270, et 1 880 pixels changent.
- `5vw` prend un caractère de moins que `20px`, qui donne la même image en 127 caractères.
- Le padding de 32 n'a pas d'unité : le mode quirks le lit en pixels. Avec `px`, la même image prend 128 caractères.
- La règle de body est imbriquée. Écrite après l'autre, avec `}* *{`, elle donne la même image en 128 caractères.
- Pas d'espace après `25%`, ni avant le `#` du jaune. Avec l'un de ces espaces, la même image prend 127 caractères.
- Rien n'est fermé à la fin, pas même le guillemet. Avec `'}}</style>` en plus, la même image prend 137 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 506 pixels diffèrent de la cible. 1 330 d'entre eux sont dans les six colonnes de pixels des côtés des barres : les vides vont de 120,3 à 159,8 et de 240,2 à 279,7, et les barres de la cible de 120 à 160 et de 240 à 280. Les 1 176 autres sont sur les bords des disques, à moins de 1px de la courbe.

La page ne doit pas avoir de doctype. Avec un doctype, le padding est ignoré, body n'a plus de hauteur, et il ne reste que le mauve : 33 650 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 20px de haut, et 34 628 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

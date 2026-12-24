---
title: "L'anneau se remplit quand la police passe à 0 : une barre, un bloc et deux arches en 151 caractères"
ref: 2025-08-18
permalink: /fr/2025/08/18/l-anneau-se-remplit-quand-la-police-passe-a-0/
description: "Comment un seul dégradé, lu avec deux tailles de police, dessine la barre, le bloc et les deux demi-anneaux de la cible CSS Battle du 18 août 2025."
target: /assets/targets/2025-08-18.png
target_url: https://cssbattle.dev/play/Bk5hytqhhsXsuac7U51B
colors: ["#e8ad6d", "#3b240c"]
player: selenit
chars: 151
score: 694.85
match: 100
code: |
  .<p>.<style>*{background:radial-gradient(1q at bottom,#E8AD6D 2.5ch,#3B240C 0 2.8lh,#E8AD6D)9%-95q/45%;*{margin:40%170;*{margin:-120-110-70}font:0/53q'
---

La cible du 18 août montre des formes brun foncé sur un fond orange sable : une large barre et, dessous, une rangée avec deux demi-anneaux autour d'un petit bloc. Ilya Streltsyn donne le même dégradé à html, body et p. Sur html, il dessine des demi-anneaux. Sur body et p, la taille de police est de 0 et la hauteur de ligne est grande : le trou de l'anneau se ferme, son bord extérieur part très loin, et la boîte se remplit de brun.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre les tuiles qui dépassent du canevas.

{% include animations/2025-08-18.html lang=page.lang %}

## Le code, aéré

```css
.                               /* du texte dans body : une ligne */
<p>.                            /* du texte dans p : une ligne */
<style>
* {                             /* html, body et p */
  background:
    radial-gradient(1q at bottom,
      #E8AD6D 2.5ch,            /* le trou : 20px sur html, 0 sur body et p */
      #3B240C 0 2.8lh,          /* l'anneau : jusqu'à 50,4px, ou 140,22px */
      #E8AD6D)
    9%-95q/45%;                 /* position / largeur d'une tuile */
  * {                           /* body et p */
    margin: 40%170;             /* pour body : 160px et 170px */
    * {
      margin: -120-110-70       /* p : plus large, plus haut */
    }
    font: 0/53q'                /* body et p : ch = 0, lh = 50,08px */
```

## Comment ça marche

### 1. Trois boîtes, un dégradé

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p. Toutes les trois reçoivent le fond.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 170 à 230 | 160 à 210 | 60 × 50px |
| p | 60 à 340 | 90 à 140 | 280 × 50px |

p commence en fait à y = 90,08 et fait 50,08px de haut. Dans mon Chrome, il est peint de 90 à 140.

### 2. Sur html, un demi-anneau par tuile

html garde la police par défaut. Dans mon Chrome, un `ch` y fait 8px et un `lh` 18px. `2.5ch` fait donc 20px, et `2.8lh` fait 50,4px. En partant du centre, le dégradé est orange jusqu'à 20px, brun jusqu'à 50,4px, puis de nouveau orange. Le `0` après `#3B240C` veut dire « là où la couleur d'avant s'arrête » : le bord est net.

La dernière couleur n'a pas de position, elle va donc au bout du dégradé. La taille du cercle est `1q`, moins de 1px. Un bout à 1px tomberait avant 50,4px, le navigateur le repousse donc à 50,4px. Le bord extérieur est net lui aussi.

Une tuile prend `45%` de la largeur : 180px. Elle est aussi haute que html : 300px. Le centre est au milieu du bas, chaque tuile ne montre donc que la moitié haute de l'anneau.

### 3. Les tuiles se décalent

- `9%` s'applique à la largeur libre : 9 % de 400 − 180 font 19,8px. Les centres sont à x = 109,8 et x = 289,8.
- `-95q` fait -89,76px. Le bas des tuiles remonte à y = 210,24.

Les tuiles suivantes commencent juste là. Leurs propres anneaux sont centrés 300px plus bas, loin sous le canevas. Rien d'autre ne se voit sous les demi-anneaux.

### 4. Sur body et p, pas d'anneau

`font:0/53q'` donne à body et à p une taille de police de 0. Un `ch` vaut alors 0, et `2.5ch` aussi : le trou disparaît. La hauteur de ligne est de 53q, soit 50,08px. Un `lh` la suit, et `2.8lh` fait maintenant 140,22px.

Sur p, une tuile fait 45 % de 280px de large, soit 126px, et 50,08px de haut. Depuis le milieu du bas, son coin le plus éloigné est à 80,49px. Le disque brun la couvre en entier. Les tuiles de body sont encore plus petites. Les deux boîtes sont remplies de brun, où que commencent les tuiles.

### 5. Un point dans body, un point dans p

Avec une taille de police de 0, les points ne se voient pas. Mais chacun crée une ligne de 50,08px de haut.

- Celui de p donne sa hauteur à p.
- Celui de body sépare les marges. Sans lui, la marge du haut de p fusionne avec celle de body : 160 − 120 = 40, et les deux boîtes commencent à y = 40.

### 6. Les marges

Pour body, `40%` fait 40 % des 400px de largeur : 160px en haut. Les 170px de chaque côté laissent 60px de large.

p vient après la ligne de body. Sans marges, il commencerait à y = 210,08. Les -120px le remontent à 90,08, et les -110px de chaque côté l'élargissent à 60 + 2 × 110 = 280px.

Les -70px servent à body. La page n'a pas de doctype, elle est donc en mode quirks, et body remplit la hauteur de html, moins ses marges. La marge du bas de p fusionne avec celle de body : 160 − 70 = 90px. Il reste 300 − 160 − 90 = 50px.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barre | 60 à 340 | 90 à 140 | 280 × 50px |
| demi-anneaux | 60 à 160, 240 à 340 | 160 à 210 | 100 × 50px chacun |
| trous | 90 à 130, 270 à 310 | 190 à 210 | 40 × 20px chacun |
| bloc | 170 à 230 | 160 à 210 | 60 × 50px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé fait trois choses. Avec un deuxième fond pour body et p, `background:#3B240C;`, et `5vw` à la place de `2.5ch`, la même image prend 168 caractères.
- `ch` doit suivre la police. `5vw` fait aussi 20px et enlève 2 caractères (149), mais des demi-disques clairs apparaissent dans body et p : 2 546 pixels changent.
- C'est pareil pour `lh`. Avec `53q` (149 caractères), le disque est trop petit pour remplir les tuiles de p, et 6 810 pixels changent.
- Sans `1q `, le code prend 148 caractères. Le cercle va alors jusqu'au coin le plus éloigné, la dernière couleur arrive en fondu, et 97 234 pixels changent.
- `bottom` est une position complète : le navigateur ajoute le centre horizontal. Avec `50%100%`, la même image prend 152 caractères.
- `45%` prend deux caractères de moins que `180px`. La hauteur de la tuile peut être omise : c'est celle de la boîte.
- `40%170` n'a pas besoin d'espace après le `%`, et `-120-110-70` n'en a pas besoin avant les signes moins. Avec `40% 170`, la même image prend 152 caractères. Avec `-120 -110 -70`, elle en prend 153.
- La police vient en dernier. Son guillemet ouvrant suffit : la fin du code ferme la chaîne. Avec la police au début de sa règle, `font:0/53q'';`, la même image prend 152 caractères.
- Les marges, elles, ne se déplacent pas. Avec `margin:40%170` après la règle intérieure (151 caractères aussi), cette marge gagne aussi sur p, et 25 494 pixels changent.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `p{` côte à côte, la même image prend 154 caractères.
- Avec une marge du bas de 0 pour p, `-120-110 0` (150 caractères), body n'a plus de hauteur, html passe à 320px, et 11 512 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 161 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 162 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 698 pixels diffèrent de la cible. 124 d'entre eux sont sur la ligne y = 210 : les tuiles finissent à 210,24, et un trait brun clair se voit sous les demi-anneaux. Les 574 autres suivent les courbes, à moins de 1,4px. La barre et le bloc sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 56 625 pixels changent. Ajouter `px` ne suffit pas : html ne fait que 250px de haut, body n'a plus de hauteur, et 12 988 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

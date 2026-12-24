---
title: "Un 50, deux rôles : un cadre brisé autour d'un carré en 101 caractères"
ref: 2025-10-04
permalink: /fr/2025/10/04/un-50-deux-roles/
description: "Comment une bordure et une marge avec une variable, partagées par html, body et un titre vide, dessinent les quatre barres et le carré de la cible CSS Battle du 4 octobre 2025."
target: /assets/targets/2025-10-04.png
target_url: https://cssbattle.dev/play/ql4S4Pg1Gr9DrcCuZK4x
colors: ["#4763b1"]
player: eguiluz
chars: 101
score: 752.75
match: 100
code: |
  <h2><style>*{border-block:2.5ch solid#4763b1;margin:var(--m,40 70)50;*{rotate:90deg;--m:-70;*{--m:110
---

La cible du 4 octobre montre quatre barres bleues séparées sur un fond blanc, une le long de chaque côté, comme un cadre auquel il manque les coins. Un petit carré bleu est au centre. David Eguiluz donne la même bordure à html, à body et à un titre vide, en haut et en bas seulement. Les trois partagent aussi une seule déclaration de marge : une variable suivie de 50. Selon la boîte, ce 50 est la marge du bas ou celle des côtés.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre body qui dépasse du canevas avant de tourner.

{% include animations/2025-10-04.html lang=page.lang %}

## Le code, aéré

```css
<h2>                                 /* un titre vide, dans body */
<style>
* {                                  /* html, body et h2 */
  border-block: 2.5ch solid#4763b1;  /* haut et bas : 20px, 30px sur h2 */
  margin: var(--m, 40 70)50;         /* html : 40 70 50 */
  * {                                /* body et h2 */
    rotate: 90deg;                   /* un quart de tour chacun */
    --m: -70;                        /* body : -70 50 */
    * {                              /* h2 */
      --m: 110                       /* h2 : 110 50 */
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. Le h2 ouvre body, et la balise `<style>` se retrouve dans le h2. head et style ne sont pas affichés, il reste donc trois boîtes : html, body et h2.

`*` vise les trois. Le `*` imbriqué dedans vise ce qui est dans html : body et h2. Le troisième vise ce qui est un niveau plus bas : h2.

Voici les boîtes que je mesure, avant et après la rotation :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 70 à 330 | 40 à 260 | 260 × 220px |
| body, avant | 120 à 280 | -10 à 310 | 160 × 320px |
| body, après | 40 à 360 | 70 à 230 | 320 × 160px |
| h2, avant et après | 170 à 230 | 120 à 180 | 60 × 60px |

### 2. Une bordure qui suit la police

`border-block` règle les bordures du haut et du bas, et ne touche pas aux côtés. `2.5ch` fait deux fois et demie la largeur d'un 0. Dans mon Chrome, un 0 fait 8px de large sur html et body, et 12px dans le h2 : par défaut, un titre a une police plus grande et en gras, ici 24px au lieu de 16px.

La même bordure fait donc 20px d'épaisseur sur html et body, et 30px sur h2.

### 3. Une marge, trois résultats

`var(--m,40 70)` lit la variable `--m`, ou prend `40 70` si elle n'existe pas. Le 50 vient après, en dehors des parenthèses.

| | `--m` | marge | haut | côtés | bas |
| --- | --- | --- | --- | --- | --- |
| html | aucune | `40 70 50` | 40px | 70px | 50px |
| body | -70 | `-70 50` | -70px | 50px | -70px |
| h2 | 110 | `110 50` | 110px | 50px | 110px |

Sur html, le repli contient deux valeurs, le 50 est donc la troisième : le bas. Sur body et h2, la variable ne contient qu'une valeur, le 50 est donc la deuxième : les côtés.

La page n'a pas de doctype, elle est donc en mode quirks : les marges sans unité sont lues en pixels.

### 4. Les largeurs, puis les hauteurs

Les largeurs se calculent de l'extérieur vers l'intérieur. html fait 400 − 2 × 70 = 260px de large, body 260 − 2 × 50 = 160px, et h2 160 − 2 × 50 = 60px.

Les hauteurs se calculent dans l'autre sens :

- h2 n'a pas de texte visible, seulement ses deux bordures : 2 × 30 = 60px ;
- body contient h2 et ses marges, 110 + 60 + 110 = 280px, plus ses propres bordures : 320px ;
- html contient body et ses marges négatives, 320 − 2 × 70 = 180px, plus ses propres bordures : 220px.

En mode quirks, html remplit aussi la hauteur de la fenêtre moins ses marges, mais cela ne fait que 300 − 40 − 50 = 210px. Son contenu demande 220px, il fait donc 220px de haut.

Les barres de html sont en place : en haut de y = 40 à y = 60, en bas de y = 240 à y = 260.

### 5. Un quart de tour pour body

`rotate:90deg` fait tourner body autour de son centre, (200 ; 150), le centre du canevas. La boîte de 160 × 320px devient 320 × 160px à l'écran. Ses deux barres étaient couchées en haut et en bas, en partie hors du canevas. Elles sont maintenant debout, à gauche et à droite.

html n'est pas dans la règle imbriquée, ses barres à lui restent donc couchées.

### 6. Un demi-tour pour le carré

Les deux bordures de h2 n'ont rien entre elles. Elles se touchent, et font un carré de 60 × 60px.

h2 tourne avec body, et il a aussi son propre `rotate:90deg`. Les deux ont le même centre, les rotations s'additionnent donc et font 180deg. La bordure du haut de h2 se retrouve en bas, et le carré reste pareil.

Sur la cible, je mesure :

| | x | y | taille | dessiné par |
| --- | --- | --- | --- | --- |
| barre du haut | 70 à 330 | 40 à 60 | 260 × 20px | html |
| barre du bas | 70 à 330 | 240 à 260 | 260 × 20px | html |
| barre de gauche | 40 à 60 | 70 à 230 | 20 × 160px | body |
| barre de droite | 340 à 360 | 70 à 230 | 20 × 160px | body |
| carré | 170 à 230 | 120 à 180 | 60 × 60px | h2 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite d'écrire `margin` trois fois. Avec `margin:40 70`, `margin:-70 50` et `margin:110 50`, la même image prend 102 caractères.
- Le repli économise une déclaration. Avec `--m:40 70` sur `*` et `var(--m)50`, la même image prend 105 caractères.
- Le 50 sert aux trois boîtes. Sans lui (99 caractères), body et h2 ont aussi des marges de -70px et de 110px sur les côtés, et 12 800 pixels changent.
- `2.5ch` est plus long que `5vw`, mais il grandit avec la police. Avec `5vw` (99 caractères), les bordures de h2 ne font que 20px : le carré devient un rectangle, body et html perdent 10px de haut, et 10 300 pixels changent.
- `<h2>` apporte la police plus grande et en gras. Avec `<p>` (100 caractères), un 0 fait 8px de large partout, et les mêmes 10 300 pixels changent.
- `border-block` dessine deux côtés sur quatre. Avec `border` (95 caractères), les côtés sont peints aussi, et 22 000 pixels changent. Avec `border:solid#4763b1;border-width:2.5ch 0`, la même image prend 110 caractères.
- Sans `--m:110` (91 caractères), h2 hérite du -70 de body. Le carré quitte le centre et arrive sur la barre de droite, et 14 400 pixels changent.
- Sans `rotate:90deg` (88 caractères), les barres de body restent couchées en haut et en bas, et 9 600 pixels changent. Placé dans la première règle (101 caractères aussi), il fait tourner html en plus, et 27 200 pixels changent.
- `rotate` est une propriété à part entière. Avec `transform:rotate(90deg)`, la même image prend 112 caractères.
- Les règles sont imbriquées. Écrites côte à côte, avec `*{`, `* *{` et `h2{`, elles donnent la même image en 104 caractères.
- Il ne faut d'espace ni après la parenthèse de `var()`, ni avant le `#`. Avec l'un de ces deux espaces, la même image prend 102 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 111 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 112 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 48 800 pixels changent. Avec un doctype et des marges en `px`, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

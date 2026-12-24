---
title: "La marche se retourne deux fois : un ruban vert en 185 caractères"
ref: 2025-10-19
permalink: /fr/2025/10/19/la-marche-se-retourne-deux-fois/
description: "Comment un seul dégradé radial partagé par html et body, et deux bandes dans un p vide, dessinent le ruban vert de la cible CSS Battle du 19 octobre 2025."
target: /assets/targets/2025-10-19.png
target_url: https://cssbattle.dev/play/Erlsgg51Llyj70O5OS1a
colors: ["#1a4341", "#5a9f48"]
player: underdude
chars: 185
score: 668.6
match: 100
code: |
  <p><style>&,&>*{background:radial-gradient(1q at top,#1A4341,53q,#5A9F48 0 5pc,#1A4341)95vh -85px;*{scale:-1;margin:-0 0 85;*{height:130;margin:0 135;box-shadow:inset -30px -30px#5A9F48
---

La cible du 19 octobre montre un épais ruban vert sur un fond vert très foncé. Il commence par un demi-anneau en bas à gauche, passe par une marche au milieu, et finit par un demi-anneau retourné en haut à droite. Janne Ala-Äijälä donne le même dégradé à html et à body. Chacun dessine un demi-anneau, et body est retourné. Un p vide fait la marche entre les deux. Il est retourné avec body, puis encore une fois tout seul.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et la **Vue large** montre les copies du demi-anneau qui tombent hors du canevas.

{% include animations/2025-10-19.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* body > p, vide : la marche */
<style>
&, & > * {                          /* html et body, pas p */
  background: radial-gradient(
    1q at top,                      /* un cercle, depuis le milieu du bord haut */
    #1A4341, 53q,                   /* foncé jusqu'à 50,08px */
    #5A9F48 0 5pc,                  /* vert jusqu'à 80px */
    #1A4341                         /* foncé à nouveau */
  ) 95vh -85px;                     /* la tuile commence à x = 285, y = -85 */
  * {                               /* body et p */
    scale: -1;                      /* retournés */
    margin: -0 0 85;                /* body : 400 × 215px */
    * {                             /* p */
      height: 130;
      margin: 0 135;                /* 130 × 130px */
      box-shadow: inset -30px -30px#5A9F48   /* deux bandes de 30px */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux

La balise `<style>` se retrouve dans p, et elle n'est pas affichée, comme head. Il reste trois boîtes, l'une dans l'autre : html, body et p.

- `&,&>*` vise html et ses enfants. Parmi eux, seul body est affiché. p ne reçoit pas le dégradé.
- Le `*` à l'intérieur vise tout ce qui est sous html : body et p.
- Le dernier `*` vise ce qui est un niveau plus bas : p, mais pas body.

p reçoit les deux dernières règles. Sa propre marge remplace celle écrite pour body, mais il garde `scale:-1`.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 0 à 400 | 0 à 215 | 400 × 215px |
| p | 135 à 265 | 85 à 215 | 130 × 130px |

### 2. Un anneau aux bords nets

`1q` est un quart de millimètre, environ 0,945px. `53q` fait 50,08px, et `5pc` fait 5 × 16 = 80px.

Le dégradé a trois parties :

- `#1A4341,53q,#5A9F48 0` : le `53q` seul entre deux couleurs est un repère. Il dit où se trouve le milieu du passage de l'une à l'autre. La couleur suivante demande la position 0, qui est avant 53q, le navigateur la ramène donc à 53q. Le repère et le vert sont au même endroit : il n'y a plus de place pour un passage, et la couleur foncée reste unie jusqu'à 53q.
- `#5A9F48 0 5pc` : du vert uni de 53q à 80px.
- `#1A4341` : la dernière couleur n'a pas de position, elle va donc au bout du dégradé. Le dégradé a un rayon de `1q`, moins de 1px. C'est aussi avant 80px, la couleur foncée commence donc juste à 80px.

L'anneau fait donc environ 30px d'épaisseur. `at top` met son centre au milieu du bord haut de la tuile. La moitié haute est hors de la tuile : il reste un demi-anneau, ouvert vers le haut.

### 3. html dessine celui du bas à gauche

La tuile a la taille de html, 400 × 300px. `95vh` fait 95 % de 300, donc 285px. La tuile commence en (285 ; -85), et son centre est en (285 + 200 ; -85), donc (485 ; -85).

Le fond se répète tous les 400px en largeur et tous les 300px en hauteur. Une des copies a son centre en (485 − 400 ; -85 + 300), donc (85 ; 215). C'est le seul demi-anneau de html visible dans le canevas. Il descend jusqu'à y = 215 + 80 = 295.

### 4. body dessine celui du haut à droite

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de html, moins ses marges : 300 − 85 = 215px. La tuile de body fait aussi 215px de haut, le centre de son demi-anneau est donc en (85 ; -85 + 215), soit (85 ; 130).

Ensuite, `scale:-1` retourne body autour de son propre centre, comme un demi-tour. Le centre du demi-anneau passe en (400 − 85 ; 215 − 130), donc (315 ; 85). Le demi-anneau s'ouvre maintenant vers le bas, et son sommet est à y = 85 − 80 = 5.

body s'arrête à y = 215, juste là où commence le demi-anneau de html. Il ne le cache donc pas.

### 5. p les relie

p fait 400 − 2 × 135 = 130px de large, et 130px de haut. Il est en haut de body, et body est retourné : p se retrouve donc en bas, de y = 85 à y = 215.

Son ombre intérieure est décalée de -30px dans les deux sens. Elle dessine une bande de 30px à droite et une autre en bas. body les ferait passer à gauche et en haut. Mais p a aussi `scale:-1`, et les deux retournements s'annulent.

- La bande de droite va de x = 235 à x = 265. À son sommet, à y = 85, elle touche le demi-anneau de body.
- La bande du bas va de y = 185 à y = 215. À son bout gauche, de x = 135 à x = 165, elle touche le demi-anneau de html.

p n'a pas de fond, et ce qu'on voit à l'intérieur est la couleur foncée de body.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| demi-anneau du bas | 5 à 165 | 215 à 295 |
| bande du bas | 135 à 265 | 185 à 215 |
| bande de droite | 235 à 265 | 85 à 215 |
| demi-anneau du haut | 235 à 395 | 5 à 85 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `&,&>*` donne un seul dégradé à deux boîtes. Avec `html,body`, la même image prend 189 caractères.
- p doit rester en dehors de cette règle. Avec `*` tout seul (181 caractères), p reçoit aussi le dégradé, et 2 770 pixels changent. Avec un `background:0` sur p pour corriger, la même image prend 194 caractères.
- Un seul `scale:-1` suffit pour body et p. Avec `rotate:180deg` à la place, la même image prend 190 caractères.
- Le `0` après le vert évite d'écrire `53q` deux fois. Avec `#5A9F48 53q 5pc`, la même image prend 187 caractères. Sans le `0` (183 caractères), la couleur foncée se fond dans le vert, et 19 944 pixels changent.
- `1q` donne un cercle et évite aussi la position de la dernière couleur. Avec `circle at top`, la dernière couleur a besoin d'un `0`, et la même image prend 191 caractères.
- `95vh` prend un caractère de moins que `285px`, et `5pc` un de moins que `80px`. Chacune de ces deux valeurs donne la même image en 186 caractères.
- `53q` prend un caractère de moins que `50px`. Avec `50px` (186 caractères), 16 pixels changent.
- Le `px` de `-85px` doit rester. Sans lui (183 caractères), le navigateur ignore tout le fond, et 113 100 pixels changent.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px` sur 85, 130 et 135, la même image prend 191 caractères.
- Une seule ombre intérieure dessine les deux bandes. Avec `height:100` et `border:solid#5A9F48;border-width:0 30 30 0`, la même image prend 192 caractères.
- Pas d'espace avant le `#` de l'ombre. Avec un espace, la même image prend 186 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 196 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 431 pixels diffèrent de la cible. Ils sont tous sur les courbes des deux demi-anneaux, à moins de 1px d'elles. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, et 30 156 pixels changent. Ajouter `px` ne suffit pas : body ne fait que 130px de haut, html 215px, et 21 963 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

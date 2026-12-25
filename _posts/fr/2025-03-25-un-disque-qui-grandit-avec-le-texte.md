---
title: "Un disque qui grandit avec le texte : une clé en 157 caractères"
ref: 2025-03-25
permalink: /fr/2025/03/25/un-disque-qui-grandit-avec-le-texte/
description: "Comment un seul dégradé radial, dimensionné en ch et partagé par quatre boîtes, dessine la clé de la cible CSS Battle du 25 mars 2025."
target: /assets/targets/2025-03-25.png
target_url: https://cssbattle.dev/play/gimOK0Bryv0smBzCHUHy
colors: ["#e35158", "#d9d9d9"]
player: beo
chars: 157
score: 689.58
match: 100
code: |
   <h2><h1><style>*{background:radial-gradient(1q,#E35158,21q,#D9D9D9 0 7ch,#E35158)0-68q fixed;+*{font:302%a;margin:82 180;*{margin:55 38-45;padding:.2ch.11em
---

La cible du 25 mars montre une clé gris clair dressée sur un fond rouge corail : une tête ronde percée d'un trou rond, une tige verticale, et deux dents carrées de tailles différentes à droite, vers le bas. Beo donne le même dégradé à toutes les boîtes. La taille de son disque gris est en `ch`, elle dépend donc de la taille du texte. Sur html, le disque est petit et fait la tête. Sur les autres boîtes, le texte est plus grand, et le disque est si grand qu'elles sont toutes grises.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** montre le grand disque de body et la copie du fond sous le canevas.

{% include animations/2025-03-25.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                         /* une ligne de texte dans body */
<h2>                           /* la petite dent */
<h1>                           /* la grande dent */
<style>
* {                            /* toutes les boîtes */
  background:
    radial-gradient(
      1q,                      /* un cercle */
      #E35158, 21q,            /* le trou, 19,8px */
      #D9D9D9 0 7ch,           /* gris : jusqu'à 56px sur html */
      #E35158                  /* rouge pour le reste */
    )
    0-68q fixed;               /* remonté de 64,25px */
  + * {                        /* body et h1 */
    font: 302%a;               /* 48,32px, puis 145,93px */
    margin: 82 180;            /* body : 40px de large */
    * {                        /* h2 et h1 */
      margin: 55 38-45;
      padding: .2ch.11em       /* 14,5 × 15,9px, puis 29,2 × 32,1px */
```

## Comment ça marche

### 1. Quatre boîtes

Le code commence par un espace insécable (U+00A0). Il compte comme du texte : il ouvre donc body. Vient ensuite `<h2>`. Un titre ne peut pas être ouvert directement dans un autre titre : la balise `<h1>` ferme le h2. h2 et h1 sont donc côte à côte dans body, et la balise `<style>` se retrouve dans h1. head et style ne sont pas affichés. Il reste quatre boîtes : html, body, h2 et h1.

Les trois règles sont imbriquées :

- le premier `*` vise tous les éléments ;
- `+*`, à l'intérieur, vise un élément placé juste après un autre : body, après head, et h1, après h2 ;
- le dernier `*` vise tout ce qui est dans body : h2 et h1.

h1 reçoit une marge des deux dernières règles. Tous ces sélecteurs pèsent autant, zéro, et c'est donc le dernier écrit qui gagne. Mais la dernière règle n'a pas de `font` : h1 garde celle de `+*`.

### 2. Un dégradé en forme d'anneau

`1q` est le rayon du cercle : un quart de millimètre, 0,945px. Toutes les couleurs sont placées au-delà de ce rayon, il ne sert donc qu'à deux choses. Il donne un cercle et non une ellipse. Et le dernier rouge, qui n'a pas de position, serait au bout du rayon : il est repoussé à la fin du gris, et le bord est net.

`21q`, seul entre deux couleurs, dit où doit tomber le milieu du mélange. Mais le gris commence au même endroit : son `0` est relevé à 21q. Il n'y a plus de place pour le mélange. Le centre est tout rouge jusqu'à 19,8px, puis le gris commence.

Le gris s'arrête à `7ch`. `1ch` est la largeur d'un 0. Le texte de html fait 16px, et dans mon Chrome un 0 fait 8px de large : 7 × 8 = 56px. html peint la tête de la clé, avec son trou.

`0-68q` remonte le fond de 64,25px. Le centre passe de y = 150 à y = 85,75.

### 3. Le disque suit le texte

`fixed` place le fond par rapport à la fenêtre, et non par rapport aux boîtes. Les quatre boîtes ont donc le même centre et le même trou. Seul `7ch` change d'une boîte à l'autre :

| | texte | 7ch |
| --- | --- | --- |
| html | 16px | 56px |
| body | 302 % de 16 = 48,32px | 169,1px |
| h2 | 1,5 × 48,32 = 72,48px | 253,6px |
| h1 | 302 % de 48,32 = 145,93px | 510,7px |

La police `a` n'existe pas, Chrome prend donc sa police par défaut, Times sur mon Mac. Le 1,5 de h2 vient du navigateur : c'est la taille par défaut de cette balise. h1 a aussi une taille par défaut, mais `font` la remplace.

### 4. body est la tige

180px de chaque côté laissent 400 − 2 × 180 = 40px. Le haut est à y = 82, dans la tête. body couvre aussi le bas du trou, mais il a le même trou au même endroit : rien n'y change.

Le disque de body a un rayon de 169,1px. Le fond se répète tous les 300px : la première tuile s'arrête à 300 − 64,25 = 235,75, et le bas de la tige est dans la tuile suivante. À cette limite, les bords de la tige sont à 151,3px des deux centres, celui du dessus et celui du dessous. Le disque est plus grand que ça, et le gris continue sans coupure.

L'anneau de html a une copie aussi, mais elle commence à y = 329,75, sous le canevas.

### 5. Les titres sont les dents

h2 et h1 sont vides : leur taille ne vient que de leur `padding`. `.2ch` vaut pour le haut et le bas, `.11em` pour les côtés. Les deux unités suivent le texte, qui est environ deux fois plus grand dans h1. Une seule ligne donne donc deux tailles.

| | x | y | taille |
| --- | --- | --- | --- |
| h2 | 218 à 233,94 | 192 à 206,47 | 15,94 × 14,47px |
| h1 | 218 à 250,09 | 216,47 à 245,63 | 32,09 × 29,16px |

Avec une marge gauche de 38px dans une boîte de 40px, elles commencent 2px avant le bord droit de la tige, et en dépassent.

En hauteur, la ligne de l'espace insécable fait 55px. h2 commence à 82 + 55 + 55 = 192. Entre les deux dents, les marges de 55px et de -45px s'additionnent : il reste 10px.

### 6. -45 fixe aussi le bout de la tige

La page n'a pas de doctype, elle est donc en mode quirks : les nombres sans unité sont en pixels, et body remplit la hauteur de la fenêtre, moins ses marges.

La marge du bas de h1 fusionne avec celle de body : 82 − 45 = 37px. La tige va donc de 82 à 300 − 37 = 263. Elle fait 181px de haut. Avec `-40` à la place de `-45`, je mesure un bas à 258.

Sur la cible, je mesure :

| | position | taille |
| --- | --- | --- |
| tête | centre (200 ; 86) | rayon de 56px |
| trou | centre (200 ; 86) | rayon de 20px |
| tige | x de 180 à 220, jusqu'à y = 263 | 40px de large |
| petite dent | x de 220 à 234, y de 192 à 206 | 14 × 14px |
| grande dent | x de 220 à 250, y de 216 à 246 | 30 × 30px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `7ch` fait deux choses : l'anneau sur html, et du gris uni sur les trois autres boîtes. Avec `56px` (158 caractères), il ne reste que la tête, et 6 024 pixels changent.
- `1q` donne le cercle et ferme le dégradé. Avec `circle` et `#E35158 0` à la place, la même image prend 163 caractères. Sans taille et avec `#E35158 0` (156 caractères), la tête est une ellipse, et 4 354 pixels changent.
- Le `0` du gris rend net le bord du trou. Sans lui (155 caractères), le rouge passe peu à peu au gris, et 15 773 pixels changent.
- `fixed` garde les quatre fonds ensemble. Sans lui (151 caractères), chaque boîte a son propre centre, le trou couvre les dents, et 2 442 pixels changent.
- Le fond doit se répéter. Avec `no-repeat` (167 caractères), tout ce qui est sous y = 236 devient blanc, et 26 264 pixels changent.
- Un seul `padding` fait les deux dents. Avec un `padding` en pixels pour chacune, `7 8` pour h2 et `15 16` pour h1, la même image prend 168 caractères.
- `+*` vise à la fois body et h1. Avec `body` à la place (159 caractères), h1 reprend sa taille par défaut, 2 × 48,32 = 96,64px. La grande dent est trop petite, et 520 pixels changent.
- Les règles sont imbriquées. Avec `*{`, `*+*{` et `*+* *{` écrits côte à côte, la même image prend 162 caractères.
- La taille par défaut de h2 est utile. Avec `<p><p>` (155 caractères), la petite dent ne fait que 10,6 × 9,7px, la grande remonte, et 376 pixels changent. Avec les deux titres inversés (157 caractères aussi), la première dent est trop grande, et 435 pixels changent.
- L'espace insécable tient la ligne. Avec un espace normal (157 caractères aussi), body n'a pas de texte, les dents remontent de 110px, et 1 362 pixels changent. Une lettre fait la même ligne, mais elle se voit : avec un `a`, 312 pixels changent.
- Sans le `-45` (154 caractères), la grande dent et le bout de la tige sont trop bas, et 2 920 pixels changent.
- `font` est plus court que `font-size`, même avec le nom inventé `a`. Avec `font-size:302%`, la même image prend 161 caractères.
- `68q` a un caractère de moins que `64px`. Avec `64px`, 264 pixels changent, seulement sur les bords des cercles.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 168 caractères : il faut alors un espace avant `-45px`.
- Un point ou un signe moins suffit à commencer un nouveau nombre. Avec un espace dans `.2ch .11em`, la même image prend 158 caractères, et c'est pareil pour `38 -45`.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 168 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 346 pixels diffèrent de la cible. Ils sont tous sur les bords de la tête et du trou, à moins de 1px. Le centre est 0,25px plus haut que sur la cible. Les bords rectilignes de la tige et des dents sont identiques.

Le résultat dépend de la police par défaut, à cause de `ch` et de la hauteur de la ligne. Mon Chrome utilise Times. Avec Arial pour tout le texte, la tête s'agrandit de 6px de chaque côté, les dents bougent, et 2 588 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 64 824 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, la tige s'arrête au bas de la grande dent, et 680 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

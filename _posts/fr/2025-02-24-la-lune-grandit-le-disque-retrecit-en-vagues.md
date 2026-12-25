---
title: "La lune grandit, le disque rétrécit en vagues : une mer de nuit en 109 caractères"
ref: 2025-02-24
permalink: /fr/2025/02/24/la-lune-grandit-le-disque-retrecit-en-vagues/
description: "Comment un seul dégradé, coupé en deux morceaux par border-image et montré à deux échelles, dessine la lune et les vagues de la cible CSS Battle du 24 février 2025."
target: /assets/targets/2025-02-24.png
target_url: https://cssbattle.dev/play/QS8Ke3TYFIpQ0pI1qzqF
colors: ["#d9d9d9", "#343d42", "#328fc1"]
player: selenit
chars: 109
score: 741.54
match: 100
code: |
  <style>&{border-image:radial-gradient(9q at 50%26%,#4443 382%,#343D42 0 176q,#328FC1)50%96 32%/77%0%23%repeat
---

La cible du 24 février montre une lune gris clair dans un ciel gris foncé. En bas, il y a une mer bleue. Le ciel y descend en trois arcs ronds, avec deux pointes entre eux. Ilya Streltsyn dessine tout avec un seul dégradé : une petite lune dans un grand disque sombre. `border-image` coupe cette image en deux morceaux. Celui du haut est agrandi, et donne la lune. Celui du bas est rétréci et répété, et le bas du disque fait les trois arcs.

Les **Couleurs pédagogiques** montrent de quel morceau vient chaque partie du ciel, et la **Vue large** montre où tomberaient les copies de la lune.

{% include animations/2025-02-24.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                          /* html */
  border-image:
    radial-gradient(
      9q at 50% 26%,         /* rayon 8,5px, centre (200 ; 78) */
      #4443 382%,            /* la lune, jusqu'à 32,5px */
      #343D42 0 176q,        /* le ciel, jusqu'à 166,3px */
      #328FC1                /* la mer, ensuite */
    )
    50% 96 32% /             /* découpe : haut 150px, côtés 96px, bas 96px */
    77% 0% 23%               /* épaisseurs : haut 231px, côtés 0, bas 69px */
    repeat                   /* garde les proportions, et répète */
```

## Comment ça marche

### 1. Une image sur html

Il n'y a qu'une balise `<style>`, et une seule déclaration. En dehors de toute autre règle, `&` vise html.

html n'a aucune bordure. Son image de bordure est peinte quand même, car le code lui donne ses propres épaisseurs, après le `/`. La page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur du canevas. L'image a la taille de html : 400 × 300px.

### 2. Une lune dans un grand disque

Le dégradé part d'un cercle de rayon `9q`. Un `q` est un quart de millimètre, cela fait donc 8,5px. Le centre est à 50 % de la largeur et 26 % de la hauteur : (200 ; 78).

- `#4443` va jusqu'à `382%` du rayon : 3,82 × 8,5 = 32,5px. C'est la lune.
- `#343D42 0 176q` commence à 0. Une couleur ne peut pas commencer avant la fin de la précédente, elle commence donc à 32,5px, avec un bord net. Elle s'arrête à 176q, soit 166,3px.
- `#328FC1` n'a pas de position. Elle commence donc aussi à 166,3px, et remplit le reste.

`#4443` est un gris foncé à 20 % d'opacité. Rien d'autre n'est peint dessous, il n'y a que le blanc de la page. 0,2 × 68 + 0,8 × 255 = 217,6 : la lune est gris clair. La cible a 217, soit `#d9d9d9`.

### 3. Il reste deux morceaux

`50%96 32%` coupe l'image à 150px du haut, à 96px des côtés et à 96px du bas. Cela fait neuf morceaux.

`77%0%23%` donne les épaisseurs de la bordure : 231px en haut, 0 sur les côtés, 69px en bas. Avec 0 sur les côtés, les quatre coins n'ont aucune largeur. Et 231 + 69 = 300px : il ne reste aucune hauteur pour les deux côtés et le centre.

Il reste deux morceaux sur neuf, larges tous les deux de 208px : le bord du haut et le bord du bas.

| | dans l'image | sur le canevas | échelle |
| --- | --- | --- | --- |
| bord du haut | 208 × 150px | 320,3 × 231px | 1,54 |
| bord du bas | 208 × 96px | 149,5 × 69px | 0,72 |

La bande de l'image qui va de y = 150 à y = 204 ne sert pas du tout.

### 4. Le morceau du haut : la lune

Le morceau du haut fait 150px de haut, et il doit remplir 231px : 1,54 fois plus. Avec `repeat`, la largeur suit la même échelle, la lune reste donc ronde. Son rayon passe de 32,5 à 50px, et son centre de y = 78 à y = 120.

Le morceau fait maintenant 320,3px de large. Il est centré, puis répété pour remplir les 400px. Il manque environ 40px de chaque côté, et les copies n'y apportent que du ciel sombre. Leurs lunes tomberaient à x = -120 et x = 520, hors du canevas. Les raccords, à x = 39,8 et x = 360,2, ne se voient pas : la couleur est la même des deux côtés.

### 5. Le morceau du bas : les vagues

Le morceau du bas commence à y = 204 dans l'image. La lune s'arrête à y = 110,5, elle n'est donc pas dans ce morceau. On y trouve le bas du grand disque, sur du bleu.

Cette fois, l'échelle est de 69 ÷ 96 = 0,72. Le rayon du disque passe de 166,3 à 119,5px. Le morceau fait 149,5px de large : une copie au centre, et une de chaque côté, coupée par le bord du canevas. Cela fait trois arcs, centrés à x = 50,5, x = 200 et x = 349,5.

Le morceau est plus étroit que le disque, l'arc est donc coupé avant de remonter. Deux copies se rejoignent en pointe, à y = 233,7. C'est juste sous le morceau du haut, qui s'arrête à y = 231.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| lune | 150 à 250 | 70 à 170 |
| point le plus bas des arcs | 50, 200, 350 | 260 |
| pointes | 125, 275 | 234 |
| arcs, aux bords du canevas | 0, 400 | 249 |

## Notes de golf

Les nombres de pixels ci-dessous comparent chaque variante avec mon rendu du code officiel. « La même image » veut dire 0 pixel.

- `repeat` coûte 6 caractères et garde les proportions. Sans lui (103 caractères), chaque morceau est étiré sur 400px : la lune devient une ellipse, il n'y a plus qu'un arc très large, et 9 328 pixels changent.
- `round` (108 caractères) ajuste la taille pour faire tenir des morceaux entiers. En bas, cela donne trois arcs entiers, la lune est encore une ellipse, et 6 842 pixels changent. `space` (108 caractères) laisse des vides blancs entre les morceaux, et 31 531 pixels changent.
- Le `0%` enlève les côtés et les coins. Sans lui, avec `77%23%` (107 caractères), le haut et le bas font 77 % tous les deux, les côtés reviennent, et 42 743 pixels changent.
- Sans la dernière épaisseur, avec `77%0%` (106 caractères), le bas fait 77 % aussi. Cela ne tient pas, le navigateur réduit donc les deux à 50 %, et 35 745 pixels changent.
- Le bas a besoin de sa propre découpe. Sans elle, avec `50%96` (105 caractères), le morceau du bas fait 150px de haut. Il doit rétrécir davantage pour tenir dans 69px, les arcs sont plus petits, et 6 726 pixels changent.
- `382%` règle la lune avec précision et sans décimale, grâce au petit rayon de `9q`. `34.4q` prend 110 caractères et `32.5px` en prend 111. Avec chacune de ces valeurs, 8 pixels changent, au bord de la lune.
- `#4443` est court, car le blanc de la page fait le reste. Avec `#D9D9D9` (111 caractères), 4 714 pixels changent, d'un seul niveau.
- Le `0` de `#343D42 0 176q` fait le bord de la lune. Sans lui (107 caractères), le gris se fond lentement dans le ciel, et 93 226 pixels changent.
- La dernière couleur se passe de position. Avec `#328FC1 0`, la même image prend 111 caractères.
- `&` prend trois caractères de moins que `html`, qui donne la même image en 112. `*` est aussi court que `&` (109 caractères), mais body reçoit l'image aussi, par-dessus l'autre. La lune devient plus foncée, et 9 254 pixels changent.
- Il ne faut pas d'espace après un `%` ni après une `)`. Avec les six espaces que j'ai remis à ces endroits, la même image prend 115 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 118 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 5 152 pixels diffèrent de la cible. 4 602 d'entre eux diffèrent d'un seul niveau, dans la lune ou sur son bord : mon Chrome la peint avec un mélange de 217 et de 218. Les 550 autres sont sur les bords de la lune et des arcs, à moins de 1px de la courbe.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut, et 117 700 pixels changent. Ajouter `;height:100%` redonne la même image. Le juge de CSS Battle donne 100 % au code officiel.

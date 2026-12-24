---
title: "Des cercles rangés plus bas que le canevas : un M bleu en 117 caractères"
ref: 2026-02-23
permalink: /fr/2026/02/23/des-cercles-ranges-plus-bas-que-le-canevas/
description: "Comment un seul dégradé répété, posé à la fois sur html et sur body, dessine un M bleu aux pieds creusés : la cible CSS Battle du 23 février 2026."
target: /assets/targets/2026-02-23.png
target_url: https://cssbattle.dev/play/aRotJJFSZF9yoX4o8pZ8
colors: ["#5370d9", "#b6ebe7"]
player: selenit
chars: 117
score: 731.15
match: 100
code: |
  <style>*{margin:25 10;background:45vw 33in/100%424%radial-gradient(1q,#5370D9 32q,#0000 0 25vw,#5370D9 0 50vw,#B6EBE7
---

La cible du 23 février montre un M bleu sur du turquoise pâle. Il est fait de deux quarts d'anneau qui se rejoignent au milieu, avec un petit quart de disque bleu dans chaque coin du bas. Ilya Streltsyn le dessine avec une seule règle et un seul fond, posé à la fois sur html et sur body. Sur body, les cercles tombent pile sur les coins du bas. Sur html, les mêmes cercles tombent plus bas que le canevas, et il ne reste que le turquoise uni.

La **Vue large** montre les cercles de html, plus bas que le canevas. Avec les **Couleurs pédagogiques**, html et body ont chacun leurs couleurs.

{% include animations/2026-02-23.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html et body */
  margin: 25 10;                   /* compte deux fois pour body */
  background:
    45vw 33in                      /* 180px à droite, 3168px en bas */
    / 100% 424%                    /* large comme la boîte, 4,24 fois plus haut */
    radial-gradient(1q,            /* un cercle, au rayon minuscule */
      #5370D9 32q,                 /* disque bleu : 30,2px */
      #0000 0 25vw,                /* transparent, jusqu'à 100px */
      #5370D9 0 50vw,              /* anneau bleu, jusqu'à 200px */
      #B6EBE7                      /* turquoise partout ailleurs */
```

## Comment ça marche

### 1. Deux boîtes, l'une dans l'autre

`*` vise aussi head et style, mais ils ne sont pas affichés. Il reste html et body.

Les pages de CSS Battle n'ont pas de doctype. Elles sont donc en mode quirks : une marge sans unité est en px, et html et body remplissent la hauteur de la page. Le canevas fait 400 × 300px.

- html fait 400 - 2 × 10 = 380px de large et 300 - 2 × 25 = 250px de haut.
- body fait 380 - 2 × 10 = 360px de large et 250 - 2 × 25 = 200px de haut. Il va de (20 ; 50) à (380 ; 250), exactement le cadre autour des formes bleues.

### 2. Un disque, un trou, un anneau

`1q` comme taille fait du dégradé un cercle. `32q` vaut 30,2px, `25vw` vaut 100px et `50vw` vaut 200px. En partant du centre, il y a un disque bleu jusqu'à 30,2px, rien jusqu'à 100px, puis un anneau bleu jusqu'à 200px.

Les arrêts vont bien plus loin que le rayon de 1q, qui vaut 0,945px, et c'est permis. Un arrêt à `0` ne peut pas revenir avant le précédent : il commence donc juste là, avec un bord net.

La dernière couleur n'a pas de position. Elle reçoit 100 %, la fin du rayon : 0,945px. C'est aussi avant l'arrêt précédent, donc elle est repoussée à 200px. Le turquoise y commence d'un coup, sans fondu. `#B6EBE7 0` donne la même image.

### 3. Sur body, deux centres sur les coins du bas

La tuile est large comme la boîte et haute de 4,24 fois sa hauteur : 360 × 848px sur body. Le centre des cercles est au milieu de la tuile, à 180px de sa gauche et à 424px de son haut.

- En largeur, `45vw` décale la tuile de 180px, la moitié de sa largeur. Un centre tombe sur le bord de droite de body, et le suivant sur celui de gauche.
- En hauteur, le centre est à 3168 + 424 = 3592px. La tuile se répète tous les 848px, donc il y a aussi un centre à 3592 - 4 × 848 = 200px, le bord du bas de body.

Les centres sont en (20 ; 250) et (380 ; 250), et body ne garde qu'un quart de chaque cercle. Les centres suivants, vers le haut et vers le bas, sont à 848px de là : ils ne se voient pas.

Une tuile s'arrête et la suivante commence en x = 200. Les cercles ont un rayon de 200px, et cette ligne n'est qu'à 180px de chaque centre. La tuile les coupe donc là, et les deux anneaux se rejoignent en pointe, en y = 163. La moitié gauche est le miroir de la moitié droite.

### 4. Sur html, rien que du turquoise

Le fond de html couvre tout le canevas, marges comprises, mais ses tuiles sont placées à partir de la boîte de html. Cette boîte est plus haute, donc les tuiles aussi : 250 × 4,24 = 1060px.

Le centre est à 3168 + 530 = 3698px, et 3698 - 3 × 1060 = 518px. La boîte commence en y = 25, ce qui donne y = 543. Le haut du cercle est en 543 - 200 = 343, soit 43px plus bas que le canevas. Une tuile plus haut, le centre est en y = -517, et ce cercle finit en y = -317.

Sur le canevas, il ne reste que la dernière couleur du dégradé.

### 5. html à travers body

body peint son fond par-dessus celui de html. Dans le trou entre 30,2px et 100px, body est transparent, et on voit le turquoise de html. On le voit aussi dans les marges autour de body.

Au-dessus de la pointe du M, le turquoise vient de body lui-même.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Avec `45vw 0/100%200%`, les cercles de body sont à la même place, et le code ne fait que 114 caractères. Mais les tuiles de html font alors 500px de haut, avec des centres en y = 275. Les cercles de html sont sur le canevas, et 41 264 pixels changent. Les 3 caractères de plus de `33in` et `424%` les poussent dehors.
- `33in` est une façon courte d'écrire une longue distance. Avec `3168px`, la même image demande 119 caractères.
- `424%` doit être précis, car la tuile se répète plusieurs fois avant d'arriver à body. Avec `423%`, les cercles de body sont 7px trop bas, et 4 340 pixels changent. Avec `425%`, ils sont 7px trop haut, et 3 846 pixels changent.
- `45vw` ne peut pas être un pourcentage. La tuile est aussi large que la boîte, donc un pourcentage n'a rien à répartir. Avec `50%33in` (115 caractères), un seul cercle se place au milieu, et 43 888 pixels changent.
- `1q` sert à obtenir un cercle, et à garder le dernier arrêt net. Sans lui (114 caractères), le dégradé est une ellipse géante, et 73 553 pixels changent. Avec `circle` (121 caractères), la dernière couleur devient un long fondu, et 69 741 pixels changent.
- `#0000` a 2 caractères de moins que `#B6EBE7`. Avec le turquoise à cet endroit, la même image demande 119 caractères.
- La dernière couleur ne peut pas être `#0000` elle aussi (115 caractères). html n'aurait plus de couleur, et 73 792 pixels deviennent blancs.
- `0` comme première position évite de réécrire la précédente. Avec `#0000 32q 25vw`, on passe à 119 caractères.
- `vw` fait gagner un caractère sur `px` ici. Avec `180px`, `100px` ou `200px` à la place de `45vw`, `25vw` ou `50vw`, la même image demande 118 caractères à chaque fois.
- Les marges n'ont pas besoin d'unité, grâce au mode quirks. Avec `25px 10px`, on passe à 121 caractères.
- Un `%` termine une valeur, donc `100%424%radial-gradient` n'a pas besoin d'espaces. Avec `100% 424% radial-gradient`, on passe à 119 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>`, la même image demande 127 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), les formes sont aux bons endroits, mais 386 pixels diffèrent de la cible de plus de 8 sur un canal. Ils sont tous le long du bord des cercles. 192 d'entre eux diffèrent de plus de 60.

Mon rendu n'a que deux couleurs, le bleu et le turquoise, sans teinte intermédiaire sur les courbes. La cible a 42 couleurs, car ses courbes sont lissées. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

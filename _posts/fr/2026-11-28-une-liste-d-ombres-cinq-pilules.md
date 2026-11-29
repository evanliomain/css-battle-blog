---
title: "Une liste d'ombres, deux boîtes : cinq pilules en 134 caractères"
lang: fr
ref: 2026-11-28
permalink: /fr/2026/11/28/une-liste-d-ombres-cinq-pilules/
description: "Comment une seule liste de box-shadow, partagée par html et un body zoomé trois fois, dessine la cible CSS Battle du 28 novembre 2026 : quatre pilules debout autour d'une pilule couchée, sur fond bleu."
target: /assets/targets/2026-11-28.png
target_url: https://cssbattle.dev/play/6Ot7LXO7WLrMkdiaDPWx
colors: ["#323b", "#479abf"]
player: benjamintordjman
chars: 134
score: 711.53
match: 100
code: |
  <style>*{border-radius:1in;color:#323b;box-shadow:0 60px,0-63q,63q 0,-63q 0;background:#479abf;margin:125 190;*{zoom:3;margin:-55-5 65
---

La cible du 28 novembre est bleue, avec cinq pilules gris ardoise : quatre debout autour du centre, et une couchée au milieu. Benjamin Tordjman dessine les cinq avec une seule liste d'ombres. `html` est une boîte de 20 × 50 jamais peinte, et ses quatre ombres sont les pilules debout. Le `body` reçoit la même liste, mais sous `zoom:3` : il se trouve hors du canevas, et une seule de ses ombres y retombe, au centre.

Passez en **Vue large** pour voir le `body` et ses trois autres ombres au-dessus du canevas.

{% include animations/2026-11-28.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html et body */
  border-radius: 1in;              /* 96px : réduit en pilule */
  color: #323b;                    /* la couleur des ombres */
  box-shadow:
    0 60px,                        /* 60 plus bas (body : 180) */
    0 -63Q,                        /* 59,53 plus haut (body : 178,58) */
    63Q 0,                         /* à droite */
    -63Q 0;                        /* à gauche */
  background: #479abf;             /* passe au canevas */
  margin: 125 190;                 /* html : une boîte de 20 × 50 */
  * {                              /* dans html : le body */
    zoom: 3;                       /* toutes les longueurs × 3 */
    margin: -55 -5 65;             /* -165 -15 195 */
  }
}
```

## Comment ça marche

### 1. html : une boîte de 20 × 50

La page n'a pas de doctype, elle est donc en mode quirks, où `125` vaut 125px. `margin:125 190` laisse 400 − 2 × 190 = 20 de large. Le mode quirks étire `html` sur la hauteur du canevas, moins ses marges : 300 − 2 × 125 = 50. J'ai mesuré `html` en (190, 125), 20 × 50.

Le fond de `html`, #479abf, sert à tout le canevas. La boîte elle-même n'est pas repeinte : elle reste invisible, mais ses ombres s'affichent.

### 2. Une pilule

`1in` vaut 96px. Quand les rayons sont trop grands pour une boîte, le navigateur les réduit tous jusqu'à ce qu'ils tiennent : sur une boîte de 20 × 50, chaque coin garde 10. La boîte est une pilule, et ses ombres aussi, puisqu'elles prennent sa forme.

Une ombre sans couleur prend `color`. `#323b` est la forme à quatre chiffres de `#332233bb`.

### 3. Quatre ombres : les pilules debout

`0 60px` descend une copie de 60px : de 185 à 235. `63q` vaut 59,53px, car 1Q est un quart de millimètre, 0,945px. Les trois autres copies tombent 59,53px plus haut (de 65,47 à 115,47), à gauche (de 130,47 à 150,47) et à droite (de 249,53 à 269,53). Ce sont les quatre pilules debout.

### 4. body : le * imbriqué

Le `*{…}` placé dans la règle vise les éléments qui sont dans un autre élément. Ici, c'est seulement le `body`. Le `body` reçoit aussi tout ce que donne le `*` extérieur : le rayon, la couleur, la liste d'ombres et le fond. La règle imbriquée remplace seulement sa marge, et ajoute `zoom:3`.

`zoom:3` multiplie les longueurs du `body` par 3. Ses marges valent −165 en haut, −15 sur les côtés et 195 en bas. Sa largeur est de 20 + 2 × 15 = 50. Le mode quirks étire aussi le `body` sur la hauteur de son parent moins ses marges : 50 − (195 − 165) = 20. J'ai mesuré le `body` en (175, −40), 50 × 20 : au-dessus du canevas.

Son rayon est zoomé lui aussi (288px), puis de nouveau réduit à 10 : le `body` est une pilule couchée. Son propre fond a la couleur du canevas, et de toute façon il est hors du canevas.

### 5. Les mêmes ombres, ×3

La liste d'ombres du `body` est le même texte, mais `zoom:3` multiplie les décalages. `0 60px` devient 0 180 : la copie passe de y = −40 à y = 140, en (175, 140). C'est la pilule couchée du centre. Quand j'ai retiré les ombres de `html`, c'était la seule forme restée sur le canevas.

`63q` devient 178,58. Les trois autres copies partent à y = −218,58, et à x = −3,58 et x = 353,58, toujours entre y = −40 et −20. J'ai descendu la page pour les voir : elles sont là où les calculs le disent, et les trois restent hors du canevas.

### 6. La couleur

`#332233` à une opacité de bb (187/255, 73 %), sur #479abf, donne #384258. La cible est #394257 : une unité d'écart sur deux canaux.

## Notes de golf

- Une liste d'ombres pour deux boîtes. Le `*` imbriqué vise le `body` seul, et `zoom:3` change les mêmes décalages en 180 et 178,58 : une copie tombe au centre, trois quittent le canevas. Pas de `box-shadow` à remettre à zéro.
- `0 60px` fait deux choses : la pilule du bas de `html` et, ×3, la pilule couchée du `body`. Il doit être exact, car 180 place la pilule du centre.
- Les trois autres décalages sont en `63q`, un caractère de moins que `60px`. Ils valent 59,53px, donc leurs bords tombent à 0,47px de la grille des pixels. Mon rendu local montre ces bords adoucis, et le site donne quand même 100 %.
- Le `body` n'a besoin ni de `width` ni de `height` : −15 de chaque côté donne la largeur, et le mode quirks donne la hauteur à partir des marges du haut et du bas.
- La boîte de `html` n'est jamais peinte : son fond part au canevas, elle n'a donc pas besoin d'une couleur à elle.
- `0-63q`, `-55-5` et `125 190` demandent peu d'espaces, `#323b` est une couleur à quatre chiffres, et la règle n'est pas fermée.

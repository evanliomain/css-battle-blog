---
title: "Deux boîtes remplissent la rangée au pixel près : une croix rouge et quatre barres en 128 caractères"
ref: 2025-05-21
permalink: /fr/2025/05/21/deux-boites-remplissent-la-rangee/
description: "Comment un seul outline partagé par six boîtes, et quatre flottants rangés deux par deux, dessinent la croix rouge et les quatre barres de la cible CSS Battle du 21 mai 2025."
target: /assets/targets/2025-05-21.png
target_url: https://cssbattle.dev/play/DBzBme8qh4CaDBy9PrBC
colors: ["#eddf5a", "#c53025"]
player: levito
chars: 128
score: 718.1
match: 100
code: |
  <p><p><p><p><style>*{margin:25-32;outline:53q solid#EDDF5A;background:#C53025;p{float:left;zoom:.8;margin:-130 75 280;padding:90
---

La cible du 21 mai montre une croix rouge sur un fond jaune. Sa barre horizontale prend toute la largeur, sa barre verticale est plus courte. Quatre barres rouges, au-dessus et en dessous, partent des bords gauche et droit. Veit Lehmann donne le même fond rouge et le même outline jaune à html, à body et à quatre p vides. Les p sont rangés deux par deux, et body est juste assez large pour ça. La croix est l'espace que leurs outlines laissent.

Les **Couleurs pédagogiques** permettent de distinguer les outlines, et la **Vue large** montre jusqu'où les boîtes dépassent du canevas.

{% include animations/2025-05-21.html lang=page.lang %}

## Le code, aéré

```css
<p><p><p><p>                    /* quatre boîtes vides, côte à côte dans body */
<style>
* {                             /* html, body et les quatre p */
  margin: 25 -32;               /* html et body : plus larges que le canevas */
  outline: 53q solid#EDDF5A;    /* tout le jaune, 50px */
  background: #C53025;          /* tout le rouge */
  p {
    float: left;                /* deux par rangée */
    zoom: .8;                   /* l'outline de p passe à 40px */
    margin: -130 75 280;        /* après zoom : -104px, 60px, 224px */
    padding: 90                 /* un carré de 180px, après zoom : 144px */
```

## Comment ça marche

### 1. Six boîtes, une règle

Chaque `<p>` ferme le précédent, les quatre p sont donc côte à côte dans body. La balise `<style>` se retrouve dans le dernier, et elle n'est pas affichée. Cela fait six boîtes visibles : html, body et quatre p.

`*` leur donne à toutes un fond rouge et un outline jaune. Un outline est dessiné autour de la boîte et ne prend pas de place : il ne déplace rien. `53q` fait 50,08px, et Chrome le dessine sur 50px d'épaisseur.

| | x | y | taille | outline |
| --- | --- | --- | --- | --- |
| html | -32 à 432 | 25 à 578 | 464 × 553px | 50px |
| body | -64 à 464 | 50 à 250 | 528 × 200px | 50px |
| p, première rangée | -4 à 140, 260 à 404 | -54 à 90 | 144 × 144px | 40px |
| p, seconde rangée | -4 à 140, 260 à 404 | 210 à 354 | 144 × 144px | 40px |

### 2. body, une bande rouge entre deux jaunes

Le fond rouge de html va à tout le canevas.

html et body ont tous les deux des marges de 25px en haut et en bas, et de -32px sur les côtés. Elles s'ajoutent. body fait 400 + 4 × 32 = 528px de large. La page n'a pas de doctype, elle est donc en mode quirks, et body remplit la hauteur qui reste : 300 − 4 × 25 = 200px, de y = 50 à y = 250.

L'outline de body fait 50px d'épaisseur, il remplit donc les 50px du dessus et les 50px du dessous. L'outline de html se voit aussi, sur les 25px du haut du canevas, dans le même jaune.

### 3. Un p, réduit par le zoom

p est vide. Un padding de 90px de chaque côté en fait un carré de 180px. `zoom:.8` réduit tout : la boîte fait 0,8 × 180 = 144px de large, l'outline fait 40px d'épaisseur, et les marges de côté passent de 75 à 60px.

L'outline de p vient de la même déclaration que les autres. Seul le zoom le rend plus fin.

### 4. Deux par rangée, au pixel près

En largeur, un p prend 60 + 144 + 60 = 264px. Deux p prennent 528px, exactement la largeur de body. Le troisième ne tient plus, il passe donc à la rangée suivante.

En hauteur, les marges font -104px en haut et 224px en bas. L'écart d'une rangée à l'autre est de -104 + 144 + 224 = 264px, comme en largeur.

La première rangée commence à 50 − 104 = -54, et la seconde à -54 + 264 = 210.

### 5. L'outline de body coupe les p

Les p dépassent de body de 104px, en haut et en bas. Mais l'outline de body est peint après eux. Je l'ai vérifié avec une couleur différente pour chaque boîte : de y = 0 à y = 50, et de y = 250 à y = 300, aucun p ne se voit.

Les p se voient donc de y = 50 à y = 90, et de y = 210 à y = 250. Ce sont les quatre barres, de 40px de haut.

### 6. La croix est un espace vide

Entre deux p de la même rangée, il y a 264 − 144 = 120px. Les deux outlines en prennent 40 chacun, et il reste 40px de rouge au milieu. L'écart est le même en hauteur, il reste donc aussi 40px entre les rangées.

Le rouge de body se voit dans ces deux espaces. L'outline de body arrête celui qui est vertical à y = 50 et y = 250.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| barre horizontale | 0 à 400 | 130 à 170 | 400 × 40px |
| barre verticale | 180 à 220 | 50 à 250 | 40 × 200px |
| barres du haut | 0 à 140, 260 à 400 | 50 à 90 | 140 × 40px chacune |
| barres du bas | 0 à 140, 260 à 400 | 210 à 250 | 140 × 40px chacune |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'outline est écrit une seule fois, pour toutes les boîtes. Avec une règle à part, `body,p{outline:…}`, la même image prend 135 caractères.
- `zoom:.8` règle l'épaisseur de l'outline des p sans seconde valeur. Sans le zoom, avec `outline-width:5ch;margin:-104 60 224;padding:72` sur p, la même image prend 138 caractères.
- Sans le zoom et sans rien à la place (120 caractères), chaque p prend 330px en largeur. Il n'en tient qu'un par rangée, et 39 070 pixels changent.
- Le -32 de `*` et le 75 de p vont ensemble. Avec 76 (128 caractères aussi), un p prend 265,6px, il n'y en a plus qu'un par rangée, et 17 840 pixels changent. Avec -31 (128 caractères aussi), body ne fait que 526px de large, il n'y a encore qu'un p par rangée, et 18 080 pixels changent.
- Avec -33 (128 caractères aussi), deux p tiennent toujours, mais ils sont 2px plus à gauche. 960 pixels changent.
- Sans `float:left` (117 caractères), chaque p prend une rangée entière, et 39 600 pixels changent.
- Le 280 est la marge du bas. Sans lui (124 caractères), la marge du bas vaut aussi -130, les quatre p tombent au même endroit, et 26 400 pixels changent.
- `padding:90` donne la largeur et la hauteur d'un coup. Avec `height:180;width:180`, la même image prend 138 caractères.
- `53q` prend un caractère de moins que `50px`. Avec `50px`, la même image prend 129 caractères.
- Les p ne sont pas fermés. Avec `</p>` après les trois premiers, la même image prend 140 caractères.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 141 caractères.
- Pas d'espace avant le signe moins de `25-32`, ni avant le `#` de l'outline. Chaque espace ajouterait un caractère pour la même image.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 138 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code officiel donne exactement la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 63 360 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur et fait 0px de haut, et 29 200 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

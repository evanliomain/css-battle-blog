---
title: "Une ellipse, écrasée quatre fois : deux pilules et quatre disques en 125 caractères"
ref: 2026-03-07
permalink: /fr/2026/03/07/une-ellipse-ecrasee-quatre-fois/
description: "Comment un border-image change une ellipse large en quatre disques ronds, et comment deux bordures de body les relient : la cible CSS Battle du 7 mars 2026."
target: /assets/targets/2026-03-07.png
target_url: https://cssbattle.dev/play/Z6huvrkg1R64KHFPkdfV
colors: ["#ffffff", "#222222", "#f3ac3c"]
player: selenit
chars: 125
score: 721.52
match: 100
code: |
  <style>&{*{margin:60 99;border-block:solid 64q#fff}border-image:250 400/50%radial-gradient(9%10%,#fff 64q,#222 0 106q,#F3AC3C
---

La cible du 7 mars montre deux pilules blanches sur de l'orange, l'une au-dessus de l'autre. Un disque foncé se cache derrière chaque bout de chaque pilule. Ilya Streltsyn dessine une seule ellipse dans un dégradé. Un `border-image` en découpe quatre grands morceaux, et écrase chacun dans un quart du canevas : les ellipses deviennent des cercles. Les deux bordures de body relient ensuite les disques blancs pour en faire des pilules.

Les **Couleurs pédagogiques** distinguent les quatre morceaux et les deux bordures.

{% include animations/2026-03-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                              /* html */
  * {                            /* tout ce qu'il contient : seul body se voit */
    margin: 60 99;               /* une boîte de 202 × 180px */
    border-block:
      solid 64q #fff             /* une barre blanche en haut, une en bas */
  }
  border-image:
    250 400 /                    /* tranches : 250px en haut et en bas, 400px à gauche et à droite */
    50%                          /* chaque coin remplit un quart de html */
    radial-gradient(
      9% 10%,                    /* une ellipse : rayons de 36 × 30px */
      #fff 64q,                  /* blanc jusqu'à 60,5px */
      #222 0 106q,               /* foncé jusqu'à 100,2px */
      #F3AC3C                    /* puis orange, avec un bord net */
```

## Comment ça marche

Quand je dis qu'un pixel change, un de ses canaux bouge de plus de 8 niveaux sur 255, par rapport à mon rendu du code officiel.

### 1. Deux boîtes

Au premier niveau, `&` est la racine, html. Le `*` placé dedans vise tout ce que html contient : head, style et body. head et style ne sont pas affichés, donc seul body se voit.

Les pages de CSS Battle n'ont pas de doctype : elles sont en mode quirks. Dans ce mode, html et body remplissent la hauteur de la page, et les marges marchent sans unité.

- html fait 400 × 300px, tout le canevas.
- body fait 400 − 2 × 99 = 202px de large, et 300 − 2 × 60 = 180px de haut. Il commence en (99 ; 60).

### 2. Une image avec une ellipse

html n'a pas de bordure, mais son `border-image` est quand même peint, car le code lui donne sa propre largeur. Le dégradé fait une image aussi grande que html : 400 × 300px.

`9%10%` donne les deux rayons de la forme : 9 % de 400 = 36px en largeur, et 10 % de 300 = 30px en hauteur. C'est une ellipse, 6 de large pour 5 de haut.

Les longueurs des couleurs se mesurent à l'horizontale, du centre vers la droite. À la verticale, elles sont multipliées par 30/36 :

| | En largeur | En hauteur |
| --- | --- | --- |
| Blanc, `64q` | 60,5px | 50,4px |
| Foncé, `106q` | 100,2px | 83,5px |

L'orange n'a pas de position : il devrait arriver au bout de la forme, à 36px. Mais une couleur ne peut pas passer avant la précédente. Il est repoussé à `106q`, et le bord est net. Le `0` de la couleur foncée marche de la même façon : il est repoussé à `64q`.

### 3. Des tranches plus grandes que la moitié

`250 400` découpe l'image à 250px du haut, à 250px du bas, à 400px de la gauche et à 400px de la droite. C'est bien plus que d'habitude : les tranches se chevauchent.

- Les deux coins du haut prennent toute la largeur, et l'image de y = 0 à y = 250.
- Les deux coins du bas prennent toute la largeur, et l'image de y = 50 à y = 300.

L'ellipse foncée va de y = 66,5 à y = 233,5. Chacun des quatre coins contient donc les deux ellipses, entières.

### 4. Écrasées en cercles

`50%` fixe la taille des coins : la moitié de la largeur et la moitié de la hauteur de html, soit 200 × 150px. Chaque morceau passe de 400 × 250px à 200 × 150px. C'est × 0,5 en largeur, et × 0,6 en hauteur.

| | En largeur | En hauteur |
| --- | --- | --- |
| Blanc | 60,5 × 0,5 = 30,2px | 50,4 × 0,6 = 30,2px |
| Foncé | 100,2 × 0,5 = 50,1px | 83,5 × 0,6 = 50,1px |

Les deux rayons sont maintenant égaux : ce sont de vrais cercles. L'ellipse faisait 6 de large pour 5 de haut, et la réduction fait 5 en largeur pour 6 en hauteur. Les deux s'annulent.

### 5. Quatre centres

Le centre de l'image est en (200 ; 150).

- En largeur, il arrive à 200 × 0,5 = 100 dans chaque coin. Les disques sont donc à x = 100 à gauche, et à x = 300 à droite.
- Dans les coins du haut, il arrive à 150 × 0,6 = 90.
- Les coins du bas commencent 50px plus bas dans l'image. Le centre est à 100 dans le morceau, et il arrive à 150 + 100 × 0,6 = 210.

Les quatre coins remplissent le canevas. Les bords et le milieu du `border-image` n'ont aucune place : rien n'est peint deux fois.

### 6. Deux barres par-dessus

`border-block` ne règle que les bordures du haut et du bas. `64q` vaut 60,5px, et mon Chrome arrondit cette bordure à 60px. Les barres vont de y = 60 à y = 120, et de y = 180 à y = 240. Entre elles, body a 60px d'espace vide, sans fond : on voit l'orange de html.

Les barres sont peintes après l'image de html : elles cachent donc la partie intérieure des disques foncés. Elles ont la hauteur des disques blancs, et vont de x = 99 à x = 301, un pixel au-delà des deux centres. Les disques blancs deviennent les bouts ronds des pilules. Sans les barres, 18 248 pixels changent.

## Notes de golf

- Un seul dégradé dessine le fond et les quatre disques. Rien n'a besoin de position : les tranches placent tout.
- C'est la tranche qui place les disques. Avec `240 400`, à longueur égale, les disques du haut et du bas se rapprochent, et 3 884 pixels changent. Avec `250` seul (121 caractères), les tranches sont trop étroites, et 27 080 pixels changent. Avec `400` seul (121 caractères), les disques ne sont plus ronds, et 13 636 pixels changent.
- `50%` donne à la fois la moitié de la largeur et la moitié de la hauteur. Avec `150px 200px`, la même image prend 134 caractères.
- C'est la largeur qui fait apparaître l'image de bordure. Sans `/50%` (122 caractères, avec une espace avant `radial`), elle suit la bordure de html, qui fait 0px. Le canevas reste blanc, et 90 248 pixels changent.
- `9%10%` rend les cercles ronds. Avec un vrai cercle dans l'image, `1q` (122 caractères), les disques sont trop hauts, et 7 784 pixels changent.
- Il place aussi la fin de la forme avant `106q`, donc l'orange n'a pas besoin de position. Sans aucune taille (119 caractères), la couleur foncée se fond lentement dans l'orange, et 76 776 pixels changent. Sans taille et avec un `0` après l'orange (121 caractères), le bord redevient net, mais les disques sont trop plats, et 3 464 pixels changent.
- Le `0` avant `106q` garde net le bord du blanc. Sans lui (123 caractères), le blanc se fond dans le foncé, et 13 710 pixels changent. Avec `64q` à la place du `0`, la même image prend 127 caractères.
- `border-block` laisse les côtés ouverts. Avec `border` (119 caractères), deux colonnes blanches relient les deux barres, et 7 200 pixels changent.
- `64q` remplace `60px` pour les barres. Avec `60px`, la même image prend 126 caractères.
- `99` prend un caractère de moins que `100`, et l'image est la même : le pixel en plus tombe sur le disque blanc. Avec `90`, à longueur égale, les coins des barres dépassent des disques blancs, et 24 pixels changent.
- Le dégradé est tout à la fin, donc sa `)` peut disparaître. Avec les tranches après le dégradé, ou avec `border-image` avant `*{`, la même image prend 126 caractères.
- Un `%` ou un `#` suffit à séparer deux valeurs. Avec une espace dans `9% 10%`, dans `50% radial` ou dans `64q #fff`, la même image prend 126 caractères.
- `&` remplace `html`, et `*` remplace `body`. Avec l'un ou l'autre de ces noms, la même image prend 128 caractères.
- Avec `*{` à la place de `&{`, à longueur égale, body reçoit l'image lui aussi, et elle remplace ses bordures blanches : 23 436 pixels changent.
- L'orange a besoin de son `#`. Sans lui (124 caractères), tout le `border-image` est ignoré. Tout est blanc, et 90 248 pixels changent.
- La fin du code ferme tout. Avec `)}</style>`, la même image prend 135 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 748 pixels sont à plus de 8 niveaux de la cible. Ils sont tous sur le bord des disques. Dans mon rendu, le dégradé passe d'une couleur à l'autre sans teinte intermédiaire. La cible a des teintes mélangées à cet endroit. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

---
title: "Deux tirets carrés sous body : deux crochets et quatre barres en 127 caractères"
ref: 2026-01-19
permalink: /fr/2026/01/19/deux-tirets-carres-sous-body/
description: "Comment une bordure en tirets très épaisse et les quatre coins d'une image de bordure dessinent la cible CSS Battle du 19 janvier 2026."
target: /assets/targets/2026-01-19.png
target_url: https://cssbattle.dev/play/bCMIdSPnf1z5Gl8Cuq7z
colors: ["#de9473", "#f9eaf1", "#394257"]
player: pindaros
chars: 127
score: 719.23
match: 100
code: |
  <style>*{background:#DE9473}&{margin:80 10;border:75q dashed#F9EAF1;*{border-image:conic-gradient(#394257)50%/32%25%;margin:-40
---

La cible du 19 janvier montre deux crochets rose pâle, face à face sur un fond saumon. Chacun contient deux barres bleu-gris. Pindaros dessine une bordure en tirets très épaisse sur html, et il n'y a de place que pour deux tirets : deux carrés. body couvre leur partie intérieure avec la couleur du fond, et les carrés deviennent des crochets. Les quatre barres sont les coins d'une image de bordure sur body.

Activez les **Couleurs pédagogiques** pour voir le fond de body, qui a la même couleur que le canevas.

{% include animations/2026-01-19.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  background: #DE9473;
}
& {                              /* html */
  margin: 80 10;
  border: 75q dashed #F9EAF1;    /* deux tirets de 140 × 140px */
  * {                            /* body */
    border-image:
      conic-gradient(#394257)    /* une image d'une seule couleur */
      50%                        /* coupée en quatre coins */
      / 32% 25%;                 /* coins : 25% de large, 32% de haut */
    margin: -40;                 /* 40px de plus de chaque côté */
  }
}
```

## Comment ça marche

### 1. Trois règles, deux éléments

`*` touche html et body. `&`, en dehors de toute autre règle, désigne html. Le `*` imbriqué veut dire « un élément dans html » : il touche body, mais pas html.

Les règles `*` touchent aussi head et style, mais ils ne sont pas affichés.

### 2. Une bordure qui remplit html

Le canevas fait 400 × 300px. Avec des marges de 80px et 10px, la boîte de html va de x = 10 à 390 et de y = 80 à 220 : 380 × 140px.

`75q` vaut 70,87px, et Chrome utilise 70px pour la bordure. Les bordures du haut et du bas prennent 70 + 70 = 140px, toute la hauteur. L'intérieur de html fait 240px de large et 0px de haut : une ligne à y = 150.

### 3. Deux tirets carrés

Dans mon Chrome, un tiret est deux fois plus long que la bordure n'est épaisse, quand il y a assez de place. Avec une bordure de 40px, je mesure des tirets de 80px. Avec 70px, ils font 140px de long.

Le côté du haut fait 380px de large. Un côté commence et finit par un tiret, et 380 − 2 × 140 = 100. Un troisième tiret ne tient pas dans 100px, le milieu reste donc vide. Le côté du bas est pareil, juste en dessous.

Les côtés gauche et droit font 140px de haut, la longueur d'un tiret, et je n'y vois aucun trou. La bordure donne donc deux carrés pleins de 140 × 140px, avec un trou de 100px.

### 4. body couvre la partie intérieure

body part de la ligne à l'intérieur de html. Sa marge de -40 l'agrandit de 40px de chaque côté : 240 + 80 = 320px de large, et 0 + 80 = 80px de haut. Il va de x = 40 à 360 et de y = 110 à 190.

Il n'y a pas de doctype, la page est donc en mode quirks. C'est pour cela que body remplit la hauteur de html, et que `80 10` et `-40` marchent sans unité.

Le fond de html va sur tout le canevas, sous la bordure. Celui de body reste dans sa boîte, devant la bordure de html. Il cache 110 × 80px de chaque carré. Ce qui reste est un crochet, de 30px d'épaisseur.

### 5. Une image de bordure sans bordure

body n'a pas de bordure. Mais `border-image` a ses propres épaisseurs, après le `/`, et Chrome peint l'image avec elles. Sans `/32%25%`, l'épaisseur est celle de la bordure, 0, et il n'y a plus de barres.

L'image est un dégradé d'une seule couleur. Elle a la taille de la boîte de body, 320 × 80px.

### 6. Seulement les coins

`50%` coupe l'image à 50 % de chaque côté. Les quatre coins prennent 160 × 40px chacun, donc toute l'image. Il ne reste rien pour les bords ni pour le milieu.

Avec `40%`, les bords sont peints aussi, et 12 800 pixels de plus sont bleu-gris.

### 7. Des coins aux barres

`32%25%` est la taille de l'image de bordure : d'abord le haut et le bas, puis la gauche et la droite. Les pourcentages se calculent sur la boîte de body :

- 25 % de 320px font 80px : la largeur d'une barre.
- 32 % de 80px font 25,6px : sa hauteur. Chrome peint 25px.

Chaque coin de l'image est redimensionné à 80 × 25px, dans son coin de body. Le fond saumon de body se voit entre eux.

| Forme | Sur la cible |
| --- | --- |
| Crochet de gauche | x = 10 à 150, y = 80 à 220, 30px d'épaisseur, ouvert à droite |
| Crochet de droite | x = 250 à 390, y = 80 à 220, 30px d'épaisseur, ouvert à gauche |
| Barres de gauche | x = 40 à 120, y = 110 à 135 et 165 à 190 |
| Barres de droite | x = 280 à 360, y = 110 à 135 et 165 à 190 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `background` dans `*` sert à html et à body. Écrit plutôt une fois dans chacune des deux autres règles, la même image prend 144 caractères.
- Le fond de body est nécessaire. Avec le fond sur html seulement (125 caractères), 9 600 pixels changent : les carrés sont entiers derrière les barres.
- `dashed` fait le trou du milieu. Avec `solid` (126 caractères), 6 000 pixels changent : les crochets se rejoignent en haut et en bas.
- `75q` a un caractère de moins que `70px`. Avec `70px`, la même image prend 128 caractères.
- Un dégradé d'une seule couleur suffit. Avec `#394257 0 0`, qui lui donne deux arrêts, la même image prend 131 caractères.
- `32%` est arrondi à la bonne taille. Avec `31.25%`, qui fait exactement 25px, la même image prend 130 caractères. Avec `31%` ou `33%`, une barre fait 24px ou 26px de haut.
- Après un `%`, pas besoin d'espace. Avec `32% 25%`, la même image prend 128 caractères.
- Pas d'unité dans les marges. Avec `80px 10px` et `-40px`, la même image prend 133 caractères.
- `&` est plus court que `html`, et `*` est plus court que `body`. Avec l'un ou l'autre nom, la même image prend 130 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 137 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le rendu est identique à la cible : aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, et avec les unités écrites, body a une hauteur de 0. 17 600 pixels changent : les deux carrés sont entiers, et il n'y a plus de barres. Le juge de CSS Battle donne 100 % au code officiel.

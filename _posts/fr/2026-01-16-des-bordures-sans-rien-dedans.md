---
title: "Des bordures sans rien dedans : une bande mordue et trois carrés en 128 caractères"
ref: 2026-01-16
permalink: /fr/2026/01/16/des-bordures-sans-rien-dedans/
description: "Comment une bordure en tirets, son ombre et un disque caché dessinent la cible CSS Battle du 16 janvier 2026."
target: /assets/targets/2026-01-16.png
target_url: https://cssbattle.dev/play/BcfBYpWBbOLfQFhYVW34
colors: ["#0f3a22", "#fbfae2", "#279b5a"]
player: h_blierzt
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:#0F3A22}&{margin:45%95;border:dashed 32q#FBFAE2;box-shadow:0-30vw#3C7A;*{border-radius:50%;margin:-110 25 10
---

La cible du 16 janvier montre une bande verte au-dessus de trois carrés crème, sur un fond vert foncé. Un disque de la couleur du fond mord le bas de la bande et le haut du carré du milieu. H_Bliertz donne à html des marges si grandes que son contenu n'a plus de hauteur. Ses bordures du haut et du bas se touchent, et leurs tirets forment les trois carrés. La bande est l'ombre de html, et le disque est body.

Tout ce qui se voit est dans le canevas. La **Vue large** montre la marge du bas, qui en dépasse, et les **Couleurs pédagogiques** séparent les quatre bordures.

{% include animations/2026-01-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  background: #0F3A22;
}
& {                              /* html : 210 × 60px */
  margin: 45% 95;
  border: dashed 32q #FBFAE2;    /* les trois carrés */
  box-shadow: 0 -30vw #3C7A;     /* la bande verte */
  * {                            /* body : 100 × 100px */
    border-radius: 50%;          /* le disque */
    margin: -110 25 10;
  }
}
```

## Comment ça marche

### 1. Trois règles, deux éléments

`*` touche html et body. `&`, en dehors de toute autre règle, est la racine de la page : html. Le `*` imbriqué dedans veut dire « un élément dans html » : il touche body.

La première règle donne le fond aux deux. Les deux autres touchent chacune un seul élément, les deux marges ne sont donc jamais en concurrence.

Les deux règles `*` touchent aussi head et style, mais ils ne sont pas affichés.

### 2. html : 210 × 60px, tout en bordure

`45%95` donne deux valeurs : 45 % en haut et en bas, 95 à gauche et à droite. Une marge en % est toujours une part de la largeur, même en haut et en bas. Le canevas fait 400px de large, 45 % donne donc 180px.

- Largeur : 400 − 2 × 95 = 210px, de x = 95 à 305.
- Hauteur : il n'y a pas de doctype, la page est donc en mode quirks, et html remplit la hauteur de la fenêtre, moins ses marges. Mais 300 − 2 × 180 donne −60, et une hauteur ne peut pas être négative. Le contenu reçoit 0, et il ne reste que les bordures.

`32q` vaut 30,24px, et mon Chrome arrondit cette bordure à 30px. Deux bordures de 30px font une boîte de 60px de haut, de y = 180 à 240.

### 3. Une bordure en tirets : trois carrés

Dans mon Chrome, un tiret fait ici 60px de long, le double de l'épaisseur de la bordure. Sur 210px, il y a trois tirets et deux trous de 15px : 60 + 15 + 60 + 15 + 60.

La bordure du haut donne trois tirets de 60 × 30px. Celle du bas donne les trois mêmes, juste en dessous, car il n'y a rien entre les deux. Chaque paire forme un carré de 60 × 60px.

`border` dessine aussi les bordures de gauche et de droite. Je les ai colorées pour les voir : ce sont deux triangles, à l'intérieur des deux carrés extérieurs. Elles n'ajoutent aucune forme, mais elles servent : elles prennent 30px de chaque côté du contenu, et body en tire sa largeur.

Sur la cible, les carrés vont de y = 180 à 240, avec x de 95 à 155, de 170 à 230 et de 245 à 305.

### 4. L'ombre de html : la bande

`0-30vw#3C7A` est un décalage de 0 vers la droite et de -30vw vers le bas, donc de 120px vers le haut. Il n'y a ni flou ni étendue.

L'ombre a la taille de html avec ses bordures, 210 × 60px. Elle ne suit pas les tirets : c'est un rectangle plein, de y = 60 à 120. C'est la bande de la cible, de (95 ; 60) à (305 ; 120).

`#3C7A` a quatre chiffres, et le dernier est l'opacité : A vaut 10/15, soit 67 %. Sur le vert foncé, cela donne `#279b5a`.

### 5. body : 100 × 100px

Le contenu de html commence en (125 ; 210). Il fait 150px de large et n'a pas de hauteur.

- Largeur : 150 − 25 − 25 = 100px, de x = 150 à 250.
- Hauteur : en mode quirks, body remplit la hauteur de html, moins ses propres marges. Une marge négative ajoute de la hauteur : 0 + 110 − 10 = 100px, de y = 100 à 200.

Les trois valeurs de `-110 25 10` sont le haut, les deux côtés et le bas.

### 6. Un disque visible seulement par ce qu'il cache

La boîte est carrée, `border-radius:50%` donne donc un vrai cercle, de 50px de rayon, centré en (200 ; 150).

Le fond de html va au canevas. body garde le sien, du même vert foncé. body est un enfant de html, il est donc peint par-dessus l'ombre et par-dessus la bordure.

- Il mord la bande sur 20px de haut, et sur 80px de large au bord du bas, de x = 160 à 240.
- Il mord le carré du milieu sur 20px à x = 200, et sur 10px à ses deux côtés.
- Il ne touche pas les deux carrés extérieurs.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les tirets font trois carrés avec une seule bordure. Avec `solid` (127 caractères), les trous se ferment, et 1 710 pixels changent.
- `border` seul suffit. Avec `border-block`, body s'élargit, et ses marges de côté doivent passer de 25 à 55 : la même image prend alors 134 caractères.
- `45%` remplace `180` : le `%` économise aussi l'espace qui suit. Avec `180 95`, la même image prend 129 caractères.
- Le fond est dans une règle pour les deux éléments. Avec seulement `&{background:#0F3A22;` au début (126 caractères), body est transparent, le disque ne se voit plus, et 2 305 pixels changent.
- html a besoin de sa propre règle. Avec tout dans le premier `*` (126 caractères), body reçoit aussi une bordure en tirets et une ombre, et 12 580 pixels changent.
- Le `10` de la fin donne un vrai cercle. Sans lui (125 caractères), la marge du bas vaut aussi -110, body fait 220px de haut, et l'ellipse couvre le carré du milieu. 3 897 pixels changent.
- `border-radius:50%;` coûte 18 caractères. Sans cette déclaration (110 caractères), body est un carré, et 1 476 pixels changent.
- `50%` a un caractère de moins que `50px`. Avec `50px`, la même image prend 129 caractères.
- `#3C7A` est court. Avec `#279b5a`, la couleur obtenue, la même image prend 130 caractères.
- `32q` a un caractère de moins que `30px`, et il est arrondi à la même largeur. Avec `30px`, la même image prend 129 caractères.
- `-30vw` a un caractère de moins que `-120px`. Avec `-120px`, la même image prend 129 caractères.
- Pas d'espace après un `%`, avant un `#` ni avant un signe moins. Avec un espace à ces quatre endroits, la même image prend 132 caractères.
- Pas d'unité dans les marges. Avec des px, la même image prend 136 caractères.
- `&` est plus court que `html`. Avec `html`, la même image prend 131 caractères.
- Le `*` imbriqué est plus court qu'une règle `body`. Avec `}body{`, la même image prend 131 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 138 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bords droits de la bande et des carrés sont là où la cible les place. La cible est une image JPEG, et ses couleurs ne sont pas parfaitement unies : 1 130 pixels diffèrent de mon rendu de plus de 8 niveaux sur un canal. Au-delà de 32 niveaux, il reste 62 pixels, tous sur le contour du disque. Le vert de la bande est à un niveau près sur chaque canal : `#279b5a` dans mon rendu, `#289c5b` dans la cible.

La page fait 420px de haut, à cause de la marge du bas. Cachez la barre de défilement : avec une barre visible de 15px, html ne fait plus que 195px de large, et tout se décale.

La page ne doit pas avoir de doctype. Avec un doctype, et avec les unités écrites dans les marges, body a une hauteur de 0 : le disque disparaît, la bande et les carrés sont entiers. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Une ligne qui avance à reculons : quatre barres et deux disques en 159 caractères"
ref: 2025-05-10
permalink: /fr/2025/05/10/une-ligne-qui-avance-a-reculons/
description: "Comment une bordure en pointillés, un body élargi et trois images vides posées de droite à gauche dessinent la cible CSS Battle du 10 mai 2025."
target: /assets/targets/2025-05-10.png
target_url: https://cssbattle.dev/play/ZSGbEiYniSxtbqb48YXX
colors: ["#594c94", "#f9ddc6"]
player: eguiluz
chars: 159
score: 687.89
match: 100
code: |
  <img><img><img><style>&{background:#594c94;border-top:64Q dotted#f9ddc6;margin:70 100;*{background:#f9ddc6;margin:60-60 0;*{margin:-120-460 0 280;padding:50 20
---

La cible du 10 mai montre trois barres verticales crème sur un fond violet indigo, avec un disque crème dans chacun des deux intervalles. Une large barre crème est posée en dessous. David Eguiluz dessine les deux disques avec une seule bordure en pointillés sur html, et la large barre avec body. Les trois barres verticales sont des images sans fichier. Leur marge de droite est si négative que chaque image commence plus à gauche que la précédente : la première barre du code est la dernière à droite.

Les **Couleurs pédagogiques** permettent de distinguer les trois images, et la **Vue large** montre d'où partent la deuxième et la troisième, en dehors du canevas.

{% include animations/2025-05-10.html lang=page.lang %}

## Le code, aéré

```css
<img><img><img>                 /* les trois barres verticales */
<style>
& {                             /* html */
  background: #594c94;          /* le canevas */
  border-top: 64Q dotted#f9ddc6; /* deux disques, 60px dans mon Chrome */
  margin: 70 100;               /* 200 × 160px */
  * {                           /* body, et aussi les images */
    background: #f9ddc6;
    margin: 60 -60 0;           /* body : 320 × 40px, la large barre */
    * {                         /* les images */
      margin: -120 -460 0 280;  /* 120px plus haut, et de droite à gauche */
      padding: 50 20            /* 40 × 100px */
```

## Comment ça marche

### 1. html est une boîte au milieu

Ici, `&` vise html. La page n'a pas de doctype, elle est donc en mode quirks : les nombres sans unité sont lus en pixels, et html remplit la hauteur de la fenêtre, moins ses marges.

- Largeur : 400 − 2 × 100 = 200px.
- Hauteur : 300 − 2 × 70 = 160px, bordure comprise.

Le fond violet de html couvre tout le canevas, pas seulement cette boîte.

### 2. Les deux disques sont une bordure

1Q fait un quart de millimètre, environ 0,945px. `64Q` fait donc 60,47px, et mon Chrome donne à la bordure une épaisseur de 60px.

Une bordure en pointillés est une rangée de points ronds, chacun aussi large que la bordure est épaisse. Ici, les points font 60px de diamètre, sur une ligne de 200px. Mon Chrome en met deux, un à chaque bout. Il reste 200 − 2 × 60 = 80px entre eux.

### 3. body est la large barre

Le premier `*` vise tout ce qui est dans html : head, style, body et les images. head et style ne sont pas affichés. Le second `*` donne d'autres marges aux images, donc `margin:60-60 0` ne compte que pour body.

- Les 60px du haut laissent un intervalle sous la bordure. body commence à 70 + 60 + 60 = 190.
- Les -60px de chaque côté rendent body plus large que html : 200 + 2 × 60 = 320px.
- En mode quirks, body remplit la hauteur qui reste dans html : 160 − 60 − 60 = 40px.

### 4. Trois images sans fichier

Une balise `<img>` sans `src` n'a rien à montrer. Dans mon Chrome, son contenu fait 0 × 0px. Mais son padding compte : `padding:50 20` lui donne 2 × 20 = 40px de large et 2 × 50 = 100px de haut. Son fond crème remplit le padding, et vient de la même règle que celui de body.

Une image se pose sur une ligne, comme une lettre. La première ligne part du coin en haut à gauche de body, en (40 ; 190). Les -120px du haut font monter les images à 190 − 120 = 70, à la hauteur des disques. body garde ses 40px.

### 5. Chaque image recule

Sur la ligne, une image occupe sa marge de gauche, sa largeur et sa marge de droite : 280 + 40 − 460 = -140px. Le total est négatif, l'image suivante commence donc 140px plus à gauche, et non plus à droite.

| | commence à x | plus 280px | barre visible |
| --- | --- | --- | --- |
| image 1 | 40 | 320 | 320 à 360 |
| image 2 | -100 | 180 | 180 à 220 |
| image 3 | -240 | 40 | 40 à 80 |

La ligne avance de droite à gauche. 140px, c'est aussi la distance entre les centres des deux disques : la barre du milieu tombe donc entre eux. Dans le résultat, aucune forme n'en couvre une autre.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| barres verticales | 40 à 80, 180 à 220, 320 à 360 | 70 à 170 |
| disques | 100 à 160, 240 à 300 | 70 à 130 |
| large barre | 40 à 360 | 190 à 230 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les deux disques prennent une seule déclaration et aucun élément. Les 200px de html comptent : avec `margin:70 80` (158 caractères), html fait 240px de large, mon Chrome y met trois points, et 17 092 pixels changent.
- `64Q` prend un caractère de moins que `60px`, pour la même image. Avec `63Q`, la bordure est plus fine, les formes en dessous bougent, et 1 178 pixels changent.
- Ce sont les -460px qui écartent les barres. Avec `-320` (159 caractères aussi), une image occupe 0px sur la ligne, les trois se retrouvent à droite, et 8 000 pixels changent : il manque deux barres.
- Une image ne prend que 5 caractères, sans balise fermante. Avec deux images (154 caractères), la barre de gauche manque, et 4 000 pixels changent.
- `padding:50 20` donne la largeur et la hauteur d'un coup. Avec `height:100;width:40`, le code prend 165 caractères, et mon Chrome trace une ligne grise de 1px autour de chaque image vide : 828 pixels changent.
- Le `*` imbriqué reprend le fond de body pour les images. Avec `img` à la place du dernier `*`, la même image prend 161 caractères. Avec les trois règles côte à côte, `&{`, `& *{` et `img{`, elle en prend 163.
- La couleur crème est écrite deux fois. Avec `color:F9DDC6` sur html et `background:currentColor`, la même image prend 170 caractères.
- `&` vise html. Avec `html` écrit en entier, la même image prend 162 caractères.
- Les signes moins remplacent les espaces dans `60-60` et `-120-460`. Avec des espaces, la même image prend 161 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 160 caractères.
- Les marges et le padding n'ont pas d'unité. Avec `px`, la même image prend 179 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 170 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 423 pixels diffèrent de la cible. Ils sont tous sur les bords des deux disques, à moins de 1px de la courbe. Les bords des quatre barres sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 42 939 pixels changent. Ajouter `px` ne suffit pas : les barres verticales sont 34px trop bas, la large barre ne fait que 18px de haut, et 13 520 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Chaque image ramène la suivante 400px en arrière : cinq cadres et un trait en 162 caractères"
ref: 2026-02-04
permalink: /fr/2026/02/04/chaque-image-ramene-la-suivante-en-arriere/
description: "Comment quatre images vides, un paragraphe et les bordures de html dessinent les cadres arrondis et le trait de la cible CSS Battle du 4 février 2026."
target: /assets/targets/2026-02-04.png
target_url: https://cssbattle.dev/play/Ea6uilvzcx1TUyrd1u1J
colors: ["#ffffff", "#ac778b"]
player: gunnar
chars: 162
score: 685.41
match: 100
code: |
  <img><img></p><img><img><style>&{&,* *{outline:5vw solid#FFF;border:32q solid#AC778B}* *{border-radius:11q;margin:32-632 32 172}border-width:0 190}p{margin:-12-28
---

La cible du 4 février montre un trait blanc vertical au milieu d'un fond mauve, avec un cadre blanc arrondi au centre. Quatre autres cadres, deux de chaque côté, sont coupés en deux par les bords du canevas. Gunnar Bittersmann dessine les cadres avec quatre images vides et un paragraphe. Les marges de chaque image ramènent la suivante 400px en arrière, du bord droit au bord gauche. Le trait est une bande de page nue entre les deux bordures de html.

La **Vue large** montre les moitiés de cadres qui sont hors du canevas. Avec les **Couleurs pédagogiques**, html, les images, le paragraphe et les outlines ont chacun leur couleur.

{% include animations/2026-02-04.html lang=page.lang %}

## Le code, aéré

```css
<img><img></p><img><img>          /* </p> tout seul crée un p vide */
<style>
& {                               /* html */
  &, * * {                        /* html, les images et p, pas body */
    outline: 5vw solid #FFF;      /* 20px */
    border: 32q solid #AC778B;    /* 30px */
  }
  * * {                           /* les images et p */
    border-radius: 11q;           /* 10,4px */
    margin: 32 -632 32 172;       /* pas pour p, voir la fin */
  }
  border-width: 0 190             /* html : seulement à gauche et à droite */
}
p {
  margin: -12 -28                 /* l'emporte sur la marge du dessus */
```

## Comment ça marche

### 1. Des règles qui sautent body

Au premier niveau, `&` désigne html. Dedans, `* *` veut dire un élément dans un autre élément, lui-même dans html. html, head et body sont donc laissés de côté. Les quatre images et le paragraphe sont concernés. Le `<style>` l'est aussi, mais il n'est pas affiché.

La première règle, `&,* *`, donne donc l'outline et la bordure à html, aux images et au paragraphe. body ne reçoit rien et garde la marge de 8px que lui donne le navigateur.

### 2. html : deux bordures et une bande de page

`32q` font 30,2px, et Chrome arrondit une bordure au pixel entier du dessous : 30px. Pour html, `border-width:0 190` vient après la première règle et remplace cette épaisseur : 0 en haut et en bas, 190px à gauche et à droite.

html fait 400px de large, il reste donc 400 - 190 - 190 = 20px au milieu, de x = 190 à x = 210. Rien dans le code n'a de fond. Le blanc du trait vertical est la couleur de la page vide.

html a aussi l'outline blanc. Un outline se dessine autour de la boîte, et html remplit le canevas : celui-ci est donc dehors.

### 3. Une image vide est un carré

Une `<img>` sans fichier fait ici 0 × 0px. Avec 30px de bordure de chaque côté, elle devient un carré mauve plein de 60 × 60px, arrondi de 10,4px.

L'outline ajoute 20px tout autour : `5vw` font 5 % de 400px. Il suit les coins arrondis, et son bord extérieur a un rayon d'un peu plus de 30px. Le résultat est un cadre blanc de 100 × 100px autour d'un carré mauve.

### 4. 400px en arrière

body est une colonne étroite : 20 - 8 - 8 = 4px de large, à partir de x = 198. Les quatre valeurs de la marge des images sont 32px en haut, -632px à droite, 32px en bas et 172px à gauche.

- La première image commence à 198 + 172 = 370. Elle fait 60px de large, son centre est donc sur le bord droit du canevas.
- La suivante est décalée de 172 + 60 - 632 = -400px. Elle commence à x = -30, et son centre est sur le bord gauche.

Comme chaque image fait reculer la ligne au lieu de l'allonger, la deuxième reste sur la même ligne, même dans une colonne de 4px.

En hauteur, la ligne commence à y = 8 et fait 32 + 60 + 32 = 124px. Les images vont de y = 40 à 100, et leurs cadres de y = 20 à 120.

### 5. Une balise fermante qui ouvre un paragraphe

Il n'y a pas de `<p>` à fermer pour ce `</p>`. Dans ce cas, le navigateur crée un paragraphe vide. C'est un bloc : il termine la première ligne d'images, et les deux dernières passent sur une deuxième ligne, en dessous.

Le paragraphe est aussi concerné par `* *`, mais `p{margin:-12-28` l'emporte pour la marge. `&` et `*` ne pèsent rien au premier niveau, et `p` est un nom de balise. J'ai vérifié en mettant cette règle au début du `<style>` : l'image est la même.

### 6. Le cadre du centre

Le paragraphe a la même bordure et le même outline que les images. Ses marges le mettent en place :

- -28px à gauche et à droite : sa largeur est de 4 + 28 + 28 = 60px, de x = 170 à 230. C'est exactement la place que prennent ses deux bordures.
- -12px en haut : la première ligne finit à y = 132, le paragraphe va donc de y = 120 à 180.
- -12px en bas : la deuxième ligne commence à 180 - 12 = 168.

Son cadre va de (150 ; 100) à (250 ; 200). Le paragraphe est devant html, et son carré mauve interrompt le trait.

Les images de la deuxième ligne sont à 168 + 32 = 200, 160px sous les premières. Leurs cadres vont de y = 180 à 280.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- `</p>` est un paragraphe vide en 4 caractères. Avec `<p>` (161 caractères), le paragraphe reste ouvert, les deux dernières images se retrouvent dedans, et 13 935 pixels changent. Avec `<p></p>`, la même image prend 165 caractères. Avec `<hr>`, la balise est aussi courte, mais la dernière règle doit dire `hr` : 163 caractères.
- Aucune largeur et aucune hauteur n'est écrite. Ce sont les bordures qui font les carrés.
- Une seule marge place les quatre images. Avec `0` à la place de `-632` (160 caractères), chaque image est sur sa propre ligne au bord droit, et 20 701 pixels changent. Avec `-631` ou `-633`, les deux cadres de gauche bougent de 1px, et 544 pixels changent.
- `&,* *` laisse body de côté. Avec `&,*` (160 caractères), body reçoit aussi une bordure, et 37 863 pixels changent.
- Le `&{` extérieur est rentable. Sans imbrication, avec `&,* * *{`, `* * *{` et `&{border-width:0 190}`, la même image prend 166 caractères.
- `border-width` doit venir après la bordure qu'il modifie. Au début du bloc (163 caractères, avec un `;` de plus), html garde 30px sur ses quatre côtés, et 67 162 pixels changent.
- Le rayon n'est pas dans la deuxième règle par hasard. Dans la première, le code fait aussi 162 caractères, mais html reçoit des coins arrondis : la page blanche se voit dans les quatre coins du canevas, et 134 pixels changent.
- `5vw` et `32q` font chacun un caractère de moins que `20px` et `30px`. Avec l'un ou l'autre, la même image prend 163 caractères.
- `11q` font 10,4px. Avec `10px` (163 caractères), 593 pixels changent dans les coins. Un rayon a besoin d'une unité : avec `10`, les coins ne sont plus arrondis, et 3 081 pixels changent.
- Le signe moins et le `#` se passent d'espace devant eux. Avec `32 -632`, `-12 -28` ou `solid #FFF`, la même image prend 163 caractères.
- La page n'a pas de doctype, elle est donc en mode quirks : les marges et les épaisseurs de bordure se passent d'unité. Avec `32px -632px 32px 172px`, `0 190px` et `-12px -28px`, la même image prend 178 caractères. Avec ces unités et un doctype, chaque ligne d'images fait 4px de plus en hauteur, les formes sous la première descendent, et 2 850 pixels changent.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 171 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 684 pixels s'écartent de la cible, avec la même règle que dans les notes de golf. Ils sont tous dans les coins arrondis des cinq cadres. Les bords droits et les deux couleurs sont identiques.

Les images de droite dépassent du canevas, la page fait donc 430px de large. Si votre navigateur affiche des barres de défilement qui prennent de la place, html est moins large : avec des barres de 15px, le trait vertical ne fait plus que 5px, de x = 190 à 195. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

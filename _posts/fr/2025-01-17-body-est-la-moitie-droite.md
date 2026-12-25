---
title: "body est la moitié droite : un terrain de football en 171 caractères"
ref: 2025-01-17
permalink: /fr/2025/01/17/body-est-la-moitie-droite/
description: "Comment html, body, un paragraphe et deux images vides partagent une bordure pour dessiner le terrain de football de la cible CSS Battle du 17 janvier 2025."
target: /assets/targets/2025-01-17.png
target_url: https://cssbattle.dev/play/2ZjO6brHdXmXGlPsAD1t
colors: ["#61a74e", "#ffffff"]
player: selenit
chars: 171
score: 678.39
match: 100
code: |
  <p><img><img><style>*{margin:30;background:#61A74E;border:solid 5vw#fff;*{margin:-20-20-20 140;p{margin:60 110 0-50;border-radius:1in;*{padding:30 10;margin:-30-470-30 130
---

La cible du 17 janvier montre un terrain de football vu de dessus, en lignes blanches sur un fond vert : un cadre, une ligne médiane, un anneau au centre et une surface de chaque côté. Ilya Streltsyn donne la même bordure blanche à html, à body, à un paragraphe et à deux images vides. html est le terrain entier. body n'en couvre que la moitié droite, et son côté gauche est la ligne médiane. Le paragraphe fait l'anneau, et les images font les deux surfaces.

Les **Couleurs pédagogiques** permettent de distinguer les boîtes, et la **Vue large** de suivre la ligne des images en dehors du canevas.

{% include animations/2025-01-17.html lang=page.lang %}

## Le code, aéré

```css
<p><img><img>                     /* deux images sans src, dans un paragraphe */
<style>
* {                               /* html, body, p et les deux img */
  margin: 30;                     /* html : 340 × 240px */
  background: #61A74E;            /* le canevas, et la couleur qui cache */
  border: solid 5vw#fff;          /* 20px */
  * {                             /* body, p et les deux img */
    margin: -20-20-20 140;        /* body : 180 × 240px */
    p {
      margin: 60 110 0-50;        /* 80px de large, au milieu */
      border-radius: 1in;         /* largement assez pour un cercle */
      * {                         /* les deux img */
        padding: 30 10;           /* 60 × 100px avec la bordure */
        margin: -30-470-30 130    /* en avant, puis en arrière */
```

## Comment ça marche

### 1. Cinq boîtes, une bordure

Le navigateur ajoute html, head et body. Le paragraphe n'est jamais fermé, les deux images et la balise `<style>` se retrouvent donc dedans. head et style ne sont pas affichés. Il reste cinq boîtes : html, body, p et les deux img.

Le fond et la bordure sont écrits une seule fois, dans le premier `*`, pour les cinq boîtes. `5vw` fait 5 % des 400px du canevas : 20px. La marge est réécrite à chaque niveau, et la règle la plus profonde l'emporte :

| | marge | padding | arrondi |
| --- | --- | --- | --- |
| html | `30` | | |
| body | `-20-20-20 140` | | |
| p | `60 110 0-50` | | `1in` |
| chaque img | `-30-470-30 130` | `30 10` | |

Voici les boîtes que je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 30 à 370 | 30 à 270 | 340 × 240px |
| body | 190 à 370 | 30 à 270 | 180 × 240px |
| p | 160 à 240 | 110 à 190 | 80 × 80px |
| première img | 310 à 370 | 100 à 200 | 60 × 100px |
| seconde img | 30 à 90 | 100 à 200 | 60 × 100px |

### 2. html est le terrain entier

30px de chaque côté laissent 400 − 2 × 30 = 340px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 30 = 240px.

Sa bordure est déjà le cadre complet. À l'intérieur, il reste 300 × 200px, à partir du point (50 ; 50).

Le fond de html s'étend à tout le canevas. C'est le vert autour du terrain.

### 3. body est la moitié droite

body commence à l'intérieur de la bordure de html, à x = 50. Sa marge gauche ajoute 140px : il part de x = 190. Sa bordure gauche va de x = 190 à x = 210. C'est la ligne médiane.

Une bordure fait tout le tour, body a donc aussi un côté en haut, à droite et en bas, dont la cible n'a pas besoin. Les trois marges de -20px les rangent : body s'agrandit de 20px sur ces trois côtés, exactement l'épaisseur de la bordure de html. Ses trois côtés tombent sur ceux de html, blanc sur blanc.

Rien ne dépasse, mais html est recouvert. Quand je colore en rouge la bordure droite de html, aucun pixel ne change. Le cadre de la cible est fait de html à gauche, et de body à droite.

### 4. p est l'anneau

Dans body, il reste 140px, de x = 210 à x = 350. La marge de -50px fait sortir p de body par la gauche, jusqu'à x = 160. Les 110px à droite l'arrêtent à x = 240. p fait 140 + 50 − 110 = 80px de large, et son centre est sur la ligne médiane.

60px sous le haut de l'intérieur de body, p commence à y = 110. Sa hauteur vient des images, voir la partie 6 : 80px aussi.

`1in` fait 96px. C'est trop pour un carré de 80px, le navigateur ramène donc l'arrondi à 40px. La bordure devient un anneau.

p est peint après body, et il a lui aussi le fond vert. Il cache la ligne médiane à l'intérieur de l'anneau. Avec un p transparent, la ligne traverse le trou, et 782 pixels changent.

### 5. En avant, puis en arrière

Une image sans `src` a un contenu de 0 × 0px dans mon Chrome. Le padding et la bordure lui donnent sa taille : 2 × 10 + 2 × 20 = 60px de large, 2 × 30 + 2 × 20 = 100px de haut. Le padding est l'intérieur vert, 20 × 60px.

Les images sont posées sur une ligne, comme des lettres. Cette ligne commence à gauche de l'intérieur de p, à x = 180.

- La marge gauche ajoute 130px. La première image va de x = 310 à x = 370 : c'est la surface de droite.
- Sa marge droite est de -470px. La ligne reprend à 370 − 470 = -100.
- La seconde image ajoute ses propres 130px. Elle va de x = 30 à x = 90 : c'est la surface de gauche.

Chaque image déplace la ligne de 130 + 60 − 470 = -280px. Comme la ligne ne s'allonge jamais, les deux images y restent, alors que l'intérieur de p ne fait que 40px de large.

Le côté extérieur de chaque image tombe sur le cadre, encore blanc sur blanc. C'est pour cela que les surfaces ont l'air ouvertes vers le cadre.

### 6. Les images referment l'anneau

Les images font 100px de haut. Avec -30px en haut et en bas, chacune ne prend que 100 − 2 × 30 = 40px sur la ligne. En mode quirks, une ligne qui ne contient que des images ne garde pas de place pour des lettres. L'intérieur de p fait donc 40px de haut, et p fait 40 + 2 × 20 = 80px de haut, autant que sa largeur.

Les images dépassent de 30px au-dessus et en dessous de cette ligne, qui va de y = 130 à y = 170. Elles vont de y = 100 à y = 200.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| cadre | 30 à 370 | 30 à 270 |
| ligne médiane | 190 à 210 | du cadre à l'anneau |
| anneau, bord extérieur | 160 à 240 | 110 à 190 |
| anneau, bord intérieur | 180 à 220 | 130 à 170 |
| surfaces, jusqu'au cadre | 50 à 90, 310 à 350 | 100 à 200 |
| intérieur des surfaces | 50 à 70, 330 à 350 | 120 à 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les règles sont imbriquées. Écrites l'une après l'autre, avec `* *{`, `p{` et `img{`, elles donnent la même image en 175 caractères.
- La troisième règle dit `p`, pas `*`. Avec `*` (171 caractères aussi), elle vise également les images, qui prennent l'arrondi : les surfaces deviennent rondes, et 1 209 pixels changent.
- Les -20px de droite posent le côté droit de body sur celui de html. Avec `-20 0-20 140` (170 caractères), ce côté reste à l'intérieur du cadre. p ne fait alors que 60px de large, et 4 581 pixels changent.
- Les -470px mettent les deux images sur une seule ligne. De gauche à droite, `-30 370-30-150` est aussi court, mais chaque image prend alors 280px : la seconde passe à la ligne, 40px plus bas, à gauche elle aussi. La surface de droite manque, et 8 373 pixels changent.
- Avec `-469`, la surface de gauche se décale de 1px, et 220 pixels changent.
- Sans les -30px, `0-470 0 130` (168 caractères), p fait 140px de haut, les surfaces descendent de 30px, et 10 373 pixels changent.
- `padding:30 10` donne la largeur et la hauteur d'un coup. Avec `height:60;width:20` (176 caractères), mon Chrome dessine un fin contour dans chaque surface, et 312 pixels changent.
- Les deux images sont collées. Avec un espace entre les deux (172 caractères), la seconde se décale de 4px vers la droite, p fait 84px de haut, et 1 466 pixels changent.
- `5vw` prend un caractère de moins que `20px`, pour la même image.
- `1in` doit seulement faire au moins 40px. Avec `40px`, la même image prend 172 caractères. `1cm` est aussi court, mais fait moins de 38px : l'anneau n'est plus tout à fait rond, et 574 pixels changent.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, les signes moins de la première et de la dernière marge imbriquée ont de nouveau besoin d'espaces, et la même image prend 203 caractères.
- Pas d'espace avant le `#` de la bordure, ni avant le signe moins de `0-50`. Chacun ajouterait un caractère.
- Rien n'est fermé à la fin. Avec `}}}}</style>` en plus, la même image prend 183 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 382 pixels diffèrent de la cible. Ils sont tous sur les deux bords de l'anneau, à moins de 1px de la courbe. Les lignes droites sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 53 794 pixels changent. Ajouter `px` ne suffit pas : html fait 184px de haut au lieu de 240px, p en fait 84 au lieu de 80, et 14 666 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Deux fentes entre html et body : un bloc et deux anneaux en 134 caractères"
ref: 2025-11-22
permalink: /fr/2025/11/22/deux-fentes-entre-html-et-body/
description: "Comment une seule bordure sur html, body et deux images vides dessine le bloc fendu et les deux anneaux de la cible CSS Battle du 22 novembre 2025."
target: /assets/targets/2025-11-22.png
target_url: https://cssbattle.dev/play/aXis0sSssDhxuDQ6u5q6
colors: ["#328fc1", "#f5d6b4"]
player: koda_pig
chars: 134
score: 711.53
match: 100
code: |
  <img><img><style>*{background:#328FC1;border:32q solid#F5D6B4;margin:70;*{margin:20-330;*{border-radius:6cm;padding:110;margin:-140 60
---

La cible du 22 novembre montre deux grands anneaux beiges sur un fond bleu, coupés en deux par les bords gauche et droit. Un bloc beige les relie, traversé par deux fines fentes horizontales. koda_pig donne la même bordure à html, à body et à deux images vides. html et body font le bloc, et les fentes sont les espaces entre les deux. Les images font les anneaux.

Les **Couleurs pédagogiques** permettent de distinguer les boîtes, et la **Vue large** montre jusqu'où body et les anneaux dépassent du canevas.

{% include animations/2025-11-22.html lang=page.lang %}

## Le code, aéré

```css
<img><img>                      /* deux images sans src, collées */
<style>
* {                             /* html, body et les deux img */
  background: #328FC1;          /* le canevas, et la couleur qui cache */
  border: 32q solid#F5D6B4;     /* 30px */
  margin: 70;                   /* html : 260 × 160px */
  * {                           /* body et les deux img */
    margin: 20-330;             /* body : 860 × 60px */
    * {                         /* les deux img */
      border-radius: 6cm;       /* largement assez pour un cercle */
      padding: 110;             /* 280px de côté avec la bordure */
      margin: -140 60           /* 0px de haut et 400px de large sur la ligne */
```

## Comment ça marche

### 1. Quatre boîtes, trois niveaux

Le navigateur ajoute html, head et body. Les deux images et la balise `<style>` se retrouvent dans body. head et style ne sont pas affichés, il reste donc quatre boîtes : html, body et les deux img.

Chaque `*` imbriqué descend d'un niveau :

- le premier vise les quatre boîtes ;
- le deuxième a besoin d'un parent : il vise body et les images ;
- le troisième a besoin d'un parent et d'un grand-parent : il vise les images.

Chaque niveau a donc sa propre marge, et toutes les boîtes partagent le fond et la bordure. `32q` fait 30,24px, et Chrome dessine 30px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 70 à 330 | 70 à 230 | 260 × 160px |
| body | -230 à 630 | 120 à 180 | 860 × 60px |
| première img | -140 à 140 | 10 à 290 | 280 × 280px |
| seconde img | 260 à 540 | 10 à 290 | 280 × 280px |

### 2. html fait le tour du bloc

70px de chaque côté laissent 400 − 2 × 70 = 260px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 70 = 160px.

Sa bordure du haut va de y = 70 à y = 100, celle du bas de y = 200 à y = 230. Entre les deux, il reste 100px.

### 3. body fait la barre du milieu

En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges : 100 − 2 × 20 = 60px. C'est exactement la hauteur de ses deux bordures. Elles se touchent et font une barre pleine, de y = 120 à y = 180.

Les marges de 20px en haut et en bas sont les deux fentes.

Sur les côtés, les marges sont négatives, elles s'ajoutent donc : 200 + 2 × 330 = 860px. Les bordures gauche et droite de body sont loin en dehors du canevas.

### 4. Deux images qui tiennent tout juste

Les images n'ont pas de `src` : elles n'ont rien à montrer, et pas de taille à elles. Le padding et la bordure font donc toute leur taille : 2 × 110 + 2 × 30 = 280px. `6cm` fait 226,77px. C'est plus que la moitié de 280, le navigateur réduit donc cette valeur, et chaque image est un cercle. Avec une bordure de 30px, c'est un anneau.

Avec 60px de chaque côté, une image prend 60 + 280 + 60 = 400px sur la ligne. Entre ses bordures, body a 860 − 60 = 800px : juste assez pour deux. La ligne commence à x = -200, les centres sont donc à x = 0 et x = 400, sur les deux bords du canevas.

### 5. Des anneaux sans hauteur

Les images font 280px de haut, et elles ont une marge de -140px en haut et en bas : 280 − 2 × 140 = 0. Elles ne prennent aucune hauteur dans body, qui peut donc rester fermé. Avec `margin:0 60`, body fait 340px de haut au lieu de 60px.

La ligne est à y = 150, là où les deux bordures de body se touchent. Les anneaux sont centrés dessus : 140px au-dessus, 140px en dessous.

### 6. Les images passent devant

Les images sont peintes après les bordures de html et de body. Leur fond bleu cache la barre de body à l'intérieur des anneaux. Elles couvrent aussi en entier les bordures gauche et droite de html : quand je colore ces bordures en vert, aucun pixel ne change.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| anneau de gauche | 0 à 140 | 10 à 290 |
| anneau de droite | 260 à 400 | 10 à 290 |
| intérieur des anneaux | 0 à 110, 290 à 400 | 40 à 260 |
| bloc | entre les anneaux | 70 à 230 |
| fentes | entre les anneaux | 100 à 120, 180 à 200 |

Les bouts des fentes sont courbes : ce sont les bords extérieurs des anneaux.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les règles sont imbriquées. Écrites côte à côte, avec `&>*{` pour body et `img{` pour les images, elles donnent la même image en 138 caractères.
- Le fond est écrit une seule fois, pour le canevas et pour les images. Avec `;background:0` en plus sur les images, la barre de body et les côtés de html apparaissent dans les anneaux, et 17 721 pixels changent.
- `-330` fixe à la fois la position des images et la place dont elles disposent. Avec `-329` (134 caractères aussi), il manque 2px à body : la seconde image passe à la ligne, par-dessus la première, et 18 269 pixels changent. Avec `-340`, les deux tiennent, mais elles sont 10px trop à gauche, et 9 298 pixels changent.
- Les deux balises sont collées. Avec un espace entre les deux (135 caractères), les images ne tiennent plus sur une ligne, et 17 382 pixels changent.
- `padding:110` donne la largeur et la hauteur d'un coup. Avec `width:220;height:220`, le code prend 143 caractères, et 112 pixels changent, tous sur le bord intérieur des anneaux.
- `32q` prend un caractère de moins que `30px`, qui donne la même image en 135 caractères.
- L'arrondi doit seulement faire au moins 140px. Avec `140px`, la même image prend 136 caractères. `3cm` est aussi court que `6cm`, mais ne fait que 113,39px : les anneaux ne sont plus ronds, et 10 502 pixels changent.
- Les marges et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, `20px-330px` ne peut plus être collé, un espace revient, et la même image prend 147 caractères.
- Pas d'espace avant le signe moins de `-330`, ni avant le `#` de la bordure. Chacun ajouterait un caractère.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 145 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 641 pixels diffèrent de la cible. Ils sont tous sur les bords des anneaux, à moins de 1px de la courbe. Les bords rectilignes du bloc et des fentes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et 67 598 pixels changent. Ajouter `px` ne suffit pas : html fait 178px de haut au lieu de 160px, les anneaux descendent de 14px, et 24 158 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Quatre boîtes, une diagonale : un sablier en 86 caractères"
ref: 2025-01-06
permalink: /fr/2025/01/06/quatre-boites-une-diagonale/
description: "Comment cinq boîtes emboîtées avec la même bordure, et une marge négative sur html, dessinent le sablier de la cible CSS Battle du 6 janvier 2025."
target: /assets/targets/2025-01-06.png
target_url: https://cssbattle.dev/play/ZcozzPDt8PEqIGK0AWYb
colors: ["#b8dcf0", "#3f4869"]
player: levito
chars: 86
score: 776.23
match: 100
code: |
  <DT><P><P><STYLE>*{margin:0;border:53q solid;border-color:3F4869#B8DCF0}&{margin:-25%0
---

La cible du 6 janvier montre un sablier bleu ardoise sur un fond bleu clair. Un grand triangle pointe vers le bas depuis le bord du haut, un autre pointe vers le haut depuis le bord du bas, et un losange se tient entre leurs pointes. Veit Lehmann le dessine avec cinq boîtes et une seule règle de bordure. Les boîtes sont emboîtées, leurs bordures sont coupées en biais aux angles, et les coupes s'alignent d'une boîte à l'autre.

Utilisez **Couleurs pédagogiques** pour distinguer les cinq boîtes, et **Vue large** pour voir ce qui sort du canevas.

{% include animations/2025-01-06.html lang=page.lang %}

## Le code, aéré

```css
<DT><P><P>                          /* un dt dans body, deux p dans le dt */
<STYLE>
* {                                 /* html, body, dt et les deux p */
  margin: 0;
  border: 53q solid;                /* 50,08px, dessinés sur 50px */
  border-color: 3F4869#B8DCF0       /* haut et bas, puis les côtés */
}
& {                                 /* html */
  margin: -25%0                     /* -100px en haut et en bas */
```

## Comment ça marche

### 1. Cinq boîtes, une règle

Un p peut aller dans un dt. Le deuxième `<P>` ferme le premier, les deux p se suivent donc dans le dt. La balise `<STYLE>` se retrouve dans le deuxième p. head et style ne sont pas affichés. Il reste html, body, dt et deux p, et `*` les vise tous.

`53q` fait 50,08px. Chrome arrondit une bordure au nombre entier de pixels inférieur : 50px. Voici les boîtes, mesurées dans Chrome :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | -100 à 400 | 400 × 500px |
| body | 50 à 350 | -50 à 350 | 300 × 400px |
| dt | 100 à 300 | 0 à 300 | 200 × 300px |
| premier p | 150 à 250 | 50 à 150 | 100 × 100px |
| deuxième p | 150 à 250 | 150 à 250 | 100 × 100px |

### 2. Des bordures coupées en biais

`border-color` reçoit deux valeurs. La première va en haut et en bas, la deuxième à gauche et à droite. Là où deux bordures de couleurs différentes se rencontrent, le navigateur coupe l'angle le long d'une ligne qui va de l'angle extérieur à l'angle intérieur. Les bordures ont la même épaisseur partout, cette ligne est donc à 45°.

### 3. Un p, ce sont quatre triangles

html, body et dt prennent chacun 50px de chaque côté. Il reste 400 − 6 × 50 = 100px pour les p. Leurs propres bordures prennent 2 × 50 = 100px. Il n'y a plus de place à l'intérieur, et pas de texte pour leur donner de la hauteur. Chaque p est un carré de 100px fait de quatre triangles : bleu ardoise en haut et en bas, bleu clair à gauche et à droite.

### 4. Quatre boîtes sur la même ligne

Chaque boîte commence à l'angle intérieur de celle qui l'entoure. La coupe de l'une prolonge donc la coupe de l'autre. En haut à gauche :

| | de | à |
| --- | --- | --- |
| html | (0 ; -100) | (50 ; -50) |
| body | (50 ; -50) | (100 ; 0) |
| dt | (100 ; 0) | (150 ; 50) |
| premier p | (150 ; 50) | (200 ; 100) |

C'est une seule ligne droite, de 200px de large et 200px de haut. C'est la même chose en haut à droite, et en bas avec le deuxième p. Les quatre bordures sombres du haut se rejoignent en un seul grand triangle, et les quatre du bas aussi.

### 5. Monter de 100px

Sans marge sur html, l'image commence à y = 0 et la première pointe est à y = 200. `-25%0` fait tout monter de 100px. Un pourcentage dans une marge se calcule sur la largeur, même en haut et en bas : 25 % de 400px font 100px. Sur la hauteur, cela ferait 75px.

html fait 500px de haut dans tous les cas. C'est ce que demande son contenu : 2 × 100px pour les deux p, et 6 × 50px de bordures.

### 6. Ce que html et body montrent encore

100px, c'est exactement la bordure du haut de html plus celle de body. Les deux se retrouvent au-dessus du canevas. Leurs bordures du bas sont en dessous, de y = 300 à y = 400.

Sur le canevas, html et body ne peignent que du bleu clair : leurs bordures de gauche et de droite. J'ai vérifié avec d'autres couleurs : ils peignent 30 000 pixels chacun, soit un quart du canevas. Avec des bordures transparentes en haut et en bas de ces deux boîtes, aucun pixel ne change.

Le sombre vient des trois autres boîtes :

- le grand triangle du haut, c'est la bordure du haut de dt, puis celle du premier p ;
- le losange, c'est la bordure du bas du premier p, puis la bordure du haut du deuxième ;
- le grand triangle du bas, c'est la bordure du bas du deuxième p, puis celle de dt.

Aucune boîte n'a de fond. Les bordures couvrent tout le canevas : avec un fond rouge sur html, aucun pixel ne change.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| triangle du haut | 100 à 300 | 0 à 100 |
| losange | 150 à 250 | 100 à 200 |
| triangle du bas | 100 à 300 | 200 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La première couleur n'a pas de `#` : le mode quirks l'accepte dans `border-color`. La deuxième a le sien, mais il évite l'espace entre les deux. `3F4869 B8DCF0` donne la même image en 86 caractères aussi. Avec les deux `#`, la même image prend 87 caractères. Sans `#` ni espace (85 caractères), le navigateur ne voit plus deux couleurs, et les 120 000 pixels changent.
- Les couleurs ne sont pas dans `border`, qui n'en accepte qu'une. Avec `border:53q solid#3F4869;border-inline-color:#B8DCF0`, la même image prend 94 caractères.
- `border-color` doit venir après `border`, qui remet les couleurs à zéro. Placé avant (86 caractères aussi), les 120 000 pixels changent.
- `53q` prend un caractère de moins que `50px`, qui donne la même image en 87 caractères. C'est le bon nombre entier : avec `52q`, les bordures font 49px et 4 878 pixels changent ; avec `54q`, elles font 51px et 3 275 pixels changent.
- `margin:0` retire les 8px de body et les 16px des p. Sans lui (77 caractères), il y a des vides entre les boîtes, et 20 038 pixels changent.
- Sans la règle de html (71 caractères), tout est 100px plus bas, et 30 400 pixels changent.
- `-25%0` se passe d'espace après le `%`. `-100 0` en a besoin, et donne la même image en 87 caractères.
- Le 0 de `-25%0` garde html à 400px de large. Sans lui (85 caractères), html fait 600px de large, et 60 600 pixels changent.
- `&` vient après `*`. Les deux sélecteurs ont le même poids, la dernière règle gagne donc. Dans l'autre ordre (86 caractères aussi), html retrouve `margin:0`, et 30 400 pixels changent.
- `&` vise html ici, pour trois caractères de moins que `html`, qui donne la même image en 89 caractères.
- `<DT>` est un bloc qui peut contenir un p. `<DD>` et `<H1>` donnent la même image en 86 caractères aussi, et `<DIV>` en 87. `<P>` ne peut pas contenir un autre p : avec lui (85 caractères), les trois p se suivent dans body, et 20 400 pixels changent. Sans `<DT>` (82 caractères), les deux p font 200px de large, et 35 300 pixels changent.
- Avec un seul `<P>` (83 caractères), la moitié du bas perd ses triangles, et 25 100 pixels changent.
- Rien n'est fermé à la fin. Avec `}</STYLE>` en plus, la même image prend 95 caractères.

Les balises en capitales ne changent rien : en minuscules, j'obtiens la même image, en 86 caractères aussi.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 600 pixels diffèrent de la cible. Tous sont sur les lignes en biais. Pour 300 d'entre eux, l'écart est d'un seul niveau sur 255. Les 300 autres sont à mi-chemin entre les deux couleurs dans mon rendu, et tout bleu clair ou tout bleu ardoise sur la cible.

Le code n'a pas de texte, et la police ne change rien : avec une police monospace de 60px partout, j'obtiens la même image.

La page fait 400px de haut, elle défile donc. Si la barre de défilement prend de la place, 15px dans mon test, html ne fait plus que 385px de large. Sa marge fait alors -96,25px, et les deux p sont 3,75px plus bas.

La page ne doit pas avoir de doctype. Avec un doctype, la première couleur sans `#` n'est pas acceptée, et les 120 000 pixels changent. Avec un doctype et ce `#`, j'obtiens de nouveau la même image. Le juge de CSS Battle donne 100 % au code officiel.

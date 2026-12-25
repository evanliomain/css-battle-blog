---
title: "Une boîte presque toute en bordures : un dôme avec une porte en 129 caractères"
ref: 2025-02-12
permalink: /fr/2025/02/12/une-boite-presque-toute-en-bordures/
description: "Comment les bordures haute et basse de html, et un body vide remonté de 75px, dessinent le dôme, la barre et la porte de la cible CSS Battle du 12 février 2025."
target: /assets/targets/2025-02-12.png
target_url: https://cssbattle.dev/play/VqXOCNeNfxFirJcqZkpp
colors: ["#343d42", "#7c87d1"]
player: h_blierzt
chars: 129
score: 716.98
match: 100
code: |
  <stylE>*{background:#343D42;margin:-75 90 0}&{border-radius:9in 9in 0 0;border:solid#7C87D1;border-width:110 0 40;margin:40 90 90
---

La cible du 12 février montre un dôme bleu lavande sur un fond gris-bleu très sombre. Une porte rectangulaire est découpée dedans, et une barre de la même couleur se trouve 20px plus bas. H_Bliertz dessine le dôme et la barre avec une seule boîte : html, avec une bordure de 110px en haut et une de 40px en bas. body, vide et de la couleur du fond, monte sur la bordure du haut et fait la porte.

Les **Couleurs pédagogiques** permettent de distinguer les bordures de html et body.

{% include animations/2025-02-12.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                              /* html et body */
  background: #343D42;           /* le canevas, et la porte */
  margin: -75 90 0               /* seul body la garde : 40 × 95px */
}
& {                              /* html */
  border-radius: 9in 9in 0 0;    /* 864px, réduits à 110px */
  border: solid#7C87D1;          /* style et couleur */
  border-width: 110 0 40;        /* le dôme, pas de côtés, la barre */
  margin: 40 90 90               /* html : 220 × 170px */
```

## Comment ça marche

### 1. Deux règles, deux boîtes

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le `*` vise les deux. En dehors de toute autre règle, `&` vise html. Dans mon Chrome, `&` n'est pas prioritaire sur `*` : quand les deux règles donnent la même propriété, c'est la dernière qui gagne. html prend donc `40 90 90`, et body garde `-75 90 0`.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 310 | 40 à 210 | 220 × 170px |
| body | 180 à 220 | 75 à 170 | 40 × 95px |

Sur les côtés, 400 − 2 × 90 = 220px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 40 − 90 = 170px.

### 2. Le dessin est dans les bordures

`border:solid#7C87D1` donne un style et une couleur. `border-width:110 0 40` donne ensuite les épaisseurs : 110px en haut, 0 sur les côtés, 40px en bas.

Sur les 170px de html, les bordures en prennent 150. Les 20px qui restent sont l'intérieur de la boîte. Ils font l'espace vide entre le dôme et la barre.

### 3. 9in, réduits à 110px

`9in` fait 9 × 96 = 864px. Deux coins de 864px demandent 1 728px, et html ne fait que 220px de large. Le navigateur réduit les deux rayons du même facteur : 864 × 220 ÷ 1 728 = 110px. Les deux quarts de cercle se rejoignent au milieu, et le haut de html est un demi-cercle.

La bordure du haut fait 110px d'épaisseur, exactement le rayon. À l'intérieur, il ne reste rien de la courbe : le bas du dôme est une ligne droite à y = 150. Les deux dernières valeurs, `0 0`, laissent la barre rectangulaire.

### 4. body fait la porte

body est entre les deux bordures. Avec 90px de chaque côté, il reste 220 − 2 × 90 = 40px de large. Sans les -75px, il serait seulement dans l'espace vide, de y = 150 à y = 170.

La marge négative tire son bord supérieur vers le haut : 150 − 75 = 75. Son bas reste à y = 170, car body remplit la hauteur de html en mode quirks : 20 + 75 = 95px. body est peint après html, il couvre donc la bordure du haut.

### 5. Une couleur pour le canevas et la porte

Le fond de html va à tout le canevas. On le voit aussi dans l'espace vide, de chaque côté de body. body a la même couleur. Là où il couvre le dôme, sur 40 × 75px, on voit une porte.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| dôme | 90 à 310 | 40 à 150 | 220 × 110px |
| porte | 180 à 220 | 75 à 150 | 40 × 75px |
| barre | 90 à 310 | 170 à 210 | 220 × 40px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `border` puis `border-width` n'écrivent la couleur qu'une fois. Avec `border-top:110px solid#7C87D1;border-bottom:40px solid#7C87D1`, la même image prend 149 caractères.
- `border-width` accepte aussi les nombres sans unité, en mode quirks. `border-top` et `border-bottom` ne les acceptent pas : avec `110` et `40` dedans, les deux bordures disparaissent.
- `border` vient avant `border-width`. Dans l'autre sens (129 caractères aussi), `border` remet les épaisseurs à 3px, et 23 650 pixels changent.
- `9in` est une façon courte d'écrire « très rond ». Avec le rayon exact, `110px 110px 0 0`, la même image prend 133 caractères. Le rayon a besoin d'une unité : avec `110 110 0 0` (129 caractères), les coins sont carrés, et 5 425 pixels changent.
- Un pourcentage est plus court, mais il ne donne pas un cercle ici. Avec `50%50%0 0` (127 caractères), les coins font 110px de large et seulement 85px de haut, et 1 537 pixels changent.
- Il faut les quatre valeurs du rayon. Avec `9in` seul (121 caractères), la barre a aussi des coins ronds, et 6 528 pixels changent. Avec `9in 9in 0` (127 caractères), le coin en bas à gauche copie celui en haut à droite, et 4 487 pixels changent.
- La règle du `*` vient en premier. Avec les deux règles échangées (129 caractères aussi), html prend les marges de body, et 39 974 pixels changent. Avec `html` à la place de `&`, l'ordre ne compte plus, mais la même image prend 132 caractères.
- Le `*` peint le canevas et la porte d'un coup. Avec `body` à la place du `*` (132 caractères), le fond de body va au canevas, la porte disparaît, et 3 000 pixels changent.
- Le dernier `0` de `-75 90 0` arrête body à la barre. Avec `-75 90` (127 caractères), body descend 75px plus bas et coupe la barre en deux : 1 600 pixels changent.
- Le dernier `90` de `40 90 90` fixe la hauteur de html. Avec `40 90` (126 caractères), html fait 220px de haut, la barre descend de 50px, et 17 600 pixels changent.
- Les marges et les épaisseurs n'ont pas d'unité, grâce au mode quirks. Avec `px`, la même image prend 143 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 130 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 138 caractères.
- Le `E` majuscule de `<stylE>` n'économise rien. Majuscules et minuscules se valent dans un nom de balise, et `<style>` donne la même image en 129 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 415 pixels diffèrent de la cible. Ils sont tous à moins de 1px de la courbe du dôme. Les bords rectilignes sont identiques. La page n'a pas de texte, et rien ne dépend de la police : avec une police monospace de 60px sur tous les éléments, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et les épaisseurs sans unité sont ignorées, et 27 434 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur. html ne fait que 150px de haut, body n'a plus de hauteur du tout, l'espace vide et la porte disparaissent, et 11 800 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

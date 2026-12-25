---
title: "L'espace qui fait tenir deux triangles : quatre barres taillées en V en 126 caractères"
ref: 2025-04-22
permalink: /fr/2025/04/22/l-espace-qui-fait-tenir-deux-triangles/
description: "Comment un seul outline et un seul clip-path, partagés par body et un h1, dessinent les quatre barres de la cible CSS Battle du 22 avril 2025."
target: /assets/targets/2025-04-22.png
target_url: https://cssbattle.dev/play/PdtKJ7gdZvEqYRpATU36
colors: ["#5a9f48", "#2a2753"]
player: selenit
chars: 126
score: 720.37
match: 100
code: |
  <h1> <style>&{background:#5A9F48;*{outline:5ch solid#2A2753;margin:25%185;*{margin:0-70}clip-path:polygon(-384%0,483%0,50%100%
---

La cible du 22 avril montre quatre barres verticales bleu nuit sur un fond vert. Elles sont plates en haut, et un large V les coupe en bas. Les deux du centre sont longues, les deux de l'extérieur ne sont que de petits triangles. Ilya Streltsyn donne le même outline et le même clip-path à body et à un h1. body fait les deux longues barres, le h1 fait les deux triangles. Le h1 ne contient qu'un espace insécable : personne ne le voit, mais sans lui les triangles disparaissent.

Les **Couleurs pédagogiques** permettent de distinguer l'outline de body de celui du h1.

{% include animations/2025-04-22.html lang=page.lang %}

## Le code, aéré

```css
<h1>&nbsp;                    /* une ligne de texte invisible */
<style>
& {                           /* html */
  background: #5A9F48;        /* le vert, sur tout le canevas */
  * {                         /* body et h1 */
    outline: 5ch solid#2A2753; /* body : 40px, h1 : 80px */
    margin: 25%185;           /* body : 30 × 100px, au centre */
    * {                       /* h1 */
      margin: 0-70            /* 170px de large, dépasse de body */
    }
    clip-path: polygon(       /* body et h1 : un triangle sur chacun */
      -384%0,                 /* body : x = 69,8 ; h1 : x = -537,8 */
      483%0,                  /* body : x = 329,9 ; h1 : x = 936,1 */
      50%100%                 /* la pointe, en bas de la boîte */
```

## Comment ça marche

### 1. Deux boîtes transparentes

Le navigateur ajoute html, head et body. L'espace insécable et la balise `<style>` se retrouvent dans le h1. head et style ne sont pas affichés.

- `&` vise html. Il ne reçoit que le fond, qui va à tout le canevas. html n'a pas de clip-path, rien ne coupe donc le vert.
- Le premier `*` vise tout ce qui est dans html, donc body et h1.
- Le deuxième `*` descend d'un niveau de plus. Il vise h1, mais pas body.

`25%` est une part de la largeur du canevas, même en haut et en bas : 100px. Sur les côtés, il reste 400 − 2 × 185 = 30px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, et body remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 100 = 100px.

Le h1 reçoit les deux marges. Elles ont le même poids, c'est donc la dernière qui gagne : `0-70`, soit 0 et -70px. Le h1 commence en haut de body, et dépasse de 70px de chaque côté : 30 + 2 × 70 = 170px.

### 2. Un espace donne sa hauteur au h1

Un espace insécable compte comme du texte. Le h1 a une ligne, de 37px de haut dans mon Chrome. Un espace normal au début d'un bloc est supprimé : le h1 ferait 0px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| body | 185 à 215 | 100 à 200 | 30 × 100px |
| h1 | 115 à 285 | 100 à 137 | 170 × 37px |

### 3. Le même 5ch, deux outlines

Un outline se dessine autour d'une boîte, à l'extérieur, et ne prend pas de place. `ch` est la largeur d'un 0.

- Dans body, le texte fait 16px et un 0 fait 8px de large. `5ch` font 40px : l'outline va de x = 145 à x = 255.
- Le navigateur donne au h1 un texte de 2em, donc de 32px. Un 0 fait 16px de large et `5ch` font 80px : l'outline va de x = 35 à x = 365.

Les côtés de ces deux cadres sont les quatre barres : 145 à 185 et 215 à 255 pour body, 35 à 115 et 285 à 365 pour le h1. Les 30px entre 185 et 215 sont la boîte de body elle-même, qui est vide. Les 30px entre 115 et 145, et entre 255 et 285, sont dans la boîte du h1, là où l'outline de body n'arrive pas.

À ce stade, il y a beaucoup trop de bleu. Les deux cadres ont aussi un haut et un bas.

### 4. Un clip-path, deux triangles

Le clip-path vient après la règle intérieure, mais il appartient toujours au premier `*`. Il s'applique donc à body et au h1. Ses % se comptent sur chaque boîte, et peuvent en sortir :

| | point de gauche | point de droite | pointe |
| --- | --- | --- | --- |
| body | (69,8 ; 100) | (329,9 ; 100) | (200 ; 200) |
| h1 | (-537,8 ; 100) | (936,1 ; 100) | (200 ; 137) |

Le clip coupe aussi ce qui est peint hors de la boîte, donc l'outline. Les deux triangles commencent en haut des boîtes, à y = 100. C'est le haut plat des barres : le haut des deux cadres a disparu.

Le triangle du h1 est très large et très plat. Il se termine à y = 137, là où commence le bas de son cadre. Il ne reste que les deux côtés, sur 37px de haut au plus.

Le triangle de body est le V. Il coupe l'outline de body, et aussi le h1, qui est dans body. Le h1 est coupé deux fois. Sans son propre clip, le bas de son cadre remplirait le V sous y = 137, et 2 491 pixels changeraient.

### 5. Le V sur la cible

Sur la cible, les bords du V descendent de 0,77px pour chaque pixel sur le côté. Si on les prolonge, les deux lignes se rejoignent à la pointe du triangle de body, vers (200 ; 200). Les barres s'arrêtent avant, car la boîte de body est vide.

| | x | y du côté extérieur | y du côté intérieur |
| --- | --- | --- | --- |
| triangle de gauche | 70 à 115 | 100 | 134 |
| barre de gauche | 145 à 185 | 158 | 188 |
| barre de droite | 215 à 255 | 158 | 188 |
| triangle de droite | 285 à 329 | 100 | 134 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'espace insécable ne prend qu'un caractère. Sans lui (125 caractères), ou avec un espace normal, le h1 fait 0px de haut, son triangle est vide, et 1 627 pixels changent : les deux petits triangles disparaissent. Avec `height:37` sur le h1 à sa place, la même image prend 135 caractères. Écrit `&nbsp;`, elle en prend 131.
- Le h1 est là pour son gros texte. Avec `<p>` (125 caractères), la ligne ne fait que 18px de haut et l'outline 40px d'épaisseur. Les petits triangles sont coupés plus court, et 565 pixels changent.
- `5ch` est plus court que `40px`, et peut avoir deux tailles. Avec `40px` (127 caractères), l'outline du h1 s'arrête à x = 75, avant le bout du V, et 28 pixels changent.
- Les % du clip-path ont aussi deux tailles. Avec `-115px 0,145px 0` (130 caractères), le triangle du h1 va seulement de x = 0 à x = 260. Le triangle de droite disparaît, celui de gauche est coupé plus court, et 1 088 pixels changent.
- Le clip-path vient en dernier. Sa parenthèse et les accolades qui suivent peuvent rester ouvertes. Avec le clip-path avant la règle intérieure, la même image prend 127 caractères.
- Il doit être en dehors de la règle intérieure. À l'intérieur (126 caractères aussi), seul le h1 est coupé, et 14 529 pixels changent.
- Sans `*{margin:0-70}` (112 caractères), les petits triangles disparaissent, et les mêmes 1 627 pixels changent.
- `25%` prend un caractère de moins que `100` suivi de son espace. Avec `margin:100 185`, la même image prend 127 caractères.
- Pas d'espace après un `%`, ni avant un `-` ou un `#`. Avec `polygon(-384% 0,483% 0,50% 100%`, la même image prend 129 caractères. Avec `0 -70`, ou avec un espace avant le `#` de l'outline, elle en prend 127.
- Les règles sont imbriquées. Écrites côte à côte, avec `* *{` et `h1{`, la même image prend 130 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 130 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 137 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 276 pixels diffèrent de la cible. Ils sont tous sur les deux lignes du V, à moins de 1,5px. Les autres bords sont identiques.

Le plus grand écart est en bas des deux petits triangles. Le long de x = 115, la cible descend jusqu'à y = 134, mon rendu s'arrête à 132,8. C'est le triangle plat du h1 qui coupe ce coin. Avec une hauteur de 40px sur le h1 à la place de l'espace, 15 pixels changent à cet endroit, et le coin descend à 134,3.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 8 125 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 37px de haut, et 4 905 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

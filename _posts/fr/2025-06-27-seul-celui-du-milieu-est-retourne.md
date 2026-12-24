---
title: "Seul celui du milieu est retourné : trois L rouges en 117 caractères"
ref: 2025-06-27
permalink: /fr/2025/06/27/seul-celui-du-milieu-est-retourne/
description: "Comment html, body et p, avec une seule ombre et un seul miroir, dessinent les trois L rouges de la cible CSS Battle du 27 juin 2025."
target: /assets/targets/2025-06-27.png
target_url: https://cssbattle.dev/play/0jHOqAnxfqpeKfqeWDnU
colors: ["#394257", "#d24345"]
player: ludvig
chars: 117
score: 731.15
match: 100
code: |
  <p><STYLE>*{background:#394257;margin:15%40%30%120;box-shadow:-5ch -5ch#D44E;padding:60;*{scale:-1 1;margin:20-20-140
---

La cible du 27 juin montre trois L rouges de même taille sur un fond bleu gris foncé. Un premier est en haut à gauche, un autre plus bas à droite, et le dernier descend jusqu'au bord du bas, à gauche. Celui du milieu est retourné. Ludvig les dessine avec trois boîtes, html, body et p, qui partagent une seule ombre. Chaque boîte retire un carré de sa propre ombre, et il reste un L. Un miroir retourne body, et un second remet p à l'endroit.

Les **Couleurs pédagogiques** montrent quelle boîte fait quel L, et la **Vue large** montre la boîte de p qui dépasse du canevas.

{% include animations/2025-06-27.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* body > p, vide */
<STYLE>
* {                             /* html, body et p */
  background: #394257;          /* le canevas */
  margin: 15%40%30%120;         /* html : 60, 160, 120 et 120px */
  box-shadow: -5ch -5ch#D44E;   /* 40px à gauche, 40px en haut dans mon Chrome */
  padding: 60;                  /* des boîtes de 120 × 120px */
  * {                           /* body et p */
    scale: -1 1;                /* un miroir gauche-droite */
    margin: 20-20-140           /* 20px, -20px sur les côtés, -140px */
```

## Comment ça marche

### 1. Trois carrés vides

Le navigateur ajoute html, head et body. La balise `<STYLE>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Les pourcentages d'une marge se calculent toujours sur la largeur, ici 400px, même en haut et en bas :

- largeur : 400 − 120 − 160 = 120px ;
- hauteur : 300 − 60 − 120 = 120px.

Le padding prend 60 + 60 = 120px dans chaque sens. Il ne reste rien pour l'intérieur : il fait 0 × 0px. Dans mon Chrome, l'intérieur de body et celui de p font aussi 0 × 0px. Les trois boîtes sont donc des carrés de 120px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 120 à 240 | 60 à 180 | 120 × 120px |
| body | 160 à 280 | 140 à 260 | 120 × 120px |
| p | 120 à 240 | 220 à 340 | 120 × 120px |

### 2. Une boîte qui coupe sa propre ombre

`5ch` fait cinq fois la largeur d'un 0. Dans mon Chrome, cela donne 40px. L'ombre est aussi un carré de 120px, décalé de 40px vers la gauche et de 40px vers le haut.

Une ombre extérieure n'est jamais peinte sous sa propre boîte, même si la boîte est transparente. Quand je donne le fond à html seulement, et que je laisse body et p transparents, aucun pixel ne change. La boîte retire de son ombre un carré de 120 − 40 = 80px. Il reste un L, avec des branches de 40px d'épaisseur.

### 3. Des boîtes qui ne prennent pas de hauteur

L'intérieur de html est un simple point, en (180 ; 120). body part de là. Sa marge de -20px place son côté gauche à x = 160, et sa marge de 20px place son haut à y = 140.

La troisième valeur, -140px, est la marge du bas. body prend alors 20 + 120 − 140 = 0px de hauteur dans html, et html garde ses 120px de haut. Il se passe la même chose pour p dans body.

### 4. Un miroir, puis deux

`scale:-1 1` change la largeur en son opposé : c'est un miroir gauche-droite, autour du milieu de la boîte. Le `*` imbriqué le donne à body et à p, pas à html.

- html n'a pas de miroir. Son L a son angle en haut à gauche.
- body est retourné autour de x = 220. Sa boîte ne bouge pas, mais son ombre passe de gauche à droite. L'angle de son L est en haut à droite.
- p est dans body. Le miroir de body l'emporte avec lui : sa boîte passe de x = 200 à x = 120. Son propre miroir s'ajoute. Deux miroirs s'annulent, son L a donc le même sens que celui de html.

Sans aucun miroir (106 caractères), les trois L ont le même sens et descendent vers la droite, comme un escalier : 22 400 pixels changent.

Sur la cible, je mesure :

| L de | x | y | taille |
| --- | --- | --- | --- |
| html | 80 à 200 | 20 à 140 | 120 × 120px |
| body | 200 à 320 | 100 à 220 | 120 × 120px |
| p | 80 à 200 | 180 à 300 | 120 × 120px |

### 5. Un rouge qui laisse passer le bleu

`#D44E` a quatre chiffres. Le dernier est l'opacité : E vaut 14 sur 15, environ 93 %. Sur ce fond, mon Chrome affiche `#d24345`. Sans le E, `#D44` donne `#dd4444`, et les 24 000 pixels rouges changent tous.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule ombre est écrite pour trois boîtes. Sans p (114 caractères), le troisième L manque, et 8 000 pixels changent.
- Le miroir est écrit une seule fois, pour body et p. Avec un miroir sur body seulement, dans sa propre règle (122 caractères), le troisième L est retourné aussi : 12 800 pixels changent.
- `scale:-1 1` est court. Avec `transform:scaleX(-1)`, la même image prend 127 caractères.
- `#D44E` donne une couleur à six chiffres en cinq caractères. Avec `#D24345`, la même image prend 119 caractères.
- Un signe pour cent n'a pas besoin d'espace après lui. Avec `margin:60 160 120 120`, la même image prend 119 caractères.
- Les signes moins de `20-20-140` séparent les valeurs. Avec un espace avant le premier, la même image prend 118 caractères.
- `5ch` prend un caractère de moins que `40px`, et il est là deux fois. Avec `40px`, la même image prend 119 caractères.
- Sans les -140px (113 caractères), html fait 440px de haut et body 280px. Les branches verticales de leurs L descendent jusqu'en bas du canevas, et 9 600 pixels changent.
- Avec 0 à la place des -20px (116 caractères), le L du milieu est 20px trop à droite, et p ne bouge pas : 4 800 pixels changent.
- La seconde règle est imbriquée. Écrite après la première, avec `}* *{`, la même image prend 119 caractères.
- Les autres tailles n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 129 caractères.
- Pas d'espace avant le `#` de l'ombre. Avec un espace, la même image prend 118 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 127 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc légèrement décalées : son fond est `#3a4257`, pas `#394257`. Dans mon Chrome (version 159 au moment d'écrire), aucun canal ne s'écarte de plus de 7 niveaux sur 255 de la cible. Quand j'associe chaque pixel à la plus proche des deux couleurs, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et le padding sans unité sont ignorés, et il ne reste plus de rouge : 24 000 pixels changent. Avec un doctype et des `px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

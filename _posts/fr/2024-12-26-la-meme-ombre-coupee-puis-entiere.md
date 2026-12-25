---
title: "La même ombre, coupée puis entière : une équerre en 106 caractères"
ref: 2024-12-26
permalink: /fr/2024/12/26/la-meme-ombre-coupee-puis-entiere/
description: "Comment html et body, deux boîtes qu'on ne voit jamais, partagent une seule ombre pour dessiner l'équerre de la cible CSS Battle du 26 décembre 2024."
target: /assets/targets/2024-12-26.png
target_url: https://cssbattle.dev/play/7UaGZIxtoRFookRFmD6y
colors: ["#fae29e", "#5393bd"]
player: selenit
chars: 106
score: 745.65
match: 100
code: |
  .<style>*{margin:5%70 80 130;box-shadow:-32q 32q#FAE29E;*{background:#5393BD;margin:72%9%26 6;rotate:45deg
---

La cible du 26 décembre montre une équerre jaune pâle sur un fond bleu : une barre verticale, une barre horizontale, et une pente à 45° entre les deux. Ilya Streltsyn la dessine avec html et body, deux boîtes qu'on ne voit jamais. Elles partagent une seule ombre, décalée vers la gauche et vers le bas. Sous html, elle est coupée en grande partie, et il reste un L. Sous body, rien n'est coupé : c'est une barre entière, et une rotation de 45° en fait la pente.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres, et la **Vue large** montre ce que devient html sans le point au début du code.

{% include animations/2024-12-26.html lang=page.lang %}

## Le code, aéré

```css
.                                    /* un peu de texte pour body */
<style>
* {                                  /* html, et body aussi */
  margin: 5% 70 80 130;              /* html : 200 × 200px */
  box-shadow: -32q 32q #FAE29E;      /* 30,24px à gauche, 30,24px en bas */
  * {                                /* body */
    background: #5393BD;             /* va au canevas */
    margin: 72% 9% 26 6;             /* body : 176 × 30px */
    rotate: 45deg                    /* tourne la boîte et son ombre */
```

## Comment ça marche

### 1. Deux boîtes vides

Le premier `*` vise tous les éléments. Le `*` imbriqué ne vise que ce qui est dans un autre élément, donc pas html. head et style ne sont pas affichés. Il reste deux boîtes : html, qui reçoit la première règle, et body, qui reçoit les deux.

La page n'a pas de doctype, elle est donc en mode quirks. Les marges se passent d'unité, et html et body remplissent la hauteur qu'on leur donne, moins leurs marges. Une marge en % se compte sur la largeur du parent, même en haut : `5%` de 400 font 20px, et `72%` de 200 font 144px.

| | html | body |
| --- | --- | --- |
| marge en haut | 20px | 144px |
| marge à droite | 70px | 18px |
| marge en bas | 80px | 26px |
| marge à gauche | 130px | 6px |
| taille | 200 × 200px | 176 × 30px |
| x | 130 à 330 | 136 à 312 |
| y | 20 à 220 | 164 à 194 |

Ce sont les positions avant la rotation. html n'a pas de fond, le navigateur prend donc celui de body et en peint tout le canevas. Les boîtes elles-mêmes ne montrent rien. Tout ce qui est jaune est une ombre.

### 2. html : une ombre coupée en L

`32q`, ce sont 32 quarts de millimètre, soit 30,24px. L'ombre de html est une copie de sa boîte, de 200 × 200px, décalée d'autant vers la gauche et vers le bas.

Une ombre ne se peint jamais sous sa propre boîte, même si la boîte est transparente. Ici, les deux se recouvrent beaucoup : 200 − 30,24 = 169,76px dans chaque sens. Toute cette partie manque. Il ne reste qu'une bande à gauche et une bande en bas. C'est le L, avec des barres de 30,24px d'épaisseur.

### 3. body : une ombre qui reste entière

body a la même ombre, avec le même décalage. Mais body ne fait que 30px de haut. Une ombre qui descend de 30,24px est déjà complètement sortie de dessous. Il n'y a rien à couper : l'ombre est une barre pleine de 176 × 30px.

La hauteur de body sert donc à deux choses. Elle donne l'épaisseur de la pente, et elle garde l'ombre en un seul morceau.

### 4. La rotation envoie la barre à gauche

`rotate:45deg` tourne body autour de son centre, (224 ; 179). L'ombre fait partie du dessin, elle tourne donc aussi. Le décalage tourne avec elle : 30,24px à gauche et 30,24px en bas deviennent 42,76px tout droit vers la gauche.

La barre est maintenant inclinée à 45°, juste à côté de la boîte invisible de body. Son centre est en (181,24 ; 179).

Ses deux bouts sont coupés droit, et ils doivent se cacher dans le L :

- en haut, le bout est dans la barre verticale. Son sommet le plus haut est à x = 129,62, seulement 0,38px avant le bord de la barre ;
- en bas, le bout est sur la barre horizontale. Son sommet le plus bas est à y = 251,83, soit 1,59px sous la barre. C'est une toute petite pointe, 2 rangées de pixels dans mon Chrome.

### 5. À quoi sert le point

Le point est du texte. Il fait ouvrir body au navigateur, et il lui donne un contenu. Sans lui, body est vide, et dans mon Chrome html fait 318px de haut au lieu de 200. Son ombre grandit aussi, le bas du L sort du canevas, et la pente finit dans le vide. body ne bouge pas.

Un espace ordinaire ne suffit pas : l'analyseur HTML le supprime, et j'obtiens la même image que sans le point.

### 6. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| barre verticale, x | 99,76 à 130 | 100 à 130 |
| barre verticale, haut | 50,24 | 50 |
| barre horizontale, y | 220 à 250,24 | 220 à 250 |
| barre horizontale, bout à droite | 299,76 | 300 |
| pente, y où elle rejoint x = 130 | 106,55 à 148,97 | 107 à 149 |
| pente, x où elle rejoint y = 220 | 201,03 à 243,45 | 201 à 243 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'ombre est écrite une fois pour deux boîtes. Si seul html la porte, et si body est une boîte jaune posée à la place de la pente, `&{background:#5393BD;margin:5%70 80 130;box-shadow:-32q 32q#FAE29E;*{background:#FAE29E;margin:72%61 26-37;rotate:45deg`, le code prend 127 caractères avec le point et la balise, et 425 pixels changent.
- Le fond est dans la règle de body. Dans la première règle (106 caractères aussi), html le donne au canevas, et body peint sa propre boîte en bleu. Elle cache un morceau de la barre horizontale, et 1 409 pixels changent.
- Le point coûte un caractère. Sans lui (105 caractères), 5 976 pixels changent.
- Le 6 à gauche de body coûte deux caractères, avec son espace. Sans lui (104 caractères), la marge de gauche est de `9%` comme celle de droite, body fait 164px de large, le bout du haut de la pente sort de la barre verticale, et 1 550 pixels changent.
- `32q` prend un caractère de moins que `30px` ou `10vh`. Avec `-30px 30px` (108 caractères), 871 pixels changent, le long des bords et aux deux bouts de la pente.
- `72%` se termine par son propre séparateur. Avec `144 9%`, la même image prend 107 caractères. C'est pareil pour `9%` : avec `18` à la place, 107 aussi.
- `5%70` marche de la même façon. Avec `20 70`, la même image prend 107 caractères.
- `45deg` est l'écriture la plus courte que j'aie trouvée pour cette rotation. Avec `50grad`, la même image prend 107 caractères, et avec `.125turn`, 109.
- Avec `transform:rotate(45deg)`, la même image prend 117 caractères.
- Pas d'espace avant le `#` de l'ombre. Avec un espace, la même image prend 107 caractères.
- Les marges n'ont pas besoin d'unité en mode quirks. Avec `px`, la même image prend 116 caractères.
- La deuxième règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 108 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 116 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 710 pixels diffèrent de la cible :

- 668 sont sur les bords des formes, car les ombres ne tombent pas sur des pixels entiers. 4 d'entre eux appartiennent à la pointe sous la barre horizontale ;
- 2 autres sont la deuxième rangée de cette pointe ;
- 33 sont à l'intérieur du L, le long des bouts de la pente, et diffèrent d'un seul niveau sur 255 ;
- 7 sont le point. Mon Chrome le peint en noir, près de (164 ; 117), à droite de la pente. La cible n'a pas de point.

Le reste ne dépend pas de la police, tant que la ligne du point tient dans les 30px de body. Avec 20px sur html au lieu de 16px, seuls 16 pixels changent, tous autour du point. Avec 40px, la ligne fait 46px de haut, body grandit, et 8 567 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 29 402 pixels changent. Ajouter `px` ne suffit pas : html fait 188px de haut, body seulement 18px, et 5 706 pixels changent. Avec en plus une hauteur de 200px sur html et de 30px sur body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

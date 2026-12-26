---
title: "Le trou, trois fois plus grand, coupe la barre : un bouton marche/arrêt en 102 caractères"
ref: 2024-12-20
permalink: /fr/2024/12/20/le-trou-trois-fois-plus-grand-coupe-la-barre/
description: "Comment un seul dégradé radial, lu avec deux zooms, dessine l'anneau et la barre verticale de la cible CSS Battle du 20 décembre 2024."
target: /assets/targets/2024-12-20.png
target_url: https://cssbattle.dev/play/IuWJ0gm5roA8joqogHp6
colors: ["#3f4869", "#61a74e"]
player: eguiluz
chars: 102
score: 751.31
match: 100
code: |
  <style>*{*{zoom:3;margin:-110 61.6 60q}background:radial-gradient(1Q,#3f4869 53Q,#61a74e 0 5pc,#3f4869
---

La cible du 20 décembre ressemble à un bouton marche/arrêt : un anneau vert sur un fond bleu ardoise, et une barre verticale qui traverse le haut de l'anneau et descend dans le trou. David Eguiluz dessine l'anneau sur html et la barre sur body, avec un seul dégradé pour les deux. Sur body, tout est trois fois plus grand. Le trou de l'anneau devient si large que son bord paraît plat, et c'est lui qui coupe le haut de la barre.

Les **Couleurs pédagogiques** distinguent html de body, et la **Vue large** montre la partie de body au-dessus du canevas.

{% include animations/2024-12-20.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                         /* html et body */
  * {                       /* body seulement */
    zoom: 3;                /* chaque longueur × 3, le dégradé aussi */
    margin: -110 61.6 60q   /* haut -330px, côtés 184,8px, bas 170,1px */
  }
  background:
    radial-gradient(
      1Q,                   /* un cercle */
      #3f4869 53Q,          /* ardoise jusqu'à 50,1px, ou 150,2 sur body */
      #61a74e 0 5pc,        /* vert jusqu'à 80px, ou 240 sur body */
      #3f4869               /* ardoise au-delà */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et `<style>` ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second est imbriqué dedans, il ne vise donc que ce qui se trouve dans un autre élément : parmi les deux boîtes, c'est body.

La règle imbriquée vient d'abord, et le fond après. Une déclaration peut suivre une règle imbriquée : elle appartient toujours à la règle du dehors, html et body la reçoivent donc tous les deux.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et html et body remplissent la hauteur qu'on leur laisse. Voici ce que je lis :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 184,8 à 215,2 | -330 à 129,9 | 30,4 × 459,9px |

### 2. Un anneau sur html

Un `Q` est un quart de millimètre, 0,945px, et un `pc` fait 16px. Le dégradé est ardoise jusqu'à `53Q`, soit 50,1px, vert jusqu'à `5pc`, soit 80px, puis de nouveau ardoise. Son centre est celui du canevas, en (200 ; 150).

`1Q` est le rayon du dégradé, mais l'anneau est bien plus grand : des positions en Q ou en pc peuvent aller plus loin. Ici, il ne sert qu'à deux choses :

- une seule longueur demande un cercle, et pas une ellipse ;
- la dernière couleur ardoise n'a pas de position, elle serait donc au bout du rayon, à 0,945px. Elle ne peut pas être avant le vert, le navigateur la ramène donc à 80px. Le vert s'arrête là et l'ardoise y commence, sans fondu.

### 3. Tout est triplé sur body

`zoom:3` multiplie par 3 toutes les longueurs de body, celles de ses marges et celles de son fond :

| | écrit | à l'écran |
| --- | --- | --- |
| marge du haut | -110 | -330px |
| marges des côtés | 61.6 | 184,8px |
| marge du bas | 60q | 170,1px |
| trou | 53Q | 150,2px |
| bord de l'anneau | 5pc | 240px |

body commence 330px au-dessus du canevas et s'arrête 170,1px avant le bas, à y = 129,9. Le dégradé est centré sur body, son centre est donc à y = -100, loin au-dessus du canevas.

### 4. Une longue bande, verte aux deux bouts

body fait 30px de large, et son anneau 480px. body n'en montre qu'une bande étroite, qui passe par le centre :

| y | couleur |
| --- | --- |
| -330 à -250 | vert, hors du canevas |
| -250 à 50 | ardoise |
| 50 à 130 | vert : la barre |

La bande est la même en haut et en bas. Il y a donc une seconde barre, mais elle reste au-dessus du canevas.

### 5. Le trou coupe le haut, la boîte coupe le bas

Le haut de la barre est le bord du trou : −100 + 150,2 = 50,2. C'est un arc de cercle, mais avec un rayon de 150px, il est presque plat sur 30px. J'ai agrandi mon rendu 8 fois pour le voir : le bord est à y = 49,4 sur les côtés et à y = 50,1 au milieu. À la taille normale, cela ne se voit pas : dans mon rendu, la barre commence à y = 50 sur toute sa largeur.

Le bas de la barre est le bas de body. L'anneau de body irait jusqu'à y = 140, mais la boîte finit 10px avant. Le bord extérieur de cet anneau ne se voit donc jamais : avec du rouge à la place de la dernière couleur ardoise, sur body seulement, aucun pixel ne change.

Cela dit aussi à quoi sert chaque marge. Celle du bas règle le bas de la barre. Celle du haut règle son haut, mais de loin : quand body s'allonge ou raccourcit, son centre ne bouge que de la moitié. Avec -109 à la place de -110, body commence 3px plus bas, et la barre 1,5px plus bas.

### 6. Ardoise sur ardoise

Au-dessus de la barre, body est ardoise, de y = 0 à y = 50. L'anneau de html ne commence qu'à y = 70, body n'y recouvre donc que de l'ardoise. Avec une couleur transparente à la place de l'ardoise de body, aucun pixel ne change.

La barre traverse l'anneau de html, vert sur vert. Elle dépasse de 20px en haut, et elle descend de 30px dans le trou.

### 7. Sur la cible

| | x | y |
| --- | --- | --- |
| anneau, extérieur | 120 à 280 | 70 à 230 |
| anneau, intérieur | 150 à 250 | 100 à 200 |
| barre | 185 à 215 | 50 à 130 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le zoom économise un second fond. Avec `margin:50 185 170;background:#61a74e` sur body, la même image prend 112 caractères.
- Sans le zoom, et avec des marges de la même taille à l'écran, `-330 185 170` (94 caractères), l'anneau de body reste au-dessus du canevas. body y est tout ardoise, et il coupe l'anneau de html : 2 400 pixels changent, toute la surface de la barre.
- Toujours sans le zoom, `-130 185 170` (94 caractères) amène le vert de body à y = 50. Mais il s'arrête à y = 80, et son haut est nettement courbé. 1 532 pixels changent.
- Avec `zoom:2;margin:-115 92.5 85` (101 caractères), la barre commence au bon endroit, mais l'anneau de body s'arrête à y = 110, avant le bas de la boîte. 612 pixels changent.
- `60q` prend un caractère de moins que `56.7`, qui donne la même image. Avec `57` (101 caractères), la barre perd sa dernière ligne, et 44 pixels changent.
- Avec `62` sur les côtés (100 caractères), la barre ne fait que 28px de large, et 98 pixels changent. Avec `61`, elle fait 34px, et 202 pixels changent.
- La règle imbriquée vient en premier, son `}` suffit donc. À la fin, il faut `);` avant elle, et la même image prend 103 caractères.
- Les règles sont imbriquées. Avec deux règles séparées, `*` puis `body`, la même image prend 106 caractères.
- `53Q` prend un caractère de moins que `50px`, qui change 20 pixels. `5pc` prend un caractère de moins que `80px`, pour la même image.
- `1Q` est plus court que `circle`, et la dernière couleur se passe de position. Avec `circle` (106 caractères), le vert s'efface peu à peu jusqu'aux angles du canevas, et 97 777 pixels changent. Il faut un `0` après la dernière couleur, et la même image prend alors 108 caractères.
- Le `0` après `#61a74e` remplace un second `53Q`. Avec `53Q`, la même image prend 104 caractères. Sans rien (100 caractères), l'ardoise devient verte peu à peu, et 13 671 pixels changent.
- Les marges en pixels n'ont pas d'unité. Avec `px`, la même image prend 106 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 112 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 414 pixels diffèrent de la cible. Ils sont tous sur les deux cercles de l'anneau : 156 autour du trou et 258 sur le bord extérieur. Dans mon rendu, les deux cercles ne sont pas lissés, et ceux de la cible le sont. Sur la barre, aucun pixel ne diffère.

La page ne défile pas, et la police par défaut ne change rien.

Elle ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 21 218 pixels changent. Ajouter `px` ne suffit pas : html et body n'ont plus de hauteur, et le canevas est tout blanc. Avec `height:153.3px` sur body en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

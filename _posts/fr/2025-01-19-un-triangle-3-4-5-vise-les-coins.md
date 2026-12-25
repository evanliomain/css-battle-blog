---
title: "Un triangle 3-4-5 vise les coins : un carré et deux quarts de disque en 120 caractères"
ref: 2025-01-19
permalink: /fr/2025/01/19/un-triangle-3-4-5-vise-les-coins/
description: "Comment une seule bordure, pleine sur html et en pointillés sur body, et une rotation de 37 degrés dessinent le carré et les deux quarts de disque de la cible CSS Battle du 19 janvier 2025."
target: /assets/targets/2025-01-19.png
target_url: https://cssbattle.dev/play/TRefBi9dFm6BDe2shLZM
colors: ["#328fc1", "#fade8b"]
player: gunnar
chars: 120
score: 727.45
match: 100
code: |
  <style>*{zoom:2;border:var(--b,solid)35px#FADE8B;margin:40 65;*{background:#328FC1;margin:-99-80;--b:dotted;rotate:37deg
---

La cible du 19 janvier montre un carré jaune pâle au centre d'un fond bleu, avec un quart de disque du même jaune dans le coin en haut à gauche, et un autre dans le coin en bas à droite. Gunnar Bittersmann dessine tout avec une seule bordure, partagée par html et body. Sur html, elle est pleine et fait le carré. Sur body, elle est en pointillés, et deux fois plus épaisse. Deux de ses points tombent sur les coins du canevas après une rotation de 37 degrés, grâce à un triangle 3-4-5.

La **Vue large** montre les huit points, et les **Couleurs pédagogiques** permettent de distinguer les deux bordures.

{% include animations/2025-01-19.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                /* html et body */
  zoom: 2;                         /* html ×2, body ×4 */
  border: var(--b, solid)35px#FADE8B; /* html : 70px, body : 140px */
  margin: 40 65;                   /* html : 80px et 130px */
  * {                              /* body seulement */
    background: #328FC1;           /* va au canevas */
    margin: -99 -80;               /* body : -396px et -320px */
    --b: dotted;                   /* des points au lieu du trait plein */
    rotate: 37deg                  /* deux points vont dans les coins */
```

## Comment ça marche

### 1. Deux boîtes, deux zooms

Le navigateur ajoute html, head et body. head et style reçoivent aussi les règles, mais ils ne sont pas affichés. Il reste deux boîtes : html, et body à l'intérieur. Le premier `*` vise les deux. Le `*` imbriqué vise ce qui est dans un autre élément, donc body et pas html.

`zoom:2` est sur les deux, et les zooms imbriqués se multiplient. Chaque longueur est doublée sur html, et multipliée par 2 × 2 = 4 sur body :

| | dans le code | html | body |
| --- | --- | --- | --- |
| bordure | 35px | 70px | 140px |
| marge de html | 40 65 | 80px 130px | |
| marge de body | -99 -80 | | -396px -320px |

Une seule bordure écrite donne donc deux épaisseurs.

### 2. html n'est que bordure

Les marges laissent 400 − 2 × 130 = 140px en largeur. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 80 = 140px.

La bordure prend 70px de chaque côté, donc 2 × 70 = 140px. Il ne reste plus de place à l'intérieur : le contenu de html fait 0 × 0px. Ce que je vois est un carré plein, fait uniquement de bordure.

### 3. body grandit autour du centre

body se trouve dans ce contenu vide, pile au centre du canevas. Ses marges sont négatives, elles s'ajoutent donc :

- en largeur, 0 + 2 × 320 = 640px ;
- en hauteur, 0 + 2 × 396 = 792px, car body remplit aussi la hauteur de html en mode quirks.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 130 à 270 | 80 à 220 | 140 × 140px |
| body, avant la rotation | -120 à 520 | -246 à 546 | 640 × 792px |

Les deux boîtes ont le même centre : (200 ; 150).

### 4. Une bordure, deux styles

`var(--b,solid)` lit la variable `--b`, ou prend `solid` quand elle n'existe pas. Seule la règle imbriquée la définit. html a donc une bordure pleine, et body une bordure en pointillés.

Un point est aussi large que la bordure : 140px, donc un rayon de 70px. Sur un côté de 640px ou de 792px, mon Chrome place trois points : un à chaque bout et un au milieu. Les points des bouts sont partagés par deux côtés. Cela fait huit points autour de body.

### 5. Le triangle 3-4-5

Les points au milieu des côtés gauche et droit touchent le bord de body. Leur centre est 70px plus à l'intérieur : à 320 − 70 = 250px du centre du canevas. Voilà à quoi sert le -80.

Un coin du canevas est à 200px sur le côté et à 150px vers le haut. En ligne droite :

200² + 150² = 40 000 + 22 500 = 62 500 = 250²

Le coin est donc aussi à 250px pile du centre. C'est le triangle 3-4-5, en 50 fois plus grand. Les points sont à la bonne distance, body n'a plus qu'à tourner. L'angle de ce triangle est de 36,87°, et `37deg` est le nombre entier le plus proche.

La rotation amène le centre du point de gauche de (-50 ; 150) à (0,34 ; -0,45), soit à 0,57px du coin (0 ; 0). Le point de droite fait pareil de l'autre côté, près de (400 ; 300). Le canevas montre un quart de chacun. html ne tourne pas, le carré reste donc droit.

### 6. Les six autres points

Ils finissent tous hors du canevas. Les plus proches sont les points du milieu des côtés haut et bas : ils s'arrêtent 40px au-dessus et 40px au-dessous du canevas. Les quatre points des coins de body sont à plus de 120px.

Voilà à quoi sert le -99. Il doit être assez grand pour éloigner ces points, mais pas trop : sinon Chrome ajoute un quatrième point sur les côtés gauche et droit, et aucun n'est plus au milieu. J'ai essayé d'autres valeurs :

| marge verticale | ce qui se passe |
| --- | --- |
| -64 | deux points sur les côtés gauche et droit, aucun au milieu |
| -86 | trois points, mais ceux du haut et du bas entrent de 1px dans le canevas |
| -87 à -101 | la même image |
| -102 | quatre points sur les côtés gauche et droit, aucun au milieu |

### 7. body est transparent

body couvre tout le canevas et il est peint après html. Le carré se voit quand même : html n'a pas de fond, celui de body va donc au canevas, et body ne le peint pas dans sa propre boîte.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| carré | 130 à 270 | 80 à 220 |
| quart de disque en haut à gauche | 0 à 70 | 0 à 70 |
| quart de disque en bas à droite | 330 à 400 | 230 à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `zoom:2` prend 7 caractères avec son point-virgule, et donne les deux épaisseurs. Sans zoom, l'épaisseur doit passer dans la variable : `var(--b,solid 75q)`, puis `--b:dotted 35vw`, avec les marges `80 130` et `-396-320`. La même image prend 121 caractères.
- La variable évite une deuxième déclaration. Avec `border:solid 35px#FADE8B`, et `border-style:dotted` dans la règle imbriquée, la même image prend 121 caractères.
- Le repli économise aussi une déclaration. Avec `--b:solid` dans la première règle et `var(--b)`, la même image prend 124 caractères.
- Sans `--b:dotted` (109 caractères), body a une bordure pleine, et 2 825 pixels changent : deux triangles remplissent les coins.
- `37deg` est assez proche. Avec `36deg`, 631 pixels changent, et avec `38deg`, 605. L'angle exact, `36.87deg`, prend 123 caractères et ne touche qu'aux bords des disques : 293 pixels changent.
- Le fond doit être dans la règle imbriquée. Dans la première règle (120 caractères aussi), body le peint dans sa boîte, et le carré disparaît : 19 600 pixels changent.
- La rotation doit y être aussi. Dans la première règle (120 caractères aussi), html tourne de 37 degrés et body de 74, et 14 675 pixels changent.
- `margin:40 65` doit venir avant la règle imbriquée. À la fin (120 caractères aussi), cette marge remplace les marges négatives de body, et 18 988 pixels changent.
- `35px` garde son unité. Avec `35` tout seul (118 caractères), la bordure n'est pas valide, et 27 388 pixels changent. `37q` est plus court (119 caractères), mais donne une bordure de 69px sur html : il y a un trou de 2 × 2px au milieu du carré, les disques sont plus petits, et 635 pixels changent.
- Le signe moins sépare `-99-80`, la parenthèse sépare `)35px`, et le `#` commence la couleur. Avec un espace à l'un de ces endroits, la même image prend 121 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 129 caractères.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 122 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 130 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les formes sont à la bonne place. Le fichier de la cible a un léger bruit, comme une image compressée, et son bleu est `#318fc2`, à un niveau de `#328fc1` sur le rouge et sur le bleu. Je ne compte donc que les pixels qui diffèrent de plus de 30 niveaux sur 255. Il y en a 221 : 217 le long des deux courbes, et 4 juste à côté du carré, dans le bruit. Avec un carré et deux disques parfaits de 140px, centrés exactement sur les coins, j'en compte 219.

body, une fois tourné, dépasse largement du canevas, et la page défile donc : elle fait 694 × 659px. Si votre navigateur affiche des barres de défilement qui prennent de la place, elles cachent les bords droit et bas. Dans mon essai, les formes n'ont pas bougé.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 83 709 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, il ne fait que 280px de haut, et 24 961 pixels changent. Avec `height:128px` en plus sur body, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

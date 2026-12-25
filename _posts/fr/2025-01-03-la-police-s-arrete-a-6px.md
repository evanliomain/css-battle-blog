---
title: "La police s'arrête à 6px : une flèche bleue en 142 caractères"
ref: 2025-01-03
permalink: /fr/2025/01/03/la-police-s-arrete-a-6px/
description: "Comment une seule image de bordure, unie sur html et percée de deux anneaux sur body, dessine la flèche bleue de la cible CSS Battle du 3 janvier 2025."
target: /assets/targets/2025-01-03.png
target_url: https://cssbattle.dev/play/aTeiClAJnbFVNttbeacP
colors: ["#469dba", "#f5e3b5"]
player: selenit
chars: 142
score: 703.34
match: 100
code: |
  <style>*{background:#469DBA;border-image:radial-gradient(2%4%at 75%,#F5E3B5 20ch,#0000 0 30vw,#F5E3B5)75%180/60ch/30vw;*{margin:60 80;font:2%a
---

La cible du 3 janvier montre une flèche bleue pointée vers la droite, sur un fond beige. Le dos de sa pointe est courbe, et ses deux coins avant sont creusés en quart de cercle. Ilya Streltsyn donne le même fond bleu et la même `border-image` à html et à body. Seule la taille de la police change, et certaines longueurs de l'image la suivent. Sur html, l'image est une feuille beige unie. Sur body, elle a deux anneaux transparents, et le bleu se voit au travers.

Les **Couleurs pédagogiques** permettent de distinguer l'image de html et celle de body, et la **Vue large** montre les anneaux en entier.

{% include animations/2025-01-03.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  background: #469DBA;          /* le bleu */
  border-image:
    radial-gradient(
      2% 4% at 75%,             /* sur body, 1,75 fois plus haut que large */
      #F5E3B5 20ch,             /* beige : 160px sur html, 60px sur body */
      #0000 0 30vw,             /* transparent, jusqu'à 120px */
      #F5E3B5                   /* beige à nouveau */
    )
    75% 180                     /* découpes : 75 % en haut et en bas, 180px sur les côtés */
    / 60ch                      /* épaisseurs : 480px sur html, 180px sur body */
    / 30vw;                     /* débord : 120px de plus de chaque côté */
  * {                           /* body seulement */
    margin: 60 80;              /* 240 × 180px */
    font: 2% a                  /* 6px dans mon Chrome */
```

## Comment ça marche

### 1. Deux boîtes bleues

Il n'y a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le `*` imbriqué ne vise que ce qui est à l'intérieur de html : seul body reçoit les marges et la petite police.

La page n'a pas de doctype, elle est donc en mode quirks. html et body y remplissent la hauteur disponible, moins leurs marges.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 80 à 320 | 60 à 240 | 240 × 180px |

La boîte de body est exactement la place que prend la flèche. Le fond de html va à tout le canevas. Tout est donc bleu au départ, et le beige est peint par-dessus.

### 2. La police s'arrête à 6px

`ch` est la largeur d'un 0. Avec la police de 16px de html, il fait 8px dans mon Chrome.

`font:2%a` demande 2 % de 16px, soit 0,32px. Mon Chrome ne descend pas si bas avec un pourcentage : il donne à body une police de 6px, et `ch` y fait 3px. Avec `1%` ou `37%`, j'obtiens aussi 6px, et la même image. Avec `38%`, elle fait 6,08px.

Deux longueurs de l'image de bordure sont en `ch`, elles changent donc d'une boîte à l'autre :

| | html | body |
| --- | --- | --- |
| police | 16px | 6px |
| `20ch` | 160px | 60px |
| `60ch` | 480px | 180px |
| `30vw` | 120px | 120px |

### 3. Sur html, l'anneau n'a pas de place

Le dégradé est beige jusqu'à `20ch`, transparent jusqu'à `30vw`, puis beige à nouveau. Sur html, le beige va jusqu'à 160px, et la partie transparente devrait s'arrêter à 120px. Un arrêt de couleur ne peut pas revenir en arrière, il est donc ramené à 160px lui aussi. Il ne reste rien entre les deux, et l'image est toute beige.

Le `30vw` de la fin est le débord : l'image sort de la boîte de 120px de chaque côté. Sa zone fait 640 × 540px, bien plus que le canevas.

Les épaisseurs de `60ch`, 480px, sont trop grandes : il n'y a pas la place pour deux dans 540px. Le navigateur les réduit toutes dans la même proportion, à 270px. Les morceaux du haut et ceux du bas se touchent alors à y = 150, et html est couvert d'un bout à l'autre. Le canevas est maintenant beige.

### 4. Sur body, l'anneau s'ouvre

body est peint par-dessus html, d'abord son fond bleu, puis son image. La zone de l'image fait 240 + 2 × 120 = 480px de large et 180 + 2 × 120 = 420px de haut. Elle va de x = -40 à 440, et de y = -60 à 360.

Cette fois, le beige s'arrête à 60px, et la partie transparente va jusqu'à 120px. Il y a un anneau. Ces longueurs se mesurent sur l'axe horizontal. L'ellipse du dégradé est minuscule, 2 % de 480 sur 4 % de 420, soit 9,6 × 16,8px, mais elle fixe les proportions : 1,75 fois plus haut que large.

`at 75%` place le centre à 0,75 × 480 = 360px de la gauche de l'image. Dans le canevas, c'est x = 320, le bord droit de body.

### 5. L'ellipse devient un cercle

`75%180` dit où couper l'image : à 315px du haut et du bas, à 180px de la gauche et de la droite. `60ch` donne les tailles dans la page : 180px sur les quatre côtés.

- En largeur, les morceaux des côtés passent de 180px à 180px. Les 120px entre eux restent 120px. Rien ne change.
- En hauteur, chaque morceau passe de 315px à 180px : × 4/7.

1,75 × 4/7 = 1. L'anneau devient rond, avec des rayons de 60px et 120px.

Le centre était à 210px du haut de l'image. Il est maintenant à 210 × 4/7 = 120px, donc à y = -60 + 120 = 60. C'est le coin en haut à droite de body. Pour les morceaux du bas, c'est pareil depuis l'autre bout : y = 240, le coin en bas à droite.

### 6. La bande qui ne reçoit rien

Les morceaux du haut vont de y = -60 à 120, ceux du bas de y = 180 à 360. Entre eux, il reste 420 − 2 × 180 = 60px. Les découpes de 75 % se recouvrent dans l'image : il n'y a donc rien à mettre à gauche, à droite ou au milieu. Cette bande reste vide.

Sur body, cela donne :

- la bande montre le bleu de x = 80 à x = 320 : la tige et le bout plat ;
- les deux anneaux montrent le bleu à l'intérieur de la boîte : la pointe ;
- les cercles extérieurs, de 120px de rayon, font le dos courbe de la pointe ;
- les disques intérieurs, de 60px de rayon, creusent les deux coins avant.

Les anneaux et la bande dépassent aussi de la boîte de body. Là, c'est le beige de html qui se voit. Sans l'image de html, le bleu du canevas passerait au travers, et 25 620 pixels changent.

Il n'y a pas besoin de bordure : l'épaisseur calculée est de 0px sur les deux boîtes. L'image est peinte quand même, car ses épaisseurs sont des longueurs.

Sur la cible, je mesure :

| | valeur |
| --- | --- |
| tige | à partir de x = 80, y = 120 à 180 |
| pointe | x = 200 à 320, y = 60 à 240 |
| bout plat | x = 320, y = 120 à 180 |
| dos de la pointe | cercles de 120px de rayon, centres (320 ; 60) et (320 ; 240) |
| coins creusés | cercles de 60px de rayon, mêmes centres |

Les courbes de la cible suivent ces quatre cercles, à moins de 0,7px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule image de bordure a deux rôles. Avec l'image sur body seulement, en `60px` et `45vw`, et un fond beige sur html, la même image prend 152 caractères. Le beige est alors écrit trois fois.
- `20ch` doit suivre la police. Avec `60px` (142 caractères aussi), html a son propre anneau, et 15 498 pixels changent.
- `60ch` aussi. Avec `180px` (143 caractères), l'image de html ne couvre plus tout le canevas. Du bleu se voit à gauche et à droite de la flèche, et 13 548 pixels changent.
- Sans la police (133 caractères), body est tout beige comme html, la flèche disparaît, et 22 524 pixels changent.
- `2%a` prend deux caractères de moins que `6px a`, qui donne la même image en 144 caractères. En pixels, il n'y a pas de minimum : avec `1px a` (144 caractères), les épaisseurs ne font que 30px, l'image n'atteint plus body, et body est un simple rectangle bleu. 20 676 pixels changent.
- `em` n'a pas de minimum non plus. Avec `10em` à la place de `20ch`, de même longueur, html a les mêmes 160px, mais body n'a que 3,2px. Les coins avant ne sont plus creusés, et 5 636 pixels changent.
- `font` a besoin d'un nom, et `a` suffit. Sans lui (141 caractères), la déclaration est ignorée, et la flèche disparaît. Avec `font-size:2%`, la même image prend 146 caractères.
- `2%4%` ne compte que par ses proportions. Avec `1%2%`, de même longueur, j'obtiens la même image. Avec un cercle, `1q at` (141 caractères), les anneaux sont trop plats, et 3 938 pixels changent.
- Sans `at 75%` (136 caractères), les anneaux sont au milieu de body, et 18 260 pixels changent.
- `75%` prend un caractère de moins que `315 ` avec son espace, pour la même image. Avec `74%`, 290 pixels changent, et avec `76%`, 328.
- Sans `180` (139 caractères), les côtés prennent eux aussi 75 % de la largeur, et 25 424 pixels changent.
- `30vw` prend un caractère de moins que `120px`, deux fois, pour la même image. Sans le débord (137 caractères), l'image est écrasée dans la boîte de body, et 18 288 pixels changent.
- Les épaisseurs ont besoin d'une unité. Avec `60` (140 caractères), elles valent 60 fois la bordure, donc 0, et tout le canevas reste bleu.
- Le `0` rend le bord du disque net. Sans lui (140 caractères), le beige se fond dans le bleu, et 8 100 pixels changent. La dernière couleur se passe de position : avec `#F5E3B5 0`, la même image prend 144 caractères.
- `#0000` est la façon courte d'écrire `transparent`, qui donne la même image en 148 caractères.
- La seconde règle est imbriquée dans la première. Avec `}* *{` à la place de `;*{`, la même image prend 144 caractères.
- Pas d'espace après un `%` ou une `)` : dans `2%4%at`, dans `)75%180`, dans `2%a`. Chacun ajouterait un caractère, pour la même image.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 146 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 152 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son bleu est surtout `#469db9`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 74 pixels diffèrent alors de la cible. Ils sont tous sur les courbes, à moins de 0,5px des quatre cercles. Les bords droits sont identiques.

Il n'y a pas de police nommée `a` sur mon ordinateur. Mon Chrome prend donc Times, où la largeur d'un 0 est la moitié de la taille de la police. Avec Arial sur body, `ch` est un peu plus large, et 12 120 pixels changent.

Le minimum de 6px dépend aussi de html. Si je donne à html une police de 20px, body en reçoit vraiment 2 %, soit 0,4px. La flèche devient un simple rectangle, et 20 676 pixels changent.

Tout tient dans la fenêtre, la page ne défile donc pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 58 240 pixels changent. Ajouter `px` ne suffit pas : body fait 0px de haut, et 62 400 pixels changent. Avec des hauteurs de 300px et de 180px en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

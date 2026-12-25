---
title: "La pilule du milieu porte le miroir : six pilules en 156 caractères"
ref: 2025-02-04
permalink: /fr/2025/02/04/la-pilule-du-milieu-porte-le-miroir/
description: "Comment quatre boîtes vides avec une seule bordure, et un miroir centré sur body, dessinent les six pilules indigo de la cible CSS Battle du 4 février 2025."
target: /assets/targets/2025-02-04.png
target_url: https://cssbattle.dev/play/t70r2jxadGWiytMPzJxz
colors: ["#4b4d88"]
player: selenit
chars: 156
score: 690.43
match: 100
code: |
  <p><p><style>*{border:solid 5vh#4B4D88;border-radius:1in;margin:230 74;*{margin:-125 96 65;-webkit-box-reflect:left -100%;*{margin:32 38-162-98;rotate:45deg
---

La cible du 4 février montre six pilules indigo sur un fond blanc, toutes de 30px d'épaisseur : une longue barre en bas, une courte pilule verticale au milieu, et quatre pilules penchées autour, deux de chaque côté. Ilya Streltsyn en dessine quatre avec quatre boîtes vides : html, body et deux p. body est la pilule du milieu, et c'est aussi body qui porte le miroir : son reflet retombe pile sur lui-même, et donne aux deux p leurs jumeaux à droite.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes et l'image dans le miroir.

{% include animations/2025-02-04.html lang=page.lang %}

## Le code, aéré

```css
<p><p>
<style>
* {                                    /* html, body et les deux p */
  border: solid 5vh#4B4D88;            /* 15px */
  border-radius: 1in;                  /* 96px demandés, 15px obtenus */
  margin: 230 74;                      /* html : 252 × 30px */
  * {                                  /* body et les deux p */
    margin: -125 96 65;                /* body : 30 × 60px */
    -webkit-box-reflect: left -100%;   /* un reflet, sur la boîte elle-même */
    * {                                /* les deux p */
      margin: 32 38-162-98;            /* haut, droite, bas, gauche */
      rotate: 45deg
```

## Comment ça marche

### 1. Quatre boîtes, trois niveaux

Un `<p>` ne peut pas en contenir un autre, donc le second `<p>` ferme le premier. body reçoit deux p vides, l'un après l'autre. Le `<style>` se retrouve dans le second, et il n'est pas affiché. Il reste quatre boîtes : html, body et deux p.

Chaque `*` imbriqué commence un niveau plus bas :

- le premier `*` vise tout : html, body, les deux p ;
- le deuxième vise ce qui est dans html : body et les deux p ;
- le troisième vise ce qui est dans body : les deux p.

`*` ne pèse rien, les trois règles ont donc le même poids, et la dernière gagne. La bordure et l'arrondi sont écrits une fois, et les quatre boîtes les gardent. La marge est écrite trois fois : html, body et les p ont chacun la leur.

Voici ce que je mesure dans mon Chrome, avant la rotation des p et sans le miroir :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 74 à 326 | 230 à 260 | 252 × 30px |
| body | 185 à 215 | 120 à 180 | 30 × 60px |
| premier p | 102 à 162 | 167 à 197 | 60 × 30px |
| second p | 102 à 162 | 67 à 97 | 60 × 30px |

### 2. Une pilule faite de bordures

`5vh` fait 5 % des 300px du canevas : 15px. Quand une boîte a une hauteur de 0, sa bordure du haut et sa bordure du bas se touchent. Elles font une bande pleine de 30px.

`1in` fait 96px. C'est trop pour des boîtes de 30px d'épaisseur, le navigateur réduit donc tous les rayons à 15px, la moitié de l'épaisseur. Les bouts sont des demi-cercles.

Il n'y a aucun fond. Le canevas reste blanc, et la bordure de html reste autour de html.

### 3. html est la barre

74px de chaque côté laissent 400 − 2 × 74 = 252px. La page n'a pas de doctype, elle est donc en mode quirks : html remplit la hauteur de la fenêtre, moins ses marges. Mais `230` en haut et `230` en bas, c'est plus que les 300px du canevas. Il ne reste rien pour la hauteur, seulement les deux bordures.

### 4. body est la pilule du milieu

Le contenu de html fait 0px de haut, à y = 230 + 15 = 245, et 222px de large.

- 96px de chaque côté laissent 222 − 2 × 96 = 30px. C'est juste assez pour les deux bordures des côtés, et le contenu fait 0px de large.
- En mode quirks, body remplit la hauteur de html, moins ses propres marges : 0 + 125 − 65 = 60px. Cette hauteur ne vient pas des p : sans eux, body est tout aussi haut.

Le haut est à 245 − 125 = 120, et le bas 65px au-dessus du milieu de la barre, à 180.

### 5. Deux p, à 100px l'un de l'autre

Le contenu de body commence en (200 ; 135). Il fait 0px de large, mais la marge gauche de -98px élargit un p, et les 38px de droite en reprennent une partie : 0 + 98 − 38 = 60px. Le p va de x = 102 à x = 162.

Le premier p est 32px plus bas que le contenu de body : 135 + 32 = 167. Il fait 30px de haut, il s'arrête donc à 197.

Entre les deux p, la marge du bas du premier et la marge du haut du second fusionnent. L'une est négative, elles s'additionnent donc : 32 − 162 = -130px. Le second p commence à 197 − 130 = 67, exactement 100px au-dessus du premier.

Ensuite, `rotate:45deg` tourne chaque p autour de son centre, (132 ; 182) et (132 ; 82).

### 6. Le miroir au milieu

`-webkit-box-reflect:left` dessine une image retournée de body, avec ses deux p, contre son côté gauche. Le miroir est alors à x = 185 : l'image de body va de 155 à 185, et celles des p sont centrées à x = 2 × 185 − 132 = 238.

La seconde valeur est l'écart entre la boîte et son image. Le pourcentage compte sur la largeur de la boîte, 30px pour body. Avec `-100%`, l'image revient de 30px vers la droite, et le miroir passe à x = 200, au milieu du canevas :

- body est centré là, son image tombe donc pile sur lui ;
- les images des p sont centrées à x = 2 × 200 − 132 = 268, là où la cible a ses deux pilules de droite.

L'image n'est que de la peinture. La page a la même taille avec ou sans elle, et `elementFromPoint` trouve html, pas un p, au milieu des pilules de droite.

### 7. Chaque p a aussi son miroir

Le deuxième `*` vise aussi les p, ils ont donc le même reflet. Le pourcentage compte cette fois sur leur propre largeur, 60px, et le miroir tourne avec eux. Chaque p est symétrique, son image tombe donc pile sur lui.

Il en reste une petite trace. Avec `-webkit-box-reflect:unset` sur les p, 620 pixels changent, tous sur les bords des quatre pilules penchées, de 56 niveaux sur 255 au plus. Ils sont plus foncés dans le code officiel : les pixels adoucis des bords sont peints deux fois.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le miroir dessine deux pilules sur six. Sans `-webkit-box-reflect:left -100%;` (125 caractères), les pilules de droite disparaissent, et 3 828 pixels changent.
- J'ai essayé sans le miroir, avec quatre p. Les deux derniers reçoivent `+*+*{margin:132-98-62 38;rotate:-45deg`, et le code prend 170 caractères. 720 pixels changent, tous sur les bords des pilules penchées.
- `-100%` convient à body comme aux p : il fait 30px pour l'un et 60px pour les autres. Avec `-30px` (156 caractères aussi), les images des p dépassent de 30px, les pilules penchées s'allongent, et 4 676 pixels changent.
- L'espace de `left -100%` est nécessaire. `left-100%` est lu comme un mot, `left-100`, suivi d'un `%` : le miroir est perdu, et 3 828 pixels changent.
- Le préfixe `-webkit-` est nécessaire aussi. Avec `box-reflect` (148 caractères), le miroir est perdu de la même façon.
- `left` prend un caractère de moins que `right`, qui donne la même image en 157 caractères : le miroir arrive au même endroit.
- Les règles sont imbriquées. Écrites côte à côte, avec `*{`, `* *{` et `p{`, la même image prend 158 caractères.
- La marge du bas de -162px sert deux fois. Avec `margin:32 38 0-98` (154 caractères), le second p descend plus bas que le premier, html grandit jusqu'à 124px de haut, body jusqu'à 154px, et 10 253 pixels changent.
- Les marges de 38 et de -98 évitent une largeur. Avec `margin:32-98-162;width:30`, la même image prend 162 caractères.
- body a besoin de sa troisième valeur. Avec `margin:-125 96` (153 caractères), la marge du bas vaut aussi -125px, body fait 250px de haut, et 2 829 pixels changent.
- Avec un seul `<p>` (153 caractères), les deux pilules du haut disparaissent, et 3 416 pixels changent.
- Sans `border-radius:1in;` (138 caractères), les bouts sont carrés, et 2 162 pixels changent. `1in` prend un caractère de moins que `15px`, qui donne la même image en 157 caractères. Avec `50%` (156 caractères), les pilules deviennent des ellipses, et 3 595 pixels changent.
- `5vh` prend un caractère de moins que `15px`, qui donne la même image en 157 caractères.
- `5vh#4B4D88` se passe d'espace, et `38-162-98` aussi : un signe moins suffit à commencer un nouveau nombre. Avec un espace avant le `#`, la même image prend 157 caractères. Avec les deux espaces de la marge, elle en prend 158.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 176 caractères. `px-162px` serait lu comme une seule longue unité, deux espaces doivent donc revenir.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 167 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 923 pixels diffèrent de la cible. Ils sont tous sur les bouts arrondis et sur les côtés penchés, à moins de 1px du contour. Les bords droits de la barre et de la pilule du milieu sont identiques.

Il n'y a pas de texte, et rien ne dépend de la police : Arial donne la même image.

La page fait 490px de haut, à cause des marges de html, elle défile donc. Si la barre de défilement prend de la place, 15px dans mon test, la barre indigo s'arrête à x = 311 au lieu de 326. Les cinq autres pilules ne bougent pas.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 56 245 pixels changent. Ajouter `px` ne suffit pas : body ne remplit plus la hauteur, la pilule du milieu devient un disque de 30px, et 953 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

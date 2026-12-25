---
title: "Un p vide bouche deux petits trous : un anneau sur deux jambes en 133 caractères"
ref: 2025-04-02
permalink: /fr/2025/04/02/un-p-vide-bouche-deux-petits-trous/
description: "Comment quatre boîtes à la même bordure, html, body, un p vide et un hr, dessinent le bloc, l'anneau et les deux jambes de la cible CSS Battle du 2 avril 2025."
target: /assets/targets/2025-04-02.png
target_url: https://cssbattle.dev/play/IRvYlVPGbb6ZKkOx2m6P
colors: ["#5a9f48", "#394257"]
player: selenit
chars: 133
score: 712.6
match: 100
code: |
  <p><hr size=102><style>*{background:#5A9F48;border:solid 32q#394257;margin:70 25%150;*{margin:7%25-300;*{margin:-65;border-radius:2in
---

La cible du 2 avril montre une forme gris-bleu foncé sur un fond vert : un bloc large, un anneau épais devant lui avec un disque vert à l'intérieur, et deux jambes qui descendent jusqu'au bas du canevas. Ilya Streltsyn donne la même bordure à quatre boîtes. html fait le bloc, body fait les jambes, et un hr fait l'anneau. La quatrième, un p vide, est presque invisible, mais elle bouche deux petits trous à côté de l'anneau.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** montre le bout des jambes.

{% include animations/2025-04-02.html lang=page.lang %}

## Le code, aéré

```css
<p>                             /* vide : il bouche deux petits trous */
<hr size=102>                   /* l'anneau : 100px de haut, plus ses bordures */
<style>
* {                             /* toutes les boîtes */
  background: #5A9F48;          /* le canevas, et le disque dans l'anneau */
  border: solid 32q#394257;     /* 30px */
  margin: 70 25%150;            /* html : 200 × 80px */
  * {                           /* body */
    margin: 7%25-300;           /* 90px de large, jusqu'à y = 420 */
    * {                         /* p et hr */
      margin: -65;              /* 160px de large */
      border-radius: 2in        /* une pilule et un anneau */
```

## Comment ça marche

### 1. Quatre boîtes, trois niveaux

Le navigateur ajoute html, head et body. p est encore ouvert quand `<hr>` arrive, et un hr ne peut pas être dans un p : le navigateur ferme donc p d'abord. p et hr sont deux voisins dans body. La balise `<style>` vient après eux. head et style ne sont pas affichés.

Chaque `*` imbriqué descend d'un niveau :

- le premier `*` vise tout ;
- le deuxième vise ce qui est dans un autre élément : body, p et hr ;
- le troisième vise ce qui est deux niveaux plus bas : p et hr.

Chaque niveau remplace la marge du précédent. html, body et le couple p et hr ont donc chacun leur marge. Le fond et la bordure sont écrits une seule fois, pour tous.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 100 à 300 | 70 à 150 | 200 × 80px |
| body | 155 à 245 | 109,8 à 420 | 90 × 310,2px |
| p | 120 à 280 | 74,8 à 134,8 | 160 × 60px |
| hr | 120 à 280 | 69,8 à 229,8 | 160 × 160px |

Mon Chrome les peint sur des pixels entiers : hr va de y = 70 à y = 230.

### 2. html fait le bloc

`25%` des 400px du canevas, c'est 100px de chaque côté : il reste 200px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 70 − 150 = 80px.

`32q` fait 30,24px, et Chrome donne 30px d'épaisseur à la bordure. Elle prend presque toute la boîte. Il ne reste qu'un trou de 140 × 20px, de y = 100 à y = 120.

### 3. body fait les jambes

body est dans ce trou. Avec 25px de chaque côté, il fait 140 − 2 × 25 = 90px de large. Ses deux bordures de côté prennent 30px chacune, avec 30px de fond entre elles : ce sont les jambes.

En hauteur, body remplit aussi html, en mode quirks, moins ses propres marges. Celle du bas est négative, elle s'ajoute donc : 20 − 9,8 + 300 = 310,2px. body s'arrête à y = 420. Sa bordure du bas, de y = 390 à y = 420, est hors du canevas.

`7%` est un pourcentage de la largeur, même pour une marge du haut : 7 % de 140px font 9,8px. Cette marge règle la hauteur de p et de hr sur le canevas.

### 4. size donne sa hauteur à hr

`size` est un vieil attribut de hr. Le navigateur y compte la bordure par défaut d'un hr, 1px en haut et 1px en bas. `size=102` donne donc une hauteur de 102 − 2 = 100px. Le code remplace cette bordure par la sienne, et la hauteur reste : 100 + 2 × 30 = 160px en tout.

body laisse une largeur de 30px. Avec -65px de chaque côté, hr fait lui aussi 30 + 2 × 65 = 160px de large. C'est un carré, et `2in`, soit 192px, dépasse sa moitié. Le navigateur réduit le rayon à 80px : hr est un cercle. L'intérieur de sa bordure est un cercle aussi, de rayon 80 − 30 = 50px.

hr est peint en dernier. Son fond vert cache ce qui est derrière le disque : le trou et le bas du bloc, et le haut des jambes. Sans lui, 6 068 pixels changent.

### 5. p a deux rôles

p est vide. Il n'est fait que de ses bordures, 60px de haut, et ses marges lui donnent 160px de large. Ses coins sont ronds aussi, avec un rayon de 30px : c'est une pilule, entièrement foncée.

D'abord, il bouche le trou de html. hr cache presque tout ce trou, sauf ses deux coins du haut. Sans p à l'écran, deux petits coins verts apparaissent, à x = 130 et à x = 270. Chacun tient dans 8 × 11px.

Ensuite, il remonte hr. Sans p, hr commencerait 65px au-dessus du contenu de body, à y = 74,8. Avec p, la marge du bas de p et celle du haut de hr fusionnent en une seule, de -65px. p fait 60px de haut, hr commence donc à 60 − 65 = -5px du haut de p : à y = 69,8.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bloc | 100 à 300 | 70 à 150 |
| anneau | 120 à 280 | 70 à 230 |
| disque | 150 à 250 | 100 à 200 |
| jambes | 155 à 185, 215 à 245 | jusqu'à 300 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `<p>` prend trois caractères. Sans lui (130 caractères), hr est 5px plus bas, les deux coins verts sont là, et 2 798 pixels changent.
- `size=102` donne une hauteur à hr, et pas à p. Avec `hr{height:100` dans le CSS, la même image prend 138 caractères. Avec `height:100` dans la règle de p et hr (135 caractères), p gagne 100px de haut, hr est trop bas, et 14 573 pixels changent.
- Sans `size=102` (124 caractères), hr ne fait que 60px de haut, comme p, et 10 687 pixels changent.
- `7%` peut toucher le nombre suivant. `10` demande un espace après lui, et la même image prend 134 caractères.
- C'est pareil pour `25%` : avec `100`, la même image prend 134 caractères.
- `32q` prend un caractère de moins que `30px`, et `2in` un de moins que `80px`. Chacune de ces deux valeurs donne la même image en 134 caractères.
- La troisième valeur de la première marge fixe la hauteur de html. Avec `70 25%` (130 caractères), le bloc fait 160px de haut, et 5 558 pixels changent.
- -300px, c'est plus que ce qu'il faut aux jambes. `-210` donne la même image, en 133 caractères aussi. Avec `-200`, la bordure du bas de body entre dans le canevas entre les jambes, et 300 pixels changent. Avec `-99` (132 caractères), body s'arrête à y = 219, il n'y a plus de jambes, et 4 969 pixels changent.
- Sans la marge de -65px (122 caractères), p et hr prennent la marge de body : ils font 60px de large, loin de leur place, et 14 422 pixels changent.
- Sans le rayon (115 caractères), hr est un carré, et 5 161 pixels changent.
- Les règles sont imbriquées. Avec les trois règles écrites l'une après l'autre, `*{`, `* *{` et `* * *{`, la même image prend 139 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 144 caractères.
- Il n'y a pas d'espace avant le `#`, après un `%`, ni avant `-300`. Avec ces quatre espaces, la même image prend 137 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 144 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 911 pixels diffèrent de la cible. 818 sont sur les bords de l'anneau et du disque, à moins de 1px de la courbe. Les 93 autres sont sur les bouts ronds de p, devant le bloc : leur couleur est décalée de 1 sur 255, ce qui ne se voit pas. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 83 088 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, le bloc fait 60px de haut, il n'y a plus de jambes, et 5 836 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

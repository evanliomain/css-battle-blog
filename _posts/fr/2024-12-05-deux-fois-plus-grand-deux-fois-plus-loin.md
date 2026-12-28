---
title: "Deux fois plus grand, deux fois plus loin : trois disques bicolores en 148 caractères"
ref: 2024-12-05
permalink: /fr/2024/12/05/deux-fois-plus-grand-deux-fois-plus-loin/
description: "Comment deux bordures sur une boîte de 50px, une marge de côté et un scale qui double et retourne dessinent les trois disques de la cible CSS Battle du 5 décembre 2024."
target: /assets/targets/2024-12-05.png
target_url: https://cssbattle.dev/play/q7WJY8CGPdVUIJJQSb3W
colors: ["#f1eba7", "#7f6293", "#de6b67"]
player: jrojko
chars: 148
score: 697.6
match: 100
code: |
  <p><style>*{margin:125 325;width:50;background:#DC26;border-radius:50%;border-block:solid 27q;border-color:7F6293 0 DE6B67;*{scale:2-2;margin:-25-75
---

La cible du 5 décembre montre trois disques en rangée sur un fond jaune pâle : un grand, un moyen et un petit. Ils se touchent, et chacun est coupé en une moitié violette et une moitié rouge corail. Celui du milieu a ses couleurs à l'envers. Juraj Rojko dessine trois fois le même petit disque, avec html, body et un p vide. body double de taille et se retourne, avec p à l'intérieur, puis p double et se retourne encore. La taille double à chaque étape, et la distance jusqu'au disque suivant aussi.

Les **Couleurs pédagogiques** mettent un cadre autour de chacune des trois boîtes.

{% include animations/2024-12-05.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* body > p, vide : le grand disque */
<style>
* {                                 /* html, body et p */
  margin: 125 325;                  /* html : 50 × 50px */
  width: 50;                        /* pour les trois boîtes */
  background: #DC26;                /* translucide, va à tout le canevas */
  border-radius: 50%;
  border-block: solid 27q;          /* haut et bas, 25px chacune */
  border-color: 7F6293 0 DE6B67;    /* haut, côtés, bas */
  * {                               /* body et p, pas html */
    scale: 2-2;                     /* deux fois plus grand, à l'envers */
    margin: -25-75                  /* 75px à gauche du parent */
```

## Comment ça marche

### 1. Ce que demande la cible

Sur la cible, je mesure :

| | x | y | diamètre | moitié du haut |
| --- | --- | --- | --- | --- |
| grand disque | 25 à 225 | 50 à 250 | 200px | violette |
| disque moyen | 225 à 325 | 100 à 200 | 100px | corail |
| petit disque | 325 à 375 | 125 à 175 | 50px | violette |

Les trois sont coupés sur la même ligne, y = 150. Chaque diamètre fait la moitié du précédent.

### 2. Un disque fait de deux bordures

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p. Le premier `*` les vise toutes.

html fait 50px de large, et sa marge gauche le place à x = 325. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 125 − 125 = 50px.

`border-block` dessine la bordure du haut et celle du bas, et rien sur les côtés. `27q` fait 25,51px, et Chrome arrondit une bordure au pixel entier inférieur : 25px. Les deux bordures prennent les 50px en entier, et elles se rejoignent à y = 150 sans rien entre elles. Avec `border-radius:50%`, le carré devient un disque.

Pourquoi des bordures ? Le fond de html ne reste pas dans sa boîte, il va à tout le canevas. Les bordures, elles, restent dans la boîte.

### 3. Le même disque, 75px plus à gauche

Le `*` imbriqué ne vise que ce qui est dans un autre élément : body et p. Il leur donne leur propre marge, `-25-75`.

Entre les bordures de html, il ne reste aucune hauteur : son contenu commence à y = 150. Les -25px remontent body à y = 125, au niveau de html. body n'a plus de hauteur à l'intérieur non plus, les mêmes -25px servent donc encore pour p.

Les -75px placent chaque boîte 75px à gauche de son parent. La marge de droite fait -75px aussi, mais la largeur est déjà fixée : elle ne déplace rien.

Sans le `scale`, voici les trois boîtes, toutes de y = 125 à y = 175 :

| | x | centre |
| --- | --- | --- |
| html | 325 à 375 | 350 |
| body | 250 à 300 | 275 |
| p | 175 à 225 | 200 |

Il y a 25px entre deux disques.

### 4. body double, et emmène p

`scale:2-2` veut dire 2 en largeur et -2 en hauteur : deux fois plus grand, et la tête en bas. body grandit autour de son centre, (275 ; 150), de 25px de chaque côté. Il comble les 25px à sa droite et touche html.

p est dans body, tout double donc pour lui aussi : sa taille, et sa distance au centre de body. Il en était à 75px, il en est maintenant à 150px. Son centre passe de x = 200 à x = 275 − 150 = 125.

### 5. p double encore une fois

p a le même `scale`, autour de son propre centre. Il s'ajoute à celui de body :

| | taille | retournements | x | y |
| --- | --- | --- | --- | --- |
| html | 50px | 0 | 325 à 375 | 125 à 175 |
| body | 50 × 2 = 100px | 1 | 225 à 325 | 100 à 200 |
| p | 50 × 2 × 2 = 200px | 2 | 25 à 225 | 50 à 250 |

Après le premier `scale`, il y a 50px entre body et p. p grandit alors de 50px de chaque côté, et touche body. Retourné deux fois, il a de nouveau son violet en haut, comme html. Seul body a ses couleurs à l'envers.

### 6. Des couleurs sans dièse

En mode quirks, `border-color` accepte des couleurs sans `#`. Avec trois valeurs, la première est pour le haut, la deuxième pour les côtés et la troisième pour le bas.

Il n'y a pas de bordure sur les côtés, mais l'ordre demande une valeur. Ici, `0` est une couleur : Chrome ajoute les zéros qui manquent et lit `#000000`. Avec `1`, je lis `rgb(0, 0, 1)`. Cette couleur ne se voit jamais : avec `F00`, un rouge, aucun pixel ne change.

Le violet de la cible est `#7e6293`, et le code a `7F6293`, à un niveau près. Sans `#`, `7E6293` ne marche pas : en CSS, c'est un nombre en notation scientifique, 7 suivi de 6 293 zéros. Toute la déclaration est ignorée, et les trois disques sont noirs. `7D6293` marche, car il n'a pas de E après le 7.

### 7. Un fond translucide

`#DC26` est le jaune `#ddcc22` à 40 %. Sur le blanc de la page, il donne `#f1eba7`. Celui de html va à tout le canevas.

body et p l'ont aussi, mais leurs bordures le couvrent. Avec `background:0` pour body et p, 48 pixels changent, de 7 niveaux sur 255 au plus. Ils sont aux extrémités gauche et droite des deux plus grands disques.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La règle imbriquée n'a besoin que de deux déclarations pour deux disques de plus. Sans le `scale` (138 caractères), les trois disques restent à 50px, et 37 894 pixels changent.
- Le signe moins de `2-2` coûte un caractère. Avec `scale:2` (146 caractères), le disque moyen a son violet en haut comme les deux autres, et 8 014 pixels changent.
- `scale:-2` (147 caractères) retourne aussi de gauche à droite. p passe à droite de body, par-dessus html, et 40 783 pixels changent.
- Les -75px comptent deux fois, une pour body et une pour p. Avec `margin:-25 0` (147 caractères), les trois disques ont le même centre, p cache les deux autres, et 57 260 pixels changent.
- Les -25px comptent aussi. Avec `0-75` (146 caractères), html et body deviennent plus hauts, un trou s'ouvre entre leurs bordures, et 46 315 pixels changent.
- `<p>` apporte le plus grand disque pour 3 caractères. Sans lui (145 caractères), 31 732 pixels changent.
- Sans le `0` du milieu (146 caractères), le corail va aux côtés, où il n'y a pas de bordure. Les trois disques sont entièrement violets, et 20 887 pixels changent.
- Le `#` peut sauter parce que les couleurs sont dans `border-color`. Avec `border-block:solid 27q#DE6B67;border-top-color:7F6293`, la même image prend 150 caractères. Avec `border-top` et `border-bottom`, elle en prend 155.
- `7F6293` économise un caractère. Le violet exact de la cible a besoin de son `#` : avec `#7E6293 0#DE6B67`, le code prend 149 caractères, et le violet change d'un niveau.
- Avec `border` à la place de `border-block` (142 caractères), des bordures noires apparaissent sur les côtés, et 44 949 pixels changent.
- `27q` prend un caractère de moins que `25px`, qui donne la même image en 149 caractères. Avec `26q`, les bordures font 24px et une fente s'ouvre dans les disques : 5 758 pixels changent. Avec `28q`, elles font 26px, html devient plus haut, et 4 917 pixels changent.
- Sans le `border-radius` (130 caractères), les disques sont des carrés, et 11 986 pixels changent.
- `#DC26` prend deux caractères de moins que la couleur opaque `#F1EBA7`. Avec elle (150 caractères), 596 pixels changent sur les bords des disques, de 7 niveaux au plus.
- `width:50` est écrit une fois pour trois boîtes. Les marges pourraient donner la largeur, avec `125 25 125 325` et `-25 75-25-75`, en 152 caractères. 574 pixels changent alors sur les bords des disques, d'un niveau.
- Les règles sont imbriquées. Avec `}* *{` à la place de `;*{`, la même image prend 150 caractères.
- `2-2` et `-25-75` se passent d'espace : le signe moins commence un nouveau nombre. Avec les deux espaces, la même image prend 150 caractères.
- Les marges et la largeur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 159 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 158 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 99 740 pixels diffèrent de la cible, presque tous d'un seul niveau. Le jaune est `#f1eba7` dans mon rendu et `#f2eaa8` dans la cible, et le violet est `#7f6293` au lieu de `#7e6293`. Seuls 1 245 pixels diffèrent de plus d'un niveau. Ils sont tous sur les bords des disques, à moins de 1px des courbes.

La page est plus large que le canevas. La marge droite de html fait 325px aussi, la page fait donc 325 + 50 + 325 = 700px de large, et elle peut défiler de 300px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges, la largeur et les couleurs des bordures sont ignorées, et 92 034 pixels changent. Ajouter `px` ne suffit pas : les bordures sont noires, et 41 778 pixels changent. Avec `#7F6293 #000 #DE6B67` en plus, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

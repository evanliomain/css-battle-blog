---
title: "Une marge de -52 fait de la place aux 8cm : deux formes en escalier en 132 caractères"
ref: 2025-06-24
permalink: /fr/2025/06/24/une-marge-de-52-fait-de-la-place-aux-8cm/
description: "Comment html et body partagent trois ombres, et comment un retournement met la deuxième forme à l'envers, dans la cible CSS Battle du 24 juin 2025."
target: /assets/targets/2025-06-24.png
target_url: https://cssbattle.dev/play/7nlhjaKjtugzgYJHs0vU
colors: ["#f7bed9", "#ec007b"]
player: beo
chars: 132
score: 713.68
match: 100
code: |
   <style>*{background:#F7BED9;color:EC007B;margin:40 250 210-52;box-shadow:50vh 0,50px 50px,8cm 50px;*{margin:170 50-170-50;scale:1-1
---

La cible du 24 juin montre deux grandes formes magenta sur un fond rose pâle. Chacune est une large bande, coupée par un vide, avec une marche au milieu. Celle du haut monte d'une marche, celle du bas descend d'une marche. Beo les dessine avec les trois mêmes ombres, une fois sur html et une fois sur body. body est ensuite retourné de haut en bas. Les deux boîtes, elles, ne se voient pas.

Les **Couleurs pédagogiques** permettent de distinguer les trois ombres, et la **Vue large** montre les deux boîtes, qui commencent à gauche du canevas.

{% include animations/2025-06-24.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                        /* un caractère dans body, que personne ne voit */
<style>
* {                           /* html et body */
  background: #F7BED9;        /* le canevas */
  color: EC007B;              /* #ec007b, pour les ombres */
  margin: 40 250 210-52;      /* html : 202 × 50px */
  box-shadow:
    50vh 0,                   /* 150px à droite : la marche */
    50px 50px,                /* plus bas : la partie gauche de la bande */
    8cm 50px;                 /* plus bas, 302,36px à droite : la partie droite */
  * {                         /* body seulement */
    margin: 170 50-170-50;    /* 170px plus bas, 50px plus à gauche */
    scale: 1-1                /* retourné de haut en bas, avec ses ombres */
```

## Comment ça marche

### 1. Deux boîtes de la même taille

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les marges sans unité sont lues en pixels, et html remplit la hauteur de la fenêtre moins ses marges :

- largeur : 400 − 250 + 52 = 202px ;
- hauteur : 300 − 40 − 210 = 50px.

Le `*` imbriqué vise ce qui est à l'intérieur d'un autre élément, donc body et pas html. Il remplace les marges. `margin:170 50-170-50` descend body de 170px et le décale de 50px à gauche. Les côtés opposés reçoivent les mêmes nombres avec l'autre signe, body garde donc la taille de html.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -52 à 150 | 40 à 90 | 202 × 50px |
| body | -102 à 100 | 210 à 260 | 202 × 50px |

### 2. Une ombre n'est pas peinte sous sa boîte

Chaque ombre a la taille de sa boîte, 202 × 50px. Aucune n'a de couleur, elles prennent donc celle de `color`. En mode quirks, `EC007B` y marche sans son `#`.

`50vh` fait la moitié de la hauteur du canevas, 150px. La première ombre de html va de x = 98 à x = 300. Le navigateur ne peint jamais une ombre sous sa propre boîte, les 52 premiers pixels manquent donc. Ce qui reste va de x = 150 à x = 300, juste à côté de la boîte. C'est la marche.

Ce n'est pas le fond de la boîte qui cache ces 52px. Avec un body transparent, aucun pixel ne change.

### 3. Deux ombres font la bande

Les deux autres ombres descendent de 50px, juste sous la boîte :

| ombre de html | x | y |
| --- | --- | --- |
| `50vh 0` | 98 à 300, visible à partir de 150 | 40 à 90 |
| `50px 50px` | -2 à 200 | 90 à 140 |
| `8cm 50px` | 250,36 à 452,36 | 90 à 140 |

Le vide entre la deuxième ombre et la troisième fait l'encoche. Les trois ombres se touchent le long de y = 90, et elles font une seule forme en deux parties.

### 4. Pourquoi -52

`8cm` fait 302,36px. Pour que la partie droite de la bande commence à x = 250, la boîte doit commencer près de 250 − 302 = -52. Avec une marge gauche de -52px, l'ombre commence à x = 250,36.

Le bord droit de la boîte ne bouge pas : il ne dépend que de la marge droite. Les deux premières ombres finissent donc toujours à x = 300 et x = 200. Les 2 pixels de plus à gauche sont hors du canevas pour la deuxième, et sous la boîte pour la première.

### 5. Les mêmes ombres, à l'envers

body reçoit aussi les trois ombres. Sans rien d'autre, elles dessinent la même forme que celles de html, 50px plus à gauche. La bande serait sous body, de y = 260 à y = 310.

`scale:1-1` garde la largeur et retourne la hauteur. Le retournement se fait autour du centre de body, à y = 235. La boîte reste où elle est, et tout ce qui est peint avec elle est retourné :

| ombre de body | x | y, après le retournement |
| --- | --- | --- |
| `50vh 0` | 48 à 250, visible à partir de 100 | 210 à 260 |
| `50px 50px` | -52 à 150 | 160 à 210 |
| `8cm 50px` | 200,36 à 402,36 | 160 à 210 |

La bande est maintenant au-dessus de la marche.

### 6. L'espace insécable garde html bas

Le premier caractère est un espace insécable (U+00A0). Il compte comme du texte, body n'est donc pas vide. J'ai mesuré la page sans lui : body reste à la même place, mais html fait 220px de haut au lieu de 50px. Ses ombres grandissent avec lui, et elles couvrent une grande partie du canevas.

Une balise `<body>` à sa place ne suffit pas : html fait aussi 220px de haut. C'est le texte qui compte. Un `x` donne la même image que l'espace insécable : il s'écrit au bord gauche de body, hors du canevas.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| marche du haut | 150 à 300 | 40 à 90 |
| bande du haut | 0 à 200, 250 à 400 | 90 à 140 |
| bande du bas | 0 à 150, 200 à 400 | 160 à 210 |
| marche du bas | 100 à 250 | 210 à 260 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le premier caractère mérite sa place. Sans lui (131 caractères), 39 100 pixels changent. Avec un espace ordinaire (132 caractères), le navigateur le retire, et le même nombre de pixels change.
- `8cm` prend deux caractères de moins que `302px`. Avec `302px`, le code prend 134 caractères.
- `-52` va avec `8cm`. Avec `-50` (132 caractères aussi), les parties droites commencent 2px trop loin, et 300 pixels changent. Avec `-50` et `75vw`, qui fait exactement 300px, le code prend 133 caractères.
- `50vh` prend un caractère de moins que `150px`. La même image prend 133 caractères.
- Le retournement permet à body de réutiliser les ombres. Avec `box-shadow:50vh 0,50px -50px,8cm -50px` à la place de `scale:1-1`, la même image prend 161 caractères.
- Sans le retournement (122 caractères), la bande du bas est sous la marche, en partie hors du canevas, et 31 500 pixels changent.
- `scale:-1` prend un caractère de moins, mais il échange aussi la gauche et la droite. Les ombres de body partent à gauche, et 22 500 pixels changent.
- La couleur est écrite une seule fois, dans `color`. Écrite dans chaque ombre, la même image prend 140 caractères.
- Pas de `#` dans `color:EC007B`. Avec lui, la même image prend 133 caractères. Celui du fond doit rester : sans lui (131 caractères), la déclaration est ignorée, le canevas est blanc, et 70 100 pixels changent.
- Les marges déplacent body sans `translate`. Avec `margin:0;translate:-50px 170px`, la même image prend 142 caractères.
- Le -170 compte autant que le 170. Avec `margin:170 50 0-50` (130 caractères), body ne fait que 18px de haut, html passe à 188px, et 41 000 pixels changent.
- La deuxième règle est imbriquée dans la première. Écrite après elle, avec `* *{`, la même image prend 134 caractères.
- Pas d'espace dans `210-52` ni dans `1-1` : le signe moins suffit pour commencer une nouvelle valeur. Chaque espace ajouterait un caractère, pour la même image.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 151 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 142 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 100 pixels diffèrent de la cible. Ils sont dans deux colonnes de 1px de large et 50px de haut : x = 250 dans la bande du haut, et x = 200 dans celle du bas. Les parties droites y commencent 0,36px trop tard, ces pixels sont donc un mélange de rose et de magenta, `#f0459c`. Avec `302px` à la place de `8cm`, aucun pixel ne diffère.

Si vous copiez le code, vérifiez que le premier caractère est toujours un espace insécable. La page ne doit pas non plus avoir de doctype. Avec un doctype, les marges sans unité et la couleur sans `#` sont ignorées, et 56 944 pixels changent. Ajouter les `px` et le `#` ne suffit pas : html et body ne remplissent plus la hauteur, ils ne font que 18px de haut, et 32 000 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Le vide de la bordure dessine le cadre : un dôme sur un U en 120 caractères"
ref: 2025-05-12
permalink: /fr/2025/05/12/le-vide-de-la-bordure-dessine-le-cadre/
description: "Comment un seul dégradé sur html et body, et une bordure double de la couleur du canevas, dessinent le dôme, le U et la barre de la cible CSS Battle du 12 mai 2025."
target: /assets/targets/2025-05-12.png
target_url: https://cssbattle.dev/play/segN2y7Cmpmhoes3iWgY
colors: ["#30383f", "#ed6a9d"]
player: selenit
chars: 120
score: 727.45
match: 100
code: |
  <style>*{margin:50-5-30;background:radial-gradient(1q,#30383F,95q,#ED6A9D)0-95q;*{border:double 45vw#ED6A9D;border-top:0
---

La cible du 12 mai montre un dôme gris sombre sur un fond rose vif. Il est posé sur un grand cadre en U, et une barre verticale descend de son milieu. Ilya Streltsyn donne le même fond à html et à body : sur html il dessine le dôme, sur body il est gris uni. Une bordure `double` rose couvre ensuite presque tout body. Son vide laisse voir le U, et son intérieur laisse voir la barre.

Les **Couleurs pédagogiques** permettent de distinguer les deux boîtes et les deux traits de la bordure, et la **Vue large** montre où les boîtes s'arrêtent.

{% include animations/2025-05-12.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  margin: 50-5-30;              /* 50px, -5px sur les côtés, -30px */
  background:
    radial-gradient(
      1q,                       /* un cercle */
      #30383F, 95q,             /* gris jusqu'à 95q (89,76px) */
      #ED6A9D                   /* puis rose, sans fondu */
    ) 0-95q;                    /* remonté d'un rayon */
  * {                           /* body seulement */
    border: double 45vw#ED6A9D; /* 180px : un trait, un vide, un trait */
    border-top: 0               /* ouvert en haut */
```

## Comment ça marche

### 1. Une marge pour deux boîtes

Il n'y a aucun élément dans le code, seulement les html et body que le navigateur ajoute. `*` leur donne les mêmes marges : 50px en haut, -5px sur les côtés, -30px en bas. La page n'a pas de doctype, elle est donc en mode quirks, où html et body remplissent tous les deux la hauteur qu'on leur donne.

- html : 400 + 2 × 5 = 410px de large, 300 − 50 + 30 = 280px de haut ;
- body, dans html : 410 + 2 × 5 = 420px de large, 280 − 50 + 30 = 260px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | -5 à 405 | 50 à 330 | 410 × 280px |
| body | -10 à 410 | 100 à 360 | 420 × 260px |

Les marges du haut s'ajoutent : body commence à y = 100, là où le dôme de la cible s'arrête et où le cadre commence.

### 2. Un dégradé sans fondu

Dans `radial-gradient(1q,#30383F,95q,#ED6A9D)`, le premier `1q` est la taille du dégradé : un cercle d'un quart de millimètre de rayon, soit 0,945px. Le `95q` est seul entre deux couleurs. C'est une indication : l'endroit où le mélange des deux couleurs est à moitié fait.

Le rose n'a pas de position, il devrait donc être au bout du dégradé, à 1q. Mais une position ne peut pas être plus petite que la précédente, et le rose est donc repoussé à 95q lui aussi. L'indication et le rose sont au même endroit. Le gris reste uni jusque-là, et le rose commence d'un coup.

Cela donne un disque net de 95q de rayon, soit 89,76px. Avec un arrêt normal, `#30383F 95q,#ED6A9D`, aucun pixel ne change, et la longueur est la même.

### 3. Le dôme, sur html

Le fond de html va à tout le canevas, mais l'image reste placée d'après la boîte de html. Le centre de cette boîte est à x = 200 et y = 50 + 280 / 2 = 190.

`0-95q` contient deux valeurs, `0` et `-95q` : l'image monte de 89,76px. Le centre du disque arrive à y = 100,24, à peu près en haut de body. Seule la moitié du haut reste visible, car body couvre le reste.

L'image se répète tous les 280px. Le haut du disque suivant est à y = 290,47, dans le canevas, mais body le couvre aussi.

### 4. Le même fond, gris uni sur body

Une image de fond prend sa taille à l'intérieur de la bordure. Dans body, les bordures laissent 420 − 2 × 180 = 60px en largeur et 260 − 180 = 80px en hauteur. Le dégradé fait donc des carreaux de 60 × 80px.

Les coins d'un tel carreau sont à √(30² + 40²) = 50px de son centre. C'est moins que 89,76px, le carreau est donc tout gris : le rose n'apparaît jamais. Les carreaux se répètent sous toute la bordure, et body est une boîte gris uni. La position n'y joue plus aucun rôle : avec `0 0` sur body, aucun pixel ne change.

### 5. Le vide de la bordure

`45vw` fait 45 % des 400px du canevas : 180px. `double` les coupe en trois parts égales de 60px : un trait, un vide, un trait. Le fond de la boîte se voit dans le vide.

Les deux traits sont roses, comme le canevas. De l'extérieur vers l'intérieur de body, à gauche :

| | x | couleur |
| --- | --- | --- |
| trait extérieur | -10 à 50 | rose |
| vide | 50 à 110 | gris |
| trait intérieur | 110 à 170 | rose |
| intérieur | 170 à 230 | gris |

Les mêmes parts se suivent en bas : le trait intérieur de y = 180 à 240, le vide de 240 à 300. Le trait extérieur commence à y = 300, sous le canevas. C'est pour cela que le cadre descend jusqu'au bord du bas.

`border-top:0` ouvre la boîte. Le vide devient un U, et l'intérieur, de 60 × 80px, touche le dôme : c'est la barre.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| dôme | 110 à 290 | 10 à 100 |
| cadre | 50 à 350 | 100 à 300 |
| creux du cadre | 110 à 290 | 100 à 240 |
| barre | 170 à 230 | 100 à 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `double` dessine un cadre et une barre avec une seule bordure. Avec `solid` (119 caractères), le cadre disparaît, et 34 800 pixels changent.
- Le fond est sur `*`, body reçoit donc son gris gratuitement. Avec le fond sur html seulement, `*{margin:50-5-30}&{background:…` (122 caractères), body est transparent. Le cadre disparaît, le haut du disque suivant apparaît en bas, et 34 342 pixels changent.
- `1q` fait du dégradé un cercle. Avec `radial-gradient(#30383F 95q,#ED6A9D 0)` (119 caractères), c'est une ellipse aux proportions de la boîte. Le dôme est plus plat, et 4 200 pixels changent. Avec `circle,` ajouté devant, la même image prend 126 caractères.
- Le `95q` entre les couleurs fait tenir le disque. Sans lui (116 caractères), le disque se réduit à un point de 1q de rayon, et 52 262 pixels changent.
- `95q` prend un caractère de moins que `90px`, et il est écrit deux fois. Avec `90px` aux deux endroits, le code prend 122 caractères, et 242 pixels changent sur le bord du dôme.
- Sans la position (115 caractères), le haut du disque est à y = 100,24, sous body. Le dôme disparaît, et 12 662 pixels changent.
- `45vw` prend un caractère de moins que `180px`, qui donne la même image en 121 caractères.
- `border-top:0` vient après la bordure complète. Placé avant (120 caractères aussi), le côté du haut revient, et 55 250 pixels changent. Avec `border:double#ED6A9D;border-width:0 45vw 45vw`, la même image prend 127 caractères.
- Les -5px sur les côtés mettent le cadre au bon endroit. Avec `50 0-30` (120 caractères aussi), body fait 400px de large, la barre ne fait plus que 40px de large, et 8 400 pixels changent.
- Les -30px en bas donnent sa hauteur à body. Avec `margin:50-5` (117 caractères), body ne fait que 180px de haut, autant que sa bordure. Il ne reste plus de place pour le dégradé, et 39 628 pixels changent.
- `50-5-30` se passe d'espaces : le signe moins suffit pour commencer un nouveau nombre. Avec des espaces, la même image prend 122 caractères. Avec des unités, `50px -5px -30px`, elle en prend 128.
- La bordure n'est que pour body. Avec une seule règle pour tout (118 caractères), html reçoit aussi la bordure, et 54 471 pixels changent.
- Le `*` imbriqué est plus court qu'une deuxième règle. Avec `}* *{`, la même image prend 122 caractères, et avec `}body{`, 123.
- Pas d'espace avant le `#` de la couleur de la bordure. Avec un espace, la même image prend 121 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>`, la même image prend 130 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 359 pixels diffèrent de la cible. Ils sont tous sur le bord du dôme, à moins de 1,2px d'un cercle de 90px de rayon. Le cadre et la barre sont identiques. Avec `90px` à la place de `95q` aux deux endroits, 151 pixels diffèrent encore.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 54 406 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 180px de haut, et 45 782 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

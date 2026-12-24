---
title: "5em vaut 80px, puis rien : un disque entaillé en 182 caractères"
ref: 2025-09-25
permalink: /fr/2025/09/25/5em-vaut-80px-puis-rien/
description: "Comment un seul dégradé radial, lu avec deux tailles de police, et un clip-path à cinq points dessinent le disque entaillé de la cible CSS Battle du 25 septembre 2025."
target: /assets/targets/2025-09-25.png
target_url: https://cssbattle.dev/play/5kZ868tNphYkHSBsWH9q
colors: ["#b0c0ef", "#3e5aa9", "#fae29e"]
player: gunnar
chars: 182
score: 670.59
match: 100
code: |
  <p><p><style>&{background:#abee;margin:42 92;*{background:radial-gradient(#3E5AA9 5em,#FAE29E 0)}p{+p{scale:-1}height:100;font:0'';clip-path:polygon(0 38q,30%1in,30%63q,132q 64q,63%0
---

La cible du 25 septembre montre un carré jaune pâle sur un fond bleu lavande. À l'intérieur, un disque bleu foncé a deux entailles, une en haut à gauche et une en bas à droite. On dirait deux moitiés qui ont glissé. Gunnar Bittersmann donne le même dégradé à body et à deux p. Sur body, il peint le disque et le carré. Sur les p, la police a une taille de 0 : le disque du dégradé disparaît, et il ne reste que le jaune. Découpées par un clip-path, ces deux boîtes jaunes font les entailles.

Les **Couleurs pédagogiques** permettent de distinguer les deux p de body : en vraies couleurs, ils sont jaunes sur jaune.

{% include animations/2025-09-25.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                    /* deux boîtes, l'une au-dessus de l'autre */
<style>
& {                       /* html */
  background: #abee;      /* un peu transparent, remplit le canevas */
  margin: 42 92;          /* html : 216 × 216px */
  * {                     /* body et les deux p */
    background: radial-gradient(#3E5AA9 5em, #FAE29E 0)
  }
  p {
    + p { scale: -1 }     /* le second p : un demi-tour */
    height: 100;
    font: 0'';            /* 5em vaut maintenant 0, les marges aussi */
    clip-path: polygon(
      0 38q,
      30% 1in,
      30% 63q,
      132q 64q,
      63% 0
```

## Comment ça marche

### 1. Le carré, c'est body

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les nombres sans unité sont des pixels, et html remplit la hauteur de la fenêtre, moins ses marges. `&` vise html :

- largeur : 400 − 2 × 92 = 216px ;
- hauteur : 300 − 2 × 42 = 216px.

Le code ne dit rien de la marge de body, qui garde donc les 8px donnés par le navigateur. En mode quirks, body remplit aussi html : 216 − 2 × 8 = 200px. body est un carré de 200 × 200px, de (100 ; 50) à (300 ; 250). C'est le carré jaune de la cible.

### 2. Un seul dégradé pour le disque et son fond

`*`, à l'intérieur de `&`, donne un dégradé à body et aux deux p. Il est bleu du centre jusqu'à `5em`, puis jaune. L'arrêt jaune est à 0, donc avant le bleu : le navigateur le ramène lui aussi à `5em`, et le passage d'une couleur à l'autre est net.

La police de body fait 16px, la taille par défaut. `5em` fait 5 × 16 = 80px. body reçoit un disque bleu de 80px de rayon, sur du jaune.

### 3. Sur les p, le disque disparaît

Les deux p font 200px de large et 100px de haut, l'un au-dessus de l'autre. Ensemble, ils couvrent tout body. La balise `<style>` se retrouve dans le second, et elle n'est pas affichée.

`font:0''` met leur taille de police à 0. Cela change deux choses :

- `5em` fait 5 × 0 = 0px. Le bleu n'a plus de place, et les deux p sont tout jaunes ;
- les marges par défaut d'un p, en haut et en bas, suivent sa taille de police. Elles tombent à 0, et les deux p se touchent.

Sans cette déclaration, les deux p sont séparés de 16px, body fait 216px de haut, et chaque p peint sa propre ellipse bleue, de 160 × 80px avant le clip-path.

### 4. Cinq points découpent le premier p

À ce stade, le disque est caché. `clip-path` ne garde de chaque p qu'un polygone, et le disque réapparaît autour. Dans un p de 200 × 100px, les cinq points sont :

| | dans le p | sur le canevas |
| --- | --- | --- |
| `0 38q` | 0 ; 35,9px | 100 ; 85,9 |
| `30%1in` | 60px ; 96px | 160 ; 146 |
| `30%63q` | 60px ; 59,5px | 160 ; 109,5 |
| `132q 64q` | 124,7px ; 60,5px | 224,7 ; 110,5 |
| `63%0` | 126px ; 0 | 226 ; 50 |

Un q est un quart de millimètre, soit 0,945px, et 1in fait 96px.

Les quatre premiers côtés dessinent l'entaille : une diagonale, un côté qui monte, un autre presque horizontal, et un dernier presque vertical. Le navigateur ferme le polygone avec un cinquième côté, du dernier point au premier. Il passe à 89px du centre du disque, dont le rayon fait 80px. Il ne sépare que du jaune et du jaune, il ne se voit donc pas.

### 5. Un demi-tour pour la seconde entaille

`+p` à l'intérieur de `p` veut dire « un p qui suit un p » : le second. `scale:-1` le retourne de gauche à droite et de haut en bas. Cela revient à un demi-tour autour de son centre, (200 ; 200). L'entaille du haut à gauche se retrouve aussi en bas à droite.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| carré | 100 à 300 | 50 à 250 |
| disque, sur la ligne y = 150 | 120 à 280 | |
| entaille en haut à gauche | côtés à 160 et 225 | côté à 110 |
| entaille en bas à droite | côtés à 175 et 240 | côté à 190 |

Entre les deux entailles, il reste un carré bleu entier de 80 × 80px, de (160 ; 110) à (240 ; 190).

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé est écrit une seule fois pour trois boîtes. Avec `background:#FAE29E;margin:0` sur les p à la place de `font:0''`, le code prend 201 caractères, et 383 pixels changent, de 2 niveaux sur 255 au plus.
- Cela ne marche que parce que le rayon est en em. Avec `80px` (183 caractères), les p gardent leurs ellipses bleues, et 10 138 pixels changent.
- Sans `font:0''` (173 caractères), les ellipses et les marges reviennent, et 15 646 pixels changent.
- `font` demande un nom de police après la taille, et un nom vide, `''`, suffit. Avec `font-size:0`, la même image prend 185 caractères.
- Il faut les deux apostrophes au milieu de la règle. Avec une seule (181 caractères), tout le texte jusqu'à la fin du code devient le nom de la police. Il n'y a plus de clip-path, les p cachent tout le disque, et 13 090 pixels changent. Avec la police tout à la fin, `font:0'` suffit, mais il faut fermer le clip-path avec un `)` : la même image prend aussi 182 caractères.
- `margin:42 92` compte sur les 8px de body. Avec `margin:50 100` et un `margin:0` dans la règle de `*`, la même image prend 192 caractères.
- `scale:-1` est plus court que `rotate:180deg`, avec lequel la même image prend 187 caractères. Sans la règle du second p (170 caractères), les deux entailles sont dans le même sens, et 6 062 pixels changent.
- `+p{scale:-1}` est à l'intérieur de la règle de p. Dans une règle à part, à la fin, `)}p+p{scale:-1`, la même image prend 184 caractères.
- `#abee` a un quatrième chiffre pour l'opacité : 93 %. Sur le blanc de la page, je mesure `#b0c0ef`. Écrite ainsi, la même image prend 184 caractères. Sans le dernier chiffre, avec `#abe` (181 caractères), les 80 000 pixels du fond changent.
- Chaque point a l'unité la plus courte qui lui convient. Avec `36px` à la place de `38q`, ou `96px` à la place de `1in`, la même image prend 183 caractères. Avec `126px 0` à la place de `63%0`, elle en prend 185.
- Pas d'espace après un `%`. Avec les trois espaces, la même image prend 185 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 193 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 80 455 pixels diffèrent de la cible. 80 000 d'entre eux sont le fond : `#b0c0ef` dans mon rendu, `#b0c1f0` sur la cible, soit un niveau d'écart en vert et en bleu. Avec `#B0C1F0` dans le code (184 caractères), ils sont tous identiques.

Les 455 autres sont sur les bords de la forme bleue. Par exemple, la cible a un bord bien droit à y = 110, et le clip-path y va de 109,5 à 110,5. Chrome mélange les deux couleurs le long de ce bord.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, body fait 0px de haut, et il ne reste que le fond : 40 000 pixels changent. Avec un doctype et `px` sur ces trois nombres, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

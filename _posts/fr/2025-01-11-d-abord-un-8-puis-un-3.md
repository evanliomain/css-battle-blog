---
title: "D'abord un 8, puis un 3 : deux anneaux écrasés en 107 caractères"
ref: 2025-01-11
permalink: /fr/2025/01/11/d-abord-un-8-puis-un-3/
description: "Comment une seule image de bordure dessine un 8 sur html, puis efface sa gauche sur body, pour donner le 3 de la cible CSS Battle du 11 janvier 2025."
target: /assets/targets/2025-01-11.png
target_url: https://cssbattle.dev/play/mpFTxV4JWOWt011Jova8
colors: ["#2f5a76", "#7ea6dd"]
player: selenit
chars: 107
score: 744.26
match: 100
code: |
  <style>*{*{margin:90 50%90-400}border-image:75%8/50%26%radial-gradient(#2F5A76 64q,#7EA6DD 0 30vw,#2F5A76 0
---

La cible du 11 janvier montre un grand 3 bleu clair sur un fond bleu ardoise. Il est fait de deux anneaux, l'un au-dessus de l'autre, dont la partie gauche manque au milieu. Ilya Streltsyn donne la même `border-image` à html et à body. Sur html, elle découpe deux fois un anneau aplati et l'écrase en deux anneaux ronds : un 8. Sur body, la partie visible est d'un bleu ardoise uni. Elle cache la gauche du 8, et il reste un 3.

Les **Couleurs pédagogiques** permettent de distinguer les deux morceaux de html et body, et la **Vue large** montre où vont les anneaux de body.

{% include animations/2025-01-11.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  * {                           /* body seulement */
    margin: 90 50% 90 -400      /* 600 × 120px, dépasse à gauche */
  }
  border-image:
    75% 8                       /* découpes : 225px en haut et en bas, 8px sur les côtés */
    /50% 26%                    /* épaisseurs : 150px en haut et en bas, 104px sur les côtés */
    radial-gradient(            /* sur html, une ellipse en 4:3 */
      #2F5A76 64q,              /* le trou, jusqu'à 60,5px */
      #7EA6DD 0 30vw,           /* l'anneau, jusqu'à 120px */
      #2F5A76 0                 /* le fond */
```

## Comment ça marche

### 1. Deux boîtes

Il n'y a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux, qui reçoivent donc l'image de bordure. Le `*` imbriqué ne vise que ce qui est à l'intérieur de html : seul body reçoit les marges.

La page n'a pas de doctype, elle est donc en mode quirks. html et body y remplissent la hauteur disponible, moins leurs marges. html n'a pas de marge : c'est tout le canevas.

body a 90px de marge en haut et en bas, 50 % à droite, soit 200px, et -400px à gauche. Une marge négative élargit la boîte : 400 − 200 + 400 = 600px.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | -400 à 200 | 90 à 210 | 600 × 120px |

### 2. Un anneau aplati

Un dégradé n'a pas de taille à lui, il prend donc celle de la boîte. Celui-ci n'a pas de forme non plus. C'est alors une ellipse, aux proportions de la boîte : 4:3 sur html.

Les longueurs se mesurent sur l'axe horizontal. À la verticale, elles sont multipliées par 3/4 :

| | écrit | rayon horizontal | rayon vertical |
| --- | --- | --- | --- |
| trou | `64q` | 60,5px | 45,4px |
| extérieur de l'anneau | `30vw` | 120px | 90px |

Un `q` est un quart de millimètre, et `30vw` font 30 % de la largeur de la fenêtre. Les deux `0` sont placés avant l'arrêt de couleur précédent, ils sont donc ramenés à lui : les bords sont nets.

### 3. Trois quarts, deux fois

`75%8` dit où couper l'image : à 225px du haut et du bas, à 8px de la gauche et de la droite. 225 + 225 dépasse 300, les deux morceaux se recouvrent donc. Celui du haut contient l'image de y = 0 à 225, celui du bas de y = 75 à 300.

L'anneau va de y = 60 à y = 240. Chaque morceau lui enlève 15px, mais garde son centre et son trou en entier.

### 4. L'ellipse devient un cercle

`50%26%` donne les tailles dans la page : la moitié de la hauteur en haut et en bas, soit 150px, et 26 % de la largeur sur les côtés, soit 104px.

- En hauteur, chaque morceau passe de 225px à 150px : × 2/3.
- En largeur, 400 − 2 × 8 = 384px d'image tiennent dans 400 − 2 × 104 = 192px : × 1/2.

La hauteur de l'ellipse faisait 3/4 de sa largeur. 3/4 × 2/3 font 1/2, comme pour la largeur. L'anneau devient donc rond :

| | en largeur | en hauteur |
| --- | --- | --- |
| trou | 60,5 × 1/2 = 30,2px | 45,4 × 2/3 = 30,2px |
| extérieur | 120 × 1/2 = 60px | 90 × 2/3 = 60px |

Les 8px de chaque côté sont d'un bleu ardoise uni. Ils sont étirés sur 104px, et font le fond à gauche et à droite.

### 5. Deux anneaux font un 8

Le centre de l'image est à y = 150. Dans le morceau du haut, il arrive à 150 × 2/3 = 100. Dans le morceau du bas, qui se compte depuis l'autre bout, il arrive à 300 − 100 = 200.

Les anneaux ont un rayon de 60px, mais leurs centres ne sont qu'à 100px l'un de l'autre. Chacun est coupé à y = 150, là où les deux morceaux se touchent. C'est l'encoche à droite du 3.

Le haut et le bas prennent chacun 50 % de la hauteur, ils remplissent donc html. Il ne reste rien pour le milieu, et le canevas se passe de `background`. Il n'y a pas besoin de bordure non plus : l'épaisseur calculée de celle de html est de 0px.

### 6. La même image sur body

body reçoit la même image de bordure, à sa propre taille. Ses proportions sont de 5:1, son anneau est donc bien plus plat. Une fois l'image écrasée, body a deux anneaux plats, d'environ 118px de large et 32px de haut.

Ils sont au milieu de body, donc autour de x = -100. Quand je décale body vers la droite pour les voir, je les mesure de x = -159 à x = -41. Ils restent hors du canevas.

Dans le canevas, il ne reste qu'un rectangle bleu ardoise uni, de x = 0 à 200 et de y = 90 à 210. Quand je donne un fond rouge à body, aucun rouge ne se voit : son image le couvre en entier.

### 7. Le 8 devient un 3

body est peint par-dessus html. Il cache la moitié gauche du 8 entre y = 90 et y = 210. Quand je masque body, le 8 revient, et 4 366 pixels changent.

Sur la cible, je mesure :

| | valeur |
| --- | --- |
| haut et bas du 3 | y = 40 et 260 |
| côté droit de chaque anneau | x = 260 |
| trous | y = 70 à 130, et 170 à 230 |
| bouts du 3 | coupés à y = 90 et 210 |
| côté plat au milieu | x = 200, de y = 130 à 170 |
| encoche | x = 233,9, à y = 150 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule image de bordure a deux rôles. Avec `&` à la place du premier `*`, de même longueur, body n'a pas d'image. Il ne cache rien, le 8 reste entier, et 4 366 pixels changent.
- `-400` éloigne les anneaux de body. Avec `-310`, de même longueur, leur bout entre dans le canevas à gauche, et 96 pixels changent. Avec `0` (105 caractères), body fait 200px de large, son anneau couvre la gauche du 3, et 16 860 pixels changent.
- `50%` prend un caractère de moins que `200 ` avec son espace : `90 200 90-400` donne la même image en 108 caractères.
- `75%` prend aussi un caractère de moins que `225 `, pour la même image. Avec `74%`, 496 pixels changent, et avec `76%`, 478.
- Le `8` donne aux côtés quelque chose à étirer. Avec `0`, de même longueur, les côtés ne sont pas peints. Deux colonnes blanches apparaissent, body ne cache plus la gauche du 8, et 62 078 pixels changent.
- Sans le `8` (106 caractères), les côtés prennent eux aussi 75 % de la largeur. Les anneaux sont coupés et écartés à gauche et à droite, et 65 902 pixels changent.
- `26%` rend l'anneau rond. Avec `25%`, 790 pixels changent, et avec `27%`, 802.
- Sans `26%` (104 caractères), les côtés prennent eux aussi 50 %. Il n'y a plus de place pour le centre, et tout le 3 disparaît : 11 590 pixels changent.
- Sans les épaisseurs (101 caractères), l'image de bordure prend l'épaisseur de la bordure, 0, et le canevas reste blanc.
- Le dégradé se passe de forme. Avec un vrai cercle, `radial-gradient(1q,` (110 caractères), les anneaux sont trop hauts, et 5 572 pixels changent.
- `64q` prend un caractère de moins que `60px`, qui change 66 pixels. Avec `63q`, 124 pixels changent, et avec `65q`, 150.
- `30vw` prend un caractère de moins que `120px`, pour la même image.
- Sans le premier `0` (105 caractères), le bleu apparaît en fondu depuis le bord du trou, et 11 540 pixels changent. Sans le dernier (105 caractères), il s'efface en fondu sur tout le canevas, et 104 673 pixels changent.
- La règle imbriquée vient en premier. Le dégradé est donc à la fin, et sa parenthèse reste ouverte. Avec la règle à la fin, `0);*{margin:…`, la même image prend 108 caractères. Avec le dégradé avant `75%8`, 108 aussi.
- Pas d'espace après un `%` ni avant un signe moins : dans `50%90-400`, dans `75%8/50%26%radial-gradient`. Chacun ajouterait un caractère, pour la même image.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, `90px 50%90px -400px`, la même image prend 114 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 117 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son fond est surtout `#2e5a75`, et son bleu clair `#7ea6dc`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 193 pixels diffèrent alors de la cible. Ils sont tous sur les courbes, à moins de 1px du bord. Les bords droits sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 117 288 pixels changent. Ajouter `px` ne suffit pas : html fait 90px de haut, body 0px, et 89 048 pixels changent. Avec des hauteurs de 300px et de 120px en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

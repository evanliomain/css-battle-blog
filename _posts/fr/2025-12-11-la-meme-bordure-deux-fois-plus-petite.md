---
title: "La même bordure, deux fois plus petite : une loupe en 122 caractères"
ref: 2025-12-11
permalink: /fr/2025/12/11/la-meme-bordure-deux-fois-plus-petite/
description: "Comment une seule bordure sur html et body dessine l'anneau et son manche incliné dans la cible CSS Battle du 11 décembre 2025."
target: /assets/targets/2025-12-11.png
target_url: https://cssbattle.dev/play/YZTPIItPmYzW8oP3pNCD
colors: ["#f8e4fc", "#62306d"]
player: ludvig
chars: 122
score: 725.05
match: 100
code: |
  <STYLE>*{background:#D7E3;border:32q solid#62306D;border-radius:1in;margin:70 120;*{scale:.5;margin:46 85-75;rotate:135deg
---

La cible du 11 décembre montre une loupe violet foncé sur un fond rose très pâle : un anneau épais, avec un manche court au bout arrondi, en bas à droite. Cela pourrait aussi être un Q. Ludvig donne à html et à body la même bordure et les mêmes coins arrondis. html devient l'anneau. body n'a plus de place à l'intérieur, c'est donc une barre pleine, faite de bordure. Deux fois plus petite et tournée, elle devient le manche.

Les **Couleurs pédagogiques** permettent de distinguer l'anneau du manche.

{% include animations/2025-12-11.html lang=page.lang %}

## Le code, aéré

```css
<STYLE>
* {
  background: #D7E3;            /* un rose à 20 %, sur du blanc */
  border: 32q solid#62306D;     /* 30px */
  border-radius: 1in;           /* 96px, plus qu'il n'en faut */
  margin: 70 120;               /* html : 160 × 160px, l'anneau */
  * {                           /* body */
    scale: .5;                  /* le manche, deux fois plus petit */
    margin: 46 85-75;           /* 46 en haut, 85 sur les côtés, -75 en bas */
    rotate: 135deg              /* incliné */
```

## Comment ça marche

### 1. Deux boîtes, une règle

Le navigateur ajoute html, head et body. Le style va dans head, qui n'est pas affiché. Il reste deux boîtes : html, et body à l'intérieur.

`*` vise les deux. Elles ont le même fond, la même bordure et les mêmes coins arrondis. Le `*` imbriqué ne vise que ce qui se trouve dans un autre élément : ici body, et pas html. Il vient plus tard, ses marges l'emportent donc sur body.

`32q` fait 32 quarts de millimètre : 32 × 0,945 = 30,24px. Mon Chrome dessine une bordure de 30px exactement.

### 2. Un rose transparent

`#D7E3` a quatre chiffres. C'est l'abréviation de `#DD77EE33` : le rose `#DD77EE`, avec une opacité de 33 en hexadécimal, soit 20 %. Le fond de html va à tout le canevas, par-dessus du blanc. Je mesure `#f8e4fc` partout, y compris dans l'anneau : html ne le peint pas une deuxième fois.

### 3. html fait l'anneau

120px de chaque côté laissent 400 − 2 × 120 = 160px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 70 = 160px. html est un carré.

`1in` fait 96px. Deux rayons de cette taille ne tiennent pas dans 160px, le navigateur les réduit donc à 80px, la moitié du côté. Le carré devient un disque. Avec une bordure de 30px, l'intérieur est un trou de 100px de diamètre.

### 4. body n'a pas d'intérieur

body part de ce trou de 100px. Ses marges de côté demandent 2 × 85 = 170px, il ne reste donc rien pour son contenu : la largeur est de 0. Mais les deux bordures sont toujours là, 30px chacune. body fait 60px de large, tout en bordure.

Pour la hauteur, en mode quirks, body remplit html, moins ses propres marges. Celle qui est négative s'ajoute : 100 − 46 + 75 = 129px.

Ses coins partent aussi de 96px, et ils sont réduits à 30px, la moitié de la largeur. body est une barre pleine aux deux bouts arrondis, de 60 × 129px. Il a aussi le fond, mais la bordure le couvre en entier. Avec un fond rouge sur body, aucun pixel ne change.

### 5. Deux fois plus petit, et tourné

`scale:.5` fait passer body de 60 × 129px à 30 × 64,5px. Le manche a maintenant l'épaisseur de l'anneau.

`rotate:135deg` l'incline. Les deux agissent autour du centre de body, ce centre ne bouge donc pas :

- x : 150 + 85 + 30 = 265
- y : 100 + 46 + 64,5 = 210,5

La barre est la même après un demi-tour, 135deg donne donc la même inclinaison que -45deg.

### 6. Un bout caché dans l'anneau

Le bout du haut de la barre est posé sur l'anneau. Il a la même couleur, on ne le voit donc pas, et il n'atteint pas le trou. Seul le bout du bas dépasse.

Sur la cible, je mesure :

| | position | taille |
| --- | --- | --- |
| anneau | centré sur (200 ; 150), x de 120 à 280, y de 70 à 230 | 160px de diamètre, 30px d'épaisseur |
| trou | x de 150 à 250, y de 100 à 200 | 100px de diamètre |
| manche | descend vers la droite à 45°, jusqu'à x = 292 et y = 237,5 | 30px d'épaisseur, bout arrondi |

Dans mon rendu, le manche s'arrête à x = 292,2 et y = 237,7.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change du tout, par rapport à mon rendu du code officiel.

- La bordure et le rayon sont écrits une fois pour deux formes. Écrits une fois pour html et une fois pour body, avec le fond sur html seulement, la même image prend 164 caractères.
- La deuxième règle est imbriquée. Écrite après la première, avec `}* *{`, la même image prend 124 caractères. Avec `body` à la place du `*` imbriqué, elle en prend 125.
- `#D7E3` prend un caractère par canal, et un pour l'opacité. La couleur que l'on voit demande six chiffres : avec `#F8E4FC`, la même image prend 124 caractères.
- `1in` doit seulement être assez grand. `96px` et `80px` donnent tous les deux la même image en 123 caractères. `50%` est aussi court que `1in`, mais body devient une ellipse : 351 pixels changent.
- `32q` prend un caractère de moins que `30px`, pour la même image. `31q` donne une bordure plus fine : 1 040 pixels changent.
- Grâce à `scale:.5`, le manche peut utiliser la bordure de l'anneau. Sans cette déclaration (113 caractères), le manche fait 60px d'épaisseur et 4 355 pixels changent.
- `135deg` met le manche sur la diagonale. Avec `45deg` (121 caractères), il penche de l'autre côté et 1 463 pixels changent.
- Le -75 donne sa longueur à body. Sans lui (119 caractères), body est un disque, html passe à 212px de haut, et 10 621 pixels changent.
- Pas d'espace avant le signe moins de `85-75`, ni avant le `#` de la bordure. Chacun de ces espaces ajoute un caractère, pour la même image.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 133 caractères.
- Rien n'est fermé à la fin. Avec `}}</STYLE>` en plus, la même image prend 132 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le fond est `#f8e4fc`, et il est `#f7e5fb` sur l'image de la cible : un cran d'écart sur chaque canal, sur 255. À part cela, 786 pixels diffèrent de plus de 8 crans. Ils sont tous sur les bords de l'anneau et du manche, à moins de 1px du trait.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 36 368 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 91px de haut, et 13 228 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

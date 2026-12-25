---
title: "Un anneau lu deux fois, au-delà de son milieu : un m en 101 caractères"
ref: 2025-03-13
permalink: /fr/2025/03/13/un-anneau-lu-deux-fois-au-dela-de-son-milieu/
description: "Comment une seule border-image, coupée au-delà du milieu d'un anneau, dessine le m minuscule de la cible CSS Battle du 13 mars 2025."
target: /assets/targets/2025-03-13.png
target_url: https://cssbattle.dev/play/fm5FDossTdq3Rx56XsfN
colors: ["#31798f", "#ffe8bd"]
player: selenit
chars: 101
score: 752.75
match: 100
code: |
  <style>*{border-image:radial-gradient(5%3q,#0000 8.4q,#31798F 0%665%,#FFE8BD)49%41/33%50%0;*{zoom:5.6
---

La cible du 13 mars montre un grand m minuscule bleu-vert sur un fond crème. Il a trois jambes verticales et deux arches arrondies, qui se rejoignent au-dessus de la jambe du milieu. Ilya Streltsyn le dessine avec un seul anneau, utilisé comme image de bordure. L'image est coupée au-delà de son milieu, depuis la gauche et depuis la droite. Chaque partie contient le trou de l'anneau, chaque partie donne donc une arche.

Les **Couleurs pédagogiques** permettent de distinguer la partie gauche et la partie droite du m.

{% include animations/2025-03-13.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                       /* html, et body dedans */
  border-image:
    radial-gradient(
      5%3q,               /* les deux rayons d'une ellipse */
      #0000 8.4q,         /* le trou, transparent */
      #31798F 0%665%,     /* l'anneau */
      #FFE8BD             /* du crème tout autour */
    )
    49%41                 /* découpe : haut et bas, puis côtés */
    /33%50%0;             /* largeur : haut, côtés, bas */
  * {                     /* body */
    zoom: 5.6             /* compte aussi pour sa marge de 8px */
```

## Comment ça marche

### 1. Deux boîtes, un zoom

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body dedans.

`*` vise tous les éléments, html et body reçoivent donc la même image de bordure. Le second `*` est à l'intérieur du premier : il vise ce qui est dans un autre élément. Des deux boîtes, c'est seulement body. body a donc `zoom:5.6`, et html n'a pas de zoom.

body garde sa marge par défaut de 8px, et le zoom en fait 44,8px. La page n'a pas de doctype, elle est donc en mode quirks : html et body remplissent la hauteur de la fenêtre, moins leurs marges.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 44,8 à 355,2 | 44,8 à 255,2 | 310,4 × 210,4px |

Aucune des deux boîtes n'a de bordure. L'image se voit quand même, parce que ses largeurs sont des pourcentages de la boîte. Un nombre sans unité serait un multiple de la bordure, donc un multiple de zéro.

### 2. Un anneau presque circulaire

`5%3q` donne les deux rayons d'une ellipse : 5 % de la largeur, et 3q en hauteur. 1q fait un quart de millimètre, environ 0,945px. Les arrêts sont ensuite comptés le long du rayon horizontal, et le rayon vertical suit en proportion. Sur body :

| | écrit | rayon horizontal | rayon vertical |
| --- | --- | --- | --- |
| ellipse | `5%3q` | 15,5px | 15,9px |
| trou | `8.4q` | 44,4px | 45,5px |
| extérieur de l'anneau | `665%` | 103,2px | 105,6px |

Le trou est en `#0000`, donc transparent. Vient ensuite le bleu-vert, avec deux positions. `0%` est avant l'arrêt précédent, il est donc ramené au même endroit : le bord est net. `665%` fait 6,65 fois le rayon. La dernière couleur n'a pas de position. Elle serait à 100 %, mais c'est avant 665 %, elle commence donc là aussi : encore un bord net.

L'image de body est un seul anneau en son centre, sur du crème. Il est aussi haut que body : il est même coupé de 0,4px en haut et en bas.

### 3. Une coupe au-dessus et une en dessous du centre

Une image de bordure est coupée en neuf morceaux : quatre coins, quatre côtés et un milieu. `49%` est la coupe depuis le haut et depuis le bas : 103,1px sur 210,4px. Entre ces deux coupes, il ne reste qu'une bande de 4,2px de haut. Le centre de l'anneau est dedans.

### 4. Une coupe au-delà du milieu

`41` est la coupe depuis la gauche et depuis la droite. Il n'a pas d'unité : il compte les pixels de l'image, et le zoom s'y applique. Cela fait 41 × 5,6 = 229,6px, alors que la moitié de l'image ne fait que 155,2px.

La partie gauche et la partie droite se chevauchent donc. Les deux contiennent tout le trou de l'anneau. Entre elles, il ne reste rien pour le côté du haut, le côté du bas et le milieu : ces trois morceaux ne sont pas peints.

### 5. Six morceaux, dont deux plats

Les largeurs après la barre oblique disent où vont les morceaux : `33%` de la hauteur en haut, `50%` de la largeur de chaque côté, `0` en bas.

| morceau | dans l'image | sur le canevas |
| --- | --- | --- |
| deux coins du haut | 229,6 × 103,1px | 155,2 × 69,4px |
| côtés gauche et droit | 229,6 × 4,2px | 155,2 × 141px |
| deux coins du bas | 229,6 × 103,1px | 155,2 × 0px |

Les coins du haut rétrécissent presque autant dans les deux sens : 0,676 en largeur et 0,673 en hauteur. Les arches restent rondes. Chaque coin montre tout l'intérieur d'une arche, et s'arrête au centre de body, à x = 200.

Pour la bande, c'est l'inverse : elle s'étire de 4,2px à 141px. À cette hauteur, les bords de l'anneau sont presque verticaux, la bande étirée donne donc des jambes droites. Le morceau de gauche a une jambe de 40px de large, et les 20 premiers pixels de celle du milieu. Le morceau de droite est son image en miroir.

Les coins du bas n'ont pas de hauteur, rien ne ferme donc le m. Les jambes s'arrêtent là où body s'arrête.

### 6. Le même 41 laisse html uni

html reçoit la même image, sans le zoom. Ses `5%` font 20px, son anneau est donc une ellipse aplatie : 266px de large et 151px de haut. Il commence à 67px du bord gauche.

Ici, `41` ne fait que 41px. Les coupes s'arrêtent avant l'anneau, et les morceaux de html ne contiennent que du crème. Les deux coins du haut couvrent les 99 premiers pixels, et les deux côtés couvrent le reste. Tout le canevas est crème.

body est peint ensuite. Les trous de ses arches sont transparents, et le crème de html se voit à travers.

### 7. Par rapport à la cible

J'ai rendu le code huit fois plus grand pour mesurer ses bords, à 0,125px près :

| | rendu | cible |
| --- | --- | --- |
| jambe de gauche | 79,9 à 119,6 | 80 à 120 |
| jambe du milieu | 179,8 à 220,3 | 180 à 220 |
| jambe de droite | 280,4 à 320,1 | 280 à 320 |
| bas des jambes | 255,3 | 255 |
| haut des arches | 44,8 | 45 |
| haut des trous | 85 | 85 |

À la taille normale, tous les bords rectilignes tombent sur les bons pixels.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle donne le m et le fond. Avec `&{background:#FFE8BD` pour html, l'image de bordure pour body seulement, et `#0000` comme dernière couleur, la même image prend 118 caractères.
- Le zoom doit être sur body seulement. Sans lui (90 caractères), body n'atteint pas son anneau non plus : le canevas est tout crème, et les 28 034 pixels du m disparaissent. Avec le zoom sur html aussi (99 caractères), 52 868 pixels changent.
- La découpe des côtés est un nombre, pas un pourcentage. `74%` donne presque la même coupe sur body, mais sur html elle prend aussi l'anneau. Avec `49%74%` (102 caractères), 33 346 pixels changent.
- `49%` laisse la bande qui fait les jambes. Avec `50%` (101 caractères), il n'y a plus de bande : les jambes disparaissent, le bas du canevas est blanc, et 77 618 pixels changent.
- Le `0` à la fin des largeurs laisse le m ouvert. Sans lui (100 caractères), le bas reçoit aussi `33%`, les arches reviennent à l'envers, et 7 838 pixels changent.
- Les largeurs ont besoin de leurs pourcentages. Avec `33 50 0` (101 caractères), rien n'est peint : le canevas est blanc.
- `#0000` prend deux caractères de moins que `#FFE8BD`. Avec du crème dans le trou, la même image prend 103 caractères.
- Le bleu-vert est écrit une fois, avec deux positions. Avec `#31798F 0,#31798F 665%`, la même image prend 109 caractères.
- `*{` pour body prend trois caractères de moins que `body{`, qui donne la même image en 104 caractères.
- Pas besoin d'espace après un `%` ou après un `)`. Chacun des six espaces retirés ici fait gagner un caractère.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 111 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 268 pixels diffèrent de la cible. Ils sont tous sur les courbes des arches, à moins de 0,6px d'elles. Le dégradé a des bords nets, mon rendu n'a donc que deux couleurs, alors que certains pixels de la cible sont mélangés. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 44,8px de haut et body 0px : il reste une bande crème en haut, et 102 000 pixels changent. Avec un doctype, `height:100vh` sur html et `height:calc(100% - 16px)` sur body, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

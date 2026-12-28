---
title: "La couleur claire vient en dernier : un carré entre deux barres en 92 caractères"
ref: 2024-10-16
permalink: /fr/2024/10/16/la-couleur-claire-vient-en-dernier/
description: "Comment une bordure semi-transparente sur html et body, et un scale à deux nombres, laissent le carré foncé et les deux barres de la cible CSS Battle du 16 octobre 2024."
target: /assets/targets/2024-10-16.png
target_url: https://cssbattle.dev/play/9ucIPHZUUTVTf3cIlhk3
colors: ["#548c90", "#325853"]
player: gunnar
chars: 92
score: 766.44
match: 100
code: |
  <style>*{background:#325853;border:25vw solid#8de6;margin:-50 0;*{scale:.5.2;margin:-250-100
---

La cible du 16 octobre montre un carré vert foncé entre deux barres horizontales de la même couleur, sur un fond bleu-vert. Gunnar Bittersmann la peint à l'envers. Le vert foncé est le fond de la page, et le bleu-vert passe par-dessus, avec les bordures de html et de body. Le carré et les deux barres sont ce que ces deux cadres laissent. Le bleu-vert lui-même n'est pas dans le code : c'est un bleu clair à 40 %, sur le vert foncé.

Les **Couleurs pédagogiques** permettent de distinguer les deux cadres, et la **Vue large** montre la taille de body avant son `scale`.

{% include animations/2024-10-16.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et body à l'intérieur */
  background: #325853;          /* vert foncé, la couleur des formes */
  border: 25vw solid#8de6;      /* 100px, bleu clair à 40 % */
  margin: -50 0;                /* html : 400 × 400px */
  * {                           /* body */
    scale: .5.2;                /* moitié en largeur, un cinquième en hauteur */
    margin: -250-100            /* 400 × 700px avant le scale */
```

## Comment ça marche

### 1. Ce que demande la cible

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| barre du haut | 100 à 300 | 50 à 80 | 200 × 30px |
| carré | 150 à 250 | 100 à 200 | 100 × 100px |
| barre du bas | 100 à 300 | 220 à 250 | 200 × 30px |

Les trois formes tiennent dans un carré de 200 × 200px, de (100 ; 50) à (300 ; 250). Ce carré est la fenêtre de html.

### 2. html, un premier cadre

Le code ne contient qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. `*` vise les deux. Le `*` imbriqué ne vise que body.

Le fond de html va à tout le canevas : au départ, tout est vert foncé.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges. Ici elles sont négatives, html est donc plus haut que le canevas : 300 + 2 × 50 = 400px. Il va de y = -50 à y = 350.

`25vw` fait 25 % de 400px, la bordure a donc 100px d'épaisseur. À l'intérieur, il reste une fenêtre foncée de 200 × 200px.

### 3. body, un cadre trop grand

body est dans cette fenêtre, et il a la même bordure. Il remplit aussi la hauteur, moins ses marges :

- largeur : 200 + 2 × 100 = 400px ;
- hauteur : 200 + 2 × 250 = 700px.

Sa bordure laisse une fenêtre de 200 × 500px. Sans le `scale`, body va de y = -200 à y = 500, et il couvre tout le canevas.

### 4. Deux nombres pour l'aplatir

`scale:.5.2` se lit comme deux nombres, .5 et .2. Le deuxième point ne peut pas faire partie du premier nombre, il en commence donc un autre. Dans Chrome, la valeur calculée est `0.5 0.2`. Le premier nombre est pour la largeur, le second pour la hauteur.

| body | avant | après |
| --- | --- | --- |
| boîte | 400 × 700px | 200 × 140px |
| bordure, à gauche et à droite | 100px | 50px |
| bordure, en haut et en bas | 100px | 20px |
| fenêtre | 200 × 500px | 100 × 100px |

Le scale part du centre de body, qui est aussi le centre du canevas, (200 ; 150). body reste donc au milieu.

La bordure est écrite une seule fois, pour deux boîtes. Sur html, elle fait 100px de tous les côtés. Sur body, elle fait 50px sur les côtés, et 20px en haut et en bas.

### 5. Ce qui reste foncé

body a maintenant la même largeur que la fenêtre de html : les deux vont de x = 100 à x = 300. Mais il fait 60px de moins en hauteur. Il reste (200 − 140) / 2 = 30px au-dessus, et 30px en dessous. Ce sont les deux barres. Le carré est la fenêtre de body.

### 6. Un bleu-vert fait de deux couleurs

`#8de6` a quatre chiffres. Les trois premiers font un bleu clair, `#8de`. Le dernier est l'opacité : `6` veut dire `66`, soit 102 sur 255, ou 40 %. Les 60 % qui restent viennent du vert foncé, derrière.

| | rouge | vert | bleu |
| --- | --- | --- | --- |
| `#8de` | 136 | 221 | 238 |
| `#325853` | 50 | 88 | 83 |
| 40 % et 60 % | 84,4 | 141,2 | 145 |
| peint par mon Chrome | 84 | 140 | 144 |

Mon Chrome peint `#548c90`. L'aplat bleu-vert de la cible est surtout `#558c8f`, à un niveau de là.

### 7. Le même bleu-vert partout

Deux couches d'une couleur semi-transparente pourraient faire une troisième teinte. Ici, ça n'arrive pas. Les deux bordures se touchent sur les côtés, mais elles ne se recouvrent pas.

Et même si elles se recouvraient, body a son propre fond foncé, et il est opaque. Il passe aussi sous la bordure de body. Pour vérifier, j'ai mis `scale:.6.2`, et body couvre alors 20px de html de chaque côté : le bleu-vert y est le même. Si j'enlève aussi le fond de body, ces 5 600 pixels deviennent plus clairs, `#68acb5`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `#8de6` prend deux caractères de moins que le bleu-vert qu'il donne. Avec `#548C90`, la même image prend 94 caractères. Avec `#8de` seul (91 caractères), les cadres sont bleu clair, et 98 000 pixels changent.
- Le `scale` donne à body ses propres épaisseurs de bordure. Avec `border-width:20 50;margin:30 0` à la place du scale et de sa marge, la même image prend 96 caractères.
- Les deux nombres comptent. Avec `scale:.5` (90 caractères), body fait 350px de haut : il couvre les deux barres, le carré devient un rectangle de 100 × 250px, et 15 000 pixels changent. Avec `.2.5` (92 caractères aussi), 24 800 pixels changent.
- Le scale ne doit pas toucher html. Avec une seule règle, et `margin:-250-100;scale:.5.2` pour les deux boîtes (77 caractères), 80 600 pixels changent.
- Sans la seconde marge (76 caractères), body garde celle de html. Il ne fait que 200px de large avant le scale, et sa bordure prend toute la place. Il n'y a plus de carré, et 24 000 pixels changent.
- La première marge rend carrée la fenêtre de html. Sans elle (79 caractères), cette fenêtre ne fait que 100px de haut, body en couvre toute la hauteur, et 14 000 pixels changent : les barres ont disparu.
- Son `0` compte aussi. Avec `margin:-50` (90 caractères), html fait 500px de large, et 18 000 pixels changent.
- `.5.2` et `-250-100` se passent d'espace : un deuxième point ou un signe moins commence un nouveau nombre. Avec un espace, chacun des deux donne la même image en 93 caractères.
- `25vw` prend un caractère de moins que `100px`, qui donne la même image en 93 caractères. La bordure a besoin d'une unité : avec `100` (91 caractères), elle est ignorée, et tout le canevas est foncé.
- Les marges n'ont pas besoin d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 99 caractères, car `-250px-100px` a besoin d'un espace.
- Les règles sont imbriquées. Avec `}* *{` après la première règle, la même image prend 94 caractères. Avec `body{` au lieu du `*{` imbriqué, elle en prend 95.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 93 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 102 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs varient donc un peu autour de celles du code : chaque pixel est à au moins un niveau de mon rendu, et à 18 niveaux sur 255 au plus. Ceux qui sont à plus d'un niveau sont tous à moins de 6px d'un bord. Quand je donne à chaque pixel de la cible et de mon rendu la plus proche des deux couleurs, aucun pixel ne diffère (Chrome version 159 au moment d'écrire).

La fenêtre doit faire 300px de haut. Dans une fenêtre de 340px, les barres font 46px de haut, et le carré 108px de haut.

html descend jusqu'à y = 350, la page peut donc défiler de 50px. Mes rendus cachent la barre de défilement. Avec une barre visible, de 15px de large, html ne fait plus que 385px de large, et 7 280 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 29 808 pixels changent. Ajouter `px` ne suffit pas : html ne fait plus que 200px de haut, et 60 000 pixels changent. Avec `height:200px` sur html et `height:500px` sur body en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

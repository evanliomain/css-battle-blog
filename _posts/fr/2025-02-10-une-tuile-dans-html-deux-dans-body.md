---
title: "Une tuile dans html, deux dans body : un disque entre deux blocs creusés en 104 caractères"
ref: 2025-02-10
permalink: /fr/2025/02/10/une-tuile-dans-html-deux-dans-body/
description: "Comment un seul fond et une seule marge en % donnent une tuile à html et deux à body, pour dessiner le disque bleu et les deux blocs creusés de la cible CSS Battle du 10 février 2025."
target: /assets/targets/2025-02-10.png
target_url: https://cssbattle.dev/play/f768fZLSnli0cVpuSHnF
colors: ["#328fc1", "#fff"]
player: selenit
chars: 104
score: 748.45
match: 100
code: |
  <style>*{background:radial-gradient(1q,#328FC1 25px,#fff 0 30vw,#328FC1)50%/80vw 159q space;margin:0-22%
---

La cible du 10 février montre un petit disque bleu au centre d'un fond blanc. De chaque côté se trouve un bloc bleu. Son bord intérieur est rectiligne, et son bord extérieur est creusé par un arc. Ilya Streltsyn donne le même fond en tuiles et la même marge à html et à body. Comme la marge est en %, body devient plus large que html. Il y a de la place pour une tuile dans html, et pour deux dans body.

Les **Couleurs pédagogiques** permettent de distinguer les tuiles de html et celles de body, et la **Vue large** montre les deux boîtes, toutes les deux plus larges que le canevas.

{% include animations/2025-02-10.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                      /* html et body */
  background:
    radial-gradient(
      1q,                /* un cercle */
      #328FC1 25px,      /* le disque */
      #fff 0 30vw,       /* blanc jusqu'à 120px */
      #328FC1            /* bleu au-delà */
    )
    50% /                /* au centre, s'il n'y a qu'une tuile */
    80vw 159q            /* une tuile de 320 × 150,24px */
    space;               /* que des tuiles entières, réparties */
  margin: 0-22%          /* html : 576px de large, body : 829,44px */
```

## Comment ça marche

### 1. Une marge, deux largeurs

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur. Le `*` vise les deux, elles ont donc le même fond et la même marge.

Une marge en % se compte sur la largeur du parent. Pour html, ce sont les 400px du canevas : 0,22 × 400 = 88px. Pour body, c'est la largeur de html : 0,22 × 576 = 126,72px. Les marges sont négatives, chaque boîte s'agrandit donc des deux côtés :

| | marge de chaque côté | largeur | x |
| --- | --- | --- | --- |
| html | -88px | 576px | -88 à 488 |
| body | -126,72px | 829,44px | -214,72 à 614,72 |

La page n'a pas de doctype, elle est donc en mode quirks, où html et body remplissent la hauteur de la fenêtre : 300px chacun.

### 2. Une tuile au cercle coupé

La tuile fait 80vw de large, soit 320px, et 159q de haut. Un `q` est un quart de millimètre, soit 0,945px, ce qui donne 150,24px.

`1q` est le rayon du dégradé. Avec une seule longueur, le dégradé est un cercle, même dans une tuile large. Les couleurs vont bien plus loin que ce tout petit rayon : bleu jusqu'à 25px, blanc jusqu'à 120px. Le dernier bleu n'a pas de position, il serait donc à 100 % du rayon, soit 0,945px. Comme c'est avant 120px, le navigateur le ramène à 120px, et le bord est net.

La tuile ne fait que 150,24px de haut. Elle coupe en haut et en bas le cercle blanc, qui fait 240px de diamètre. Il reste deux formes bleues, à gauche et à droite.

### 3. Dans html, de la place pour une

`space` ne peint que des tuiles entières, et met la place libre entre elles. Dans html, deux tuiles prendraient 640px, plus que 576. Il n'y en a donc qu'une, et la position compte : `50%` la met au milieu, de x = 40 à x = 360. Son disque est au centre du canevas.

C'est pareil en hauteur. Deux rangées prendraient 300,47px, et les boîtes font 300px de haut. La seconde rangée ne tient pas, à 0,47px près. La seule rangée est centrée aussi, de y = 74,88 à y = 225,12.

Le fond de html va à tout le canevas, mais sa tuile reste placée à partir de la boîte de html. Je l'ai vérifié avec un body transparent et html en position `0` : le centre du disque est à x = 72, soit -88 + 160.

### 4. Dans body, de la place pour deux

body fait 829,44px de large, et deux tuiles prennent 640px. Elles tiennent toutes les deux. `space` les pousse aux deux bouts de body, et la place libre se retrouve au milieu : 829,44 − 640 = 189,44px.

| | x | centre de ses cercles |
| --- | --- | --- |
| tuile de gauche | -214,72 à 105,28 | -54,72 |
| tuile de droite | 294,72 à 614,72 | 454,72 |

Avec deux tuiles, la position horizontale ne compte plus : avec `0` ou `9vw` à la place de `50%` sur body, l'image est la même.

### 5. html apparaît dans le trou

body est peint par-dessus html. Ses deux tuiles n'ont aucune partie transparente, elles cachent donc ce qu'il y a dessous, et surtout les deux formes bleues de html. Dans le trou, de x = 105,28 à x = 294,72, on voit la tuile de html : son disque, et du blanc autour.

Sans le fond de body, 10 000 pixels changent. Le disque reste, mais les blocs sont ceux de html : rectilignes à l'extérieur, creusés à l'intérieur. body apporte la forme inverse.

Les blocs bleus sont les bouts intérieurs des deux tuiles de body. Leurs bords rectilignes sont les bords des tuiles. Les arcs viennent des cercles blancs, centrés hors du canevas : -54,72 + 120 = 65,28 à gauche, 454,72 − 120 = 334,72 à droite. Les disques de ces deux cercles sont hors du canevas.

Au-dessus et au-dessous des tuiles, rien n'est peint. Cela fait 60 000 pixels, la moitié du canevas : le blanc y est celui d'une page vide.

### 6. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| bloc de gauche, bord rectiligne | x = 105,28 | x = 105 |
| bloc de droite, bord rectiligne | x = 294,72 | x = 295 |
| blocs, haut et bas | y = 74,88 à 225,12 | y = 75 à 225 |
| arc de gauche, milieu | x = 65,28 | x = 65 |
| arc de droite, milieu | x = 334,72 | x = 335 |
| disque | x = 175 à 225 | x = 175 à 225 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le `%` donne deux largeurs avec une seule déclaration. En px, body a besoin de sa propre marge : avec `margin:0-88;*{margin:0-127` à la fin, la même image prend 118 caractères.
- Avec `0-88` seul (103 caractères), body ne fait que 752px de large. Le trou se réduit à 112px, et 23 884 pixels changent.
- Le trou entre les tuiles dépend des 22 %. Avec `21%`, il fait 166,56px de large et 7 046 pixels changent. Avec `23%`, il fait 212,64px de large et 6 174 pixels changent. La cible demande 190px.
- `space` a deux effets, une tuile dans html et deux dans body. Avec `no-repeat` (108 caractères), body n'a qu'une tuile aussi. Elle cache exactement celle de html, et 10 000 pixels changent. Sans mot-clé (98 caractères), les tuiles se répètent partout, et 51 231 pixels changent.
- `159q` suffit tout juste pour n'avoir qu'une rangée. `158q` fait 149,29px (104 caractères aussi) : deux rangées tiennent, et 24 666 pixels changent. Deux rangées de `150px` tiennent aussi (105 caractères), et 24 274 pixels changent.
- `1q` est plus court que `circle`, et il rend net aussi le bord extérieur du blanc. Avec `circle` (108 caractères), le dernier bleu part dans le coin de la tuile, le blanc se fond dans le bleu, et 14 512 pixels changent. Il faut un `0` après la dernière couleur, et la même image prend alors 110 caractères.
- Sans `1q,` (101 caractères), le dégradé est une ellipse, et 32 769 pixels changent. Un rayon de `0` (103 caractères) ne marche pas non plus : toute la bande est bleue, et 43 518 pixels changent.
- Le `0` après `#fff` remplace un second `25px`. Avec `25px`, la même image prend 107 caractères. Sans rien (102 caractères), le bleu se fond dans le blanc, et 43 443 pixels changent.
- `30vw` prend un caractère de moins que `120px`, et `80vw` un de moins que `320px`. Chacune de ces deux valeurs donne la même image en 105 caractères. `80%` (103 caractères) se compte sur chaque boîte : les tuiles s'élargissent, et 21 992 pixels changent.
- `50%` sert à html. Avec `0` à sa place (102 caractères), la tuile de html commence à x = -88, et une de ses formes bleues apparaît dans le trou à la place du disque. 6 402 pixels changent.
- Pas d'espace entre `0` et `-22%`, ni après la parenthèse du dégradé. Chacun de ces espaces donnerait la même image en 105 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 113 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 259 pixels diffèrent de la cible. 255 sont sur les bords du disque et des arcs, à moins de 1px de la courbe. Les 4 autres sont aux bouts des bords rectilignes, à x = 105 et x = 294 : la pointe des formes bleues de html y dépasse des tuiles de body. La page n'a pas de texte, et rien ne dépend de la police : avec une police monospace de 60px, j'obtiens la même image.

La page est plus large que le canevas, elle défile donc sur le côté. Si la barre de défilement prend de la place, 15px dans mon test, les boîtes ne font plus que 285px de haut. Les formes montent de 7,5px, et 3 584 pixels changent au-dessus de la barre.

La page ne doit pas avoir de doctype. Avec un doctype, html et body font 0px de haut, il ne reste que la moitié basse de la tuile de html, en haut du canevas, et 24 720 pixels changent. Avec `height:100%` en plus, l'image est la même que sans doctype. Le juge de CSS Battle donne 100 % au code officiel.

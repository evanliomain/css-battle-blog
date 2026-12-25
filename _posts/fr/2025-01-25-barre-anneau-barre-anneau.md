---
title: "Barre, anneau, barre, anneau : deux arches croisées en 145 caractères"
ref: 2025-01-25
permalink: /fr/2025/01/25/barre-anneau-barre-anneau/
description: "Comment deux dt et deux p, peints dans l'ordre du code, dessinent les deux arches bleues et la barre blanche de la cible CSS Battle du 25 janvier 2025."
target: /assets/targets/2025-01-25.png
target_url: https://cssbattle.dev/play/GEx20ItAroXeJJdfQ6NT
colors: ["#ea9a52", "#ffffff", "#435998"]
player: jrojko
chars: 145
score: 700.43
match: 100
code: |
  <dt><p><dt><p><style>&{background:#EA9A52}dt{margin:-50%46%132;background:#fff}p{margin:-140;height:304;border:solid 32q#435998;border-radius:9in
---

La cible du 25 janvier montre deux épaisses arches bleues sur un fond orange clair. L'une est ouverte en haut, l'autre en bas, et elles se croisent au milieu. Une barre blanche verticale passe sur la première, mais sous la seconde. Juraj Rojko écrit deux fois la même paire : une barre blanche, puis un grand anneau bleu. La seconde paire est 304px plus bas et recouvre le bas de la première. Pas de `z-index` : c'est l'ordre des balises qui fait le croisement.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** montre les deux anneaux en entier.

{% include animations/2025-01-25.html lang=page.lang %}

## Le code, aéré

```css
<dt><p><dt><p>                /* deux dt dans body, un p dans chacun */
<style>
& {                           /* html */
  background: #EA9A52;        /* le canevas */
}
dt {                          /* les deux barres blanches */
  margin: -50% 46% 132;       /* haut, côtés, bas */
  background: #fff;
}
p {                           /* les deux anneaux bleus */
  margin: -140;               /* 140px de plus que dt de chaque côté */
  height: 304;
  border: solid 32q#435998;   /* 30,24px, tracée sur 30px */
  border-radius: 9in          /* 864px, réduits à 155px */
```

## Comment ça marche

### 1. Deux paires, sans balise fermante

Un `<p>` peut aller dans un dt. Vient ensuite le second `<dt>`. Quand le parseur HTML rencontre cette balise, il cherche un dt encore ouvert. Il passe par-dessus le p ouvert, trouve le premier dt, et ferme les deux. Le second dt va donc dans body, sous le premier, et pas à l'intérieur.

J'ai regardé la page que Chrome construit : body a deux dt, avec un p dans chacun. La balise `<style>` est dans le dernier p, et elle n'est pas affichée.

Un div n'a pas cette règle. Dans `<div><p><div><p>`, le second div ferme le p, mais il reste dans le premier div. Et avec seulement des p, il n'y a plus de paire du tout : chaque p ferme le précédent.

### 2. dt est la barre

body garde sa marge par défaut de 8px, il fait donc 400 − 2 × 8 = 384px de large. `46%` se calcule sur cette largeur : 176,6px de chaque côté. Il reste 30,75px pour dt, de x = 184,6 à x = 215,4. À l'écran, les bords tombent sur 185 et 215.

dt n'a pas de hauteur à lui. Il prend celle de son p.

### 3. p est l'anneau

`margin:-140` fait dépasser p de 140px de chaque côté de dt : 30,75 + 280 = 310,75px. Il va de x = 44,6 à x = 355,4, et il est tracé de 45 à 355.

`32q` fait 30,24px, et Chrome arrondit une bordure au pixel entier du dessous : 30px. La hauteur de 304px ne compte pas les bordures, p fait donc 304 + 2 × 30 = 364px de haut.

`9in` fait 864px, beaucoup trop. Le navigateur réduit le rayon à la moitié de la largeur, 155,4px. Le haut et le bas sont des demi-cercles, et il reste 53,25px de côtés droits entre les deux. p n'a pas de fond : on voit dt à travers l'anneau.

### 4. Les marges fusionnent

dt n'a ni bordure ni padding, la marge du haut de p le traverse donc et fusionne avec la sienne. La même chose se passe en bas. Quand des marges fusionnent, le navigateur additionne la plus grande marge positive et la plus négative. Les autres ne comptent pas.

- **En haut** : 8px pour body, -192px pour dt (`-50%` de 384px, la largeur encore), -140px pour p. Cela donne 8 − 192 = -184.
- **Entre les deux paires** : 132px et -140px en bas de la première, -192px et -140px en haut de la seconde. Cela donne 132 − 192 = -60px.

La première paire va de y = -184 à y = 180. La seconde commence 60px au-dessus de sa fin, à y = 120.

| | x | y |
| --- | --- | --- |
| premier dt | 184,6 à 215,4 | -184 à 180 |
| premier p | 44,6 à 355,4 | -184 à 180 |
| second dt | 184,6 à 215,4 | 120 à 484 |
| second p | 44,6 à 355,4 | 120 à 484 |

Les -140px de p ne gagnent jamais. À la verticale, ils ne changent rien. Ils ne servent que sur les côtés, où les marges ne fusionnent pas.

### 5. Qui recouvre qui

Rien n'est positionné ici, les boîtes sont donc peintes dans l'ordre du code. Au milieu du canevas, de haut en bas :

| y | boîtes présentes | au-dessus |
| --- | --- | --- |
| 0 à 120 | premier dt | blanc |
| 120 à 150 | les deux dt, second p | bleu : le haut du second anneau |
| 150 à 180 | les deux dt, premier p | blanc : le second dt couvre le bas du premier anneau |
| 180 à 300 | second dt | blanc |

Dans chaque paire, l'anneau est au-dessus de sa barre. La première barre devrait donc passer sous le premier anneau aussi. Mais la seconde barre vient après, et cache cet endroit. Les deux barres se chevauchent sur 60px, il n'y a donc pas de trou : on croit n'en voir qu'une.

J'ai vérifié en les rendant transparentes une par une. Sans la première, 3 600 pixels changent : la barre de y = 0 à y = 120. Sans la seconde, 4 500 pixels changent : tout ce qui va de y = 150 à y = 300.

### 6. Face à la cible

Sur la cible, je mesure :

| | bords |
| --- | --- |
| barre | x = 185 à 215, y = 0 à 120 et 150 à 300 |
| arche du haut | x = 45 à 355, point le plus bas à y = 180 |
| arche du bas | x = 45 à 355, point le plus haut à y = 120 |
| côtés droits | 30px d'épaisseur, 45 à 75 et 325 à 355 |

Le code donne les mêmes valeurs. Les deux bouts fermés des anneaux, tout en haut et tout en bas, sont hors du canevas.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `<dt><p><dt><p>` se passe de balise fermante. Avec un `</dt>`, la même image prend 150 caractères. Avec div, il faut un `</div>`, et la même image prend 154 caractères.
- Avec div et sans balise fermante (148 caractères), la seconde paire est dans la première, et 21 588 pixels changent.
- dd marche comme dt, pour la même image en 145 caractères.
- Avec une seule paire, `<dt><p>` (138 caractères), l'arche du bas et sa barre disparaissent, et 17 405 pixels changent.
- Le signe `%` termine un nombre, `-50%46%132` n'a donc pas besoin d'espace. Avec les deux espaces, la même image prend 147 caractères.
- `-50%` économise un espace. `-192` a la même longueur, mais il faut un espace derrière : la même image prend 146 caractères. C'est pareil pour `177` à la place de `46%`.
- La troisième marge est nécessaire. Sans `132` (142 caractères), la marge du bas vaut -50% aussi. La seconde paire commence à y = -12, et 27 023 pixels changent.
- `margin:-140` règle les quatre côtés d'un coup, même si deux seulement sont utiles. Avec `0-140` (146 caractères), les quatre boîtes restent à la même place, et 843 pixels changent un peu, dont 805 sur les bords des courbes.
- Sans `height:304;` (134 caractères), p ne fait que 60px de haut. Les deux paires se retrouvent au-dessus du canevas, et 34 859 pixels changent.
- `32q` prend un caractère de moins que `30px`, qui donne la même image en 146 caractères.
- `9in` prend deux caractères de moins que `155px`, qui donne la même image en 147 caractères. Avec `50%` (145 caractères), les anneaux sont des ellipses, et 7 713 pixels changent.
- p n'a pas de fond, on voit donc la barre à travers l'anneau. Avec `*` à la place de `&` (145 caractères), p reçoit l'orange aussi. Il cache les barres, et 9 832 pixels changent.
- `&` vise html ici. Avec `html` ou `body`, la même image prend 148 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 146 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 151 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 154 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 775 pixels diffèrent de la cible. 157 d'entre eux sont à l'intérieur du bleu, avec un seul niveau d'écart sur 255. Tous les autres touchent le bord d'une courbe. Les bords rectilignes sont identiques.

Le code n'a pas de texte, et la police ne change rien : avec une police à chasse fixe de 60px partout, j'obtiens la même image.

La page fait 484px de haut, elle défile donc. Si la barre de défilement prend de la place, 15px dans mon test, body est moins large, et les pourcentages suivent. Les anneaux vont de x = 37,7 à x = 347,3, et la seconde paire commence à y = 135 au lieu de 120.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, et 54 845 pixels changent. Avec un doctype et `px`, j'obtiens de nouveau la même image. Le juge de CSS Battle donne 100 % au code officiel.

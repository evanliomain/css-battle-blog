---
title: "Un h6 vide relie deux trous : trois anneaux superposés en 135 caractères"
ref: 2025-05-16
permalink: /fr/2025/05/16/un-h6-vide-relie-deux-trous/
description: "Comment une seule bordure pour html et deux p, et un h6 vide de la couleur du fond, dessinent les anneaux superposés de la cible CSS Battle du 16 mai 2025."
target: /assets/targets/2025-05-16.png
target_url: https://cssbattle.dev/play/EtLIlg5jRnzB1KqKFiBh
colors: ["#5a9f48", "#000000"]
player: selenit
chars: 135
score: 710.47
match: 100
code: |
  <p><p><h6><style>&,p{border:solid 32q;border-radius:1in;margin:80 100;*{background:#5A9F48;*{height:80;margin:-240 37}p{margin:-93-8 63
---

La cible du 16 mai montre trois anneaux noirs sur un fond vert, comme un maillon de chaîne. Un anneau large est derrière. Deux anneaux ronds sont devant, l'un au-dessus de l'autre, et un passage droit relie leurs trous. Ilya Streltsyn donne le même anneau à html et à deux p vides. Un h6 vide, de la couleur du fond, ouvre ensuite le passage.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et la **Vue large** montre d'où vient h6.

{% include animations/2025-05-16.html lang=page.lang %}

## Le code, aéré

```css
<p><p><h6>                   /* trois boîtes vides dans body */
<style>
&, p {                       /* html et les deux p */
  border: solid 32q;         /* 30px, noire */
  border-radius: 1in;        /* 96px, réduits à 70px */
  margin: 80 100;            /* html : 200 × 140px */
  * {                        /* body, p, h6 */
    background: #5A9F48;     /* le canevas, et la couleur qui cache */
    * {                      /* p et h6 */
      height: 80;
      margin: -240 37        /* h6 : 50px de large, remonté de 240px */
    }
    p {
      margin: -93-8 63       /* p : 140px de large, remontés, puis écartés */
```

## Comment ça marche

### 1. Une règle pour trois anneaux

En dehors de toute autre règle, `&` vise html. `&,p` donne donc la même bordure et les mêmes coins arrondis à html et aux deux p. Aucune couleur n'est écrite : la bordure prend celle du texte, le noir.

La balise `<style>` se retrouve dans h6 et n'est pas affichée. Je mesure ces boîtes, bordures comprises :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 100 à 300 | 80 à 220 | 200 × 140px |
| premier p | 130 à 270 | 25 à 165 | 140 × 140px |
| second p | 130 à 270 | 135 à 275 | 140 × 140px |
| h6 | 175 à 225 | 98 à 178 | 50 × 80px |

### 2. html est l'anneau large

100px de chaque côté laissent 200px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 80 = 140px.

`32q` fait 30,24px, et Chrome dessine une bordure de 30px. `1in` fait 96px. Deux coins de 96px ne tiennent pas dans 140px de haut, le navigateur les réduit donc tous à 70px. Les côtés gauche et droit deviennent des demi-cercles. À l'intérieur, le rayon est de 70 − 30 = 40px.

### 3. Les p sont ronds

Entre les bordures de html, il reste 140px. body a sa marge de 8px par défaut, il fait donc 124px de large. Le `-8` des p rend ces 8px de chaque côté : 124 + 2 × 8 = 140px.

La hauteur est de 80 + 2 × 30 = 140px. Les p sont carrés, leurs coins sont eux aussi réduits à 70px, et chacun est un cercle avec un trou de 80px.

### 4. Des marges verticales qui s'additionnent

Rien ne sépare ces marges, elles fusionnent donc : une marge positive et une marge négative s'additionnent.

- Le premier p : les 8px de body et -93 donnent -85px. Il commence à 110 − 85 = 25.
- Le second p : le 63 sous le premier p et son propre -93 donnent -30px. Il commence à 165 − 30 = 135.
- h6 : le 63 sous le second p et -240 donnent -177px. Il commence à 275 − 177 = 98.

Le second p recouvre le premier de 30px, exactement l'épaisseur d'une bordure. Le bas du premier anneau s'arrête à y = 165, là où commence le trou du second.

### 5. Les fonds cachent les barres de html

Le fond est écrit dans `*`, à l'intérieur de la première règle : il va à body et à ce qu'il contient, pas à html. Comme html n'en a pas, le fond de body va à tout le canevas.

Les deux p sont peints après html. Leur fond vert cache la barre du haut et celle du bas de l'anneau large, qui traverseraient leurs trous. Il n'en reste que les deux côtés. Avec des p transparents, 4 168 pixels changent.

### 6. h6 fait deux choses

37px de chaque côté des 124px laissent 50px de large. h6 est peint en dernier. Il couvre l'endroit où les deux anneaux ronds se rejoignent, de x = 175 à x = 225, et les deux trous n'en font plus qu'un. Avec un h6 transparent, 1 849 pixels changent.

Il empêche aussi html de grandir. En mode quirks, html remplit la fenêtre, mais il s'agrandit quand même si son contenu demande plus de place. Sans h6, la marge de 63px sous le second p descend jusqu'à y = 338. Avec la bordure du bas, html s'arrête à y = 368 et fait 288px de haut. Les marges de h6 remontent la fin du contenu, et html reste à 140px.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| anneau large, bords extérieurs | 100 à 300 | cachés |
| anneaux ronds, bords extérieurs | 130 à 270 | 25 à 275 |
| leurs trous | 160 à 240 | 55 à 245 |
| passage | 175 à 225 | 126 à 174 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `&,p` n'écrit l'anneau qu'une fois. Avec `&` seul, et la bordure et le rayon réécrits pour p, la même image prend 168 caractères.
- Avec `&` seul et rien de plus pour p (133 caractères), les deux p n'ont pas d'anneau, et 18 525 pixels changent.
- Les règles sont imbriquées. Avec `*`, `&,p`, `p,h6` et `p` écrits côte à côte, la même image prend 138 caractères.
- h6 n'est qu'une balise : sa taille et sa couleur viennent des règles autour. Sans la balise (131 caractères), html grandit, le passage est fermé, et 10 620 pixels changent.
- Avec `margin:0 37` pour h6 (132 caractères), h6 reste sous le canevas et html fait 376px de haut : 10 685 pixels changent.
- h6 doit seulement couvrir l'endroit où les anneaux se rejoignent. J'ai essayé les deux bouts de l'intervalle : -212 et -244 donnent la même image, -211 change 4 pixels, et -245 en change 2.
- Le `-8` fait les cercles. Avec `-93 0 63` (135 caractères aussi), les p ne font que 124px de large, et 4 123 pixels changent.
- Sans le `63` (132 caractères), la marge du bas vaut -93 elle aussi. Le second p commence à y = 72 au lieu de 135, et 14 545 pixels changent.
- `32q` prend un caractère de moins que `30px`, et `1in` un de moins que `70px`. Chacune de ces deux valeurs donne la même image en 136 caractères.
- Pas d'espace dans `-93-8` : le signe moins suffit. Avec un espace, la même image prend 136 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 152 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 146 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 529 pixels diffèrent de la cible. Ils sont tous sur les bords des courbes, à moins de 1px d'elles. Avec `30px` à la place de `32q`, ou `70px` à la place de `1in`, le nombre est le même.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, et 63 503 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, il ne fait que 60px de haut, et 5 599 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

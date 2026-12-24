---
title: "Le miroir se replie sur la tige : une balance en 166 caractères"
ref: 2025-09-16
permalink: /fr/2025/09/16/le-miroir-se-replie-sur-la-tige/
description: "Comment trois boîtes à bordures et un reflet qui chevauche son original dessinent la balance de la cible CSS Battle du 16 septembre 2025."
target: /assets/targets/2025-09-16.png
target_url: https://cssbattle.dev/play/3EpeZDvdlN0EBthTnoNu
colors: ["#152844", "#a34f46", "#fff"]
player: koenh
chars: 166
score: 682.21
match: 100
code: |
  <p><style>*{background:#152844;color:A34F46;border:32q solid;margin:0 130;*{margin:105-140-60 25;-webkit-box-reflect:left -32q;border-right:0;p{color:fff;margin:0 135
---

La cible du 16 septembre montre une balance brun-rouge sur un fond bleu nuit. Une boucle rectangulaire est posée sur une longue barre horizontale. Une tige descend du milieu de la barre et sort par le bas. Un petit rectangle blanc pend sous chaque bout de la barre. KoenH dessine la boucle avec la bordure de html, et seulement la moitié droite du reste avec body et p. Un reflet fait la moitié gauche. Il chevauche body sur la largeur de la tige, et les deux tiges n'en font plus qu'une.

Les **Couleurs pédagogiques** permettent de distinguer body de son reflet, et la **Vue large** montre la bordure qui reste sous le canevas.

{% include animations/2025-09-16.html lang=page.lang %}

## Le code, aéré

```css
<p>                                 /* body > p, vide : le rectangle blanc */
<style>
* {
  background: #152844;              /* le canevas, et ce qui cache html */
  color: A34F46;                    /* les bordures prennent cette couleur */
  border: 32q solid;                /* 30px dans mon Chrome */
  margin: 0 130;                    /* html : 140 × 300px */
  * {                               /* body et p */
    margin: 105 -140 -60 25;        /* body : 195 × 195px, dépasse de html */
    -webkit-box-reflect: left -32q; /* un reflet, par-dessus la tige */
    border-right: 0;                /* ouvert à droite */
    p {
      color: fff;                   /* bordures blanches */
      margin: 0 135                 /* plus de largeur à l'intérieur */
```

## Comment ça marche

### 1. Trois boîtes emboîtées

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans p. head et style ne sont pas affichés. Il reste trois boîtes, l'une dans l'autre : html, body et p.

Le premier `*` vise les trois. Le `*` imbriqué a besoin d'un parent, il laisse donc html de côté. La dernière règle ne concerne que p.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 130 à 270 | 0 à 300 | 140 × 300px |
| body | 185 à 380 | 135 à 330 | 195 × 195px |
| p | 350 à 380 | 165 à 225 | 30 × 60px |

### 2. html fait la boucle

130px de chaque côté laissent 400 − 2 × 130 = 140px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre : 300px.

1q est un quart de millimètre, `32q` fait donc environ 30,24px. Mon Chrome dessine une bordure de 30px. L'intérieur de html fait 80 × 240px, de (160 ; 30) à (240 ; 270).

### 3. body fait la barre et la tige

Les quatre marges de body sont toutes différentes. Elles partent de l'intérieur de html :

| marge | valeur | bord de body |
| --- | --- | --- |
| haut | 105 | 30 + 105 = 135 |
| droite | -140 | 240 + 140 = 380 |
| bas | -60 | 270 + 60 = 330 |
| gauche | 25 | 160 + 25 = 185 |

En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges. C'est pour cela que le -60 pousse son bord vers le bas.

`border-right:0` ouvre la boîte. La bordure du haut est la moitié droite de la barre. La bordure de gauche est la tige. Celle du bas commence à y = 300 : elle est juste sous le canevas.

### 4. p n'est fait que de bordures

Dans body, il reste 165px de large. Les marges de p en demandent 2 × 135 = 270. Il ne reste rien pour le contenu, sa largeur est donc de 0. p n'a pas de texte, et pas de hauteur non plus.

Ses bordures restent. Celle de gauche fait 30px de large. Celles du haut et du bas font 30px de haut chacune. Cela donne un rectangle plein de 30 × 60px, juste sous la barre. Son bord gauche est à 215 + 135 = 350.

La bordure de `*` n'a pas de couleur à elle, elle prend donc la `color` de chaque boîte. Avec `color:fff`, les bordures de p sont blanches.

### 5. Un reflet qui chevauche

`-webkit-box-reflect:left` ajoute un reflet de body, avec p dedans, juste à sa gauche. Il irait de 185 − 195 = -10 à 185. La barre serait coupée par le bord du canevas, et les deux tiges seraient côte à côte, sur 60px de large.

La deuxième valeur est l'écart entre la boîte et son reflet. Ici il est négatif : `-32q` ramène le reflet de 30,24px vers la droite. Il va maintenant de 20,24 à 215,24. Sa tige tombe sur celle de body, et on n'en voit qu'une, de x = 185 à x = 215.

p est visé par le `*` imbriqué, il a donc un reflet lui aussi. Il fait 30px de large et son reflet revient de 30,24px : le reflet tombe sur p lui-même. Avec `left` seul sur p, le reflet se place à côté de p, et chaque rectangle blanc fait 60px de large.

### 6. Le fond cache le reste de html

Le cadre de html descend jusqu'en bas du canevas. body et son reflet sont peints par-dessus, avec la couleur du canevas. À partir de y = 165, ils cachent les deux côtés et le bas du cadre. Avec un body transparent, le cadre réapparaît derrière la tige.

Sur la cible, je mesure :

| | x | y | taille visible |
| --- | --- | --- | --- |
| boucle, au-dessus de la barre | 130 à 270 | 0 à 135 | 140 × 135px |
| intérieur de la boucle | 160 à 240 | 30 à 135 | 80 × 105px |
| barre | 20 à 380 | 135 à 165 | 360 × 30px |
| tige | 185 à 215 | 165 à 300 | 30 × 135px |
| rectangles blancs | 20 à 50, 350 à 380 | 165 à 225 | 30 × 60px chacun |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le reflet dessine toute la moitié gauche pour 30 caractères. Sans lui (136 caractères), la moitié gauche de la barre et le rectangle blanc de gauche disparaissent, le cadre de html réapparaît à gauche, et 10 830 pixels changent.
- L'écart prend 5 caractères, espace compris. Sans lui, avec `left` seul (161 caractères), la tige fait 60px de large, et 7 860 pixels changent.
- La bordure n'a pas de couleur, `color` suffit donc à rendre p blanc. Avec `#A34F46` dans la bordure et `border-color:#fff` sur p, la même image prend 168 caractères.
- `margin:0 135` donne à p la même marge des deux côtés, et celle de droite ne change rien ici. Avec `0 0 0 135`, la même image prend 170 caractères.
- p a besoin de sa propre marge. Sans elle (153 caractères), p prend les marges de body : il fait 280px de large et commence à y = 270. Une bande blanche traverse le bas du canevas, et 15 780 pixels changent.
- `border-right:0` sert pour body et pour p. Sans cette déclaration (151 caractères), une nouvelle tige brun-rouge apparaît sous chaque bout de la barre, p fait 60px de large, et 10 695 pixels changent.
- Le -60 fait sortir du canevas la bordure du bas de body. Avec un 0 (165 caractères), cette bordure traverse l'image de y = 240 à y = 270, et 13 200 pixels changent.
- `32q` prend un caractère de moins que `30px`. Avec `30px` dans la bordure, la même image prend 167 caractères.
- Le mode quirks accepte aussi les couleurs sans `#`. Avec les deux `#`, la même image prend 168 caractères. Celui de `background` doit rester : cette propriété n'accepte pas de couleur sans lui.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 180 caractères.
- Pas d'espace avant les signes moins dans `105-140-60 25`. Avec ces espaces, la même image prend 168 caractères.
- Les règles sont imbriquées. Avec `*{`, `* *{` et `p{` écrites côte à côte, la même image prend 168 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 177 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 270 pixels diffèrent de la cible. Ils sont dans quatre colonnes de 1px de large, à x = 19, 20, 50 et 380. Ils viennent des 0,24px du reflet : avec `left -30px` à la place de `left -32q`, aucun pixel ne diffère.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et les couleurs sans `#` sont ignorées, et 83 520 pixels changent. Ajouter `px` et `#` ne suffit pas : html ne fait que 225px de haut et body 120px, la bordure du bas de body se voit, et 11 250 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

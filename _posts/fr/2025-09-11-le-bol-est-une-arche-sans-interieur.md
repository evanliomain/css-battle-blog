---
title: "Le bol est une arche sans intérieur : un M arrondi en 190 caractères"
ref: 2025-09-11
permalink: /fr/2025/09/11/le-bol-est-une-arche-sans-interieur/
description: "Comment une seule bordure à deux coins ronds, sur html, body et un p vide, dessine les deux arches et le bol de la cible CSS Battle du 11 septembre 2025."
target: /assets/targets/2025-09-11.png
target_url: https://cssbattle.dev/play/sOG7BeRyAFcytZbdqmX5
colors: ["#23384b", "#f0cd48"]
player: emohdaziz
chars: 190
score: 665.4
match: 100
code: |
  <dt><p><style>&,*+*,p{border:22Q solid#f0cd48;border-radius:2in 2in 0 0;margin:80 230 80 90;*{margin:-20-160-20 120;background:#23384b}dt{height:80;margin:-5 0-30-140;*{margin:50;scale:-1.25
---

La cible du 11 septembre montre un M jaune et épais sur un fond bleu nuit. Deux arches sont côte à côte, et un demi-disque plein, comme un petit bol, les relie au milieu. Mohamed Ali écrit une seule bordure, avec deux coins ronds en haut, pour html, body et un p vide. Sur html et body, elle fait les arches. Sur p, il ne reste aucune place à l'intérieur de la bordure : l'arche est un demi-disque plein, et `scale` la retourne pour faire le bol.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes, et de voir celle qui cache le reste.

{% include animations/2025-09-11.html lang=page.lang %}

## Le code, aéré

```css
<dt><p>                          /* body > dt > p, vides tous les deux */
<style>
&, * + *, p {                    /* html, body et p, pas dt */
  border: 22Q solid#f0cd48;      /* 20px */
  border-radius: 2in 2in 0 0;    /* les coins du haut, réduits à 40px */
  margin: 80 230 80 90;          /* html : 80 × 140px */
  * {                            /* body, dt et p */
    margin: -20 -160 -20 120;    /* body : 80 × 140px, plus à droite */
    background: #23384b          /* le canevas, et dt */
  }
  dt {
    height: 80;
    margin: -5 0 -30 -140;       /* 180px de large, sur les deux arches */
    * {                          /* p */
      margin: 50;                /* 80 × 40px, rien que de la bordure */
      scale: -1.25               /* retourné, 100 × 50px */
```

## Comment ça marche

### 1. Une règle pour trois boîtes

Le navigateur ajoute html, head et body. p est dans dt, et la balise `<style>` se retrouve dans p. head et style ne sont pas affichés, il reste donc quatre boîtes, l'une dans l'autre : html, body, dt et p.

La première règle a trois sélecteurs :

- `&`, en dehors de toute autre règle, vise html ;
- `*+*` vise un élément placé juste après un autre. Ici, c'est seulement le cas de body, qui vient après head ;
- `p` vise p.

dt est le seul à rester en dehors, il n'a donc pas de bordure.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 90 à 170 | 80 à 220 | 80 × 140px |
| body | 230 à 310 | 80 à 220 | 80 × 140px |
| dt | 110 à 290 | 145 à 225 | 180 × 80px |
| p, avant `scale` | 160 à 240 | 145 à 185 | 80 × 40px |
| p, après `scale` | 150 à 250 | 140 à 190 | 100 × 50px |

### 2. html fait la première arche

Les marges des côtés laissent 400 − 90 − 230 = 80px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 80 − 80 = 140px.

1Q est un quart de millimètre, environ 0,945px. `22Q` fait 20,79px, et l'épaisseur d'une bordure est arrondie au pixel inférieur : 20px.

`2in` fait 192px. Les deux coins du haut demanderaient 2 × 192 = 384px, et la boîte ne fait que 80px de large. Le navigateur les réduit dans la même proportion : 192 × 80 ÷ 384 = 40px. C'est la moitié de la largeur, le haut est donc un demi-cercle. À l'intérieur de la bordure, le rayon est de 40 − 20 = 20px.

### 3. body fait la deuxième

body est dans html, mais il n'y reste pas. Son bord gauche est à 90 + 20 + 120 = 230px. À l'intérieur de html, il reste 40px de large. Avec les marges, body fait 40 − 120 + 160 = 80px de large, comme html.

En haut, la marge de -20px annule la bordure de html. En mode quirks, body remplit aussi la hauteur de html, moins ses propres marges : 100 + 2 × 20 = 140px. Les deux boîtes ont la même taille, les coins sont donc réduits de la même façon.

### 4. dt coupe les jambes

À ce stade, chaque arche a deux longues jambes et une barre en bas. dt cache ce qui est en trop. Il a la couleur du canevas, et il est peint par-dessus html et body.

Son bord gauche est à 230 + 20 − 140 = 110px, juste là où s'arrête la jambe extérieure de html. Sa marge de droite est à 0, il finit donc à x = 290, juste là où commence la jambe extérieure de body. Entre les deux, à partir de y = 145, tout est caché : les jambes intérieures et les deux barres du bas. Avec un dt transparent, 3 726 pixels changent.

html n'a pas de fond, celui de body va donc à tout le canevas. body ne le peint pas une deuxième fois : dt est la seule boîte qui cache quelque chose.

### 5. La marge de p déplace dt

dt a une marge de -5px en haut, mais il ne commence pas à y = 95. Il n'a ni bordure ni padding, la marge du haut de p le traverse donc et rejoint la sienne : 50 − 5 = 45px. L'intérieur de body commence à y = 100, dt commence donc à y = 145, et p aussi. Sans la marge de p, je mesure dt à y = 95.

### 6. Une arche sans intérieur

p fait 180 − 2 × 50 = 80px de large, comme les deux arches. Mais il est vide : son contenu n'a pas de hauteur. La bordure du haut et celle du bas se touchent, et la boîte fait 20 + 20 = 40px de haut. Ici aussi, les coins sont réduits à 40px, toute la hauteur de la boîte. Il reste un demi-disque plein, de 80px de large et 40px de haut.

`scale:-1.25` fait deux choses. Le signe moins retourne p : le côté plat est maintenant en haut. Le `1.25` l'agrandit autour de son centre, en (200 ; 165) : 80 × 1,25 = 100px de large et 40 × 1,25 = 50px de haut. Le bol va de x = 150 à x = 250, du bord extérieur d'une jambe intérieure à celui de l'autre. Son côté plat est à y = 140, 5px au-dessus de l'endroit où dt coupe les jambes, il n'y a donc pas de trou.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| arches | 90 à 170, 230 à 310 | à partir de 80 |
| jambes extérieures | 90 à 110, 290 à 310 | jusqu'à 220 |
| demi-disque | 150 à 250 | 140 à 190 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `*+*` prend un caractère de moins que `body`. Avec `&,body,p`, la même image prend 191 caractères.
- La première règle nomme les trois boîtes qui ont besoin de la bordure. Avec `:not(dt)`, qui nomme celle qui n'en a pas besoin, la même image prend 191 caractères.
- Il suffit que `2in` soit assez grand. Avec `40px`, le vrai rayon, la même image prend 192 caractères.
- Les deux `0` gardent les pieds droits. Avec `border-radius:2in` (182 caractères), les coins du bas sont ronds aussi, et 1 716 pixels changent.
- `22Q` prend un caractère de moins que `20px`, qui donne la même image en 191 caractères.
- Le signe moins de `scale` fait le bol. Avec `scale:1.25` (189 caractères), le côté rond est en haut, et 1 705 pixels changent.
- Avec `scale:-1` (187 caractères), le demi-disque ne fait que 80px de large, et 1 390 pixels changent. Sans `scale` (178 caractères), 1 796 pixels changent.
- Le fond attend le deuxième niveau. Dans la première règle (190 caractères aussi), dt ne le reçoit pas et ne cache rien : 3 726 pixels changent.
- `height:80` arrête dt juste sous les arches. Sans cette hauteur (180 caractères), dt ne fait que 40px de haut, mais la marge du bas de p compte alors : html et body gagnent 5px de haut. La page dépasse de la fenêtre, une barre de défilement prend 15px dans mon Chrome, les arches rétrécissent, et 3 494 pixels changent.
- La marge de -30px en bas de dt garde body à 140px. Avec `margin:-5 0 0-140` (189 caractères), html et body gagnent 25px de haut, la barre de défilement arrive aussi, et 3 494 pixels changent également.
- Avec `margin:0 0-30-140` (189 caractères), dt et p sont 5px plus bas, et 982 pixels changent.
- Les règles sont imbriquées. Avec les quatre règles côte à côte, `&,*+*,p{`, `& *{`, `dt{` et `p{`, la même image prend 192 caractères.
- Pas d'espace avant un signe moins. Avec un espace devant chacun des quatre qui s'en passent, la même image prend 194 caractères.
- Les marges et la hauteur n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 219 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 191 caractères.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 201 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 618 pixels diffèrent de la cible. Ils sont tous sur les bords des courbes, à moins de 1px des cercles idéaux. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et la hauteur sans unité sont ignorées, et 45 761 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, les deux jambes extérieures s'arrêtent à y = 215, et 200 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

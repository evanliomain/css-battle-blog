---
title: "Boîtes vides, bordures épaisses : une barre et quatre feuilles en 152 caractères"
ref: 2026-02-10
permalink: /fr/2026/02/10/boites-vides-bordures-epaisses/
description: "Comment trois boîtes vides et deux ombres dessinent un rectangle vert et ses quatre feuilles : la cible CSS Battle du 10 février 2026."
target: /assets/targets/2026-02-10.png
target_url: https://cssbattle.dev/play/V1lvuRyEGgnmtGjnfZ5v
colors: ["#f6e49c", "#2f5c24"]
player: levito
chars: 152
score: 693.95
match: 100
code: |
  <p><p><style>*{margin:55 45;*{border:5ch solid;color:2F5C24;background:#EC48;*{margin:40 180-280;border-radius:0 1in;box-shadow:-75vw -40vw;+*{scale:1-1
---

La cible du 10 février montre un rectangle vert foncé sur un fond jaune pâle, avec une feuille verte à chacun de ses quatre angles. Veit Lehmann la dessine avec trois boîtes vides. Le rectangle est la bordure de body. Les deux feuilles de droite sont les bordures de deux p vides, et leurs ombres sont les deux feuilles de gauche.

Avec les **Couleurs pédagogiques**, chaque boîte et chaque ombre a sa couleur. La **Vue large** montre une ombre qui commence au-dessus du canevas.

{% include animations/2026-02-10.html lang=page.lang %}

## Le code, aéré

```css
<p><p>
<style>
* {                          /* tous les éléments */
  margin: 55 45;             /* sert à html et à body */
  * {                        /* body et les deux p */
    border: 5ch solid;       /* 40px */
    color: 2F5C24;           /* aussi la couleur des bordures et des ombres */
    background: #EC48;       /* jaune translucide, pour le canevas */
    * {                      /* les deux p */
      margin: 40 180 -280;   /* haut, côtés, bas */
      border-radius: 0 1in;  /* deux angles arrondis */
      box-shadow: -75vw -40vw; /* 300px à gauche, 160px vers le haut */
      + * {                  /* le second p */
        scale: 1 -1          /* tête en bas */
```

## Comment ça marche

### 1. Une marge comptée deux fois

Le premier `*` désigne tous les éléments : html et body reçoivent donc tous les deux `margin:55 45`. Les pages de CSS Battle n'ont pas de doctype, elles sont donc en mode quirks : un nombre sans unité est en px, et html et body remplissent la hauteur disponible.

- html fait 400 - 2 × 45 = 310px de large et 300 - 2 × 55 = 190px de haut.
- body est dans html, avec les mêmes marges. Il fait 310 - 90 = 220px de large et 190 - 110 = 80px de haut.

body va de (90 ; 110) à (310 ; 190). C'est exactement le rectangle de la cible.

### 2. body n'est que bordure

Le deuxième `*` est imbriqué : il désigne tout ce qui est dans html. Il ajoute une bordure de `5ch`. Dans mon Chrome, `1ch` vaut 8px ici, la bordure fait donc 40px d'épaisseur.

body fait 80px de haut. La bordure du haut et celle du bas prennent 40px chacune, et il ne reste rien entre les deux. Son contenu fait 140px de large et 0px de haut. De body, on ne voit que la bordure.

La bordure n'a pas de couleur à elle, elle prend donc celle de `color`. En mode quirks, `color` accepte `2F5C24` sans le `#`.

### 3. Le jaune part sur le canevas

html n'a pas de fond. Dans ce cas, le navigateur prend celui de body et peint tout le canevas avec.

`#EC48` est l'écriture courte de `#EECC4488` : un jaune d'une opacité de 53 %. Sur le blanc de la page, il donne le jaune pâle de la cible, `#f6e49c`.

Les deux p ont ce fond aussi, mais leurs bordures le cachent en entier. Sans lui, pas un seul pixel ne change sur mon rendu.

### 4. Un p vide devient une feuille

Le troisième `*` désigne les éléments placés dans body : les deux p, et `<style>`, qui n'est pas affiché.

Le contenu de body commence en (130 ; 150). Avec 180px à gauche et 40px en haut, le premier p commence en (310 ; 190). C'est l'angle de body en bas à droite.

Les marges des côtés font 360px en tout, plus que les 140px de body. Le p a donc une largeur de 0. Il est vide, il a donc aussi une hauteur de 0. Il ne reste que ses bordures : 40px de chaque côté, soit un carré de 80 × 80px.

`border-radius:0 1in` arrondit l'angle en haut à droite et celui en bas à gauche. `1in` vaut 96px, trop pour un carré de 80px : le navigateur le réduit à 80px. Chaque courbe va d'un bout à l'autre du carré, et les deux angles restés vifs deviennent les pointes de la feuille.

### 5. Le second p remonte

Le premier p finit à y = 270. Entre les deux p, la marge du bas du premier (-280px) et celle du haut du second (40px) se combinent : -280 + 40 = -240px. Le second p commence donc à 270 - 240 = 30, au-dessus du premier.

Sans les -280px, le second p commencerait à y = 310, sous le canevas. body s'agrandirait aussi pour contenir les deux p : il ferait 360px de haut.

### 6. Une ombre par feuille

Une ombre a la forme de sa boîte, angles arrondis compris. `-75vw` fait 300px vers la gauche, et `-40vw` 160px vers le haut. Sans couleur indiquée, elle prend celle de `color`.

- L'ombre du premier p arrive en (10 ; 30). C'est la feuille en haut à gauche.
- L'ombre du second p arrive en (10 ; -130), au-dessus du canevas.

### 7. Le second p est retourné

Pour l'instant, le second p a la même forme que le premier, mais la feuille en haut à droite doit pencher dans l'autre sens. `+*` désigne un élément placé juste après un autre. Ici, c'est seulement le second p. Il reçoit `scale:1-1`, c'est-à-dire `1` pour la largeur et `-1` pour la hauteur : il est retourné de haut en bas, autour de son centre, à y = 70.

L'ombre fait partie de la boîte, elle est donc retournée aussi. Elle était 160px au-dessus, elle est maintenant 160px en dessous, en (10 ; 190). C'est la feuille en bas à gauche.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- Une seule marge pour html et body. Avec `*{*{margin:110 90;` au début, body la reçoit en entier, et la même image prend 153 caractères.
- `color` donne le vert à la bordure et aux ombres. Avec `border:5ch solid#2F5C24` et `box-shadow:-75vw -40vw#2F5C24`, la même image prend 153 caractères. Avec le vert sur la bordure seulement (146 caractères), les ombres sont noires, et 7 472 pixels changent.
- `color` se passe du `#`. Avec lui, la même image prend 153 caractères.
- `#EC48` fait deux caractères de moins que `#F6E49C`. Avec la couleur longue, la même image prend 154 caractères.
- `5ch` fait un caractère de moins que `40px`. Avec `40px`, la même image prend 153 caractères.
- `1in` n'a pas besoin d'être exact, puisque le navigateur le réduit. Avec `80px`, la même image prend 153 caractères.
- Les 180px de droite ne sont pas nécessaires, mais une seule valeur pour les deux côtés est plus courte. Avec `40 0-280 180`, la même image prend 154 caractères.
- `-75vw` fait un caractère de moins que `-300px`, et `-40vw` un de moins que `-160px`. Avec les deux en px, la même image prend 154 caractères.
- Un signe moins n'a pas besoin d'espace avant lui dans `180-280` et `1-1`. Chaque espace ajouterait un caractère.
- `+*{scale:1-1` coûte 12 caractères. Sans lui (140 caractères), le second p pointe dans le mauvais sens, son ombre reste au-dessus du canevas, et 7 237 pixels changent.
- En mode quirks, les marges se passent d'unité. Avec `px` sur les cinq valeurs, la même image prend 163 caractères.
- Rien n'est fermé à la fin. Avec `}}}}</style>`, la même image prend 164 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), 936 pixels s'écartent de la cible, avec la même règle que dans les notes de golf. Ils sont tous à moins de 1px du bord courbe d'une feuille, là où le vert et le jaune se mélangent.

Le rectangle est exact. Le fond est `#f6e49b` sur mon rendu et `#f6e49c` dans la cible, soit un cran d'écart en bleu. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

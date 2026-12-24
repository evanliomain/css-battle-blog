---
title: "Un fondu réduit à rien : un demi-anneau et un L en 144 caractères"
ref: 2025-07-30
permalink: /fr/2025/07/30/un-fondu-reduit-a-rien/
description: "Comment un seul dégradé sur html et body, et deux ombres, dessinent le demi-anneau, la barre et le L de la cible CSS Battle du 30 juillet 2025."
target: /assets/targets/2025-07-30.png
target_url: https://cssbattle.dev/play/A0AAj875qBa7MGnH9aJM
colors: ["#48bf7d", "#feff58", "#3e5aa9"]
player: wi328v9RQHXQ73SxzWKIKa6m6jg1
chars: 144
score: 701.39
match: 100
code: |
  <style>*{background:radial-gradient(1q,#48BF7D,74q,#FEFF58 0 25vw,#48BF7D)0/392q;*{margin:5%95 20%245;box-shadow:-32q 32q#FEFF58,-64q 32q#3E5AA9
---

La cible du 30 juillet montre trois formes collées les unes aux autres sur un fond vert : la moitié gauche d'un anneau jaune, une barre verticale bleue et un L jaune. James Whitehead dessine un anneau entier avec un dégradé sur html. body est une boîte verte qu'on ne voit pas. Elle cache une partie de l'anneau, et ses deux ombres font la barre et le L.

Les **Couleurs pédagogiques** permettent de distinguer body et ses deux ombres, et la **Vue large** montre l'anneau de body, qui dépasse du canevas.

{% include animations/2025-07-30.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html, et tout ce qu'il contient */
  background:
    radial-gradient(1q,         /* un cercle, de 1q de rayon */
      #48BF7D,                  /* vert depuis le centre */
      74q,                      /* une indication, pas une couleur : 69,9px */
      #FEFF58 0 25vw,           /* jaune, jusqu'à 100px */
      #48BF7D)                  /* vert à nouveau */
    0/392q;                     /* carreaux de 370,4px, depuis la gauche */
  * {                           /* body */
    margin: 5%95 20%245;        /* 60 × 200px */
    box-shadow:
      -32q 32q#FEFF58,          /* le L, au-dessus */
      -64q 32q#3E5AA9           /* la barre, en dessous */
```

## Comment ça marche

### 1. Deux boîtes, un seul fond

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html et body.

`*` vise les deux, elles reçoivent donc toutes les deux le dégradé. Le second `*` est à l'intérieur du premier : il ne vise que ce qui est dans un autre élément. body reçoit les marges et les ombres, pas html.

### 2. Une indication qui ne laisse pas de place au fondu

Entre deux couleurs, un dégradé fait normalement un fondu. Une longueur seule entre deux virgules, comme `74q`, est une indication de couleur : elle dit où le mélange est à moitié fait. 1q fait 0,945px, 74q font donc 69,9px.

Le jaune demande ensuite la position `0`. Une couleur ne peut pas commencer avant ce qui la précède dans la liste, elle commence donc aussi à 74q. Le point à mi-mélange se retrouve tout au bout du fondu. Le vert reste vert pendant 69,9px, puis passe au jaune d'un coup.

`#FEFF58 0 25vw` donne deux positions au jaune, son début et sa fin. `25vw` fait 25 % des 400px du canevas : 100px.

Le dernier vert n'a pas de position, il va donc à la fin du dégradé, à 1q. C'est avant 100px, il est donc repoussé à 100px. Le bord est net là aussi, et tout ce qui est plus loin est vert.

### 3. Un carreau moins large décale l'anneau

Le centre d'un dégradé est le centre de son carreau. `0/392q` place le premier carreau à gauche et lui donne 392q de large, soit 370,4px. Le centre est à x = 185,2. La hauteur reste celle de html, 300px, le centre est donc à y = 150.

Le carreau s'arrête environ 30px avant le bord droit du canevas. Le fond se répète, et le carreau suivant remplit cette bande en vert. Avec `no-repeat` en plus, 9 000 pixels y deviennent blancs.

### 4. body cache la droite de l'anneau

Les pourcentages d'une marge se comptent sur la largeur, même en haut et en bas. `5%` fait 20px et `20%` fait 80px.

| | calcul | résultat |
| --- | --- | --- |
| largeur de body | 400 − 245 − 95 | 60px |
| hauteur de body | 300 − 20 − 80 | 200px |

La hauteur fonctionne parce que la page n'a pas de doctype. Elle est en mode quirks, où body remplit la hauteur de la fenêtre, moins ses marges.

body va de (245 ; 20) à (305 ; 220). Il est peint par-dessus html, en vert. Avec un body transparent, la droite de l'anneau réapparaît, et 4 062 pixels changent.

### 5. L'anneau de body tombe à côté

body a le même dégradé, alors où est son anneau ? Son carreau fait aussi 370,4px de large, et il commence à x = 245. Le centre est à 245 + 185,2 = 430,2, et l'anneau commence 100px avant, à x = 330,2. body s'arrête à x = 305. Il ne reste que le vert autour de l'anneau.

### 6. Deux ombres font la barre et le L

Une ombre a la taille de sa boîte : ici 60 × 200px. Elle ne se voit jamais à l'intérieur de la boîte.

- La jaune se décale de 32q, soit 30,2px, vers la gauche et vers le bas. Une bande dépasse à gauche de body, et une autre en bas : c'est le L.
- La bleue se décale de 64q vers la gauche, soit 60,5px, et de 32q vers le bas. La première ombre de la liste est au-dessus, le jaune cache donc la moitié du bleu. Il reste une barre.

La barre bleue commence presque au centre de l'anneau. De là jusqu'à la droite, la barre, le L et body couvrent tout l'anneau. Il en reste la moitié gauche.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| demi-anneau | 85 à 185 | 50 à 250 |
| intérieur du demi-anneau | 115 à 185 | 80 à 220 |
| barre bleue | 185 à 215 | 50 à 250 |
| L, partie verticale | 215 à 245 | 50 à 250 |
| L, pied | 245 à 275 | 220 à 250 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- L'indication fixe le bord intérieur de l'anneau. Sans elle, avec `#48BF7D,#FEFF58 0 25vw` (140 caractères), le jaune commence au centre, le trou est rempli, et 7 768 pixels changent.
- Le `0` du jaune reprend la position qui précède. Avec `74q` écrit une seconde fois, la même image prend 146 caractères.
- `#FEFF58 0 25vw` écrit le jaune une fois pour deux positions. Avec `#FEFF58 0,#FEFF58 25vw`, la même image prend 152 caractères.
- `1q` sert deux fois : une seule longueur donne un cercle, et elle est si courte que le dernier vert n'a pas besoin de position. Avec `circle` et un `0` après le dernier vert, la même image prend 150 caractères.
- Sans `1q,`, et avec ce `0` (143 caractères), l'anneau devient une ellipse, et 4 719 pixels changent.
- `0/392q` déplace le centre des deux anneaux. Sans lui (138 caractères), l'anneau de html est centré à x = 200, celui de body est centré sur body et s'y voit, et 9 004 pixels changent.
- Le centre peut aussi s'écrire dans le dégradé, avec `1q at 196q`. Cela prend 146 caractères, et 341 pixels changent, tous sur les bords de l'anneau.
- `5%95 20%245` se passe d'espace après le `%`. Avec `20 95 80 245`, la même image prend 145 caractères.
- Le second `*` remplace body. Avec `body`, la même image prend 147 caractères.
- `32q` et `64q` prennent un caractère de moins que `30px` et `60px`. Avec les pixels, le code prend 148 caractères, et 580 pixels changent, tous sur les bords de la barre et du L.
- `25vw` prend un caractère de moins que `100px`, avec lequel la même image prend 145 caractères.
- L'ordre des ombres compte. Avec la bleue en premier (144 caractères aussi), elle cache la partie verticale du L, et 6 231 pixels changent.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 148 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 154 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 007 pixels diffèrent de la cible. 580 d'entre eux sont sur les bords de la barre et du L, parce que 32q et 64q ne tombent pas sur des pixels entiers : avec `30px` et `60px`, ces 580 pixels sont justes. Les 427 autres sont sur les bords de l'anneau, à moins de 1px de la courbe.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, les carreaux aussi, et 33 068 pixels changent. Ajouter `px` aux marges ne suffit pas : html fait 80px de haut, body n'a pas de hauteur, et 32 765 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

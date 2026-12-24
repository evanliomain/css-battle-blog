---
title: "Un deux-points par ligne : un sablier encadré en 107 caractères"
ref: 2026-01-30
permalink: /fr/2026/01/30/un-deux-points-par-ligne/
description: "Comment deux deux-points dans une police de 675px, un par ligne, et la bordure de html dessinent la cible CSS Battle du 30 janvier 2026."
target: /assets/targets/2026-01-30.png
target_url: https://cssbattle.dev/play/8oeJc6yYtqYt0l23PR7Z
colors: ["#f3ead2", "#4c455b"]
player: emohdaziz
chars: 107
score: 744.26
match: 100
code: |
  : :<style>&{background:#f3ead2;color:4C455B;border:32Q solid;margin:60 120;*{margin:-237-43;font:714Q/25vw"
---

La cible du 30 janvier montre un cadre gris violet sur un fond crème. Deux disques de la même couleur sortent de ses côtés haut et bas, et le crème qui reste entre eux ressemble à un sablier. Mohamed Ali dessine le cadre avec la bordure de html. Les disques sont du texte : deux deux-points dans une police géante, un par ligne. Seul le point du bas de chacun est dans le canevas.

La **Vue large** montre les deux autres points, au-dessus du canevas. Avec les **Couleurs pédagogiques**, chaque deux-points a sa couleur.

{% include animations/2026-01-30.html lang=page.lang %}

## Le code, aéré

```css
: :                       /* le texte de body : deux deux-points */
<style>
& {                       /* html */
  background: #f3ead2;    /* tout le canevas */
  color: 4C455B;          /* pour la bordure et le texte */
  border: 32Q solid;      /* un cadre de 30px */
  margin: 60 120;         /* 160 × 180px, centré */
  * {                     /* body */
    margin: -237 -43;     /* remonte le texte, règle sa largeur */
    font: 714Q/25vw "     /* police de 675px, lignes de 100px */
```

## Comment ça marche

### 1. Le texte d'abord

Le code commence par `: :`. Ce texte ouvre body, et le `<style>` qui le suit se retrouve aussi dans body.

`&`, au premier niveau, désigne html. Le `*` imbriqué vise tout ce qui est dans html : head, body et style. Seul body est affiché, la règle est donc en pratique pour body.

### 2. html est le cadre

La marge de `60 120` laisse 400 - 2 × 120 = 160px en largeur. La page n'a pas de doctype, html remplit donc la hauteur du canevas : 300 - 2 × 60 = 180px.

`32Q` font 30,2px, et le navigateur arrondit une bordure au nombre entier de pixels inférieur : 30. L'ouverture du cadre fait 100 × 120px, de (150 ; 90) à (250 ; 210).

Le fond de html couvre tout le canevas, l'ouverture est donc crème aussi.

### 3. Une seule couleur, sans #

`border:32Q solid` ne donne pas de couleur. La bordure prend alors la `color` de html, et body hérite de cette même couleur pour son texte.

`4C455B` n'a pas de `#`. Sans doctype, le navigateur le lit quand même comme une couleur, même dans une règle `&` ou imbriquée. Cela marche pour `color`, mais pas pour le raccourci `background` : là, le `#` est obligatoire.

### 4. La boîte de body

`-237-43` se lit comme deux valeurs : -237 et -43. Un signe moins se passe d'espace devant lui.

- En haut : body commence à 90 - 237 = -147, bien au-dessus du canevas.
- En largeur : 43px de plus de chaque côté font 100 + 2 × 43 = 186px, de x = 107 à x = 293.

### 5. Un deux-points par ligne

`714Q` font 674,6px. À cette taille, un deux-points fait 187,4px de large dans mon Chrome. C'est un peu plus que les 186px de body : deux ne tiennent donc pas sur une ligne. Le texte passe à la ligne à l'espace, et cet espace ne prend aucune place.

Chaque ligne fait `25vw` de haut : un quart de 400, soit 100px. Le second deux-points a le même x que le premier, et il est exactement 100px plus bas.

### 6. Quatre points, dont deux visibles

La police est bien plus grande que la ligne, les deux-points sortent donc de leur ligne. Dans mon Chrome :

- les points du haut vont de y = -188 à -114,5, et de y = -88 à -14,5. Ils sont au-dessus du canevas et ne se voient jamais ;
- les points du bas vont de y = 53,5 à 127,5, et de y = 153,5 à 227,5.

Ces deux-là tombent sur le cadre, l'un sur son côté haut, l'autre sur son côté bas.

### 7. Les points se fondent dans le cadre

Le texte est peint par-dessus la bordure de html. Les deux ont la même couleur : la partie de chaque point qui couvre le cadre ne s'en distingue pas. Ce qui ressort, c'est la partie qui est dans l'ouverture.

Dans la cible, les points sont des disques de 80px de large, centrés sur (200 ; 100) et (200 ; 200). Chaque centre est à 10px à l'intérieur de l'ouverture : un peu plus de la moitié de chaque disque dépasse. De chaque côté, il reste une fente crème, large de 10px au plus étroit. Entre les deux disques, il y a 20px.

### 8. Un guillemet seul comme police

Le raccourci `font` a besoin d'un nom de police après la taille. Ici, c'est un `"` tout seul. Il ouvre une chaîne, et la fin du code la ferme : le nom est vide. Dans mon Chrome, le texte prend alors la police par défaut : `serif` ou `Times` à sa place donnent la même image. Dans cette police, les points d'un deux-points sont ronds.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- Une seule `color` sert à la bordure et au texte. Avec la couleur écrite aux deux endroits, `border:32Q solid#4C455B` et `color:4C455B`, la même image prend 114 caractères. Avec la couleur dans la bordure seulement, le code fait 101 caractères, mais les points sont noirs, et 8 887 pixels changent.
- `color` se passe de `#` : avec lui, la même image prend 108 caractères. `background` a besoin du sien. Sans lui (106 caractères), le canevas reste blanc, et 97 328 pixels changent.
- L'espace entre les deux-points crée la seconde ligne. Sans lui (106 caractères), les deux restent sur la même ligne, le second 187,4px plus à droite, et 6 883 pixels changent.
- `"` est un nom de police en un caractère. Sans lui (106 caractères), la déclaration `font` est ignorée, le texte reste à 16px au-dessus du canevas, et 6 107 pixels changent. Avec un nom comme `a`, il faut un espace : 108 caractères pour la même image.
- `/25vw` règle la distance entre les deux points visibles. Sans lui (102 caractères), les lignes font 776px de haut, le cadre sort du canevas par le bas, et 9 055 pixels changent. `100px` donne la même image avec 108 caractères.
- `font:714Q/25vw"` règle la taille et la hauteur de ligne d'un coup. Avec `font-size:714Q;line-height:25vw`, la même image prend 123 caractères.
- `32Q` fait un caractère de moins que `30px`, qui donne la même image. Avec `31Q`, la bordure fait 29px d'épaisseur, et 888 pixels changent.
- `&` fait 3 caractères de moins que `html`, et le `*` imbriqué 3 caractères de moins que `body`. Chacun des deux, seul, donne la même image avec 110 caractères.
- `-237-43` n'a pas d'espace. Avec un espace, la même image prend 108 caractères.
- Sans doctype, les marges se passent d'unité. Avec `px` sur les quatre valeurs, la même image prend 116 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>`, la même image prend 118 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 2 965 pixels diffèrent de la cible de plus de 8 sur un canal. La cible est un JPEG, et une partie de l'écart vient de sa compression : un dessin propre du cadre et des deux disques de 80px en diffère sur 1 451 pixels.

Le reste vient des points. Dans mon rendu, ils font 75px de large au lieu de 80, et leurs centres sont 9,5px plus haut. Celui du haut dépasse même du cadre, de 6,5px. C'est la police qui en décide. Avec `arial` à la place de `"`, les points sont des carrés, et 2 541 pixels changent. L'animation finit avec les disques là où la cible les place.

Avec un doctype, mon Chrome ignore les marges sans unité et la couleur sans `#`. Même en ajoutant `px` et `#`, html ne remplit plus la hauteur : c'est un bloc plein de 160 × 60px, et 10 499 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

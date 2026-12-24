---
title: "Une bande trop large pour sa place : un entonnoir bleu en 99 caractères"
ref: 2026-02-28
permalink: /fr/2026/02/28/une-bande-trop-large-pour-sa-place/
description: "Comment un border-image ne peint que deux coins sombres, et comment space laisse la tige vide : la cible CSS Battle du 28 février 2026."
target: /assets/targets/2026-02-28.png
target_url: https://cssbattle.dev/play/j71b0sGNWQqWkoG5d8uX
colors: ["#0098d1", "#2f434e"]
player: selenit
chars: 99
score: 755.69
match: 100
code: |
  <style>&{background:#0098D1;border-image:radial-gradient(9q,#0000 1419%,#2F434E)159/0%40%53.4%space
---

La cible du 28 février ressemble à un entonnoir bleu sur un fond gris-bleu foncé. Un bandeau couvre le haut, un grand disque en dépasse vers le bas, et une tige étroite descend jusqu'au bord. Ilya Streltsyn peint la page en bleu, puis ajoute seulement deux coins sombres en bas, avec un `border-image`. La bande entre les deux est un peu trop large pour sa place, donc le navigateur ne la peint pas. C'est la tige.

Les **Couleurs pédagogiques** distinguent les morceaux de l'image. Dans l'image finale, les deux coins ont la même couleur sombre.

{% include animations/2026-02-28.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                                /* html : 400 × 300px */
  background: #0098D1;             /* bleu, sur tout le canevas */
  border-image:
    radial-gradient(
      9q,                          /* un cercle de 8,5px de rayon */
      #0000 1419%,                 /* transparent jusqu'à 120,7px */
      #2F434E                      /* puis sombre, avec un bord net */
    )
    159                            /* découpe : à 159px de chaque bord */
    / 0% 40% 53.4%                 /* largeurs : haut 0, côtés 160px, bas 160px */
    space                          /* seulement des copies entières des bandes */
```

## Comment ça marche

### 1. Une image de bordure sans bordure

Au premier niveau d'une feuille de style, `&` désigne la racine du document : html. Il n'y a pas de doctype, donc la page est en mode quirks, et html remplit la fenêtre : 400 × 300px.

html n'a pas de bordure. Son style de bordure est `none`, et sa largeur de bordure est 0. L'image de bordure est quand même peinte, car ses largeurs sont des pourcentages de la boîte, et non des multiples de la largeur de bordure.

Un dégradé n'a pas de taille à lui, donc l'image prend aussi la taille de la boîte : 400 × 300px.

### 2. Un cercle transparent dans une image sombre

`9q`, ce sont 9 quarts de millimètre, soit 8,504px. Une seule longueur fait du dégradé un cercle. Son centre est celui de l'image, (200 ; 150).

`#0000` est transparent, et son arrêt est à 1419 % du rayon : 14,19 × 8,504 = 120,67px. `#2F434E` est la dernière couleur et n'a pas de position, donc elle serait à 100 %. Mais un arrêt ne peut pas venir avant le précédent. Elle se cale donc aussi à 1419 %. Les deux couleurs se touchent au même endroit, et le bord est net.

L'image est toute sombre, avec un trou rond de 241px de diamètre.

### 3. Deux coupes qui se croisent

`159`, c'est la découpe. Sans unité, elle est en px de l'image. L'image est coupée à 159px de chacun de ses quatre bords.

- En largeur, il reste 400 - 159 - 159 = 82px au milieu.
- En hauteur, 159 + 159 = 318px, plus que 300. La rangée du haut va de y = 0 à 159, celle du bas de y = 141 à 300. Elles ont 18px en commun, et il ne reste rien entre elles.

Une image de bordure a normalement neuf parties. Ici, le côté gauche, le côté droit et le milieu ont une hauteur nulle, donc ils ne sont pas peints. Il reste six parties : deux coins et une bande en haut, deux coins et une bande en bas.

### 4. Trois largeurs

`0%40%53.4%`, ce sont trois valeurs : le haut, les côtés, le bas.

- **Haut** : 0. La rangée du haut est écrasée, il n'en reste rien.
- **Côtés** : 40 % de la largeur de la boîte, soit 160px.
- **Bas** : 53,4 % de la hauteur de la boîte, soit 160,2px. Mon Chrome le dessine sur 160px : avec `160px`, l'image est la même.

Chaque coin du bas prend donc 160 × 160px sur la page. Ils commencent à y = 140. Au-dessus, il ne reste que le fond : c'est le bas bien horizontal du bandeau bleu.

### 5. Le disque

Chaque coin fait 159 × 159px dans l'image et 160 × 160px sur la page, donc il grandit de 0,6 %. Le rayon du cercle passe à 121,4px. Son centre arrive en (201,3 ; 149,1) pour le coin de gauche et en (198,7 ; 149,1) pour celui de droite.

L'arc de gauche commence à x = 80, et celui de droite finit à x = 320. Les deux descendent jusqu'à y = 263, où ils rejoignent l'espace entre les coins. Le disque fait 240px de large, mais rien ne le peint : c'est le bleu, vu par la partie transparente des deux coins.

### 6. La tige

Entre les coins, il reste 400 - 160 - 160 = 80px pour la bande du bas. Cette bande fait 82px de large dans l'image. Elle grandit comme les coins, et passe à 82 × 160 / 159 = 82,5px.

`space` répète une bande, mais seulement avec des copies entières. Même une seule copie de 82,5px ne tient pas dans 80px, donc rien n'est peint. Le bleu descend jusqu'en bas du canevas, de x = 160 à 240.

La bande n'est pas toute transparente. Sa partie basse est sombre, sous le cercle. Sans `space`, elle est étirée sur 80px et peinte : le disque se ferme en bas, et il n'y a pas de tige.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel.

- `space` vaut bien ses 5 caractères. Sans lui (94 caractères), la bande est peinte et 2 558 pixels changent. Avec `round`, une copie est serrée dans l'espace : 2 570 pixels changent.
- La découpe a peu de marge. Avec `160`, la bande fait 80px de large, donc elle tient et elle est peinte : 2 752 pixels changent. Avec `149`, les deux rangées ne se rejoignent plus. Les côtés ont alors une hauteur de 2px, et leurs copies dessinent une colonne sombre de chaque côté du bandeau : 26 122 pixels changent.
- Entre les deux, la découpe règle l'échelle. Avec `150`, les coins grandissent plus et le disque bouge : 2 100 pixels changent.
- `9q,` fait du dégradé un cercle. Sans lui (96 caractères), le dégradé est une grande ellipse, et 1419 % de sa taille dépassent les coins de l'image : la couleur sombre disparaît, et 36 414 pixels changent.
- Le pourcentage au-dessus de 100 % économise la position de la dernière couleur. Avec `#2F434E 0`, la même image prend 101 caractères.
- `9q` est une unité courte avec un pourcentage fin : 1 % fait 0,085px. `1in,#0000 126%` a la même longueur, mais donne 120,96px, et 78 pixels changent.
- Avec `circle,#0000 120.67px,#2F434E 0` dans le dégradé, la même image prend 108 caractères.
- `#0000` est plus court que `transparent`, qui demande 105 caractères pour la même image.
- `40%` prend 3 caractères. Avec `160px` et l'espace qu'il faut alors, la même image en prend 102. Avec `160px` et un espace à la place de `53.4%`, elle en prend 100.
- La décimale de `53.4%` est nécessaire. `53%` font 159px : le code a 97 caractères, mais les coins commencent 1px plus bas, et 220 pixels changent. `54%` font 162px, et 454 pixels changent.
- Le `0%` du haut ne peut pas partir. Avec `53.4%40%` (97 caractères), le haut a la même largeur que le bas. Les coins du haut apparaissent, et 38 300 pixels changent.
- `&` prend 3 caractères de moins que `html`, qui en demande 102. `*` a la même longueur (99), mais body reçoit son propre fond et sa propre image de bordure : 3 180 pixels changent.
- Un `%` termine un nombre, donc il ne faut pas d'espace dans `0%40%53.4%space`, ni après la `)`. Avec un espace à l'un de ces endroits, la même image prend 100 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 108 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire ces lignes), les bords rectilignes sont au même endroit que dans la cible. Mon rendu n'a que deux couleurs unies. L'image cible est un JPEG, et ses couleurs varient un peu autour de la forme. 1 446 pixels en diffèrent de plus de 8 sur un canal, jusqu'à 144, et tous sont à 7px au plus d'un bord. 52 pixels, tous sur la courbe, sont bleus dans une image et sombres dans l'autre. Le juge de CSS Battle donne au code officiel 100 % de ressemblance.

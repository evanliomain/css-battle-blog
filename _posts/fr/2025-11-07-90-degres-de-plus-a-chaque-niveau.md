---
title: "90 degrés de plus à chaque niveau : un moulinet de pilules en 140 caractères"
ref: 2025-11-07
permalink: /fr/2025/11/07/90-degres-de-plus-a-chaque-niveau/
description: "Comment quatre boîtes imbriquées, une seule ombre et un seul rotate dessinent les quatre pilules de la cible CSS Battle du 7 novembre 2025."
target: /assets/targets/2025-11-07.png
target_url: https://cssbattle.dev/play/odJAJh3HJe3xMHpvQogt
colors: ["#fff8eb", "#81d2b0", "#da6c8e"]
player: selenit
chars: 140
score: 705.33
match: 100
code: |
  <dl><dt><dl>.<style>&{background:#FC62;margin:133 148;*{border-radius:19q;box-shadow:74q 37q 0 4vw;color:81D2B0;rotate:90deg}dl{color:DA6C8E
---

La cible du 7 novembre montre quatre pilules sur un fond crème. Deux sont roses et horizontales, deux sont vertes et verticales. Elles sont placées autour du centre, comme un moulinet. Ilya Streltsyn met quatre boîtes l'une dans l'autre, et leur donne à toutes la même ombre et le même quart de tour. Les tours s'ajoutent d'une boîte à la suivante, chaque ombre arrive donc à un endroit différent.

Les **Couleurs pédagogiques** permettent de distinguer les quatre boîtes et leurs ombres.

{% include animations/2025-11-07.html lang=page.lang %}

## Le code, aéré

```css
<dl><dt><dl>                      /* trois boîtes, l'une dans l'autre */
.                                 /* une ligne de texte : elle donne la hauteur */
<style>
& {                               /* html */
  background: #FC62;              /* orange transparent : crème sur du blanc */
  margin: 133 148;                /* 104px de large, autour du centre */
  * {                             /* body, dl, dt, dl */
    border-radius: 19q;           /* largement assez pour une boîte de 18px de haut */
    box-shadow: 74q 37q 0 4vw;    /* pas de flou, 16px de plus de chaque côté */
    color: 81D2B0;                /* vert, pour l'ombre aussi */
    rotate: 90deg                 /* s'ajoute au tour du parent */
  }
  dl {
    color: DA6C8E                 /* rose pour les deux dl */
```

## Comment ça marche

### 1. Quatre boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. Un dl peut aller dans un dt, donc rien ne se ferme : les quatre boîtes sont body > dl > dt > dl. Le point et la balise `<style>` se retrouvent dans le dernier dl. `*` vise aussi head et style, mais ils ne sont pas affichés, ils ne dessinent donc rien.

La page n'a pas de doctype, elle est donc en mode quirks, et `133 148` se lit en pixels. Il reste 400 − 2 × 148 = 104px pour html. body garde sa marge par défaut de 8px : 104 − 2 × 8 = 88px. Le premier dl a aussi des marges par défaut, mais seulement en haut et en bas. dt et le dernier dl n'en ont pas. Les quatre boîtes font donc 88px de large.

En haut, body commence à 133 + 8 = 141px.

### 2. Le point donne la hauteur

Dans mon Chrome, une ligne de texte fait ici 18px de haut. Le point fait une ligne, et dl, dt et dl prennent sa hauteur. Les quatre boîtes sont maintenant au même endroit, avec la même taille, 88 × 18px. Leur centre est en (200 ; 150), le centre du canevas.

Sans le point, les trois dernières boîtes ont une hauteur de 0, et seul body garde ses 18px.

### 3. L'ombre est la pilule

Les boîtes n'ont pas de fond, on ne voit donc que leurs ombres. `74q` fait 69,92px et `37q` fait 34,96px. La troisième valeur, 0, est le flou. La dernière, `4vw`, fait 16px : l'ombre grandit d'autant de chaque côté.

- largeur : 88 + 2 × 16 = 120px
- hauteur : 18 + 2 × 16 = 50px

`19q` fait 17,95px. La boîte ne fait que 18px de haut, le navigateur réduit donc le rayon à 9px. L'ombre suit les coins arrondis de la boîte, avec un rayon plus grand puisqu'elle est plus grande.

### 4. Les tours s'ajoutent

`rotate` fait tourner une boîte avec tout ce qu'elle contient. Chaque boîte tourne de 90°, en plus de tous les tours de ses parents. Elles tournent toutes autour du même point, le centre du canevas. Le même décalage, environ 70px vers la droite et 35px vers le bas, donne quatre positions :

| | tour total | centre de l'ombre | couleur |
| --- | --- | --- | --- |
| body | 90° | (165 ; 220) | vert |
| dl | 180° | (130 ; 115) | rose |
| dt | 270° | (235 ; 80) | vert |
| dernier dl | 360° | (270 ; 185) | rose |

Après 90° ou 270°, la pilule est verticale. Après 180° ou 360°, elle est horizontale.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| pilule rose de gauche | 70 à 190 | 90 à 140 | 120 × 50px |
| pilule rose de droite | 210 à 330 | 160 à 210 | 120 × 50px |
| pilule verte du haut | 210 à 260 | 20 à 140 | 50 × 120px |
| pilule verte du bas | 140 à 190 | 160 à 280 | 50 × 120px |

### 5. Deux couleurs, par nom de balise

Une ombre sans couleur prend la couleur du texte. `*` la met en vert partout. `dl` la met ensuite en rose pour les deux dl. `dl` est un sélecteur plus précis que `*`, il gagne donc où qu'il soit : avec les deux règles échangées, l'image est la même.

Les couleurs alternent parce que les balises alternent : body, dl, dt, dl.

### 6. Un crème transparent

`#FC62` est `#FFCC66` avec 13 % d'opacité (2/15). Le fond de html va à tout le canevas, par-dessus le blanc de la page. Dans mon rendu, cela donne `#fff8eb`.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule ombre suffit, grâce à `rotate`. Sans lui (127 caractères), les quatre ombres sont les unes sur les autres, il ne reste qu'une pilule, et 17 069 pixels changent.
- Le point prend un caractère, et il donne leur hauteur à trois boîtes. Sans lui (139 caractères), trois des pilules ne font que 32px d'épaisseur, avec des angles droits, et 7 821 pixels changent.
- La balise du milieu est un dt, pas un dl. Avec `<dl><dl><dl>` (140 caractères aussi), la pilule verte du haut devient rose, et 5 659 pixels changent.
- `4vw` prend un caractère de moins que `16px`. Avec `16px`, la même image prend 141 caractères.
- `74q 37q` prend deux caractères de moins que `70px 35px`. En échange, il manque 0,08px et 0,04px au décalage. Avec les pixels (142 caractères), 913 pixels changent, tous sur les bords.
- Le rayon a de la marge. `9px`, `17q` et `1in` prennent aussi trois caractères, et chacun donne la même image. Sans le rayon (122 caractères), les angles sont droits, et 3 222 pixels changent.
- Les deux couleurs de texte n'ont pas de `#` : le mode quirks les accepte. Avec le `#`, la même image prend 142 caractères.
- `#FC62` prend deux caractères de moins que `#FFF8EB`, la couleur opaque qu'il donne.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 144 caractères.
- Les règles sont imbriquées dans `&{`. Avec `* *{` et `dl{` après un `&{…}` fermé, la même image prend 142 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 150 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), le code ne donne pas exactement la cible :

- le point se voit. C'est une petite tache rose entre la pilule rose de gauche et la pilule verte du bas, près de (158 ; 154). Elle n'est pas sur la cible ;
- le fond est `#fff8eb`, et `#fff8ea` sur la cible ;
- 1 016 pixels diffèrent de plus que ce seul niveau. Sept d'entre eux sont le point. Les autres sont tous sur les bords des pilules, à moins de 1,3px du contour.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité et les couleurs sans `#` sont ignorées. Avec `px` et `#` en plus, les formes reviennent, mais tout le dessin est 8px plus bas. Le juge de CSS Battle donne 100 % au code officiel.

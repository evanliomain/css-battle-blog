---
title: "body cache un coin et laisse une pointe : un cadre ouvert en 138 caractères"
ref: 2025-10-09
permalink: /fr/2025/10/09/body-cache-un-coin-et-laisse-une-pointe/
description: "Comment une bordure sur html et un seul dégradé conique sur body dessinent le cadre bleu marine ouvert et sa pointe bleu-vert, pour la cible CSS Battle du 9 octobre 2025."
target: /assets/targets/2025-10-09.png
target_url: https://cssbattle.dev/play/JifHruTv42KU6VSBoAKy
colors: ["#59a4b4", "#f0cd48", "#243d86"]
player: selenit
chars: 138
score: 707.36
match: 100
code: |
  <style>*{background:conic-gradient(from 243deg at 51%7em,#8FD8 15%,#F0CD48 0);margin:-142-81%40 100}&{margin:60 80;border:solid 64q#243D86
---

La cible du 9 octobre montre un épais cadre bleu marine sur un fond jaune. Il lui manque le coin en haut à droite. La barre du haut finit par une pointe bleu-vert tournée vers la droite, et le côté droit commence plus bas. Ilya Streltsyn dessine tout le cadre avec la bordure de html. body passe ensuite par-dessus avec un dégradé conique : sa partie jaune cache le coin, et un petit secteur, à moitié transparent, fait la pointe.

Les **Couleurs pédagogiques** permettent de distinguer la bordure, body et la pointe, et la **Vue large** montre où body dépasse du canevas.

{% include animations/2025-10-09.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                             /* html et body */
  background: conic-gradient(
    from 243deg                 /* part d'en bas à gauche */
    at 51% 7em,                 /* le bout de la pointe */
    #8FD8 15%,                  /* 54°, à moitié transparent */
    #F0CD48 0                   /* le reste : jaune */
  );
  margin: -142 -81% 40 100      /* gardées par body seulement */
}
& {                             /* html */
  margin: 60 80;                /* 240 × 180px */
  border: solid 64q#243D86      /* 60px, bleu marine */
```

## Comment ça marche

### 1. html est un cadre

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, les nombres sans unité sont des pixels dans les marges, et html remplit la hauteur de la fenêtre. `margin:60 80` laisse 400 − 2 × 80 = 240px sur 300 − 2 × 60 = 180px.

`64q` font 60,47px (1q est un quart de millimètre). Dans mon Chrome, la bordure est peinte sur 60px d'épaisseur. Au milieu, il reste un trou de 120 × 60px.

### 2. body part en haut à droite

En mode quirks, body remplit aussi son parent, ici le trou de html. Ses quatre marges déplacent ses côtés :

- à gauche, 100px le poussent jusqu'à x = 240 ;
- en bas, 40px l'arrêtent à y = 140 ;
- en haut, -142px le font monter jusqu'à y = -22, par-dessus la bordure et hors du canevas ;
- à droite, `-81%` se compte sur la largeur du trou : 81 % de 120px font environ 97,2px, là aussi par-dessus la bordure.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 80 à 320 | 60 à 240 | 240 × 180px |
| trou de html | 140 à 260 | 120 à 180 | 120 × 60px |
| body | 240 à 357,19 | -22 à 140 | 117,19 × 162px |

### 3. Un secteur pour la pointe

Le centre du dégradé est à 51 % de la largeur de body, donc à 59,77px de son bord gauche. `7em` font 7 × 16 = 112px. Sur le canevas, c'est le point (299,77 ; 90).

Un dégradé conique tourne dans le sens des aiguilles d'une montre, et 0° pointe vers le haut. Celui-ci part de 243°, en bas à gauche. La première couleur prend 15 % d'un tour : 0,15 × 360 = 54°. Le secteur va de 243° à 297°, soit 27° de chaque côté de la gauche (270°).

Il s'ouvre vers le bord gauche de body, qui le coupe net à x = 240. À cet endroit, il fait 2 × 59,77 × tan 27° = 60,9px de haut, pour une barre de 60px. On obtient un triangle au bout de la barre du haut.

### 4. Le jaune cache le coin

`#F0CD48 0` remplit le reste du tour, sans fondu. Ce jaune est opaque. body est peint par-dessus la bordure de html, il cache donc deux parties du cadre :

- la barre du haut de x = 240 à x = 320, sauf la pointe ;
- le côté droit de y = 120 à y = 140.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| cadre | 80 à 320 | 60 à 240 |
| intérieur du cadre | 140 à 260 | 120 à 180 |
| bout de la barre du haut | 240 | |
| haut du côté droit | | 140 |
| pointe | 240 à 300 | 60 à 120 |

### 5. Du vert d'eau sur du bleu marine

`#8FD8`, c'est `#88ffdd` avec une opacité de 88 en hexadécimal : 136 ÷ 255, soit 53 %. Le fond de body est peint par-dessus la bordure de html. La pointe mélange donc 53 % de ce vert d'eau clair avec 47 % du bleu marine `#243D86`. Je mesure `#59a4b4`, à un niveau près par canal.

Toute la partie visible du secteur est sur la bordure. C'est pour cela qu'elle n'a qu'une seule couleur.

### 6. Le même dégradé, sans pointe

`*` donne aussi le dégradé à html, et celui-là va à tout le canevas. Pourtant, une seule pointe se voit.

Le fond de html prend la taille de son trou, 120 × 60px, et se répète à partir de là. Dans une telle tuile, `7em` place le centre 112px plus bas que le haut, donc 52px sous la tuile. De là, le secteur s'ouvre vers la gauche et n'entre jamais dans la tuile. Toutes les tuiles sont d'un jaune uni.

Cela se vérifie facilement : avec body caché et `30px` à la place de `7em`, le centre est dans la tuile, et une pointe apparaît dans chacune.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul dégradé fait trois choses : le canevas, le coin caché et la pointe. Avec `background:#F0CD48` ajouté pour html, la même image prend 157 caractères.
- Les -142px gardent le centre loin du haut de body. Avec `-60` et `30px` (138 caractères aussi), body cache toujours le coin et le centre est toujours à y = 90. Mais 30px tombe dans les tuiles de html : des pointes apparaissent sur tout le canevas, et 24 230 pixels changent.
- La règle de html vient en dernier. `*` et `&` ont ici le même poids, c'est donc la dernière marge qui gagne. Avec les deux règles inversées (138 caractères aussi), html prend les marges de body, et 53 777 pixels changent.
- `&` prend trois caractères de moins que `html`, pour la même image.
- `#8FD8` emprunte son bleu marine à la bordure. Avec `#59A4B4`, la couleur que l'on voit, le code prend 140 caractères, et aucun pixel ne bouge de plus d'un niveau. Sans le dernier 8 (137 caractères), la pointe est vert d'eau clair, et ses 1 815 pixels changent.
- `15%` prend deux caractères de moins que `54deg`, pour la même image. Avec `14%`, 136 pixels changent, et avec `16%`, 145.
- `#F0CD48 0` a besoin de son 0. Sans lui (136 caractères), les deux couleurs se fondent sur tout le tour, et 88 161 pixels changent. Avec `15%` à sa place, la même image prend 140 caractères.
- Sans `from 243deg` (126 caractères), le secteur pointe vers le haut. Il entre par le bas dans toutes les tuiles de html, et 40 511 pixels changent.
- `7em` prend deux caractères de moins que `112px`. Il peut toucher `51%`, car le `%` termine le nombre. Avec un espace, la même image prend 139 caractères.
- Pareil pour `-81%` : pas d'espace avant `40`. Avec `-100`, l'espace revient (139 caractères), et 91 pixels changent. Avec `0` (137 caractères), body ne fait que 20px de large, et 5 765 pixels changent.
- Sans les 40px du bas, avec un `0` (137 caractères), body descend jusqu'à y = 180 et cache 40px de plus du côté droit : 2 400 pixels changent.
- `64q` prend un caractère de moins que `60px`, pour la même image. Il peut toucher le `#` : avec un espace, la même image prend 139 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 149 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 147 caractères.

## Si vous l'essayez chez vous

L'image de la cible est un JPEG, aux couleurs un peu décalées et avec du bruit autour des bords : ses aplats sont `#efcd48`, `#253d83` et `#59a4b7`. J'ai donc donné à chaque pixel la plus proche des trois couleurs du code, puis comparé de nouveau. Dans mon Chrome (version 159 au moment d'écrire), 45 pixels diffèrent. Ils sont tous sur les deux bords inclinés de la pointe, à moins de 1px de la ligne. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 61 431 pixels changent. Ajouter `px` ne suffit pas : le trou de html n'a plus de hauteur, le canevas devient blanc, et 104 400 pixels changent. Avec en plus une hauteur de 60px sur html et de 162px sur body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Chaque tranche est l'image entière : trois carrés à disque en 154 caractères"
ref: 2025-01-07
permalink: /fr/2025/01/07/chaque-tranche-est-l-image-entiere/
description: "Comment le fond de html dessine un carré, et son image de bordure les deux autres, sur la cible CSS Battle du 7 janvier 2025."
target: /assets/targets/2025-01-07.png
target_url: https://cssbattle.dev/play/9LuvQNWYiDjNI8AxbTNI
colors: ["#4c4c6b", "#fae29e", "#4a9a86"]
player: selenit
chars: 154
score: 692.17
match: 100
code: |
  <style>&{background:radial-gradient(#4C4C6B 35%,#FAE29E 0)space#4A9A86;margin:110 160;border-image:radial-gradient(#FAE29E 35%,#4C4C6B 0)0 280/36%5em/25vw
---

La cible du 7 janvier montre trois carrés en rangée sur un fond vert. Le premier et le troisième sont violet foncé, avec un disque jaune pâle. Celui du milieu a les deux mêmes couleurs, inversées. Ilya Streltsyn les dessine tous avec html. Son fond fait le carré du milieu. Son `border-image` fait les deux autres : la tranche gauche prend l'image entière, la tranche droite aussi, et chacune est écrasée dans un carré de 80px.

Les **Couleurs pédagogiques** distinguent les deux tranches et le fond.

{% include animations/2025-01-07.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  background:
    radial-gradient(
      #4C4C6B 35%,              /* le disque foncé, jusqu'à 19,8px */
      #FAE29E 0                 /* puis jaune pâle */
    )
    space                       /* peint une seule fois */
    #4A9A86;                    /* le vert, partout ailleurs */
  margin: 110 160;              /* 80 × 80px, au centre */
  border-image:
    radial-gradient(
      #FAE29E 35%,              /* le même dégradé, couleurs inversées */
      #4C4C6B 0
    )
    0 280                       /* tranches : rien en haut ni en bas, l'image entière sur les côtés */
    / 36% 5em                   /* largeurs : 100,8px en haut et en bas, 80px sur les côtés */
    / 25vw                      /* débordement : 100px de plus de chaque côté */
```

## Comment ça marche

### 1. Une seule boîte

En dehors de toute autre règle, `&` désigne html. C'est la seule boîte qui a un style. body est toujours là, 64 × 64px avec sa marge de 8px par défaut, mais il est vide et transparent. Si je le cache, aucun pixel ne change.

La page n'a pas de doctype, elle est donc en mode quirks. Les marges sans unité sont lues en pixels, et html remplit la hauteur de la fenêtre moins ses marges. Il reste 400 − 2 × 160 = 80px en largeur, et 300 − 2 × 110 = 80px en hauteur.

### 2. Le carré du milieu, peint une fois

Le dégradé n'a ni taille ni forme. Il prend la taille de html, et son 100 % est dans les coins : à 40 × √2 = 56,57px du centre. Dans un carré, cela donne un cercle. La couleur foncée s'arrête à 35 %, donc à 19,8px. Le `0` place le jaune au même endroit, et le bord est net.

Le fond de html s'étend à tout le canevas. C'est ainsi que le vert le remplit. Sans mot-clé, le dégradé y irait aussi : son motif se répète, et tout le vert disparaît.

`space` ne répète un motif que si plusieurs exemplaires entiers tiennent dans la boîte. Ici, le motif est aussi grand que html, il n'en tient donc qu'un. J'ai essayé un motif deux fois moins large, `0/50%space`. Il en tient deux en largeur, et ils se répètent d'un bord à l'autre du canevas. En hauteur, il n'y a toujours de place que pour un, et il n'y a qu'une rangée.

### 3. Une image 3,5 fois plus grande

`25vw` est le débordement : 25 % de 400px, donc 100px. L'image de bordure peut sortir de html de 100px de chaque côté. Sa zone fait 80 + 2 × 100 = 280px de large et de haut.

Un dégradé n'a pas de taille à lui, l'image prend donc la taille de cette zone, et non celle de html. Les coins sont maintenant à 140 × √2 = 197,99px du centre, et 35 % de cette distance font 69,3px. Pour le vérifier, j'ai écrit le disque en pixels : avec `1q,#FAE29E 69.3px`, l'image est la même. Avec `19.8px`, les disques des côtés sont bien trop petits.

### 4. Chaque tranche est l'image entière

`0 280` dit où couper : à 0px du haut et du bas, à 280px de la gauche et de la droite. L'image fait 280px de large. La tranche gauche est donc l'image entière, et la tranche droite aussi.

Une image de bordure a neuf parties. Ici, seules ces deux-là contiennent quelque chose. Les tranches du haut et du bas font 0px de haut, les coins aussi, et il ne reste rien entre la gauche et la droite.

Pour le voir, j'ai remplacé le dégradé par quatre bandes verticales, rouge, verte, bleue et jaune. Les quatre apparaissent dans le carré de gauche, puis de nouveau dans celui de droite, dans le même ordre.

### 5. Écrasée dans un carré

`36%5em` donne les largeurs sur la page :

- `5em` sur les côtés, 5 × 16 = 80px. La tranche gauche va contre le bord gauche de la zone, à x = 60. La droite va contre le bord droit, à x = 340.
- `36%` en haut et en bas, 0,36 × 280 = 100,8px. Ces deux bandes sont vides, mais elles prennent leur place. Les côtés n'ont que ce qui reste entre elles.

Sans cette largeur en haut, avec `0 5em`, les tranches font 280px de haut et les disques sont de longs ovales.

280 − 2 × 100,8 donne 78,4px, et non 80. À cinq fois la taille normale, je vois bien des carrés qui vont de y = 110,8 à 189,2. À la taille normale, Chrome retire les décimales de la largeur : de `100px` à `100.9px`, j'obtiens toujours la même image, avec des carrés de y = 110 à 190.

L'image passe donc de 280px à 80px dans les deux sens, et le disque de 69,3px à 19,8px. C'est la taille de celui du milieu. Voilà pourquoi les deux dégradés peuvent dire `35%`.

### 6. Une image de bordure, sans bordure

Le code ne donne pas de bordure : la largeur de bordure calculée de html est de 0px. L'image est peinte quand même, car ses largeurs sont un pourcentage et une longueur. Un nombre sans unité serait un multiple de la bordure. Avec `36%80`, cela fait 80 fois zéro, et les deux carrés disparaissent.

### 7. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| carré de gauche, en x | 60 à 140 | 60 à 140 |
| carré du milieu, en x | 160 à 240 | 160 à 240 |
| carré de droite, en x | 260 à 340 | 260 à 340 |
| les trois carrés, en y | 110 à 190 | 110 à 190 |
| les trois disques, en y | 130 à 170 | 130 à 170 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `280` prend un caractère de moins que `100%`, pour la même image. Des nombres plus grands marchent aussi : `999` donne la même image. Un nombre plus petit ne contient pas toute l'image. Avec `279`, 32 pixels changent. Avec `99` (153 caractères), les disques sont coupés, et 3 396 pixels changent.
- Le premier `0` garde le haut et le bas vides. Sans lui (152 caractères), les coins prennent l'image entière, il y a quatre rectangles à la place des deux carrés, et 44 800 pixels changent.
- `36%5em` se passe d'espace, car le `%` termine le nombre. Avec un espace, la même image prend 155 caractères. Avec `100px 5em`, elle en prend 157. Avec `35%`, 784 pixels changent, et avec `37%`, 1 128.
- Sans `36%` (151 caractères), `5em` vaut pour les quatre côtés. Les deux carrés des côtés deviennent des rectangles de 120px de haut, et 7 648 pixels changent.
- La place en haut peut aussi venir du débordement. Avec `0 5em/0 25vw`, la zone ne fait que 80px de haut, et la même image prend 155 caractères.
- `5em` prend un caractère de moins que `80px`, et `25vw` un caractère de moins que `100px`, pour la même image.
- Sans le débordement (149 caractères), l'image reste dans html et recouvre le carré du milieu : 15 576 pixels changent.
- `space` prend 4 caractères de moins que `no-repeat`, qui donne la même image en 158 caractères. Sans mot-clé (149 caractères) ou avec `round` (154 caractères), le motif se répète, et les 100 800 pixels verts changent.
- Les couleurs doivent être inversées, le dégradé est donc écrit deux fois. Avec le premier aux deux endroits (154 caractères), les deux carrés des côtés sont inversés : 12 800 pixels changent. Avec chaque couleur dans une variable, la même image prend 178 caractères.
- `35%` est le bon nombre entier. Avec `34%` dans les deux dégradés, 192 pixels changent, et avec `36%`, 216. Avec un rayon en pixels, `1q,#4C4C6B 20px,#FAE29E` et `1q,#FAE29E 70px,#4C4C6B`, le code prend 158 caractères, et 120 pixels changent.
- Le `0` de chaque dégradé remplace un second `35%`. Dans le premier, écrire `35%` donne la même image en 156 caractères. Sans ce `0` (152 caractères), le disque se fond dans le jaune, et 5 176 pixels changent. Sans celui de l'image de bordure (152 caractères), 10 352.
- Les marges n'ont pas d'unité. Avec `px` sur les deux, la même image prend 158 caractères.
- `space` vient juste après le dégradé, et touche sa parenthèse fermante et le `#`. Au début du fond, il lui faut un espace, et la même image prend 155 caractères.
- `&` prend trois caractères de moins que `html`, pour la même image. `*` est aussi court, mais body reçoit la règle lui aussi, et 17 284 pixels changent.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 163 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 234 pixels diffèrent de la cible. Ils sont tous au bord des disques, 78 pour chacun, à moins de 0,6px d'un cercle de 20px de rayon. Les bords droits sont identiques. Mon rendu n'a que trois couleurs, et la cible a des teintes intermédiaires sur ces bords.

Les deux carrés des côtés dépendent de la taille de police par défaut. Avec 20px à la place de 16px sur html, `5em` vaut 100px. Les carrés touchent celui du milieu, et 4 776 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 22 400 pixels changent. Ajouter `px` ne suffit pas : html fait toujours 8px de haut, et 19 408 pixels changent. Avec `height:80px` en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

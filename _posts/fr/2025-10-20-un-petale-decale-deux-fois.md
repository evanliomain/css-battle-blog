---
title: "Un pétale décalé deux fois : une bande courbe et un pétale en 107 caractères"
ref: 2025-10-20
permalink: /fr/2025/10/20/un-petale-decale-deux-fois/
description: "Comment un body vide, une ombre à l'intérieur et une ombre à l'extérieur dessinent les deux pétales roses de la cible CSS Battle du 20 octobre 2025."
target: /assets/targets/2025-10-20.png
target_url: https://cssbattle.dev/play/xOAlsj8pyAHbSppU5qKW
colors: ["#d8bec4", "#a34d60"]
player: gunnar
chars: 107
score: 744.26
match: 100
code: |
  <body bgcolor=D8BEC4 text=A34D6 style=margin:80+50%80+120;border-radius:0+9in;box-shadow:inset+5ch+0,5em+0>
---

La cible du 20 octobre montre deux formes rose foncé côte à côte sur un fond rose pâle. Celle de droite est un pétale : deux coins ronds, deux coins pointus. Celle de gauche est une bande courbe et étroite, découpée dans le même pétale. Gunnar Bittersmann donne la forme du pétale à body, et le laisse vide. Une ombre à l'intérieur de body fait la bande, une ombre à l'extérieur fait le pétale.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres, et de voir le body vide.

{% include animations/2025-10-20.html lang=page.lang %}

## Le code, aéré

```css
<body
  bgcolor=D8BEC4              /* le canevas */
  text=A34D6                  /* lu comme #a34d60 : les deux ombres */
  style=
    margin:80+50%80+120;      /* body : 80 × 140px */
    border-radius:0+9in;      /* deux coins ronds, réduits à 80px */
    box-shadow:
      inset+5ch+0,            /* dedans, 40px : la bande */
      5em+0                   /* dehors, 80px : le pétale */
>
```

## Comment ça marche

### 1. Une boîte vide

Les marges font 80px en haut, 50 % à droite, 80px en bas et 120px à gauche. Le pourcentage se calcule sur la largeur du canevas : 50 % de 400 font 200px. body fait donc 400 − 200 − 120 = 80px de large.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité y est lue en px, et body remplit la hauteur du canevas, moins ses marges : 300 − 80 − 80 = 140px.

`bgcolor` donne à body sa couleur de fond. html n'en a pas, la couleur va donc à tout le canevas, et body lui-même ne se voit pas.

### 2. Des plus qui ne sont pas des espaces

La valeur de `style` n'a pas de guillemets, elle ne peut donc pas contenir d'espace : l'attribut s'arrêterait là. Le code utilise des `+`, mais ils ne remplacent pas des espaces. Chacun est le signe du nombre qui le suit : `80+50%80+120` se lit 80, +50 %, 80 et +120. Un nouveau signe commence un nouveau nombre, et `%` en termine un.

C'est pourquoi un `+` ne marche que devant un nombre. Devant une couleur, comme dans `0+#A34D60`, tout le `box-shadow` est refusé, et rien n'est dessiné.

### 3. Deux coins ronds

Avec deux valeurs, `border-radius` donne la première aux coins en haut à gauche et en bas à droite, et la seconde aux deux autres. `0+9in` arrondit donc le coin en haut à droite et celui en bas à gauche.

9in font 864px. Le navigateur réduit les rayons jusqu'à ce qu'ils tiennent. En haut, il y a 80px pour 0 + 864px, le rayon passe donc à 80px. Sur les côtés, il y a 140px, il reste donc 60px tout droits. body a maintenant la forme du pétale.

### 4. L'ombre du dedans fait la bande

Une ombre `inset` remplit la boîte, sauf un trou. Sans flou et sans étalement, le trou a exactement la forme de la boîte. Sans décalage, on ne verrait rien.

`5ch` fait cinq fois la largeur d'un 0, soit 40px dans mon Chrome. Le trou part vers la droite, et il reste une bande de 40px de large entre le bord de body et le bord du trou. Le reste de body est vide et laisse voir le canevas : c'est l'écart entre les deux formes.

Les deux bouts de la bande ne sont pas coupés par la même courbe :

- en haut, l'arrondi de body la coupe, jusqu'au point (160 ; 90,7) ;
- en bas, l'arrondi du trou la coupe, jusqu'au point (200 ; 209,3), sur le bord droit de body.

### 5. L'ombre du dehors fait le pétale

La seconde ombre n'a pas de `inset`. Elle a la forme entière de body, et `5em`, soit 80px, la décale vers la droite. C'est exactement la largeur de body : elle commence donc là où body s'arrête, à x = 200.

Une ombre extérieure n'est jamais peinte sous sa propre boîte. Ici, rien n'est perdu. Avec `4em`, soit 64px, elle commencerait sous body : son bord gauche y serait caché, elle se verrait dans le coin vide en haut à droite de body, et 4 010 pixels changent.

### 6. Cinq chiffres pour une couleur

Les deux ombres n'ont pas de couleur, elles prennent donc celle du texte. `text` est un vieil attribut HTML, qui a sa propre façon de lire les couleurs : il se passe du `#`, et il ajoute des zéros jusqu'à une longueur multiple de trois. `A34D6` devient `A34D60`, puis se découpe en trois paires : A3, 4D, 60.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| bande | 120 à 200 | 80 à 220 | 80 × 140px, 40px de large entre ses deux bouts |
| pétale | 200 à 280 | 80 à 220 | 80 × 140px |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les `+` évitent les guillemets. Avec des espaces et des guillemets, la même image prend 109 caractères. Avec des espaces sans guillemets (107 caractères), le style s'arrête à `margin:80`, et rien n'est dessiné : 14 022 pixels changent.
- `text=A34D6` se passe du dernier 0. Avec `A34D60`, la même image prend 108 caractères. Avec `A34D` (106 caractères), les formes sont en `#a34d00`, et 14 017 pixels changent.
- La couleur est écrite une seule fois pour deux ombres. Avec `#A34D60` dans chacune, et sans `text`, la même image prend 110 caractères.
- `bgcolor` se passe du `#`. Avec lui, la même image prend 108 caractères.
- `50%` est aussi long que `200`, mais le `%` le sépare du nombre suivant. Avec `80+200+80+120`, la même image prend 108 caractères.
- `9in` doit seulement être assez grand. Avec `80px`, la même image prend 108 caractères. Sans unité, `0+80` (106 caractères) est refusé, body garde ses coins pointus, et 5 541 pixels changent.
- `border-radius` a besoin de son 0. Avec `9in` seul (105 caractères), les quatre coins sont ronds, et 5 676 pixels changent.
- `5ch` prend un caractère de moins que `40px`, et `5em` un de moins que `80px`. Chacune de ces deux valeurs donne la même image en 108 caractères.
- `inset` vient en premier. Sans lui (101 caractères), la bande disparaît, et 7 889 pixels changent. Placé après les longueurs, avec `5ch+0+inset` (107 caractères), il suit un `+`, tout le `box-shadow` est refusé, et 14 022 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 113 caractères.
- Il n'y a pas de balise style. Avec `<style>&{…`, les couleurs en CSS et rien de fermé à la fin, la même image prend 109 caractères.
- Le dernier `>` est nécessaire. Sans lui (106 caractères), la balise ne se termine jamais, et tout le canevas est blanc.

## Si vous l'essayez chez vous

La cible est un fichier JPEG, ses couleurs ne sont donc pas exactement celles du code. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel n'a exactement la couleur de la cible : les aplats sont à un niveau d'écart, `#d8bdc4` et `#a24d60` sur la cible. 252 pixels ont plus de 20 niveaux d'écart sur 255, et 40 en ont plus de 40. Ces 40 pixels sont tous à moins de 1px d'une courbe. Le plus grand écart est de 65.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sont ignorées, et rien n'est dessiné. Ajouter `px` ne suffit pas, car body ne remplit plus la hauteur. Avec `height:140px` en plus, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

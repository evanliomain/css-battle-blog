---
title: "Des ombres plus courtes pour deux coins carrés : un C en trois couleurs en 141 caractères"
ref: 2024-12-28
permalink: /fr/2024/12/28/des-ombres-plus-courtes-pour-deux-coins-carres/
description: "Comment html et body partagent deux ombres, et comment un zoom qui compte double sur body garde ronds les bons coins, dans la cible CSS Battle du 28 décembre 2024."
target: /assets/targets/2024-12-28.png
target_url: https://cssbattle.dev/play/T7vfD1qKa2jhLoigyDsl
colors: ["#61a74f", "#ea9a52", "#aa3440", "#3f4869"]
player: jrojko
chars: 141
score: 704.33
match: 100
code: |
  <style>*{margin:0 67%0 0;background:#61A74F;zoom:.8;box-shadow:0-79q#EA9A52,0 79q#AA3440}&{margin:30%138;background:#3F4869;border-radius:3ch
---

La cible du 28 décembre montre une lettre C en blocs sur un fond bleu ardoise. La barre du haut est orange, celle du bas est rouge, et un carré vert les relie à gauche. Les barres ont des coins ronds, sauf les deux qui touchent le carré. Juraj Rojko donne les deux mêmes ombres à html et à body. Celles de html sont les deux barres, rondes partout. Celles de body sont plus courtes, car le zoom y compte double. Elles remplissent les deux coins contre le carré, et laissent ronds ceux de l'extérieur.

Les **Couleurs pédagogiques** permettent de distinguer les ombres de body des barres.

{% include animations/2024-12-28.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                        /* html et body */
  margin: 0 67%0 0;        /* pour body : il reste 59,2px de large */
  background: #61A74F;     /* pour body : le carré vert */
  zoom: .8;                /* 0,8 sur html, 0,64 sur body */
  box-shadow:
    0-79q#EA9A52,          /* une copie orange, au-dessus */
    0 79q#AA3440           /* une copie rouge, en dessous */
}
& {                        /* html seulement */
  margin: 30%138;          /* 179,2 × 60px, au milieu */
  background: #3F4869;     /* va à tout le canevas */
  border-radius: 3ch       /* 19,2px dans mon Chrome */
```

## Comment ça marche

### 1. Deux boîtes, deux règles

Il n'y a qu'une balise `<style>`. Le navigateur la met dans head, et aucun des deux n'est affiché. Il reste html et body.

`*` vise les deux. `&`, en dehors de toute autre règle, vise html. Les deux sélecteurs ont la même spécificité, zéro, c'est donc la dernière règle qui gagne : html prend ses marges et son fond dans `&`. Il garde le zoom et les ombres de `*`. body n'a que la première règle.

| | html | body |
| --- | --- | --- |
| marge | `30%138` | `0 67%0 0` |
| fond | `#3F4869` | `#61A74F` |
| rayon | `3ch` | aucun |
| ombres | 79q en haut, 79q en bas | les mêmes |
| zoom, en tout | 0,8 | 0,8 × 0,8 = 0,64 |

`zoom` agit sur une boîte et sur tout ce qu'elle contient. body est dans html, il est donc zoomé deux fois.

### 2. html est au milieu

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, une marge sans unité est lue en pixels, html remplit la hauteur de la fenêtre moins ses marges, et body remplit la hauteur de html.

Le zoom réduit le 138 : 138 × 0,8 = 110,4px. Il ne réduit pas les 30 % : ce sont 30 % des 400px de la fenêtre, donc 120px. html fait 400 − 2 × 110,4 = 179,2px de large, et 300 − 2 × 120 = 60px de haut.

Son fond bleu va à tout le canevas. La boîte elle-même ne montre rien, mais elle a toujours une taille, et des ombres.

### 3. body est le carré vert

Les quatre valeurs de `0 67%0 0` sont le haut, la droite, le bas et la gauche. 67 % de la largeur de html font 120,1px. Il reste 59,2px à gauche pour body, sur toute la hauteur de html.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 110,4 à 289,6 | 120 à 180 | 179,2 × 60px |
| body | 110,4 à 169,5 | 120 à 180 | 59,2 × 60px |

### 4. Deux copies de html

Une ombre sans flou est une copie de la boîte. Un `q` est un quart de millimètre, `79q` fait donc 74,65px. Sur html, le zoom ramène ce décalage à 59,7px, presque la hauteur de la boîte. La copie orange arrive juste au-dessus de html, la rouge juste en dessous.

`3ch`, c'est trois fois la largeur d'un 0. Dans mon Chrome, cela fait 24px, et 19,2px après le zoom. Les ombres suivent la forme de html : chaque copie a quatre coins ronds. Sur les huit, deux devraient être carrés : ceux qui touchent le carré vert.

### 5. Deux copies plus courtes de body

body a la même liste, mais 74,65 × 0,64 = 47,8px. Ses copies ont la largeur du carré vert, et aucun rayon.

Elles bougent de moins que les 60px de body, une partie de chaque copie reste donc sous lui. Un navigateur ne peint jamais une ombre sous sa propre boîte, et ici le vert la couvrirait de toute façon. On voit donc un bloc de 59,2 × 47,8px au-dessus du carré, et un autre en dessous.

body est peint après html. Le bloc orange passe donc sur la barre orange, et le rouge sur la barre rouge. Chacun remplit le coin vide contre le carré vert.

### 6. Pourquoi elles doivent être plus courtes

Si les copies de body bougeaient aussi de 59,7px, elles iraient jusqu'au bord extérieur des barres. Elles rendraient alors carrés les coins de l'extérieur aussi. J'ai vérifié, avec le zoom sur html seulement : le C a quatre coins carrés sur son côté gauche.

Avec le deuxième zoom, le bloc orange commence à y = 72,2. La courbe du coin extérieur va de y = 60,3 à y = 79,5. Le bloc couvre donc un peu la fin de la courbe, mais à cette hauteur, elle n'est plus qu'à 1,4px du bord.

| | y, en haut | y, en bas |
| --- | --- | --- |
| ombre de html, partie visible | 60,3 à 120 | 180 à 239,7 |
| ombre de body, partie visible | 72,2 à 120 | 180 à 227,8 |

### 7. Sur la cible

Je donne à chaque pixel de la cible la plus proche des quatre couleurs. Sur les bords droits, la cible et mon rendu changent de couleur aux mêmes endroits :

| | x | y |
| --- | --- | --- |
| barre orange | 110 à 290 | 60 à 120 |
| carré vert | 110 à 170 | 120 à 180 |
| barre rouge | 110 à 290 | 180 à 240 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule liste d'ombres dessine les barres et répare leurs coins. Avec les ombres dans la règle de html (141 caractères aussi), body n'en a plus, les deux coins contre le carré restent ronds, et 322 pixels changent.
- Un `border-radius` sur html ne suffit pas, car les deux copies ont les mêmes coins. Avec les ombres sur html et `3ch 3ch 3ch 0` (151 caractères), le coin en bas à gauche est carré sur les deux barres. C'est juste pour l'orange et faux pour la rouge : 443 pixels changent.
- Le zoom doit être dans la première règle. Dans celle de html (141 caractères aussi), body n'est zoomé qu'une fois, les coins extérieurs de gauche deviennent carrés, et 393 pixels changent.
- `zoom:.8;` coûte 8 caractères. Sans lui, avec `63q`, `30%110` et `5vw` pour garder les tailles, le code prend 133 caractères, mais les coins extérieurs de gauche sont carrés aussi, et 829 pixels changent.
- La règle de html doit venir en dernier. Placée en premier (141 caractères aussi), elle perd ses marges et son fond au profit de `*`. Presque tout est vert, et 116 400 pixels changent.
- `30%` n'a pas besoin d'espace après lui. `150` en a besoin, et donne la même image une fois zoomé, en 142 caractères. Les 120px de la cible ne peuvent pas s'écrire `120` : le zoom en ferait 96px, et 17 596 pixels changent.
- `67%` évite l'espace que demande `187` : avec ce nombre, la même image prend 142 caractères. Avec `66%`, body a une colonne de pixels de plus, et 62 pixels changent.
- Les zéros autour de `67%` enlèvent les marges par défaut de body. `margin-right:67%` prend un caractère de plus, et body garde ses marges de 8px sur les autres côtés : 1 275 pixels changent.
- `79q` prend un caractère de moins que `75px`, et il est là deux fois. Avec `75px`, le code prend 143 caractères, et 626 pixels changent, car les bords extérieurs des barres bougent de 0,28px. Avec `78q`, 680 pixels changent. Avec `80q`, 1 276.
- `3ch` prend un caractère de moins que `24px`, pour la même image. C'est le rayon après le zoom qui compte : `20px` donne 16px, et 340 pixels changent.
- Le rayon doit être sur html seulement. Dans la première règle (141 caractères aussi), body et ses ombres sont arrondis aussi, et 481 pixels changent.
- Un `%`, un signe moins ou un `#` évite un espace. Avec un espace dans `67% 0`, dans `30% 138` ou dans `0 -79q`, la même image prend 142 caractères à chaque fois. Avec un espace devant le `#` des deux ombres, elle en prend 143.
- `&` prend trois caractères de moins que `html` : la même image prendrait 144 caractères. Le 0 de `0.8` en ferait 142.
- Le 138 n'a pas d'unité. Avec `px`, la même image prend 143 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 150 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son orange est surtout `#ea9a53`, et son vert `#61a74e`. En donnant à chaque pixel la plus proche des quatre couleurs, 74 pixels diffèrent de la cible dans mon Chrome (version 159 au moment d'écrire). Ils sont tous dans les coins ronds, à moins de 0,8px d'un bord.

Les barres vont de y = 60,28 à y = 239,72. Dans mon rendu, les lignes y = 60 et y = 239 sont donc un mélange de la barre et du fond.

En zoomant sur les coins extérieurs de gauche, on peut retrouver le début des ombres de body : une petite marche d'un pixel dans la courbe.

Le rayon dépend de la police par défaut. Dans mon Chrome, c'est du Times en 16px, où un 0 fait 8px de large. Avec Arial sur html, `3ch` fait 26,7px avant le zoom, et 322 pixels changent. Avec du monospace en 16px, il fait 28,9px, et 424 pixels changent.

Tout tient dans la fenêtre, la page ne défile donc pas.

La page ne doit pas avoir de doctype. Avec un doctype, `30%138` est ignoré et html n'a pas de hauteur. Sans hauteur, ses ombres ne montrent rien : il ne reste que le bleu, et 24 805 pixels changent. Avec `px` après le 138, html n'a toujours pas de hauteur, et j'obtiens le même canevas bleu. Avec en plus des hauteurs de 75px sur html et de 93,75px sur body, je retrouve l'image du code officiel. Le juge de CSS Battle donne 100 % au code officiel.

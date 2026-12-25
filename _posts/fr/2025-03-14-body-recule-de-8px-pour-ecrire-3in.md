---
title: "body recule de 8px pour écrire 3in : trois rectangles en 87 caractères"
ref: 2025-03-14
permalink: /fr/2025/03/14/body-recule-de-8px-pour-ecrire-3in/
description: "Comment une seule balise body vide et trois ombres sans couleur à elles dessinent la cible CSS Battle du 14 mars 2025."
target: /assets/targets/2025-03-14.png
target_url: https://cssbattle.dev/play/6gueBqZYZYbBpPVrKYdR
colors: ["#d96c7b", "#8b0050"]
player: gunnar
chars: 87
score: 774.56
match: 100
code: |
  <body bgcolor=D96C7B text=8B005 style=margin:181+92%45-8;box-shadow:93q+0,199q+0,3in+0>
---

La cible du 14 mars montre trois petits rectangles magenta foncé sur un fond rose-rouge. Ils sont debout, alignés, dans la partie basse du canevas. Gunnar Bittersmann écrit une seule balise `<body>`, et la laisse vide. Ses marges lui donnent la taille d'un rectangle, au bord gauche du canevas. Trois ombres la recopient vers la droite. body, lui, ne se voit pas.

Les **Couleurs pédagogiques** permettent de voir body et de distinguer les trois ombres, et la **Vue large** montre les 8px de body qui sont hors du canevas.

{% include animations/2025-03-14.html lang=page.lang %}

## Le code, aéré

```css
<body
  bgcolor=D96C7B      /* le fond : il va à tout le canevas */
  text=8B005          /* la couleur du texte, lue comme #8b0050 */
  style=
    margin:
      181             /* haut */
      +92%            /* droite : 368px */
      45              /* bas */
      -8;             /* gauche : body fait 40 × 74px, dès x = -8 */
    box-shadow:
      93q +0,         /* une copie, 87,87px plus à droite */
      199q +0,        /* une autre, 188,03px plus à droite */
      3in +0          /* la dernière, 288px plus à droite */
>
```

## Comment ça marche

### 1. Une balise, une seule boîte utile

Le navigateur ajoute html et head. head n'est pas affiché, et html n'a pas de couleur. body est la seule boîte qui a un effet.

`bgcolor` est un vieil attribut qui règle le fond de body. html n'a pas de fond, celui de body va donc à tout le canevas.

### 2. Quatre marges font la taille

La page n'a pas de doctype, elle est donc en mode quirks. Cela change deux choses ici : les nombres sans unité sont lus en pixels, même dans un attribut `style`, et body remplit la hauteur de la fenêtre, moins ses marges.

| marge | valeur | en px |
| --- | --- | --- |
| haut | `181` | 181px |
| droite | `+92%` | 92 % de 400px : 368px |
| bas | `45` | 45px |
| gauche | `-8` | -8px |

body fait donc 400 − 368 + 8 = 40px de large et 300 − 181 − 45 = 74px de haut. Il va de x = -8 à x = 32, et de y = 181 à y = 255. C'est la taille d'un rectangle, et les trois rectangles sont à cette hauteur.

### 3. Un `+` à la place d'un espace

L'attribut `style` n'a pas de guillemets, le premier espace y mettrait donc fin. Il faut autre chose entre les valeurs. Un signe peut commencer un nombre : `+92%` vaut 92 %, `+0` vaut 0, et `-8` commence tout seul une nouvelle valeur. Après le `%`, rien n'est nécessaire : `92%45` est lu comme deux valeurs.

### 4. Une couleur à cinq chiffres

`text` est un autre vieil attribut : il règle la couleur du texte de body. Il a sa propre façon de lire les couleurs. Il ajoute des zéros à la fin jusqu'à ce que la longueur soit un multiple de trois, puis coupe le tout en trois parts égales. `8B005` devient `8B0050`, puis `8B`, `00` et `50`. Dans Chrome, la couleur calculée est `rgb(139, 0, 80)`, soit `#8b0050`.

body n'a pas de texte. Mais une ombre sans couleur prend la couleur du texte de sa boîte. Les trois ombres n'ont pas de couleur, elles sont donc toutes les trois magenta foncé.

### 5. Trois copies de body

Avec deux longueurs, une ombre est une copie exacte de la boîte, aux bords nets. La première longueur la décale vers la droite, la seconde, 0, la laisse à la même hauteur. 1q vaut un quart de millimètre, environ 0,945px, et 1in vaut 96px.

| ombre | décalage | de x | à x | cible |
| --- | --- | --- | --- | --- |
| `93q+0` | 87,87px | 79,87 | 119,87 | 80 à 120 |
| `199q+0` | 188,03px | 180,03 | 220,03 | 180 à 220 |
| `3in+0` | 288px | 280 | 320 | 280 à 320 |

Sur la cible, les trois rectangles vont de y = 181 à y = 255, comme body.

### 6. body ne laisse pas de trace

Une ombre n'est jamais peinte sous sa propre boîte. Cela ne change rien ici : body finit à x = 32, et la première copie commence à x = 79,87.

body ne se voit pas non plus. Son fond est passé au canevas, il ne le peint donc pas une seconde fois sur lui-même. Pour vérifier, j'ai donné le fond à html et un fond rouge à body. Un rectangle rouge apparaît alors à gauche, de x = 0 à x = 32.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La couleur foncée est écrite une fois, pour trois ombres. Avec `#8B0050` dans chacune et sans `text`, la même image prend 97 caractères. Avec `color:8B0050` dans le style, elle en prend 89.
- Les vieux attributs se passent du `#`. Avec un `#` dans `bgcolor`, la même image prend 88 caractères.
- Le dernier 0 de la couleur n'est pas écrit. Avec `8B0050`, la même image prend 88 caractères.
- Il n'y a pas de balise `<style>`. Avec `<style>&>*{`, les deux couleurs et les mêmes déclarations, la même image prend 91 caractères.
- Avec les -8px, le dernier décalage fait 288px, soit exactement `3in`. Avec un body qui commence à x = 0, `margin:181+90%45+0`, les décalages sont de 80, 180 et 280px. Écrits `5pc`, `45vw` et `70vw`, ils mènent à un code de 88 caractères.
- `3in` a deux caractères de moins que `288px`, qui donne la même image en 89 caractères.
- `93q` a un caractère de moins que `88px`, et `199q` un de moins que `188px`. Avec l'une ou l'autre de ces valeurs, le code prend 88 caractères et 148 pixels changent : les deux colonnes sur les côtés d'un rectangle.
- `92%` est aussi long que `368`, mais il se passe de signe après lui. Avec `181+368+45-8`, la même image prend 88 caractères.
- La marge de gauche doit être là. Avec `181+92%45` (85 caractères), elle copie celle de droite, body fait 0px de large, et les trois rectangles disparaissent.
- La seconde longueur d'une ombre est obligatoire. Avec `93q` à la place de `93q+0` (85 caractères), toute la déclaration est ignorée, et les trois rectangles disparaissent.
- Les marges n'ont pas d'unité. Avec `px`, il faut des guillemets autour du style : sans eux, `45px-8px` est lu comme une seule valeur, et la marge est ignorée. La même image prend alors 96 caractères.
- Les ombres ont besoin de leurs unités, même en mode quirks. Avec `88`, `188` et `288` (85 caractères), elles sont ignorées.
- Pas de guillemets autour du style. Avec des guillemets, et des espaces à la place des `+`, la même image prend 89 caractères.
- body n'est pas fermé. Avec `</body>` en plus, la même image prend 94 caractères.
- Le dernier `>` est nécessaire. Sans lui (86 caractères), le navigateur laisse tomber la balise inachevée, et la page reste blanche.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son fond est surtout `#d86c7b`, pas `#d96c7b`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), aucun pixel ne diffère alors de la cible. Le premier rectangle est 0,13px trop à gauche, et le deuxième 0,03px trop à droite. Les colonnes sur leurs côtés sont un peu fondues : 296 pixels en tout.

Cachez les barres de défilement : html fait 436px de haut, plus que la fenêtre. Avec des barres visibles de 15px, les 92 % comptent sur 385px, et les rectangles sont plus étroits de 1,2px.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body fait 0px de haut, et les trois rectangles disparaissent. Avec un doctype, des guillemets, `px` et `height:74px`, l'image redevient la même. Le juge de CSS Battle donne 100 % au code officiel.

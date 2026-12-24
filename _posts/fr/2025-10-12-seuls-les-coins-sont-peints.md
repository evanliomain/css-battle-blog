---
title: "Seuls les coins sont peints : quatre carrés blancs autour d'un disque en 91 caractères"
ref: 2025-10-12
permalink: /fr/2025/10/12/seuls-les-coins-sont-peints/
description: "Comment border-image coupe un seul dégradé rond en quatre coins pour dessiner les carrés, la croix et le disque de la cible CSS Battle du 12 octobre 2025."
target: /assets/targets/2025-10-12.png
target_url: https://cssbattle.dev/play/fbimhT07ru2sqJij84L5
colors: ["#4763b0", "#ffffff"]
player: ludvig
chars: 91
score: 768.03
match: 100
code: |
  <BODY bgcolor=4763B style=margin:91+141;border-image:59/42%radial-gradient(#0000,8q,#FFF+0>
---

La cible du 12 octobre montre quatre carrés blancs sur un fond bleu, en grille de deux sur deux. Une croix bleue les sépare. Au centre de la croix, un disque bleu entame un peu chaque carré. Ludvig dessine le tout avec un seul dégradé, une image blanche avec un trou au milieu. `border-image` coupe cette image en quatre et écarte les morceaux.

Les **Couleurs pédagogiques** permettent de distinguer les quatre morceaux. Une vue agrandie du centre montre ce que devient le trou.

{% include animations/2025-10-12.html lang=page.lang %}

## Le code, aéré

```css
<BODY bgcolor=4763B             /* #4763b0, sur tout le canevas */
style=
  margin: 91+141;               /* 118 × 118px */
  border-image:
    59 /                        /* coupe l'image à 59px de chaque côté */
    42%                         /* peint les morceaux sur 42 % de body */
    radial-gradient(
      #0000, 8q,                /* transparent jusqu'à 7,56px */
      #FFF+0                    /* blanc après */
>
```

## Comment ça marche

### 1. body est un carré bleu

`bgcolor` est un vieil attribut HTML, avec sa propre façon de lire les couleurs. `4763B` n'a que cinq chiffres. Le navigateur ajoute un 0 à la fin et lit `#4763b0`. Ce fond va à tout le canevas.

Il y a 141px à gauche et à droite : 400 − 2 × 141 = 118px. La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, body remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 91 = 118px. body est un carré, de x = 141 à x = 259, et de y = 91 à y = 209.

### 2. Une image avec un trou

Le dégradé fait une image de la taille de body, 118 × 118px. Il a deux couleurs, et une longueur seule entre les deux :

- `#0000` est transparent ;
- `8q` fait 7,56px (1q est un quart de millimètre). Seule entre deux couleurs, une longueur dit où se trouve le milieu du fondu ;
- `#FFF+0` demande du blanc à 0. Une position ne peut pas revenir avant la précédente, le blanc commence donc lui aussi à `8q`.

Il ne reste aucune place pour un fondu. L'image est transparente jusqu'à 7,56px du centre, et blanche après. `#0000+8q`, avec la longueur attachée à la première couleur, donne la même image.

### 3. Quatre coins prennent toute l'image

`border-image` coupe une image en neuf parties : quatre coins, quatre côtés et un centre. `59` place les coupes à 59px de chaque côté. L'image fait 118px de large, et 59 + 59 = 118. Toutes les coupes passent par le milieu.

Chaque coin reçoit donc un carré de 59 × 59px, avec un quart du trou. Les quatre côtés et le centre reçoivent 0px, et rien n'y est peint.

Cela se voit bien avec `58`. Les côtés reçoivent alors 2px de l'image, étirés en bandes blanches qui remplissent les bras de la croix. 3 480 pixels changent.

### 4. `42%` ouvre la croix

`42%` est la largeur du cadre où vont les morceaux. Elle se compte sur body : 42 % de 118 font 49,56px. Chaque coin de 59px est réduit pour y tenir, et reste dans son coin de body. Dans mon Chrome, chaque morceau est peint sur 49 × 49px. Entre eux, il reste 118 − 2 × 49 = 20px : c'est la croix.

Aucune bordure n'est déclarée, et la valeur calculée de `border-width` est 0px. L'image est peinte quand même, car `42%` donne au cadre sa propre largeur.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| carrés de gauche | 141 à 190 | |
| carrés de droite | 210 à 259 | |
| carrés du haut | | 91 à 140 |
| carrés du bas | | 160 à 209 |

### 5. Quatre petits quarts ressemblent à un disque

Le trou était au milieu de l'image. Après la coupe, chaque morceau en a un quart, dans le coin tourné vers le centre. Les morceaux s'écartent, et les quarts avec eux. Ils rétrécissent aussi : 7,56 × 49 ÷ 59 = 6,28px.

La cible a un seul disque, large de 40px, au centre de la croix. La croix et le disque ont le même bleu, le disque ne se voit donc que là où il entame les quatre carrés. À ces endroits, les petits quarts en sont très proches.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le style n'a pas de guillemets, il ne peut donc pas contenir d'espace. Le `+` prend sa place : `+141` et `+0` sont juste des nombres avec un signe. Avec des guillemets et des espaces, la même image prend 93 caractères. Avec un espace et sans guillemets, le style s'arrête à `margin:91` et les quatre carrés disparaissent.
- `4763B` prend un caractère de moins que `4763B0`, pour la même image. Avec `#4763B`, elle prend aussi 92 caractères.
- Le bleu vient de `bgcolor`. Avec `background:#4763B0` dans le style, la même image prend 96 caractères. Avec une balise `<style>` et la règle sur `&`, elle en prend 92.
- `42%` peut toucher `radial-gradient`, car le `%` termine le nombre. Le dégradé vient en dernier, sa parenthèse peut donc rester ouverte. Avec `)59/42%` après lui, la même image prend 92 caractères.
- Sans `/42%`, et avec le dégradé en premier (88 caractères), le cadre n'a pas de largeur : rien n'est peint, et 9 484 pixels changent.
- Avec `50%`, les morceaux se touchent : la croix disparaît, et 4 260 pixels changent. Avec `41%`, 388 pixels changent, et avec `43%`, 392.
- `59` prend un caractère de moins que `50%`, pour la même image.
- Sans `8q` (88 caractères), l'image n'a pas de trou, et 120 pixels changent : 30 par carré. Avec `7q`, 32 pixels changent, et avec `9q`, 36.
- `#FFF+0` a besoin de son `+0`. Sans lui (89 caractères), le blanc n'est atteint que dans les coins de l'image, et 9 604 pixels changent.
- `#0000` prend deux caractères de moins que `#4763B0`, pour la même image.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 95 caractères.

## Si vous l'essayez chez vous

Le bleu de la cible est `#4763b1`, et le code peint `#4763b0` : un niveau de moins, sur 255, dans le canal bleu. À part cela, dans mon Chrome (version 159 au moment d'écrire), 31 pixels diffèrent de la cible. Ils sont tous sur les quatre petites courbes, à moins de 1px du bord du disque. Les bords rectilignes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, body n'a pas de hauteur, et les quatre carrés disparaissent : 9 484 pixels changent. Ajouter `px` ne suffit pas. Avec en plus une hauteur de 118px sur body, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

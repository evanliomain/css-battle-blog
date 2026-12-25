---
title: "La lune est dans la tuile d'à côté : un disque jaune entamé en 110 caractères"
ref: 2024-12-30
permalink: /fr/2024/12/30/la-lune-est-dans-la-tuile-d-a-cote/
description: "Comment un seul dégradé sur html et body, poussé de 282px à droite pour économiser un signe moins, dessine la lune entamée de la cible CSS Battle du 30 décembre 2024."
target: /assets/targets/2024-12-30.png
target_url: https://cssbattle.dev/play/dmhYyUbE3JlOnzQkC6v4
colors: ["#3f4869", "#978963", "#efcb5c"]
player: h_blierzt
chars: 110
score: 740.2
match: 100
code: |
  <stylE>*{background:radial-gradient(1q,#3F4869,59em,#978963 0 1in,#EFCB5C)94vh;*{font:7%a;clip-path:circle(69q
---

La cible du 30 décembre montre un disque jaune sur un fond bleu ardoise foncé, comme une lune. Il est entamé à gauche par une forme ronde, et une bande olive suit cette entaille. H_Bliertz donne le même dégradé à html et à body. Sur html, il est tout bleu. Sur body, il dessine l'entaille et la bande. Le dégradé part si loin à droite que son propre disque sort du canevas. Celui qu'on voit appartient à la copie suivante du fond, à gauche.

La **Vue large** montre les deux tuiles, et les **Couleurs pédagogiques** permettent de distinguer le bleu de body de celui de html.

{% include animations/2024-12-30.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                        /* html et body */
  background:
    radial-gradient(
      1q,                  /* un cercle minuscule : seule sa forme compte */
      #3F4869,             /* bleu depuis le centre */
      59em,                /* un repère : 944px sur html, 66,1px sur body */
      #978963 0 1in,       /* olive, jusqu'à 96px */
      #EFCB5C)             /* jaune ensuite */
    94vh;                  /* la tuile part à droite de 282px */
  * {                      /* body */
    font: 7% a;            /* 1em = 1,12px */
    clip-path: circle(69q  /* un disque, rayon de 65,2px */
```

## Comment ça marche

### 1. Deux boîtes

Il n'y a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Celui qui est imbriqué ne vise que ce qui est dans html : seul body reçoit la petite police et la découpe.

La page n'a pas de doctype, elle est donc en mode quirks, où html et body remplissent la hauteur. body garde sa marge par défaut de 8px.

| | x | y | taille | 1em |
| --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px | 16px |
| body | 8 à 392 | 8 à 292 | 384 × 284px | 1,12px |

Les deux boîtes ont le même centre, (200 ; 150), celui du canevas.

### 2. Une ligne, deux longueurs

`59em` indique où le bleu s'arrête.

- Sur html, cela fait 59 × 16 = 944px. Aucun point d'une tuile n'est à plus de 250px de son centre. html est donc tout bleu, et son fond va à tout le canevas.
- Sur body, `font:7%a` demande 7 % de 16px, et 59 × 1,12 = 66,08px. Le bleu est un disque, entouré d'olive puis de jaune.

Si je demande la taille de police de body, mon Chrome répond 6px : c'est son minimum. Mais le `em` du dégradé suit toujours les 1,12px : dans le dégradé calculé, je lis `66.08px`. J'ai aussi essayé avec un minimum de 12px dans les réglages, et aucun pixel ne change.

### 3. Un repère, un 0, et pas de position

`59em` est seul entre deux virgules. C'est un repère de couleur : il dit où se trouve le milieu du mélange entre le bleu et l'olive.

L'olive demande la position 0. Une position ne peut pas venir avant la précédente, elle est donc repoussée à 66,08px, comme le repère. Il n'y a plus de place pour un mélange, et le bord est net.

L'olive continue jusqu'à `1in`, 96px. Le jaune n'a pas de position. Il serait au bout du rayon, `1q`, soit moins de 1px. Il est repoussé à 96px, et ce bord est donc net lui aussi.

### 4. Le disque sort du canevas

`94vh` fait 94 % de la hauteur du canevas : 282px. Cette valeur est seule après le dégradé, c'est donc la position horizontale. En hauteur, la tuile est alors centrée.

Une tuile a la taille de body, 384 × 284px. Sans cette position, son centre est à x = 200. Avec elle, le centre est à 200 + 282 = 482, hors du canevas. De ce disque, body ne montre que le bord de la bande olive, de x = 386 à x = 392.

Mais un fond se répète. Juste à gauche, il y a une autre tuile, avec son propre disque. Son centre est 384px avant l'autre : 482 − 384 = 98. C'est lui qui fait l'entaille.

### 5. Pourquoi faire le grand tour

Pour un disque centré à x = 98, le chemin direct est de 102px vers la gauche : `-34vh`. Avec des tuiles de 384px, aller 282px à droite donne exactement la même image. `94vh` n'a pas de signe moins et prend donc un caractère de moins.

La jonction entre les deux tuiles est à x = 290. Les deux tuiles y sont jaunes, elle ne se voit donc pas, et la lune s'arrête de toute façon à x = 265.

### 6. body devient un disque

`circle(69q` découpe body en disque. Un `q` est un quart de millimètre, donc 69q font 65,2px. Sans position, le centre est celui de body : (200 ; 150).

Ce qui reste de body est une fenêtre ronde sur la tuile :

- le disque bleu entre par la gauche. Il a la couleur de html, il ressemble donc à une entaille ;
- l'olive le suit, sur 30px de large à la ligne y = 150 ;
- le reste est jaune.

Le disque et l'entaille ont presque le même rayon : 65,2px et 66,1px.

Je donne à chaque pixel de la cible la plus proche des trois couleurs. Sur la ligne y = 150, la cible et mon rendu changent de couleur aux mêmes endroits :

| | cible | mon rendu |
| --- | --- | --- |
| du bleu à l'olive | 164 | 164 |
| de l'olive au jaune | 194 | 194 |
| du jaune au bleu | 265 | 265 |
| haut et bas de la lune | y = 85 et 215 | y = 85 et 215 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `94vh` prend un caractère de moins que `-34vh` et que `282px`. Chacune de ces deux valeurs donne la même image en 111 caractères.
- Cela marche parce que le fond se répète. Avec ` no-repeat` après `94vh` (120 caractères), le canevas est blanc jusqu'à x = 282, il n'y a pas de lune, et 84 600 pixels changent.
- Sans `94vh` (106 caractères), la fenêtre tombe à l'intérieur du disque bleu : 65,2px, c'est moins que 66,1px. Le canevas est tout bleu, et 11 874 pixels changent.
- Un seul fond fait deux travaux. Avec `#3F4869` seul dans la première règle et le dégradé dans la seconde, la police ne sert plus : `radial-gradient(1q,#0000,70q,…`. Ce code prend 117 caractères, et 8 pixels changent.
- Le repère doit être en `em`. Avec `66px` (110 caractères aussi), html a ses propres disques, le canevas devient jaune, et 93 682 pixels changent.
- La police doit être sur body seulement. Dans la première règle (110 caractères aussi), elle réduit aussi le `em` de html, et 95 314 pixels changent.
- La découpe aussi. Dans la première règle, elle a besoin de sa `)`, et le code prend 111 caractères. Mon Chrome découpe alors aussi html : tout est blanc hors du disque, et 106 875 pixels changent.
- `font` a besoin d'une taille et d'un nom, et `a` suffit. Sans lui (109 caractères), la déclaration est ignorée, body est tout bleu, et 11 874 pixels changent. Avec `font-size:7%`, la même image prend 114 caractères.
- Le `%` termine le nombre, le nom peut donc le toucher. Avec un espace, `7% a`, la même image prend 111 caractères.
- Le `0` rend net le bord de l'entaille. Sans lui (108 caractères), le bleu se fond dans l'olive, et 5 008 pixels changent. Avec `59em` à sa place, la même image prend 113 caractères.
- Le repère n'économise rien à lui seul. `#3F4869 59em` donne la même image, en 110 caractères aussi.
- `1q` permet au jaune de se passer de position. Avec `circle` (114 caractères), l'olive se fond dans le jaune, et 8 516 pixels changent. Il faut alors un `0` après le jaune, et la même image prend 116 caractères.
- `1in` prend un caractère de moins que `96px`, pour la même image.
- `69q` prend un caractère de moins que `65px`. Avec `65px` (111 caractères), 448 pixels changent, tous sur le bord de la lune.
- Les règles sont imbriquées. Avec `*{` et `* *{` écrits l'un après l'autre, la même image prend 112 caractères. Avec `body{` à la place du `*{` imbriqué, elle en prend 113.
- Pas d'espace entre la `)` et `94vh`. Avec un espace, la même image prend 111 caractères.
- Rien n'est fermé à la fin. Avec `)}}</style>` en plus, la même image prend 121 caractères. C'est pour cela que `clip-path` vient en dernier : avec `font` après lui, la `)` est nécessaire, et la même image prend 111 caractères.
- Le `E` majuscule de `<stylE>` n'économise rien : `<style>` donne la même image en 110 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son jaune est surtout `#efcb5b`, et son olive `#978964`. En donnant à chaque pixel la plus proche des trois couleurs, 213 pixels diffèrent de la cible dans mon Chrome (version 159 au moment d'écrire). Ils sont tous sur les courbes, à moins de 0,8px des bords.

La page n'a pas de texte, mais l'entaille dépend de la taille de police par défaut. Avec 20px sur html au lieu de 16px, son rayon est de 82,6px, et 1 711 pixels changent. La police elle-même ne change rien : avec du monospace en 16px, j'obtiens la même image. La marge de 8px compte aussi : avec `margin:0` sur body, l'entaille part 16px plus à gauche, et 2 976 pixels changent.

Tout tient dans la fenêtre, la page ne défile donc pas.

La page ne doit pas avoir de doctype. Avec un doctype, html ne fait que 8px de haut et body n'a pas de hauteur. Le canevas est tout bleu, et 11 874 pixels changent. Avec en plus des hauteurs de 300px et 284px, j'obtiens à nouveau la même image. Le juge de CSS Battle donne 100 % au code officiel.

---
title: "Une lettre retourne le T : un disque et un T à l'envers en 112 caractères"
ref: 2025-01-08
permalink: /fr/2025/01/08/une-lettre-retourne-le-t/
description: "Comment deux lettres invisibles fixent les hauteurs d'un disque et de son T à l'envers, sur la cible CSS Battle du 8 janvier 2025."
target: /assets/targets/2025-01-08.png
target_url: https://cssbattle.dev/play/NJ8caI7ZXa656lcuFn1F
colors: ["#2d3464", "#d95363"]
player: jrojko
chars: 112
score: 737.55
match: 100
code: |
  p<p>p<style>*{background:radial-gradient(1em,#2D3464 687%,#D95363);*{margin:75 45%130;*{margin:14-55}font:0/43q'
---

La cible du 8 janvier montre un grand disque bleu marine sur un fond rouge rosé. Dans le disque, il y a un T à l'envers, de la couleur du fond. Juraj Rojko écrit un simple `p` dans body, et un autre dans un paragraphe. Personne ne voit ces deux lettres : leur taille de police est de 0. Mais chacune donne une ligne de 43q. La première ligne pousse la barre du T vers le bas, et la seconde lui donne sa hauteur. Sans la première lettre, le T est à l'endroit.

Les **Couleurs pédagogiques** distinguent html, body et p.

{% include animations/2025-01-08.html lang=page.lang %}

## Le code, aéré

```css
p                               /* une lettre dans body : une première ligne */
<p>p                            /* une lettre dans p : une seconde ligne */
<style>
* {                             /* html, body et p */
  background:
    radial-gradient(
      1em,                      /* 16px sur html, 0 sur body et p */
      #2D3464 687%,             /* bleu jusqu'à 109,9px sur html */
      #D95363);                 /* puis rouge */
  * {                           /* body et p */
    margin: 75 45%130;          /* body : 40px de large, dès y = 75 */
    * {                         /* p seulement */
      margin: 14-55             /* 14px plus bas, 55px de plus par côté */
    }
    font: 0/43q'                /* texte invisible, mais lignes de 40,6px */
```

## Comment ça marche

### 1. Deux lettres nommées p

Le code commence par trois `p`, et seul celui entre `<` et `>` est une balise. Le premier est du texte. Le navigateur ouvre body pour lui. Ensuite, `<p>` ouvre un paragraphe, et le dernier `p` est le texte de ce paragraphe. La balise `<style>` s'y retrouve aussi.

head et style ne s'affichent pas. Il reste trois boîtes, l'une dans l'autre : html, body et p.

Les règles sont imbriquées, et chaque `*` a besoin d'un parent de plus que le précédent. Le premier vise tout, le deuxième vise body et p, le troisième vise p. Pour la marge de p, c'est le troisième qui gagne.

| | x | y | taille | marge | taille de police |
| --- | --- | --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300,25 | 400 × 300,25px | 0 | 16px |
| body | 180 à 220 | 75 à 170,25 | 40 × 95,25px | `75 45%130` | 0 |
| p | 125 à 275 | 129,63 à 170,25 | 150 × 40,63px | `14-55` | 0 |

La page n'a pas de doctype, elle est donc en mode quirks. Une marge s'y passe d'unité.

### 2. Une ligne sans texte visible

`font:0/43q'` donne trois choses : une taille de police de 0, une hauteur de ligne de 43q, et un nom de police. Un `q` est un quart de millimètre, 43q font donc 40,63px dans mon Chrome.

Une hauteur de ligne en `q` ne dépend pas de la taille de police. Les lettres se réduisent à rien, mais leurs lignes gardent leurs 40,63px. N'importe quelle autre lettre ferait l'affaire : avec `x` et `1`, ou avec deux points finals, aucun pixel ne change.

### 3. La première ligne pousse, la seconde remplit

body commence à y = 75. La première lettre est dans body, avant p, sa ligne passe donc en premier. Ensuite, p a une marge de 14px en haut. Il commence à 75 + 40,63 + 14 = 129,63.

p n'a pas de hauteur dans le code. C'est la seconde lettre qui lui en donne une : sa ligne, 40,63px. p finit à 170,25. À l'écran, Chrome le peint de y = 130 à y = 170.

`43q` sert donc deux fois, pour placer la barre et pour lui donner 40px d'épaisseur. J'ai essayé sans chacune des lettres :

- sans la première, rien ne sépare les marges du haut de body et de p. Elles fusionnent, et p commence à y = 75, comme body. La barre est en haut, et le T est à l'endroit ;
- sans la seconde, p est vide et fait 0px de haut. Il ne reste que la barre verticale.

### 4. La largeur du T

Dans `margin:75 45%130`, le `45%` est pour les côtés : 45 % de 400px font 180px. Il reste 400 − 2 × 180 = 40px pour body, qui est la barre verticale.

p est dans body, avec -55px de chaque côté : 40 + 2 × 55 = 150px. Il dépasse de body, et fait la barre horizontale.

### 5. Les deux lignes portent la page

En mode quirks, html et body remplissent la hauteur de la fenêtre : cela ferait 300px pour html, et 300 − 75 − 130 = 95px pour body. Mais le contenu de body est un peu plus haut : 40,63 + 14 + 40,63 = 95,25px. body grandit donc jusqu'à 95,25px, et html jusqu'à 75 + 95,25 + 130 = 300,25px. Dans la fenêtre de 400 × 300px, la page ne défile pas.

body finit là où p finit, puisque p est sa dernière boîte. C'est pour cela que le T a un pied plat.

Cela veut dire aussi que la page n'a pas besoin du mode quirks pour ses hauteurs. Avec un doctype, et `px` sur les marges, j'obtiens la même image. Si j'enlève ensuite la seconde lettre, body ne fait plus que 40,63px de haut et html 245,63px.

### 6. Un disque plus grand que son rayon

Les trois boîtes ont le même fond. Celui de html couvre le canevas.

`1em` tout seul fait du dégradé un cercle de 16px de rayon, au centre de html. Le bleu va jusqu'à 687 % de ce rayon : 6,87 × 16 = 109,92px. Le rouge n'a pas de position. Il devrait être à 100 %, mais une couleur ne peut pas venir avant la précédente, il commence donc à 687 % lui aussi. Le bord est net.

Sur body et p, `1em` vaut 0. Le cercle a un rayon de 0, et Chrome peint toute la boîte avec la dernière couleur, le rouge. Avec `16px` à la place de `1em`, body et p sont tout bleus, et le T disparaît : 8 200 pixels changent.

### 7. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| disque, en x | 90 à 310 | 90 à 310 |
| disque, en y | 40 à 260 | 40 à 260 |
| barre verticale, en x | 180 à 220 | 180 à 220 |
| barre horizontale, en x | 125 à 275 | 125 à 275 |
| barre horizontale, en y | 130 à 170 | 130 à 170 |
| haut du T | 75 | 75 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une lettre donne une ligne pour un caractère. Sans la première (111 caractères), la barre remonte, et 8 910 pixels changent. Sans la seconde (111 caractères), la barre disparaît, et 4 400 pixels changent. Avec `height:43q` sur p à la place de la seconde lettre, la même image prend 122 caractères.
- `43q` prend un caractère de moins que `40px`. Avec `40px`, il faut aussi une marge de 15px sur p, et la même image prend 113 caractères.
- `43q` et `14` vont ensemble. Avec `42q`, 330 pixels changent. Avec `44q`, 850 pixels changent : html passe à 302,16px, et le disque descend.
- `font` règle la taille et la hauteur de ligne d'un coup. Avec `font-size:0;line-height:43q`, la même image prend 128 caractères.
- `font` a besoin d'un nom. L'apostrophe en ouvre un vide, et la fin du code le ferme. Sans elle (111 caractères), toute la déclaration est ignorée : les deux lettres apparaissent en noir, body et p sont bleus, et 8 265 pixels changent. Avec `font:0/43q a`, la même image prend 113 caractères.
- C'est pour cela que `font` vient après la règle imbriquée : l'apostrophe ouverte doit être la dernière. Avant cette règle, elle avale la suite du code, et 20 216 pixels changent. Fermée à cet endroit, `font:0/43q'';`, la même image prend 113 caractères.
- Le dégradé évite un second fond. Avec `background:#D95363` en plus pour body et p, la même image prend 131 caractères.
- La petite police ne doit pas toucher html. Avec `font:0/43q'';` dans la première règle (113 caractères), le disque disparaît, et 29 784 pixels changent.
- `687%` prend un caractère de moins que `110px`. Avec `110px` (113 caractères), 40 pixels changent, au bord du disque.
- Le rouge se passe de position. Avec un `0` après lui, la même image prend 114 caractères.
- `45%130` se passe d'espace, car le `%` termine le nombre. Avec un espace, la même image prend 113 caractères. Avec `180 130`, c'est 113 aussi.
- `14-55` se passe d'espace aussi : un signe moins commence un nouveau nombre. Avec un espace, la même image prend 113 caractères.
- Le 130 arrête body. Avec `75 45%` (109 caractères), body descend jusqu'à y = 225, et 2 200 pixels changent.
- Les règles sont imbriquées. Écrites l'une après l'autre, avec `body{` et `p{`, la même image prend 115 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, il faut un espace avant `-55px`, et la même image prend 121 caractères.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 123 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 359 pixels diffèrent de la cible de plus d'un niveau sur 255. Ils sont tous au bord du disque, à moins de 0,7px d'un cercle de 110px de rayon. Dans mon rendu, ce bord n'est pas lissé, et sur la cible il l'est. Le T est identique. Le rouge de la cible est `#d95362`, à un niveau de celui du code.

Le disque dépend de la taille de police par défaut. Avec 20px sur html à la place de 16px, son rayon est de 137,4px, et 21 324 pixels changent. La police elle-même ne change rien : avec Arial en 16px ou monospace en 16px sur html, j'obtiens la même image.

Avec un doctype, les marges sans unité sont ignorées, et 28 156 pixels changent. Ici, ajouter `px` suffit pour retrouver la même image. Le juge de CSS Battle donne 100 % au code officiel.

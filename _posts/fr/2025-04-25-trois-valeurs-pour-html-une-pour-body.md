---
title: "Trois valeurs pour html, une pour body : un U et deux disques en 132 caractères"
ref: 2025-04-25
permalink: /fr/2025/04/25/trois-valeurs-pour-html-une-pour-body/
description: "Comment un seul box-shadow avec une variable donne un U à html et un petit disque à body, dans la cible CSS Battle du 25 avril 2025."
target: /assets/targets/2025-04-25.png
target_url: https://cssbattle.dev/play/CJNmGjnQKtpmBABqPK3k
colors: ["#f5e3b5", "#8d424d"]
player: levito
chars: 132
score: 713.68
match: 100
code: |
   <style>*{margin:-90 170 180;border-radius:1in;box-shadow:0 var(--s,63q 0 32q)#8D424D;background:#F5E3B5;*{--s:-63q;margin:225 15-45
---

La cible du 25 avril montre un U bordeaux sur un fond crème. Il descend du bord du haut, et son fond est épais et arrondi. Il y a un disque bordeaux dans son ouverture, et un disque crème dans son fond. Veit Lehmann écrit une seule ombre pour html et body, avec une variable dedans. Sur html, la variable remplace trois valeurs, et l'ombre est le U. Sur body, elle n'en remplace qu'une, et l'ombre est le disque bordeaux.

Les **Couleurs pédagogiques** permettent de distinguer les deux boîtes de leurs ombres, et la **Vue large** montre la partie de html et de son ombre qui se trouve au-dessus du canevas.

{% include animations/2025-04-25.html lang=page.lang %}

## Le code, aéré

```css
&nbsp;                              /* une ligne de texte dans body, invisible */
<style>
* {                                 /* html et body */
  margin: -90 170 180;              /* html : 60 × 210px, commence au-dessus du canevas */
  border-radius: 1in;               /* le plus rond possible */
  box-shadow:
    0 var(--s, 63q 0 32q)#8D424D;   /* html : 63q vers le bas, sans flou, élargie de 32q */
  background: #F5E3B5;              /* le canevas, et le disque crème */
  * {                               /* body */
    --s: -63q;                      /* body : 63q vers le haut, rien d'autre */
    margin: 225 15-45               /* 30 × 30px, sous html */
```

## Comment ça marche

### 1. Deux boîtes, l'une sous l'autre

Le navigateur ajoute html, head et body. Deux boîtes sont affichées : html, et body à l'intérieur. head et style ne sont pas affichés.

Le `*` extérieur vise tous les éléments. Le `*` imbriqué ne vise que les éléments placés dans un autre : sa règle s'applique à body, pas à html. Elle vient après la première, c'est donc sa marge qui gagne sur body.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité y est lue en pixels, et les deux boîtes remplissent la hauteur disponible, moins leurs marges.

- html : 400 − 2 × 170 = 60px de large, 300 + 90 − 180 = 210px de haut.
- body : 60 − 2 × 15 = 30px de large, 210 − 225 + 45 = 30px de haut.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 170 à 230 | -90 à 120 | 60 × 210px |
| body | 185 à 215 | 135 à 165 | 30 × 30px |

La marge du haut de body, 225px, est plus grande que html. body se retrouve 15px plus bas que lui, et la marge négative du bas lui donne sa hauteur.

### 2. Le premier caractère garde html court

Le code commence par un espace insécable (U+00A0). Il compte comme du texte : le navigateur ouvre donc body tout de suite, et y met l'espace et la balise `<style>`. Cela fait une ligne de texte, haute de 18px dans mon Chrome. C'est moins que les 30px de body, sa taille ne change donc pas.

Sans lui, ou avec un espace normal, la balise `<style>` va dans head et body est vide. J'ai mesuré cette page : body reste à la même place, mais html fait 435px de haut au lieu de 210px. C'est 225px de plus, la marge du haut de body. html descend alors jusqu'à y = 345, plus bas que le canevas, et l'ouverture du U aussi.

### 3. Le même rayon sur deux boîtes

`1in` fait 96px. C'est trop pour des boîtes de 60px et 30px de large. Le navigateur réduit ce rayon à la moitié de la largeur : 30px sur html, 15px sur body. html a deux bouts ronds, et body est un disque.

### 4. Trois valeurs pour html

Une ombre peut avoir quatre longueurs : x, y, flou et élargissement. Les deux dernières sont facultatives. Ici, x est écrit, `0`, et `var()` donne le reste.

`--s` n'est pas définie sur html. `var(--s,63q 0 32q)` donne donc sa valeur de repli, c'est-à-dire tout ce qui suit la première virgule : trois valeurs. Un `q` est un quart de millimètre, 0,945px.

- y : `63q`, 59,53px vers le bas ;
- flou : `0` ;
- élargissement : `32q`, 30,24px de plus de chaque côté.

L'ombre fait 60 + 2 × 30,24 = 120,48px de large, et elle descend jusqu'à 120 + 59,53 + 30,24 = 209,76. L'élargissement s'ajoute aussi au rayon : 30 + 30,24 = 60,24px, encore la moitié de la largeur.

Une ombre extérieure n'est jamais peinte sous sa propre boîte. La forme de html reste donc vide, et on y voit le canevas. C'est l'ouverture du U, large de 60px, avec un fond rond à y = 120.

Le haut de l'ombre est rond aussi, mais il commence à y = -60,71. Ses courbes finissent à -60,71 + 60,24 = -0,47, juste au-dessus du canevas. Les côtés du U sont droits dès leur entrée.

### 5. Une valeur pour body

Sur body, `--s` vaut `-63q`. La même ligne se lit maintenant `0 -63q #8D424D` : ni flou, ni élargissement. L'ombre a la taille de body, et elle monte de 59,53px. C'est un disque de 30px, de y = 75,47 à y = 105,47. Il ne touche pas body, il est donc entier.

body est peint après html et son ombre. Sa propre ombre arrive dans html, dans l'ouverture du U.

### 6. Un fond, deux usages

Le fond de html va à tout le canevas. C'est pour cela que html ne se voit pas.

Celui de body reste dans sa boîte. body est posé sur le fond épais du U et en cache un disque. C'est le disque crème.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| U | 140 à 260 | 0 à 210 |
| ouverture du U | 170 à 230 | 0 à 120 |
| disque bordeaux | 185 à 215 | 75 à 105 |
| disque crème | 185 à 215 | 135 à 165 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La variable évite un deuxième `box-shadow`. Avec une ombre pour html et une autre pour body, la couleur est écrite deux fois, et la même image prend 138 caractères.
- Sans `--s:-63q;` (123 caractères), body prend les trois valeurs de html. Son ombre descend et s'élargit, le disque bordeaux disparaît, et 4 749 pixels changent.
- L'espace insécable coûte un caractère. Sans lui (131 caractères), 12 247 pixels changent. Un espace normal donne le même résultat que rien du tout. Un point se voit : 8 pixels changent dans le disque crème.
- `1in` prend un caractère de moins que `30px`, qui donne la même image. Sans aucun rayon (114 caractères), 2 939 pixels changent.
- Le fond doit être sur les deux boîtes. Placé dans la règle imbriquée (132 caractères aussi), il n'est plus que sur body. Le canevas le prend alors, body ne le peint plus, le disque crème disparaît, et 746 pixels changent.
- `63q` prend un caractère de moins que `60px`. Avec `60px` aux deux endroits (134 caractères), 413 pixels changent, tous sur les bords.
- `32q` prend un caractère de moins que `30px`. Avec `30px` (133 caractères), 556 pixels changent, tous sur les bords aussi.
- La marge négative du haut cache le haut de l'ombre. Avec `margin:0 170 180` et `135` à la place de `225` (130 caractères), le U commence à y = 29,29 avec des coins ronds, et 3 389 pixels changent.
- Les troisièmes valeurs des marges règlent les hauteurs. Sans `180` (128 caractères), html fait 480px de haut, et 12 152 pixels changent. Sans `-45` (129 caractères), seule la ligne de texte donne sa hauteur à body, 18px, html fait 468px de haut, et 12 706 pixels changent.
- La deuxième règle est imbriquée. Avec `}* *{` à la place de `;*{`, la même image prend 134 caractères.
- `15-45` se passe d'espace : le signe moins commence un nouveau nombre. Avec un espace, la même image prend 133 caractères.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 145 caractères. L'espace avant `-45px` est alors nécessaire : `15px-45px` n'est pas valide.
- Pas d'espace avant le `#` de l'ombre. Avec un espace, la même image prend 133 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 142 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 857 pixels diffèrent de la cible. 300 d'entre eux sont le long des deux côtés extérieurs du U : l'ombre dépasse de 0,24px les bords de la cible de chaque côté. Les 557 autres sont sur les bords arrondis, à moins de 1px de la courbe. Avec `60px` et `30px` à la place de `63q` et `32q`, les côtés sont identiques, et 533 pixels diffèrent, tous sur les bords arrondis.

Si vous copiez le code, vérifiez que le premier caractère est toujours un espace insécable. La page ne doit pas non plus avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 39 976 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, body ne fait que 18px de haut, et 3 386 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

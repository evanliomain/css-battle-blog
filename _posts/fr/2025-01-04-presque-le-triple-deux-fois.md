---
title: "Presque le triple, deux fois : un cadre traversé par une barre en 88 caractères"
ref: 2025-01-04
permalink: /fr/2025/01/04/presque-le-triple-deux-fois/
description: "Comment une seule marge de -99 % et une seule bordure, partagées par body et un h2 vide, dessinent le cadre et la barre de la cible CSS Battle du 4 janvier 2025."
target: /assets/targets/2025-01-04.png
target_url: https://cssbattle.dev/play/2qqET9WUPbSrnYx4fBjg
colors: ["#2f5a77", "#f3ac3c"]
player: jrojko
chars: 88
score: 772.9
match: 100
code: |
  <h2><style>*{margin:-30 173;*{margin:65-99%;background:#2F5A77;border:solid 2.5ch#F3AC3C
---

La cible du 4 janvier montre un cadre orange sur un fond bleu ardoise. Le cadre est plus haut que large, et une longue barre orange pleine le traverse en son milieu. Juraj Rojko écrit une seule règle pour les deux formes. body est le cadre, et un h2 vide, à l'intérieur, est la barre. Les deux ont une marge de -99 % sur les côtés, qui rend chaque boîte presque trois fois plus large que la place dont elle dispose. Il suffit de partir d'un html de la bonne largeur : 54px.

La **Vue large** montre html qui dépasse du canevas en haut et en bas. Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes.

{% include animations/2025-01-04.html lang=page.lang %}

## Le code, aéré

```css
<h2>                              /* body > h2, vide : la barre */
<style>
* {                               /* html, au final */
  margin: -30 173;                /* 54 × 360px */
  * {                             /* body et h2 */
    margin: 65 -99%;              /* presque trois fois plus large */
    background: #2F5A77;          /* va à tout le canevas */
    border: solid 2.5ch#F3AC3C    /* 20px sur body, 30px sur le h2 */
```

## Comment ça marche

### 1. Trois boîtes, l'une dans l'autre

Le navigateur ajoute html, head et body. La balise `<style>` se retrouve dans le h2. head et style ne sont pas affichés, il reste donc trois boîtes : html, body et le h2.

Le premier `*` les vise toutes. Celui qui est imbriqué vise ce qui se trouve dans un autre élément : body et le h2, mais pas html. Il est plus spécifique, c'est donc sa marge qui gagne sur ces deux boîtes. Voici ce que Chrome calcule :

| | police | marge | bordure | fond |
| --- | --- | --- | --- | --- |
| html | 16px | -30px 173px | aucune | aucun |
| body | 16px | 65px -53,45px | 20px | oui |
| h2 | 24px, gras | 65px -119,69px | 30px | oui |

Et la place de chaque boîte :

| | x | y | taille |
| --- | --- | --- | --- |
| html | 173 à 227 | -30 à 330 | 54 × 360px |
| body | 119,55 à 280,45 | 35 à 265 | 160,9 × 230px |
| h2 | 19,86 à 380,14 | 120 à 180 | 360,3 × 60px |

### 2. Presque le triple, une première fois

Une marge en pourcentage se compte sur la largeur du parent. Avec -99 % de chaque côté, une boîte prend la largeur de son parent, plus 99 % de cette largeur à gauche, plus 99 % à droite. Cela fait 2,98 fois la largeur.

html fait 400 − 2 × 173 = 54px de large. body fait donc 54 × 2,98 = 160,9px de large. Le cadre de la cible fait 160px de large.

### 3. Presque le triple, une seconde fois

La bordure de body prend 20px de chaque côté. Entre les deux, il reste 160,9 − 40 = 120,9px pour le h2.

Le h2 a la même marge, mais il part de cette largeur plus grande : 120,9 × 2,98 = 360,3px. La barre de la cible fait 360px de large.

Le même -99 % donne 53px sur body et 120px sur le h2. Pour un triple exact, il faudrait -100 %, et un html de 53,33px de large. J'ai essayé, avec `-30 173.33` et `65-100%` : l'image est la même, mais c'est plus long. Avec un pour cent de moins, et un html un peu plus large, les bords sont à un demi-pixel au plus. Chrome les peint sur des pixels entiers : x = 120 et 280 pour le cadre, x = 20 et 380 pour la barre.

### 4. Une bordure, deux épaisseurs

`1ch` est la largeur d'un 0. Dans body, la police fait 16px et un 0 fait 8px de large dans mon Chrome : `2.5ch` donne 20px.

Le navigateur donne au h2 une police de 1,5em, soit 24px. Son 0 fait 12px de large, et `2.5ch` donne 30px. Le gras ne joue aucun rôle : avec `font-weight:400` sur le h2, aucun pixel ne change.

Le h2 est vide, son contenu fait donc 0px de haut. Sa bordure du haut et celle du bas se touchent : 30 + 30 = 60px. C'est une barre pleine.

### 5. Les hauteurs font 360px au total

La marge de 65px sert elle aussi aux deux boîtes. De haut en bas, dans html :

| | hauteur | y |
| --- | --- | --- |
| marge de body | 65px | -30 à 35 |
| bordure de body | 20px | 35 à 55 |
| marge du h2 | 65px | 55 à 120 |
| h2 | 60px | 120 à 180 |
| marge du h2 | 65px | 180 à 245 |
| bordure de body | 20px | 245 à 265 |
| marge de body | 65px | 265 à 330 |

Le total est de 360px, soit 60px de plus que le canevas. Les -30px de html répartissent ce surplus entre le haut et le bas, et tout est centré. La bordure de body sépare aussi sa marge de celle du h2. Sans bordure entre elles, les deux marges fusionneraient en une seule.

### 6. Un seul fond, pour le canevas

html n'a pas de fond. Dans ce cas, celui de body va à tout le canevas. body ne le peint plus lui-même, mais l'intérieur du cadre laisse voir le canevas, il a donc la même couleur.

Le h2 a aussi ce fond, mais ses bordures couvrent toute la boîte. Avec un fond rouge sur le h2, aucun pixel ne change.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| cadre | 120 à 280 | 35 à 265 |
| intérieur du cadre | 140 à 260 | 55 à 245 |
| barre | 20 à 380 | 120 à 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le pourcentage donne deux marges avec une seule valeur. En pixels, une même valeur ne peut pas convenir aux deux boîtes : avec `65-53` (87 caractères), body est bon mais la barre est trop courte, et 8 040 pixels changent.
- `-99%` fait un caractère de moins que `-100%`, et il convient mieux à un html large d'un nombre entier de pixels. Avec `65-100%` (89 caractères), la barre fait 366px de large, et 960 pixels changent. Avec `65-98%` (88 caractères), elle fait 354,6px de large, et 360 pixels changent.
- `173` doit être exact, car chaque écart est presque triplé deux fois. Avec `172` ou `174` (88 caractères chacun), 2 880 pixels changent.
- Les -30px ne font que déplacer l'image. Avec `0 173` (86 caractères), les boîtes ont les mêmes tailles, mais elles sont 30px trop bas, et 31 200 pixels changent.
- Le h2 est là pour sa police. Avec `<p>` (87 caractères), la barre fait 40px de haut, et 6 400 pixels changent. Avec `<h1>` (88 caractères), elle fait 80px de haut, elle agrandit le cadre de 20px, et 12 000 pixels changent. Avec `<h3>` (88 caractères), elle fait 46px de haut, et 4 480 pixels changent.
- Un p avec `font:1.5em a` dans une troisième règle imbriquée donne la même image, en 102 caractères.
- `2.5ch` suit la police. Avec `20px` (87 caractères), la barre fait 40px de haut, et 6 400 pixels changent. `1.25em` suit aussi la police, et donne la même image en 89 caractères.
- Les règles sont imbriquées. Écrites l'une après l'autre, avec `* *{` pour la seconde, la même image prend 90 caractères.
- Pas d'espace avant le signe moins de `65-99%`, ni avant le `#` de la bordure. Chacun coûterait un caractère. Le `#` du fond est nécessaire : sans lui (87 caractères), la déclaration est ignorée et le canevas reste blanc.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, `65px -99%` a aussi besoin de son espace, et la même image prend 95 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 98 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment où j'écris), toutes les formes sont exactement à leur place. La seule différence est le bleu : `#2f5a76` dans la cible, `#2f5a77` dans le code, soit un niveau de bleu d'écart. Avec `#2F5A76` dans le code, aucun pixel ne diffère de la cible.

L'épaisseur des bordures dépend de la police par défaut, à cause de `ch`. Avec Arial sur tous les éléments, les bordures font 22px et 33px d'épaisseur, et 7 040 pixels changent.

html se termine à y = 330, la page peut donc défiler de 30px. Sur un écran à haute densité, les demi-pixels se voient : à une échelle deux fois plus grande, le cadre va de x = 119,5 à x = 280,5.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 52 064 pixels changent. Avec `px` en plus, l'image est la même avec un doctype. Le juge de CSS Battle donne 100 % au code officiel.

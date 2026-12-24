---
title: "html rétrécit, pas son disque : un carré entre deux disques en 82 caractères"
ref: 2025-05-08
permalink: /fr/2025/05/08/html-retrecit-pas-son-disque/
description: "Comment une seule règle sur html et body, avec un dégradé et une échelle, dessine les deux disques et le carré de la cible CSS Battle du 8 mai 2025."
target: /assets/targets/2025-05-08.png
target_url: https://cssbattle.dev/play/DkfnsM2SjWG44C6vCnvy
colors: ["#5a9f48", "#0a4756"]
player: gunnar
chars: 82
score: 783.08
match: 100
code: |
  <style>*{scale:.645;margin:3 28;background:radial-gradient(1q,#5A9F48 30vw,#0A4756
---

La cible du 8 mai 2025 montre un grand disque vert sur un fond bleu pétrole. Au centre, il y a un carré de la couleur du fond, et un disque vert plus petit dedans. Gunnar Bittersmann écrit une seule règle pour html et body : les mêmes marges, le même disque, la même échelle. L'échelle ne touche pas au grand disque, et elle réduit body deux fois.

Les **Couleurs pédagogiques** permettent de distinguer les deux disques, et la **Vue large** montre le fond de html qui se répète hors du canevas.

{% include animations/2025-05-08.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                      /* html et body */
  scale: .645;           /* compte une fois pour html, deux fois pour body */
  margin: 3 28;          /* html : 344 × 294px, body : 288 × 288px */
  background:
    radial-gradient(
      1q,                /* un cercle minuscule, un peu moins de 1px */
      #5A9F48 30vw,      /* vert jusqu'à 120px */
      #0A4756            /* puis bleu, avec un bord net */
```

## Comment ça marche

### 1. Une règle, deux boîtes

Le navigateur ajoute html, head et body autour de la balise `<style>`. head et style ne sont pas affichés. `*` vise tout, il reste donc à voir html, et body dedans.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge sans unité y est lue en pixels, et les deux boîtes remplissent la hauteur disponible. Avant l'échelle :

| | largeur | hauteur |
| --- | --- | --- |
| html | 400 − 2 × 28 = 344px | 300 − 2 × 3 = 294px |
| body | 344 − 2 × 28 = 288px | 294 − 2 × 3 = 288px |

Le canevas fait 100px de plus en largeur qu'en hauteur. Les marges des côtés prennent 4 × 28 = 112px, les autres 4 × 3 = 12px. La différence est aussi de 100px, body est donc un carré.

### 2. Un dégradé au bord net

`1q` est un quart de millimètre, soit 0,945px. Une seule longueur donne au dégradé la forme d'un cercle de ce rayon.

Le vert a une position : `30vw`, 30 % des 400px du canevas, donc 120px. Le bleu n'en a pas. Comme c'est la dernière couleur, il va à la fin du dégradé, à 0,945px. Mais une couleur ne peut pas arriver avant la précédente, le navigateur la repousse donc à 120px. Le vert et le bleu se rejoignent au même point : le bord est net, et le bleu continue jusqu'aux bords de la boîte.

Le résultat est un disque de 120px de rayon, au centre de la boîte.

### 3. Le grand disque ignore l'échelle

Le fond de html va à tout le canevas. Dans mon Chrome, `scale` réduit la boîte de html, de 344 × 294px à 221,9 × 189,6px, mais pas ce fond. Sans `scale`, aucun pixel ne change en dehors du carré.

Le fond garde la taille et la place de la boîte de html avant l'échelle. C'est un carreau de 344 × 294px qui se répète. Les disques du dessus et du dessous sont à 294px de là, ils s'arrêtent donc 24px avant le canevas. Ceux des côtés s'arrêtent aussi 24px avant.

### 4. body rétrécit deux fois

body a son propre `scale`, et il est dans html, qui est réduit aussi. Les deux se multiplient : 0,645 × 0,645 = 0,416025. Les deux boîtes sont centrées sur (200 ; 150), rien ne se décale donc.

Son fond n'est pas celui du canevas, il rétrécit donc avec la boîte :

- le carré passe de 288 à 119,8px ;
- le rayon du disque passe de 120 à 49,9px.

Les coins bleus de body couvrent le milieu du grand disque. C'est le carré.

Sur la cible, je mesure :

| | x | y | taille |
| --- | --- | --- | --- |
| grand disque | 80 à 320 | 30 à 270 | 240px |
| carré | 140 à 260 | 90 à 210 | 120px |
| petit disque | 150 à 250 | 100 à 200 | 100px |

Les deux disques donnent l'échelle : 100 / 240 fait environ 0,417, et 0,645 est proche de sa racine carrée. Le carré donne ensuite la taille de body : 120 / 0,417 fait environ 288px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `scale` dans la règle `*` fait tout le travail. Une échelle pour body seulement, avec `*{*{scale:.416}margin:3 28;` et le même fond, prend 84 caractères, et 284 pixels changent autour du carré et du petit disque.
- Sans `scale:.645;` (71 caractères), body couvre le grand disque avec un disque identique. Le carré et le petit disque disparaissent, et 6 564 pixels changent.
- La troisième décimale compte. Avec `.64` ou `.65` (81 caractères), le carré fait 118 ou 121,7px de large, et 1 176 ou 1 196 pixels changent.
- `margin` a besoin de ses deux valeurs. Avec `margin:3` (79 caractères), body fait 388px de large avant l'échelle, le carré devient un rectangle, et 5 280 pixels changent. Avec `margin:28` (80 caractères), html ne fait que 244px de haut : les disques du dessus et du dessous entrent dans le canevas, et 9 408 pixels changent.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 86 caractères.
- `1q` est la taille qui rend le bord net possible. Sans elle (79 caractères), le dégradé est une ellipse qui va jusqu'aux coins de la boîte, le vert passe lentement au bleu, et 87 548 pixels changent.
- Avec `circle` et un `0` après le bleu, le bord redevient net, mais la même image prend 88 caractères.
- `1q` prend un caractère de moins que `1px`, et `30vw` un de moins que `120px`. Chacune de ces deux valeurs donne la même image en 83 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 92 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 034 pixels diffèrent de la cible. 558 sont sur les bords des deux disques, à moins de 1px du cercle. Les 476 autres sont le contour du carré : il fait 119,8px de large au lieu de 120, ses pixels extérieurs sont donc très légèrement mélangés avec du vert. Avec `.6455`, le carré fait 120px de large à 0,01px près, et ces 476 pixels sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, body n'a pas de hauteur, et 33 320 pixels changent : le grand disque devient une bande verticale. Ajouter `px` aux marges ne suffit pas, le même nombre de pixels change. Le juge de CSS Battle donne 100 % au code officiel.

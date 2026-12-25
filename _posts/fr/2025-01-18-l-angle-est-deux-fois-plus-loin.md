---
title: "L'angle est deux fois plus loin : un 99 en 140 caractères"
ref: 2025-01-18
permalink: /fr/2025/01/18/l-angle-est-deux-fois-plus-loin/
description: "Comment un seul dégradé radial sur deux p, avec une police de 0 pour le second, dessine les disques et les queues de la cible CSS Battle du 18 janvier 2025."
target: /assets/targets/2025-01-18.png
target_url: https://cssbattle.dev/play/9MfUEJSgAzQBChpzEB7Z
colors: ["#328fc0", "#fff"]
player: jrojko
chars: 140
score: 705.33
match: 100
code: |
  <p><p><style>p{margin:60 72-120;padding:60;background:radial-gradient(at 7.5ch 7.5ch,#0000 1.1lh,#328FC0 0 70.6%,#fff 0)0/50%;+p{font:0/77q'
---

La cible du 18 janvier montre le nombre 99 en bleu sur un fond blanc. On peut aussi y voir deux guillemets fermants. Chaque 9 est un disque percé d'un petit trou rond, avec une queue courbe qui descend vers la gauche. Juraj Rojko donne le même dégradé à deux p. Dans le premier, il dessine les disques. Dans le second, la taille de police est 0 : le centre du dégradé part dans un angle de son carreau, l'angle opposé est deux fois plus loin, et le même pourcentage dessine les queues.

Activez **Couleurs pédagogiques** pour distinguer les deux p.

{% include animations/2025-01-18.html lang=page.lang %}

## Le code, aéré

```css
<p><p>                          /* deux boîtes, toutes les deux dans body */
<style>
p {
  margin: 60 72 -120;           /* le second p couvre la moitié du premier */
  padding: 60;                  /* 240 × 120px */
  background:
    radial-gradient(
      at 7.5ch 7.5ch,           /* centre : (60 ; 60), puis (0 ; 0) */
      #0000 1.1lh,              /* un trou : 19,8px, puis 80,03px */
      #328FC0 0 70.6%,          /* bleu jusqu'à 59,9px, puis 119,8px */
      #fff 0)                   /* blanc au-delà */
    0/50%;                      /* deux carreaux de 120px dans chaque p */
  + p {                         /* le second p seulement */
    font: 0/77q '               /* ch = 0, lh = 72,76px */
```

## Comment ça marche

### 1. Deux p, l'un sur l'autre

Le second `<p>` ferme le premier, les deux p se suivent donc dans body. La balise style se retrouve dans le second, et elle n'est pas affichée. Les deux p sont vides : leur taille vient seulement du padding.

- Largeur : body garde sa marge par défaut de 8px, et p ajoute 72px. Cela fait 80px de chaque côté, et il reste 400 − 160 = 240px.
- Hauteur : 60px de padding en haut et 60px en bas, soit 120px.

Entre les deux p, la marge basse de -120px fusionne avec la marge haute de 60px : 60 − 120 = -60px. Le second p remonte de 60px, sur la moitié basse du premier.

| | x | y |
| --- | --- | --- |
| premier p | 80 à 320 | 60 à 180 |
| second p | 80 à 320 | 120 à 240 |

### 2. Deux carreaux dans chaque p

Dans `0/50%`, le `50%` est la largeur d'un carreau : la moitié de 240px. La hauteur n'est pas donnée, le carreau est donc aussi haut que la boîte. Chaque p a deux carreaux de 120 × 120px, et le fond dessine la même chose dans les deux. Cela donne deux 9.

### 3. Un dégradé, deux dessins

Les trois mesures du dégradé ont trois unités différentes : `ch`, la largeur d'un 0, `lh`, la hauteur de ligne, et `%`. Aucune ne vaut la même chose dans les deux p. Dans mon Chrome, je mesure :

| | premier p | second p |
| --- | --- | --- |
| taille de police | 16px | 0 |
| hauteur de ligne | 18px | 72,76px |
| centre, `7.5ch 7.5ch` | (60 ; 60) | (0 ; 0) |
| trou, `1.1lh` | 19,8px | 80,03px |
| angle le plus éloigné | 84,85px | 169,71px |
| bleu jusqu'à `70.6%` | 59,9px | 119,8px |

Dans le premier p, le centre est au milieu du carreau. Le dégradé dessine un disque percé. Dans le second p, le centre est l'angle en haut à gauche du carreau. Il ne reste qu'un quart d'anneau, entre 80px et 120px : c'est la queue.

### 4. L'angle est deux fois plus loin

Le code ne donne pas de taille au dégradé. Par défaut, il va jusqu'à l'angle le plus éloigné du carreau, et les pourcentages se comptent jusque-là.

- Depuis le milieu, cet angle est 60px plus à droite et 60px plus bas : 60 × √2 = 84,85px.
- Depuis l'angle en haut à gauche, il est 120px plus à droite et 120px plus bas : 120 × √2 = 169,71px.

La police ne change donc jamais le `70.6%`. Elle déplace le centre, l'angle est alors deux fois plus loin, et le bleu va deux fois plus loin aussi.

Le choix de 70,6 % vient du même √2. Pour toucher les côtés de son carreau, le disque a besoin de 60 ÷ 84,85, soit 70,71 %. La queue a besoin de 120 ÷ 169,71, le même nombre.

### 5. Une police de 0, une hauteur de ligne qui reste

`font:0/77q'` met la taille de police à 0 et la hauteur de ligne à 77q. Un q est un quart de millimètre, et 77q font 72,76px. Cette longueur a sa propre unité, le 0 ne la change donc pas. Le `ch` disparaît, et le `lh` devient quatre fois plus grand.

Le `'` seul est le nom de la police. Il ouvre une chaîne vide, et la fin du code la ferme.

### 6. Des cercles qui se touchent

Le second p est peint par-dessus le premier. Pourtant, son blanc ne cache jamais une partie bleue du premier p. Avec `#0000` à la place de `#fff`, aucun pixel ne change. Prenons le 9 de gauche, sur la ligne y = 120 :

- le disque s'arrête à 140 + 59,9 = 199,9, et la queue à 80 + 119,8 = 199,8 ;
- le trou s'arrête à 140 + 19,8 = 159,8, et celui du second p à 80 + 80,03 = 160,03.

À chaque fois, le petit cercle est dans le grand, et ils se touchent à droite, à 0,3px près. Cela donne trois choses :

- le disque reste dans le grand cercle : le blanc au-delà n'a rien à couvrir ;
- la moitié basse du petit trou tombe dans la partie transparente du second p : elle reste blanche ;
- la queue part dans la même direction que le bord du disque : il n'y a pas d'angle à y = 120.

Les deux p ont 4 232 pixels bleus en commun, là où la queue passe sur le disque.

### 7. Face à la cible

Pour le 9 de gauche. Celui de droite est le même, 120px plus loin.

| | calculé | sur la cible |
| --- | --- | --- |
| disque, à gauche | x = 80,1 | x = 80 |
| disque, en haut | y = 60,1 | y = 60 |
| trou | x = 120,2 à 159,8 | x = 120 à 160 |
| bord droit à y = 120 | x = 199,9 | x = 200 |
| bout de la queue, à gauche | y = 200,03 à 239,8 | y = 200 à 240 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le dégradé est écrit une seule fois. Avec un autre dégradé pour le second p, en `vw`, `px` et `pc`, et plus de `font`, le code prend 181 caractères, et 160 pixels changent.
- `7.5ch 7.5ch` doit suivre la police. `60px 60px` est plus court (138 caractères), mais le centre reste au milieu du carreau dans le second p, et 8 340 pixels changent.
- Même chose pour `1.1lh`. Avec `20px` (139 caractères), le second p a un trou de 20px, et 4 228 pixels changent.
- `70.6%` ne peut pas être `60px` non plus. Avec `60px` (139 caractères), le bleu du second p finirait avant son trou : il n'y a pas de queue, et 12 500 pixels changent.
- La décimale est utile. Avec `70%` (138 caractères), 734 pixels changent. Avec `71%` (138 caractères), 374 pixels changent.
- La hauteur de ligne a besoin d'une unité. Avec `0/77` (139 caractères), elle vaut 77 fois une taille de police de 0. Le trou du second p se ferme, et 4 234 pixels changent.
- `77q` prend un caractère de moins que `73px`, avec lequel 22 pixels changent.
- `font` a besoin d'un nom de police. Sans le `'` (139 caractères), le navigateur ignore la déclaration, et 12 784 pixels changent. Avec `a` comme nom, il faut aussi un espace, et la même image prend 141 caractères.
- `font` règle la taille et la hauteur de ligne d'un coup. Avec `font-size` et `line-height`, la même image prend 156 caractères.
- Pas de mot pour la forme. Sans lui, le dégradé est une ellipse, mais le carreau est carré, et son centre est aussi loin des deux côtés : c'est un cercle. Avec `circle`, la même image prend 147 caractères.
- `0/50%` dessine deux 9 d'un coup. Avec `0/120px`, la même image prend 142 caractères. Sans taille ni position (135 caractères), chaque p n'a qu'un dessin, de 240px de large, et 13 194 pixels changent.
- Les deux `0` rendent les bords nets : une couleur ne peut pas commencer avant la fin de la précédente, alors le navigateur les remonte jusque-là. Sans celui du bleu (138 caractères), 28 262 pixels changent. Sans celui du blanc (138 caractères), 10 894 pixels changent.
- `#fff` prend un caractère de moins que `#0000`, pour la même image. La première couleur ne peut pas faire pareil : avec `#fff` à cet endroit (139 caractères), le second p cache une partie des disques, et 5 840 pixels changent.
- `72` compte sur les 8px de body. Avec `*{margin:0}` et `80`, la même image prend 151 caractères.
- Sans le -120 (136 caractères), le second p commence à y = 240, et 13 396 pixels changent.
- `72-120` n'a pas besoin d'espace. Avec un espace, la même image prend 141 caractères.
- La marge et le padding n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, et l'espace qu'il demande, la même image prend 149 caractères.
- `+p` est imbriqué dans la règle de p. Avec `}p+p{`, la même image prend 141 caractères.
- La règle du second p vient en dernier. Placée au début, il faut fermer sa chaîne, et la même image prend 141 caractères.
- Sans le second `<p>` (137 caractères), les queues disparaissent, et 8 256 pixels changent.
- Rien n'est fermé à la fin. Avec `'}}</style>` en plus, la même image prend 151 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 28 760 pixels diffèrent de la cible :

- 28 050 d'entre eux sont des pixels bleus, à un niveau près : `#328fc0` dans mon rendu, `#328fc1` dans la cible. Avec `#328FC1` dans le code (140 caractères aussi), ils sont tous identiques.
- Les 710 autres sont sur les cercles, à moins de 0,7px de la courbe. La cible y a des couleurs mélangées. Dans mon rendu, chaque pixel est tout bleu ou tout blanc.

Chrome 134, sorti en mars 2025, donne exactement la même image.

Il n'y a pas de texte, mais les disques dépendent de la police par défaut. Dans mon Chrome, c'est Times. Avec Arial sur html, `7.5ch` fait 66,7px, les disques ne sont plus centrés dans leurs carreaux, et 2 972 pixels changent.

La page fait 412px de haut, elle peut donc défiler. Mon rendu cache les barres de défilement. Dans une page de 385px de large, comme avec une barre de 15px, chaque p fait 225px de large, le second 9 commence à x = 192,5, et 5 168 pixels changent sur ces 385 colonnes.

La page ne doit pas avoir de doctype. Avec un doctype, la marge et le padding sans unité sont ignorés, les p font 0px de haut, et le canevas est blanc : 28 400 pixels changent. Avec un doctype et `px`, j'obtiens la même image. Le juge de CSS Battle donne 100 % au code officiel.

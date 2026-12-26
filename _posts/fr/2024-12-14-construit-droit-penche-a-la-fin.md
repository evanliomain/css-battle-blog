---
title: "Construit droit, penché à la fin : un losange entre quatre barres en 128 caractères"
ref: 2024-12-14
permalink: /fr/2024/12/14/construit-droit-penche-a-la-fin/
description: "Comment une image vide, avec une bordure, six ombres et un rayon, dessine le losange, les quatre barres et le fond de la cible CSS Battle du 14 décembre 2024."
target: /assets/targets/2024-12-14.png
target_url: https://cssbattle.dev/play/BjPIiZnkaqmUmxqmLCtb
colors: ["#2f5a76", "#f5bb60"]
player: selenit
chars: 128
score: 718.1
match: 100
code: |
  <img style=border:solid+53q;color:F5BB60;box-shadow:0+0+0+5vw#2F5A76,0+53q,0-53q,53q+0,-53q+0,0+0+0+5in#2F5A76;offset:ray(45deg>
---

La cible du 14 décembre montre un carré jaune-orangé posé sur la pointe, sur un fond bleu pétrole, avec une barre penchée le long de chacun de ses quatre côtés. Ilya Streltsyn dessine le tout avec une seule image sans source, et sans `<style>`. Le carré est sa bordure. Les barres, l'écart autour du carré et même le fond sont ses ombres. Tout est décrit droit : en bas, en haut, à droite, à gauche. À la fin, une seule déclaration, `offset:ray(45deg`, amène le dessin au centre et le penche.

Les **Couleurs pédagogiques** permettent de distinguer les deux ombres bleues, et la **Vue large** montre les barres qui commencent hors du canevas.

{% include animations/2024-12-14.html lang=page.lang %}

## Le code, aéré

```css
<img style=
  border:solid+53q;        /* 50px par côté : un carré de 100px */
  color:F5BB60;            /* jaune : la bordure et quatre ombres */
  box-shadow:
    0+0+0+5vw#2F5A76,      /* au-dessus : élargie de 20px par côté */
    0+53q,                 /* vers le bas, 50,08px */
    0-53q,                 /* vers le haut */
    53q+0,                 /* vers la droite */
    -53q+0,                /* vers la gauche */
    0+0+0+5in#2F5A76;      /* tout en dessous : élargie de 480px, le fond */
  offset:ray(45deg         /* au centre, et tournée de −45° */
>
```

Cette version sert seulement à la lecture. Dans le vrai code, la valeur de `style` n'a ni espace ni retour à la ligne.

## Comment ça marche

### 1. Un carré fait de bordure

L'image n'a ni `src` ni texte. Je mesure son contenu : 0 × 0px. Mais elle a quand même une bordure, et `53q`, c'est 53 quarts de millimètre, soit 50,08px. Chrome arrondit une bordure au pixel inférieur : 50px de chaque côté. Les quatre côtés se rejoignent au milieu, et forment un carré plein de 100 × 100px.

La valeur de `style` n'a pas de guillemets, un espace y mettrait donc fin. Le code utilise des signes `+` à la place : un signe commence un nouveau nombre, et `solid+53q` se lit `solid`, puis `+53q`.

La bordure n'a pas de couleur à elle, elle prend donc celle du texte, `F5BB60`. La page n'a pas de doctype : elle est en mode quirks, où `color` accepte une couleur sans son `#`, même dans un attribut `style`.

### 2. Quatre copies

Une ombre sans flou est une copie de sa boîte. Les quatre du milieu de la liste se déplacent de 53q : vers le bas, le haut, la droite et la gauche. Aucune couleur n'est écrite, elles sont donc jaunes aussi.

Une ombre n'est pas arrondie comme une bordure. Ces copies se déplacent de 50,08px, un peu plus que la moitié du carré. Elles en dépassent donc de 50,08px de chaque côté, et elles le touchent.

### 3. L'écart, peint en bleu

La cible a un écart entre le carré et les barres. C'est la première ombre qui le fait : elle ne bouge pas, et sa quatrième longueur, `5vw`, l'élargit. 5 % des 400px de la fenêtre font 20px de chaque côté.

La première ombre d'une liste est au-dessus des autres. Celle-ci couvre donc les 20 premiers pixels de chaque copie, et en laisse 30,08px : c'est l'épaisseur des barres. Elles gardent la longueur du carré, 100px.

### 4. Le fond, peint en bleu

Rien dans le code ne donne de fond à la page. Elle est blanche. La dernière ombre ne bouge pas non plus, et elle s'élargit de `5in`, soit 480px, de chaque côté : un carré de 1 060px, plus grand que le canevas. Dernière de la liste, elle est sous toutes les autres.

Avec une ombre rouge à sa place, je la vois tout autour de la figure, jusque dans les quatre coins du canevas. La page ne défile pas : les ombres ne comptent pas dans sa taille.

### 5. Un rayon pour trouver le centre

Sans `offset`, l'image est en (8 ; 8), après les marges de 8px de body. Son carré finit en (108 ; 108), et les barres du haut et de gauche sont hors du canevas.

`offset` pose une boîte sur un chemin. Ici, le chemin est un rayon, une ligne droite qui part du centre de la boîte autour de l'image. C'est body : en mode quirks, il remplit la hauteur de la fenêtre, moins ses marges. Il va de 8 à 392 en largeur, et de 8 à 292 en hauteur. Son centre est (200 ; 150), comme celui du canevas.

Le code ne donne pas de distance, l'image reste donc au départ du rayon, et c'est son propre centre qui s'y pose. Avec `offset-distance:50px` en plus, je vois toute la figure partir vers le haut et la droite, le long du rayon.

### 6. Le même rayon pour pencher

Par défaut, une boîte posée sur un chemin tourne pour le suivre. Son côté droit regarde dans le sens du chemin. L'angle d'un rayon se compte depuis le haut, `45deg` pointe donc vers le haut et la droite. L'image regardait à droite : elle tourne de 45 − 90 = −45°, dans le sens inverse des aiguilles d'une montre.

Les ombres tournent avec leur boîte. Voici où arrivent les quatre copies, avec une couleur différente sur chacune :

| dans le code | direction | sur le canevas |
| --- | --- | --- |
| `0+53q` | bas | en bas à droite |
| `0-53q` | haut | en haut à gauche |
| `53q+0` | droite | en haut à droite |
| `-53q+0` | gauche | en bas à gauche |

Le carré, les barres et l'écart sont tous construits avec des lignes horizontales et verticales. Le seul angle du code est celui-ci.

### 7. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| carré, d'une pointe à l'autre, x | 129 à 271 | 129 à 270 |
| carré, d'une pointe à l'autre, y | 79 à 221 | 79 à 220 |
| les quatre barres, x | 94 à 306 | 94 à 306 |
| les quatre barres, y | 44 à 256 | 43 à 256 |

Ce sont les premiers et derniers pixels à plus d'un niveau du bleu.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `offset:ray(45deg` fait deux choses en 16 caractères. Avec `margin:92+142;rotate:45deg` à la place, la même image prend 138 caractères.
- Avec `rotate:45deg` seul (124 caractères), la figure est penchée mais reste en haut à gauche, et 35 757 pixels changent. Avec `ray(0deg` (127 caractères), elle est centrée mais droite, et 15 592 pixels changent.
- `135deg` et `-45deg` donnent la même image, car la figure est la même après un quart de tour. Ils prennent 129 caractères. L'unité est nécessaire : avec `ray(45` (125 caractères), la déclaration est ignorée, et 36 671 pixels changent.
- La parenthèse de `ray(` n'est jamais fermée : la fin de l'attribut s'en charge. Avec elle, la même image prend 129 caractères.
- L'ordre des ombres bleues compte. Avec la première juste avant la dernière (128 caractères aussi), les barres touchent le carré, et 8 292 pixels changent. Avec la dernière placée en tête (128 caractères aussi), elle couvre les barres, et 12 688 pixels changent.
- Sans la dernière ombre (111 caractères), la page reste blanche, et 88 920 pixels changent. Avec `<body bgcolor=2F5A76>` à la place, le code prend 132 caractères, et 280 pixels changent, de 10 niveaux sur 255 au plus.
- `5in` va jusqu'aux coins du canevas. `2in` (128 caractères aussi) est juste trop court : les quatre coins sont blancs, et 143 pixels changent.
- Un contour bleu pourrait faire l'écart. Avec `outline:solid+5vw#2F5A76` à la place de la première ombre, le code prend 136 caractères, et 609 pixels changent, de 8 niveaux au plus.
- Le troisième `0` est le flou. Sans celui de la première ombre (126 caractères), `5vw` devient le flou, l'écart est perdu, et 11 957 pixels changent.
- `5vw` prend un caractère de moins que `20px`, pour la même image. `53q` aussi : avec `50px` sur la bordure, la même image prend 129 caractères. Avec `52q` à cet endroit, le carré fait 98px de large, et 3 348 pixels changent.
- `color` sert cinq fois. Avec `#F5BB60` sur la bordure et sur les quatre ombres à la place, la même image prend 150 caractères.
- `color` se passe de son `#`. Avec lui, la même image prend 129 caractères. Les ombres gardent le leur : avec `5vw+2F5A76` (128 caractères aussi), toute la liste est ignorée. Il ne reste que le carré, sur une page blanche, et 110 060 pixels changent.
- Pas de guillemets autour de `style`. Avec des guillemets, et des espaces à la place des signes `+`, la même image prend 130 caractères.
- Avec un espace dans `solid 53q` et sans guillemets (128 caractères aussi), `style` s'arrête à `border:solid`. Il reste un petit carré noir sur une page blanche.
- Un `+` peut commencer un nombre, pas un mot. Avec `53q+solid` (128 caractères aussi), la bordure est refusée, l'image n'a plus aucune taille, et il ne reste que du bleu : 22 912 pixels changent.
- Il n'y a pas de `<style>`. Avec tout dans une règle `img{`, et rien de fermé à la fin, la même image prend 132 caractères.
- Le dernier `>` est nécessaire. Sans lui (127 caractères), la balise n'est jamais finie, et la page reste blanche.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 853 pixels diffèrent de la cible.

- 1 749 sont à moins de 1px d'un bord du carré ou des barres. Tous ces bords sont penchés, Chrome y mélange donc du jaune et du bleu, et la cible n'a pas les mêmes mélanges. Le plus grand écart est de 143 niveaux sur 255.
- 104 sont sur le bord extérieur de la première ombre, par-dessus le fond. Ils sont à un niveau près, ce qui ne se voit pas.

La police par défaut ne change rien. Avec une police de 20px ou une police à chasse fixe de 40px sur html, j'obtiens la même image.

La page ne doit pas avoir de doctype. Avec un doctype, la couleur sans son `#` est ignorée, et le jaune devient noir. body n'est plus aussi haut que la fenêtre non plus, et son centre remonte : le carré est centré à y = 60, et 34 442 pixels changent. Ajouter le `#` ne suffit pas : le jaune revient, mais pas la position, et 27 542 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

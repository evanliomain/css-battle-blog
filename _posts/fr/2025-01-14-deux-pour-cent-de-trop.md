---
title: "Deux pour cent de trop : une couronne et sa barre en 117 caractères"
ref: 2025-01-14
permalink: /fr/2025/01/14/deux-pour-cent-de-trop/
description: "Comment une border-image sur html, avec toute son image dans chaque coin et des largeurs qui font 102 % en tout, dessine la couronne et la barre de la cible CSS Battle du 14 janvier 2025."
target: /assets/targets/2025-01-14.png
target_url: https://cssbattle.dev/play/7MVi0K5rQ4gaxlJQ8zhF
colors: ["#df8080", "#ebe77e"]
player: selenit
chars: 117
score: 731.15
match: 100
code: |
  <style>&{margin:70 140;background:#d77e;border-image:89%120 25/83%51%13%conic-gradient(from.91rad,#EBE77E 71%,#0000 0
---

La cible du 14 janvier montre une couronne jaune pâle sur un fond rose saumon, avec une barre du même jaune en dessous. La couronne a une pointe entière au milieu, et une demi-pointe à chaque bord. Ilya Streltsyn dessine une image avec une seule encoche, et une `border-image` en pose deux copies côte à côte. Leurs largeurs font 102 % en tout, un peu trop. Le navigateur réduit tout pour que ça rentre, et c'est ce qui donne leur hauteur à la couronne et à la barre.

Les **Couleurs pédagogiques** permettent de distinguer les deux copies.

{% include animations/2025-01-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  margin: 70 140;               /* 120 × 160px */
  background: #d77e;            /* un rouge à 93 %, pour tout le canevas */
  border-image:
    89% 120 25                  /* découpe : 142,4px, 120px, 25px */
    /83% 51% 13%                /* épaisseur : haut, côtés, bas */
    conic-gradient(
      from .91rad,              /* commence à 52,1° */
      #EBE77E 71%,              /* jaune sur 255,6° */
      #0000 0                   /* le reste : une encoche transparente */
```

## Comment ça marche

### 1. Une boîte, une couleur transparente

Il n'y a qu'une balise `<style>`. Le navigateur ajoute html, head et body. En dehors de toute autre règle, `&` vise html. body est là aussi, mais il est vide et aucun style ne le vise.

La page n'a pas de doctype, elle est donc en mode quirks. html y remplit la hauteur de la fenêtre, moins ses marges. Avec `margin:70 140`, html fait 400 − 2 × 140 = 120px de large et 300 − 2 × 70 = 160px de haut. Il va de x = 140 à 260, et de y = 70 à 230.

Son fond va à tout le canevas. `#d77e` a quatre chiffres, et le dernier est l'opacité : `e` vaut 14 sur 15, soit 93,3 %. Sur le canevas blanc, le rouge `#dd7777` s'éclaircit. Je mesure `#df8080`.

### 2. Une image avec une encoche

Un dégradé n'a pas de taille à lui, il prend donc celle de html, 120 × 160px. Son centre est à (60 ; 80).

`from.91rad` fait commencer le tour à 52,1°, dans le sens des aiguilles d'une montre à partir du haut. Le jaune dure 71 % du tour, soit 255,6°, donc jusqu'à 307,7°. Le `0` fait commencer `#0000` juste là. Il reste un secteur transparent de 104,4°, ouvert vers le haut, avec sa pointe au centre.

Ce secteur sort de l'image par ses bords gauche et droit, à environ 33,5px du haut. L'image a donc une encoche, avec une demi-pointe de chaque côté. Au-dessus des pointes, il n'y a rien.

### 3. Des découpes aussi larges que l'image

`89%120 25` dit où couper : à 142,4px du haut, à 120px de la droite, à 25px du bas. La gauche prend la même valeur que la droite, 120px.

L'image fait exactement 120px de large. La découpe de gauche la prend donc en entier, et celle de droite aussi. Chaque morceau de coin contient toute la largeur de l'image :

| | morceau de l'image | taille demandée sur html |
| --- | --- | --- |
| deux coins du haut | 120 × 142,4px | 61,2 × 132,8px |
| deux coins du bas | 120 × 25px | 61,2 × 20,8px |

Entre les coins, il ne reste rien pour les bords du haut et du bas : ils ne sont pas peints. Les découpes se croisent aussi en hauteur : 142,4 + 25 = 167,4px, plus que 160. Les côtés n'ont donc pas d'image non plus.

### 4. Deux copies font trois pointes

En haut, la même image est serrée deux fois, de 120px à la moitié de la largeur de html. Les deux copies se touchent à x = 200. Là, la demi-pointe droite de la première rejoint la demi-pointe gauche de la seconde : c'est la pointe entière du milieu. Les deux autres demi-pointes restent seules, à x = 140 et à x = 260.

Pour vérifier, j'ai peint en bleu la moitié gauche du jaune. L'image montre alors quatre bandes de 30px de large : bleu, jaune, bleu, jaune.

En bas, les 25 dernières lignes de l'image sont entièrement jaunes. Leurs deux copies font une barre unie.

### 5. 102 %, ça ne rentre pas

`51%` se compte sur la largeur de html : 61,2px. À gauche et à droite, cela fait 122,4px, soit 102 % de la boîte. Quand les épaisseurs ne rentrent pas, le navigateur les réduit toutes du même facteur, hauteurs comprises. Ici, c'est 100/102.

| | demandé | réduit | peint dans mon Chrome |
| --- | --- | --- | --- |
| côtés | 61,2px | 60px | 60px |
| haut | 132,8px | 130,2px | 130px |
| bas | 20,8px | 20,4px | 20px |

La couronne s'arrête donc à y = 70 + 130 = 200, et la barre commence à y = 230 − 20 = 210. Les 10px entre les deux sont ce qui reste.

Avec `50%`, rien n'est réduit. La couronne descend alors jusqu'à y = 202, et il ne reste que 8px au-dessus de la barre.

### 6. Où tombent les pointes

En hauteur, le morceau du haut passe de 142,4px à 130px. Le fond de l'encoche était à 80px du haut : il tombe à y = 70 + 80 × 130 / 142,4 = 143. Les pointes étaient à environ 33,5px du haut : elles tombent vers y = 100,5. Les 30 premiers pixels de html restent vides.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| couronne | 140 à 260 | 100 à 200 |
| fond des encoches | 170 et 230 | 142,6 |
| barre | 140 à 260 | 210 à 230 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `51%` évite une décimale. Avec des côtés de `50%`, `81.5%50%13%` donne la même image en 119 caractères. Avec `83%50%13%` (117 caractères aussi), 338 pixels changent.
- Avec des tailles en px en haut et sur les côtés, `130px 60px 13%`, la même image prend 122 caractères.
- Le `120` fait les deux copies. Avec `60` (116 caractères), chaque coin ne reçoit que la moitié de l'image. La couronne n'a plus qu'une large encoche, et 1 697 pixels changent.
- Le `25` garde l'écart vide. Avec `18`, `19`, `60` ou `80`, j'obtiens la même image. Avec `17`, il reste 0,6px d'image entre les deux découpes : les côtés sont peints, ils remplissent l'écart de jaune, et 1 200 pixels changent.
- Sans le `25` (114 caractères), la découpe du bas prend 89 % elle aussi. Elle contient l'encoche, la barre est donc entaillée en haut, et 660 pixels changent.
- html se passe de bordure. Sans les épaisseurs (108 caractères), l'image de bordure prend l'épaisseur de la bordure, 0, et tout le jaune disparaît.
- Le dégradé est à la fin, sa parenthèse reste donc ouverte. Avec le dégradé en premier, la même image prend 118 caractères.
- `from.91rad` se passe d'espace, car le nombre commence par un point. `from 52deg` est aussi long, et change 16 pixels.
- `71%` est précis. Avec `70%`, 160 pixels changent, et avec `72%`, 172.
- Sans le dernier `0` (115 caractères), le jaune s'efface peu à peu, et 6 186 pixels changent.
- `#d77e` prend deux caractères de moins que `#DF8080`, qui donne la même image en 119 caractères.
- `#0000` est la façon courte d'écrire `transparent`, qui donne la même image en 123 caractères.
- Pas d'espace après un `%` : ni dans `89%120`, ni dans `83%51%13%`, ni avant `conic-gradient`. Chacun ajouterait un caractère, pour la même image.
- `&` prend trois caractères de moins que `html`, pour la même image.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 121 caractères.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 127 caractères.

## Si vous l'essayez chez vous

La cible est une image JPEG, ses couleurs sont donc un peu décalées : son fond est surtout `#de807e`, et son jaune `#ebe67e`. Pour comparer, je donne à chaque pixel la plus proche des deux couleurs. Dans mon Chrome (version 159 au moment d'écrire), 70 pixels diffèrent alors de la cible. Ils sont tous sur les bords obliques de la couronne, à moins de 1px : ils sont jaunes sur la cible, et roses dans mon rendu. Les autres bords sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, html ne fait que 8px de haut, et 14 588 pixels changent. Ajouter `px` ne suffit pas : html fait toujours 8px de haut, et 12 612 pixels changent. Avec `height:160px` en plus, je retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

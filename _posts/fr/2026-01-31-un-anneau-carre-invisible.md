---
title: "Un anneau carré invisible : quatre disques fendus en 124 caractères"
ref: 2026-01-31
permalink: /fr/2026/01/31/un-anneau-carre-invisible/
description: "Comment une bordure pointillée sur html, un anneau carré sur body et une rotation commune aux deux dessinent la cible CSS Battle du 31 janvier 2026."
target: /assets/targets/2026-01-31.png
target_url: https://cssbattle.dev/play/MKqHNhQxCf3UBCh7upBb
colors: ["#555fd9", "#efbb74"]
player: h_blierzt
chars: 124
score: 722.68
match: 100
code: |
  <style>*{rotate:45deg;margin:-96;border:solid 24q#555FD9}&{scale:.9;margin:6%74;background:#555FD9;border:dotted 118q#EFBB74
---

La cible du 31 janvier montre quatre disques orange en croix, sur un fond bleu violet. Les disques du haut et du bas ont une fente horizontale, ceux de gauche et de droite une fente verticale. H_Bliertz les dessine avec html et body seulement. Les disques sont la bordure pointillée de html. Les fentes viennent de la bordure de body : un anneau carré de la couleur du fond, qui ne se voit que là où il croise les disques.

Avec les **Couleurs pédagogiques**, l'anneau est rose et facile à suivre. La **Vue large** montre les disques qui dépassent un peu du canevas avant de rétrécir.

{% include animations/2026-01-31.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  rotate: 45deg;                 /* body tourne deux fois : 90deg */
  margin: -96;                   /* pour body : 96px de plus par côté */
  border: solid 24q #555FD9      /* pour body : un anneau de 22px */
}
& {                              /* html */
  scale: .9;                     /* réduit html et body */
  margin: 6% 74;                 /* un carré de 252px */
  background: #555FD9;           /* tout le canevas */
  border: dotted 118q #EFBB74    /* quatre points de 111px */
```

## Comment ça marche

### 1. Deux règles, deux boîtes

Il n'y a aucun élément dans le code à part `<style>`, qui va dans head et n'est pas affiché. Il ne reste que html et body.

`*` vise les deux. `&`, au premier niveau, désigne html. Les deux sélecteurs ont un poids nul, donc pour html la dernière règle gagne : ses `margin` et `border` remplacent ceux de `*`. html garde seulement `rotate:45deg` de la première règle. body en prend tout : la rotation, la marge négative et la bordure pleine.

### 2. html est un carré

Une marge en pourcentage se calcule sur la largeur de la page, même en haut : 6 % de 400 font 24px. Les côtés reçoivent 74px.

- Largeur : 400 - 2 × 74 = 252px.
- Hauteur : la page n'a pas de doctype, html remplit donc la hauteur du canevas : 300 - 2 × 24 = 252px.

html est un carré de 252px, et son centre est celui du canevas, (200 ; 150).

### 3. Quatre points, un par coin

`118q` font 111,5px, et le navigateur arrondit une bordure au nombre entier de pixels inférieur : 111. Dans une bordure pointillée, chaque point est un disque aussi large que la bordure, et il y en a un dans chaque coin. Sur chaque côté, il reste 252 - 2 × 111 = 30px entre deux points. Aucun autre point ne tient, et les disques ne se touchent pas.

### 4. Un anneau plus grand que son parent

À l'intérieur de ses bordures, html n'a plus qu'un carré de 30 × 30px. body s'y place, et sans doctype il en remplit aussi la hauteur. La marge de -96 pousse chacun de ses côtés de 96px vers l'extérieur : 30 + 2 × 96 = 222px. body est un carré de 222px, avec le même centre que html.

`24q` font 22,7px, arrondis à 22. La bordure dessine un anneau carré, peint par-dessus les points de html. body n'a pas de fond, les points restent donc visibles à l'intérieur de l'anneau.

### 5. Une rotation, comptée deux fois

html tourne de 45deg autour de son centre. Les quatre points passent des coins d'un carré aux bouts d'une croix : celui en haut à gauche va en haut, celui en haut à droite va à droite, celui en bas à droite va en bas, celui en bas à gauche va à gauche.

body est dans html, il tourne donc avec lui. Puis il tourne de ses propres 45deg, autour du même centre. Cela fait 90deg en tout : ses côtés sont de nouveau horizontaux et verticaux.

### 6. Pourquoi les fentes sont au milieu

Deux distances depuis le centre doivent correspondre :

- le centre d'un point est à (252 - 111) / 2 = 70,5px du centre de html, dans les deux directions. Sur la diagonale, cela fait 70,5 × √2 = 99,7px ;
- le milieu d'un côté de l'anneau est à (222 - 22) / 2 = 100px.

Chaque côté de l'anneau passe donc au milieu d'un disque. Les côtés du haut et du bas sont horizontaux : ils ouvrent une fente horizontale dans les disques du haut et du bas. Les côtés gauche et droit sont verticaux : ils ouvrent une fente verticale dans les deux autres. Partout ailleurs, l'anneau est bleu sur bleu, et on ne le voit pas.

### 7. Le tout à 0,9

`scale:.9` sur html réduit html et body autour du même centre. Les disques passent de 111 à 99,9px, l'épaisseur de l'anneau de 22 à 19,8px, et la distance entre le centre des disques et celui du canevas de 99,7 à 89,7px.

Dans la cible, les disques font 100px de large, centrés sur (200 ; 60), (290 ; 150), (200 ; 240) et (110 ; 150), et les fentes font 20px d'épaisseur.

Le fond de html couvre tout le canevas, et dans mon Chrome il ne tourne pas et ne rétrécit pas. Pour vérifier, j'ai mis des rayures à sa place : elles restent horizontales, avec la même épaisseur.

## Notes de golf

Ci-dessous, un pixel compte comme changé quand un de ses canaux bouge de plus de 8, par rapport à mon rendu du code officiel. « La même image » veut dire qu'aucun pixel ne change.

- Un seul `rotate` est écrit pour deux boîtes. Avec la règle `*` imbriquée dans la règle `&`, html ne le reçoit plus, et il faut l'écrire deux fois : la même image prend 137 caractères.
- Avec `rotate:45deg` dans la règle `&` seulement, la longueur est la même, mais body ne tourne que de 45deg. L'anneau traverse les disques en biais, et 11 602 pixels changent.
- L'ordre des deux règles compte. Avec la règle `&` en premier, la longueur est la même, mais `*` gagne aussi sur html. La bordure pointillée disparaît, et 24 690 pixels changent.
- `&` fait 3 caractères de moins que `html`, qui donne la même image.
- `6%74` utilise un pourcentage parce que le `%` se passe d'espace après lui. `24 74` donne la même image avec 125 caractères.
- `118q` fait un caractère de moins que `111px`, et `24q` un caractère de moins que `22px`. Les deux donnent la même image. Avec `117q`, les points font 110px de large, et 2 417 pixels changent. Avec `23q`, l'anneau fait 21px d'épaisseur, et 400 pixels changent.
- `scale:.9` coûte 9 caractères avec son point-virgule. Sans lui, les disques font 111px de large et sortent du canevas, et 17 227 pixels changent.
- Un `#` se passe d'espace devant lui. Avec un espace devant les deux couleurs des bordures, la même image prend 126 caractères.
- Sans doctype, les marges se passent d'unité. Avec `-96px` et `74px`, la même image prend 128 caractères.
- Rien n'est fermé à la fin. Avec `}</style>`, la même image prend 133 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les couleurs sont les mêmes que dans la cible, mais 1 724 pixels en diffèrent de plus de 8 sur un canal. Ils sont tous sur les bords des disques et des fentes. Dans mon rendu, les fentes font 19,8px d'épaisseur au lieu de 20.

Avec un doctype, mon Chrome ignore les marges sans unité. Même en ajoutant `px`, body ne remplit plus la hauteur, l'anneau est aplati, et 25 419 pixels changent.

La page est un peu plus haute que le canevas. Si votre navigateur affiche une barre de défilement qui prend de la largeur, html n'est plus un carré : avec une barre de 15px, il fait 237px de large et 254px de haut, et le disque de gauche se retrouve 11px plus bas que celui de droite. Le juge de CSS Battle donne 100 % au code officiel.

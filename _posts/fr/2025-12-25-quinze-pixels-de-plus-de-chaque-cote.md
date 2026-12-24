---
title: "Quinze pixels de plus de chaque côté : un sapin de Noël en pixels en 130 caractères"
ref: 2025-12-25
permalink: /fr/2025/12/25/quinze-pixels-de-plus-de-chaque-cote/
description: "Comment cinq boîtes imbriquées, une bordure du haut et une marge négative deviennent le sapin de Noël en pixels de la cible CSS Battle du 25 décembre 2025."
target: /assets/targets/2025-12-25.png
target_url: https://cssbattle.dev/play/MjOjFgW5rP2qbY8aQxbm
colors: ["#10092d", "#106b38", "#ffca00", "#1bbc63"]
player: selenit
chars: 130
score: 715.87
match: 100
code: |
  <dl><dt><dl><style>*{border-top:solid 5vw;color:FFCA00;background:#10092D;margin:60 190;*{margin:20-15;color:1BBC63;dl{color:#1D47
---

La cible du 25 décembre montre un sapin de Noël en pixels sur un fond violet très sombre : un petit carré jaune au sommet, puis quatre barres vertes de plus en plus larges, claires et foncées en alternance. Ilya Streltsyn imbrique cinq boîtes et leur donne à toutes la même bordure du haut. Une marge négative fait dépasser chaque boîte de 15px de chaque côté de son parent, et le sapin s'élargit tout seul.

Les **Couleurs pédagogiques** montrent les boîtes derrière les barres.

{% include animations/2025-12-25.html lang=page.lang %}

## Le code, aéré

```css
<dl><dt><dl>                    /* trois boîtes imbriquées */
<style>
* {                             /* html, et toutes les autres boîtes */
  border-top: solid 5vw;        /* une barre de 20px */
  color: FFCA00;                /* l'étoile */
  background: #10092D;
  margin: 60 190;               /* html fait 20px de large */
  * {                           /* toutes les boîtes dans html */
    margin: 20 -15;             /* 30px de plus que le parent */
    color: 1BBC63;              /* vert clair : body et dt */
    dl {
      color: #1D47;             /* vert foncé : les deux dl */
```

## Comment ça marche

### 1. Cinq boîtes imbriquées

Aucune balise n'est fermée, chacune se retrouve donc dans la précédente :

- html
  - body
    - dl
      - dt
        - dl

Le `<style>` se retrouve dans le second dl, mais il n'est pas affiché.

### 2. Une bordure pour toutes

`*` vise les cinq boîtes. Chacune reçoit une bordure du haut de `5vw` : 5 % des 400px de la fenêtre, soit 20px. Aucune couleur n'est écrite dans la bordure, elle prend donc celle du texte.

Cela donne cinq barres, une par boîte. Il reste à suivre où va chaque boîte, et quelle couleur de texte elle a.

### 3. L'étoile

html a `margin:60 190`. Les 190px à gauche et à droite lui laissent 400 − 380 = 20px de large. Sa bordure fait aussi 20px d'épaisseur : c'est le carré jaune, à 60px du haut.

### 4. De plus en plus large

Le `*` imbriqué vise tout ce qui est dans html, et remplace la marge par `20 -15`.

- **Sur les côtés**, -15px fait dépasser chaque boîte de 15px à gauche et à droite de son parent. Elle fait 30px de plus que lui, et reste centrée.
- **En haut**, 20px séparent la boîte de la bordure de son parent. Cette bordure fait 20px d'épaisseur : chaque barre est donc 20 + 20 = 40px plus bas que celle du dessus.

| boîte | bord gauche | haut de la barre | largeur |
| --- | --- | --- | --- |
| html | 190 | 60 | 20px |
| body | 175 | 100 | 50px |
| premier dl | 160 | 140 | 80px |
| dt | 145 | 180 | 110px |
| second dl | 130 | 220 | 140px |

Par défaut, un dl a ses propres marges. La règle les remplace, et toutes les boîtes sont donc espacées de la même façon.

### 5. Deux verts

Le `*` imbriqué passe aussi le texte en vert clair, `1BBC63`. Ensuite, `dl{color:#1D47` change les deux dl. Les boîtes sont body, dl, dt, dl : les deux verts alternent.

`#1D47` est le raccourci de `#11DD4477`. Les six premiers chiffres sont un vert vif. Les deux derniers sont l'opacité : 119 sur 255, soit 46,7 %. Un fond passe aussi sous la bordure de sa boîte, on voit donc ce vert par-dessus `#10092D`. Le résultat est un vert foncé, `#106b38`.

### 6. Le fond

Le fond de html couvre tout le canevas. Les quatre autres boîtes ont le même fond, elles ne se voient donc pas : seules leurs bordures apparaissent.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- `#1D47` prend un caractère de moins que le vert foncé qu'il donne. Avec `106B38`, la même image prend 131 caractères.
- Ce `#` ne peut pas partir. Le mode quirks lit `1D47` comme `#001D47` : les barres des deux dl deviennent bleu foncé, et 4 400 pixels changent.
- `FFCA00` et `1BBC63` n'ont pas de `#` : le mode quirks les accepte dans `color`. Avec le `#` sur l'un des deux, la même image prend 131 caractères.
- Dans `background`, le `#` est nécessaire. Sans lui, le canevas est blanc, et 116 400 pixels changent.
- La bordure prend la couleur du texte. Avec `solid 5vw#FFCA00` sur la première bordure et `border-color` pour les deux verts (`#1BBC63` et `#1D47`), la même image prend 139 caractères.
- Les règles sont imbriquées. Écrites l'une après l'autre, `*{…}* *{…}dl{…`, elles donnent la même image en 132 caractères.
- `<dl>` est une balise de deux lettres, sans padding. Avec `div` aux trois endroits, la même image prend 133 caractères. `ul` est aussi court, mais il a un padding de 40px à gauche : le bout gauche des deux dernières barres se décale de 40px vers la droite, et 1 600 pixels changent.
- Sans `<dt>` (126 caractères), il n'y a que trois barres vertes, une claire et deux foncées, et 5 000 pixels changent.
- `20-15` se passe d'espace : le signe moins suffit à commencer un nouveau nombre. Avec l'espace, la même image prend 131 caractères.
- Les marges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `60px 190px`, la même image prend 134 caractères. Avec `20px -15px`, elle en prend 135.
- `5vw` prend un caractère de moins que `20px`.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 141 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), les bords des barres tombent sur les mêmes pixels que dans la cible. Mais 119 744 pixels diffèrent de mon rendu. Le fichier de la cible que j'ai est un JPEG : 115 303 de ces pixels sont à un seul niveau près, et le plus grand écart est de 39 niveaux sur 255. Si je remplace chaque pixel de la cible par la plus proche des quatre couleurs, plus aucun pixel ne diffère.

La page fait 320px de haut, elle peut donc défiler. Mon rendu cache la barre de défilement. Avec une barre de 15px, la fenêtre ne fait plus que 385px de large, et html ne fait plus que 5px. Chaque barre perd 15px à droite, et 6 000 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et les deux premières couleurs de texte sont ignorées, et 45 400 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

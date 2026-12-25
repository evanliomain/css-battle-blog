---
title: "340px de haut, pour un espace au milieu : une bande coupée et un carré en 82 caractères"
ref: 2025-02-22
permalink: /fr/2025/02/22/340px-de-haut-pour-un-espace-au-milieu/
description: "Comment une seule boîte à la bordure en tirets, un peu plus haute que le canevas, dessine la bande, le carré et les deux barres fines de la cible CSS Battle du 22 février 2025."
target: /assets/targets/2025-02-22.png
target_url: https://cssbattle.dev/play/boukDJKlt2P3avLPRx5H
colors: ["#96551a", "#ea9a52"]
player: eguiluz
chars: 82
score: 783.08
match: 100
code: |
  <style>&{margin:-5%130;border:dashed#EA9A52;background:#96551A;border-width:135 35
---

La cible du 22 février montre une large bande orange clair sur un fond marron, du bord du haut au bord du bas. Un carré marron est posé en son centre. De chaque côté, une fine barre marron relie le carré au fond. David Eguiluz dessine le tout avec une seule boîte, html, et sa bordure en tirets. Le carré est l'intérieur de la boîte. Les deux barres sont des espaces entre deux tirets.

Les **Couleurs pédagogiques** distinguent les bordures des côtés de celles du haut et du bas, et montrent les espaces qui finissent cachés. La **Vue large** montre les 20px qui dépassent du canevas.

{% include animations/2025-02-22.html lang=page.lang %}

## Le code, aéré

```css
<style>
& {                             /* html */
  margin: -5% 130;              /* -20px et 130px */
  border: dashed#EA9A52;
  background: #96551A;          /* va à tout le canevas */
  border-width: 135 35          /* haut et bas, puis les côtés */
```

## Comment ça marche

### 1. Une boîte plus haute que le canevas

Le code n'a qu'une balise `<style>`, avec une seule règle. En dehors de toute autre règle, `&` vise html. Le navigateur ajoute aussi un body, mais il est vide et transparent.

- Sur les côtés, les marges de 130px laissent 400 − 2 × 130 = 140px.
- En haut et en bas, `-5%` se compte sur la largeur : 5 % de 400px font 20px. La page n'a pas de doctype, elle est donc en mode quirks, où html remplit la hauteur de la fenêtre, moins ses marges. Ici elles sont négatives, html est donc plus haut : 300 + 2 × 20 = 340px.

html va de x = 130 à x = 270, et de y = -20 à y = 320.

### 2. Le carré est ce que les bordures laissent

`border-width:135 35` donne 135px aux bordures du haut et du bas, et 35px à celles des côtés. À l'intérieur, il reste 140 − 2 × 35 = 70px de large, et 340 − 2 × 135 = 70px de haut. C'est le carré, de x = 165 à x = 235 et de y = 115 à y = 185.

Le fond de html va à tout le canevas. Le carré, les espaces dans la bordure et les deux côtés de l'image sont donc du même marron.

### 3. Quatre tirets et trois espaces de chaque côté

CSS ne dit pas quelle est la longueur d'un tiret : c'est le navigateur qui décide. Dans mon Chrome, un tiret est deux fois plus long que la bordure n'est épaisse. Pour une bordure de côté de 35px, cela fait 70px.

Chaque côté fait 340px de long. Mon Chrome y met quatre tirets, dont un à chaque bout, et partage le reste entre les trois espaces : (340 − 4 × 70) / 3 = 20px.

| | de | à |
| --- | --- | --- |
| tiret | y = -20 | y = 50 |
| espace | y = 50 | y = 70 |
| tiret | y = 70 | y = 140 |
| **espace** | **y = 140** | **y = 160** |
| tiret | y = 160 | y = 230 |
| espace | y = 230 | y = 250 |
| tiret | y = 250 | y = 320 |

L'espace du milieu fait 20px de haut, et il est centré. Il ouvre la bordure du côté sur toute son épaisseur : c'est la barre fine.

### 4. Le haut et le bas cachent les deux autres espaces

Les bordures du haut et du bas sont en tirets elles aussi. Mais pour une épaisseur de 135px, un tiret fait 270px de long, et ces bordures ne font que 140px de long. Il n'y a pas la place pour un espace, elles sont donc pleines. J'ai essayé des boîtes plus larges : à 540px, deux fois 270px, la bordure est encore pleine. À 542px, un espace s'ouvre en son milieu.

Les quatre bordures ont le même style et la même couleur, et aucune coupe ne se voit dans les coins. La bordure du haut remplit toute sa bande, coins compris, de y = -20 à y = 115. Celle du bas fait pareil de y = 185 à y = 320. Les espaces qui commencent à y = 50 et y = 230 sont dessous. Il ne reste que celui du milieu.

Quand les bordures sont différentes, cela ne marche plus. Avec quatre couleurs différentes, mon Chrome coupe chaque coin selon une diagonale, et les bordures des côtés en gardent leur part. Les deux autres espaces y apparaissent alors.

### 5. Pourquoi 340px

Sans marge en haut et en bas, html fait 300px de haut. Mon Chrome met alors trois tirets de chaque côté, et non quatre. Cela fait deux espaces de 45px, de y = 70 à y = 115 et de y = 185 à y = 230, et un tiret au milieu. Les bordures du haut et du bas cachent ces deux espaces, et il n'y a plus de barre.

J'ai essayé d'autres hauteurs. Le quatrième tiret arrive à 322px : à 321px, il n'y en a encore que trois. L'espace du milieu grandit ensuite avec la boîte :

| hauteur | espaces de chaque côté |
| --- | --- |
| 300px | 2, de 45px |
| 320px | 2, de 55px |
| 340px | 3, de 20px |
| 360px | 3, d'environ 27px |
| 420px | 3, d'environ 47px |

Dans tous ces cas, le nombre de tirets est celui qui donne les espaces les plus proches de l'épaisseur de la bordure, 35px. À 340px, trois tirets laisseraient des espaces de 65px, et quatre laissent 20px.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| bande, en x | 130 à 270 | 130 à 270 |
| carré, en x | 165 à 235 | 165 à 235 |
| carré, en y | 115 à 185 | 115 à 185 |
| barres, en y | 140 à 160 | 140 à 160 |

Tous ces bords tombent sur des pixels entiers, ceux des espaces aussi : mon rendu n'a aucun pixel d'une couleur intermédiaire.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le mot `dashed` dessine les deux barres. Avec `solid` (81 caractères), elles disparaissent, et 1 400 pixels changent : 35 × 20px de chaque côté.
- La marge négative fait deux choses : elle ouvre l'espace du milieu, et elle donne ses 70px de haut au carré. Avec `margin:0 130` (81 caractères), le carré ne fait que 30px de haut, les barres disparaissent, et 4 200 pixels changent.
- `-5%130` se passe d'espace : le `%` termine le premier nombre. Avec `-20 130`, la même image prend 83 caractères.
- Un pour cent de moins ou de plus, `-4%` ou `-6%` (82 caractères aussi), et 980 pixels changent.
- `border` vient avant `border-width`, car la forme courte redonne aussi à l'épaisseur sa valeur de départ. Avec `border-width` en premier (82 caractères aussi), la bordure revient à 3px, et 34 812 pixels changent.
- `border-width` prend les deux épaisseurs d'un coup. Avec deux bordures, `border-block:135px dashed#EA9A52` et `border-inline:35px dashed#EA9A52`, la même image prend 107 caractères.
- Il faut les deux épaisseurs. Avec `border-width:35` (78 caractères), l'intérieur fait 270px de haut, les bordures du haut et du bas ne cachent plus les autres espaces, et 16 800 pixels changent.
- Le 130, le 135 et le 35 n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 88 caractères.
- `&` prend trois caractères de moins que `html` : avec `html{`, la même image prend 85 caractères. `*{` est aussi court que `&{`, mais il donne aussi les bordures à body, et 27 300 pixels changent.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 83 caractères.
- Rien n'est fermé à la fin. Avec `}</style>` en plus, la même image prend 91 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), chaque bord est là où la cible le place. Les couleurs de l'image cible varient un peu, surtout près des bords, d'au plus 22 niveaux sur 255.

La page ne doit pas avoir de doctype. Avec un doctype, les marges et les épaisseurs sans unité sont ignorées, et 36 492 pixels changent. Ajouter `px` ne suffit pas : html ne remplit plus la hauteur, et 11 620 pixels changent. Avec `height:70px` en plus, l'image est de nouveau la même. Le juge de CSS Battle donne 100 % au code officiel.

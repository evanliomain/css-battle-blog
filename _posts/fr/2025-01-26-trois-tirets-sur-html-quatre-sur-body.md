---
title: "Trois tirets sur html, quatre sur body : une croix et quatre barres en 92 caractères"
ref: 2025-01-26
permalink: /fr/2025/01/26/trois-tirets-sur-html-quatre-sur-body/
description: "Comment une seule bordure en tirets, trois sur html et quatre sur body, laisse voir les barres blanches de la cible CSS Battle du 26 janvier 2025."
target: /assets/targets/2025-01-26.png
target_url: https://cssbattle.dev/play/u53Je0gh7cGq3McTVVLM
colors: ["#ac342e", "#ffffff"]
player: pindaros
chars: 92
score: 766.44
match: 100
code: |
  <style>*{border:35vw dashed#AC342E;margin:-85%-20;scale:1 43%;*{margin:-298-91;scale:.47 1.2
---

La cible du 26 janvier est rouge brique, avec des barres blanches de 30px d'épaisseur. Deux d'entre elles font une croix au centre : une verticale, d'un bord à l'autre, et une horizontale, plus courte. Deux autres barres sont collées à chaque bord latéral. Pindaros ne peint que le rouge, avec une seule bordure en tirets sur html et sur body. Les côtés de html ont trois tirets, il y a donc un tiret au milieu. Ceux de body en ont quatre, il y a donc un vide au milieu. Le blanc est ce que les tirets laissent.

Les **Couleurs pédagogiques** permettent de distinguer html et body, et la **Vue large** montre jusqu'où ils dépassent du canevas.

{% include animations/2025-01-26.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                               /* html, et body à l'intérieur */
  border: 35vw dashed#AC342E;     /* 140px */
  margin: -85% -20;               /* html : 440 × 980px */
  scale: 1 43%;                   /* html : même largeur, moins de hauteur */
  * {                             /* body */
    margin: -298 -91;             /* 342 × 1296px */
    scale: .47 1.2                /* en plus du scale de html */
```

## Comment ça marche

### 1. Deux boîtes et aucun fond

Le code n'a qu'une balise `<style>`. Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes : html, et body à l'intérieur.

Le premier `*` vise les deux, et leur donne la même bordure. `35vw` fait 35 % des 400px du canevas : 140px. Le `*` imbriqué vise ce qui est dans un autre élément. Des deux boîtes, c'est seulement body. Sa marge et son `scale` remplacent ceux de la première règle.

Il n'y a de fond nulle part. Le blanc est celui de la page vide.

### 2. Deux boîtes très hautes

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html et body remplissent la hauteur, moins leurs marges. Ici, toutes les marges sont négatives, les deux boîtes s'agrandissent donc.

- **html** : les pourcentages d'une marge se comptent sur la largeur, même en haut et en bas. `-85%` de 400px font -340px. Cela donne 400 + 2 × 20 = 440px sur 300 + 2 × 340 = 980px.
- **body** : entre les bordures de html, il reste 160 × 700px. Cela donne 160 + 2 × 91 = 342px sur 700 + 2 × 298 = 1296px.

### 3. Un nombre impair, un nombre pair

CSS ne dit pas quelle est la longueur d'un tiret : c'est le navigateur qui décide. Dans mon Chrome, sur ces deux boîtes, un tiret fait 280px de long, deux fois l'épaisseur de la bordure. Chaque côté commence et finit par un tiret, et les vides se partagent le reste :

| | longueur du côté | tirets | vides | au milieu |
| --- | --- | --- | --- | --- |
| html | 980px | 3 | 2 × 70px | un tiret |
| body | 1296px | 4 | 3 × 58,7px | un vide |

C'est ce qui distingue les deux boîtes. Avec trois tirets, html a deux vides, un au-dessus du centre et un en dessous. Avec quatre, body a un vide pile au centre.

Les bordures du haut et du bas font 440px et 342px de long. Deux tirets n'y tiennent pas, et Chrome les peint pleines.

### 4. html est aplati

`scale:1 43%` garde la largeur de html et multiplie sa hauteur par 0,43. Il agit depuis le centre de la boîte, en (200 ; 150), qui est aussi le centre du canevas.

- Les vides font maintenant 70 × 0,43 = 30,1px de haut. Ce sont les barres des côtés.
- Les bordures gauche et droite gardent leurs 140px de large. html commence 20px avant le canevas, il en reste donc 120px de chaque côté : la longueur des barres.
- L'intérieur de html fait maintenant 160 × 301px. Les bordures du haut et du bas se retrouvent un demi-pixel en dehors du canevas.

Au milieu, il reste une colonne blanche de 160px. C'est à body de la remplir.

### 5. body bouche le trou

body est dans html, les deux `scale` se multiplient donc : 0,47 en largeur, et 0,43 × 1,2 = 0,516 en hauteur. body a le même centre.

| | avant | après |
| --- | --- | --- |
| largeur de body | 342 | 160,74 |
| hauteur de body | 1296 | 668,74 |
| bordures des côtés | 140 | 65,8 |
| espace entre les deux | 62 | 29,14 |
| vides | 58,67 | 30,27 |

Avec 160,74px, body couvre la colonne blanche, et ne déborde que de 0,37px sur les bordures de html, de chaque côté.

Il y reste deux barres blanches. Le vide du centre, sur les deux côtés, fait la barre horizontale. L'espace entre les bordures fait la barre verticale. Les deux autres vides de body s'arrêtent à y = -9,6 et commencent à y = 309,6 : ils sont hors du canevas.

### 6. Face à la cible

| | rendu | cible |
| --- | --- | --- |
| barres des côtés, en x | 0 à 119,63 ; 280,37 à 400 | 0 à 120 ; 280 à 400 |
| barres des côtés, en y | 59,7 à 89,8 ; 210,2 à 240,3 | 60 à 90 ; 210 à 240 |
| barre horizontale, en x | 120 à 280 | 120 à 280 |
| barre horizontale, en y | 134,87 à 165,13 | 135 à 165 |
| barre verticale, en x | 185,43 à 214,57 | 185 à 215 |

Les nombres du rendu sont calculés à partir des boîtes et des tirets, que j'ai mesurés sans les `scale`. Chaque bord est à moins d'un demi-pixel de la cible.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- La bordure est écrite une fois, pour deux boîtes. Les deux `scale` la rendent différente : 140px de large sur les côtés de html, et 65,8px sur ceux de body.
- Avec `solid` (91 caractères), il n'y a plus de vides. Il ne reste que la barre verticale, et 19 848 pixels changent.
- Le 298 donne à body son quatrième tiret. Avec `margin:-293-91` (92 caractères aussi), body fait 1286px de haut, et Chrome ne met que trois tirets sur ses côtés. C'est un tiret qui tombe au centre, la barre horizontale disparaît, et 24 896 pixels changent.
- Le 91 fait la barre verticale. Avec `margin:-298-60` (92 caractères aussi), body fait 280px de large et ses deux bordures se touchent. La barre verticale disparaît, deux fentes s'ouvrent de part et d'autre de body, et 18 055 pixels changent.
- Sans le `scale` de html (80 caractères), les vides de html font 70px de haut et sont presque hors du canevas. 25 232 pixels changent.
- Sans le `scale` de body (78 caractères), body reçoit lui aussi `1 43%`, en plus de celui de html. Il est bien trop large et trop plat, et 28 560 pixels changent.
- `35vw` prend un caractère de moins que `140px`, qui donne la même image en 93 caractères. L'unité est nécessaire : le mode quirks accepte une marge sans unité, mais pas cette bordure. Avec `border:140 dashed#AC342E` (91 caractères), il n'y a plus de bordure du tout, et le canevas est blanc.
- `*{` pour body prend trois caractères de moins que `body{`, qui donne la même image en 95 caractères. Avec `}* *{` après la première règle, la même image prend 94 caractères.
- `scale` est une propriété à part entière. Avec `transform:scaleY(.43)` et `transform:scale(.47,1.2`, la même image prend 112 caractères.
- `-85%-20` et `-298-91` n'ont pas besoin d'espace : le signe moins commence un nouveau nombre. Avec un espace dans l'un des deux, la même image prend 93 caractères.
- Pas d'espace avant le `#` de la bordure, et pas de 0 avant `.47`. Chacun des deux fait gagner un caractère.
- Les marges n'ont pas d'unité. Avec `px`, la même image prend 99 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 102 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 880 pixels diffèrent de la cible. Ils sont tous le long des bords des barres blanches, sur quatre colonnes et six rangées de pixels, où mon rendu mélange le rouge et le blanc. Partout ailleurs, les deux images sont identiques. Les boîtes dépassent du canevas, la page peut donc défiler.

La page ne doit pas avoir de doctype. Avec un doctype, les marges sans unité sont ignorées, et 71 235 pixels changent. Ajouter `px` ne suffit pas : html et body ne remplissent plus la hauteur, ils se retrouvent au-dessus du canevas, et celui-ci est tout blanc. Avec aussi `height:700px` sur html et `height:1016px` sur body, on retrouve la même image. Le juge de CSS Battle donne 100 % au code officiel.

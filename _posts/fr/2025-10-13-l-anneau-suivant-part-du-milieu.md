---
title: "L'anneau suivant part du milieu : deux curseurs en 156 caractères"
ref: 2025-10-13
permalink: /fr/2025/10/13/l-anneau-suivant-part-du-milieu/
description: "Comment les bordures latérales de html font deux tiges, et une seule règle imbriquée les deux anneaux de la cible CSS Battle du 13 octobre 2025."
target: /assets/targets/2025-10-13.png
target_url: https://cssbattle.dev/play/ubljsaQJpxYXhX0KqGrq
colors: ["#4a9a86", "#fae29e"]
player: h_blierzt
chars: 156
score: 690.43
match: 100
code: |
  <p><stylE>*{border:solid 32q#FAE29E;margin:30 100;background:#4A9A86}&{border-width:0 40;*{border-radius:2in;margin:83%80 20-80;padding:30;*{margin:-140 100
---

La cible du 13 octobre ressemble à deux curseurs de réglage. Sur un fond vert, deux tiges jaune pâle sont côte à côte, et chacune est traversée par un anneau. L'anneau est en bas sur la tige de gauche, et en haut sur celle de droite. H_Bliertz dessine les deux tiges avec les bordures latérales de html. body et p partagent une règle, qui fait les deux anneaux. Le padding ne laisse aucune place dans body, p part donc de son milieu.

Les **Couleurs pédagogiques** permettent de distinguer les trois boîtes, et de voir les parties des tiges que les anneaux cachent.

{% include animations/2025-10-13.html lang=page.lang %}

## Le code, aéré

```css
<p>                            /* body > p, vide : le deuxième anneau */
<stylE>
* {                            /* html, body et p */
  border: solid 32q#FAE29E;    /* 30px */
  margin: 30 100;              /* html : 200 × 240px */
  background: #4A9A86
}
& {                            /* html */
  border-width: 0 40;          /* seulement les côtés : les deux tiges */
  * {                          /* body et p */
    border-radius: 2in;        /* ramené à 60px : un cercle */
    margin: 83%80 20 -80;      /* body : sur la tige de gauche */
    padding: 30;               /* plus de place à l'intérieur */
    * {                        /* p */
      margin: -140 100         /* sur la tige de droite, plus haut */
```

## Comment ça marche

### 1. Trois boîtes, trois niveaux

Le navigateur ajoute html, head et body. La balise `<stylE>` se retrouve dans p. head et style ne sont pas affichés, il reste donc trois boîtes, l'une dans l'autre : html, body et p.

- `*` vise les trois ;
- `&`, en dehors de toute autre règle, vise html ;
- le `*` à l'intérieur de `&{…}` vise tout ce qui est dans html, donc body et p ;
- le dernier `*`, un niveau plus bas, ne vise que p.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 100 à 300 | 30 à 270 | 200 × 240px |
| body | 60 à 180 | 129,6 à 250 | 120 × 120,4px |
| p | 220 à 340 | 49,6 à 169,6 | 120 × 120px |

Ici, ni `*` ni `&` n'ajoute de poids à une règle. Quand deux règles fixent la même chose, c'est la dernière écrite qui gagne. Avec la règle `*` déplacée à la fin, c'est elle qui gagne partout : html retrouve ses quatre bordures, les anneaux n'ont plus les bonnes marges, et 35 211 pixels changent.

### 2. html fait les tiges

100px de chaque côté laissent 400 − 2 × 100 = 200px. Pour la hauteur, la page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, html remplit la hauteur de la fenêtre, moins ses marges : 300 − 2 × 30 = 240px.

`border-width:0 40` retire les bordures du haut et du bas, et donne 40px à celles des côtés. Ce sont les deux tiges, avec 200 − 2 × 40 = 120px entre les deux.

### 3. body va sur la tige de gauche

`32q` font 30,24px, et Chrome en fait une bordure de 30px. body garde cette bordure sur ses quatre côtés.

Ses marges sont `83%80 20-80` : haut, droite, bas, gauche.

- Sur les côtés, 80 et -80 se compensent : body garde 120px de large, mais il se décale de 80px vers la gauche. Il va de x = 60 à x = 180, et la tige de gauche est juste en son milieu.
- En haut, un pourcentage dans une marge se compte sur la largeur du parent. Ici, ce sont les 120px entre les tiges : 83 % font 99,6px. body commence à 30 + 99,6 = 129,6, et Chrome le peint à partir de y = 130.
- En bas, 20px. En mode quirks, body remplit aussi html, moins ses marges : 240 − 99,6 − 20 = 120,4px. C'est donc presque un carré.

`2in` font 192px. Deux coins demanderaient le double sur un côté de 120px, le navigateur ramène donc le rayon à 60px, la moitié de la largeur. Le carré devient un anneau, avec un trou de 60px.

### 4. Plus de place à l'intérieur

`padding:30` ne change pas la taille de body, qui est fixée par ses marges. Mais il remplit le trou : 120 − 2 × 30 − 2 × 30 = 0px. Le contenu de body n'est plus qu'un point, en (120 ; 189,6), au milieu de l'anneau.

p part de ce point, et reçoit la même règle que body. Il n'a pas de place pour un contenu non plus, sa taille vient donc seulement de ses bordures et de son padding : 2 × 30 + 2 × 30 = 120px. C'est un deuxième anneau, de la même taille que le premier.

### 5. 100px à droite, 140px en haut

p a sa propre marge, `-140 100`. Il va 100px vers la droite, de x = 120 à x = 220. La tige de droite est elle aussi en son milieu. Il monte également de 140px, de y = 189,6 à y = 49,6, peint à 50. Le deuxième anneau est 80px plus haut que le premier.

Les deux autres côtés suivent gratuitement. `margin:-140 0 0 100` donne la même image.

### 6. Les trous cachent les tiges

Les trois boîtes ont le même fond. Celui de html va à tout le canevas. body et p sont peints après les tiges, et leurs fonds les cachent dans les deux trous. Avec un body et un p transparents, les tiges traversent les anneaux, et 4 488 pixels changent, la moitié dans chaque anneau.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| tige de gauche | 100 à 140 | 30 à 270 |
| tige de droite | 260 à 300 | 30 à 270 |
| anneau de gauche | 60 à 180 | 130 à 250 |
| trou de l'anneau de gauche | 90 à 150 | 160 à 220 |
| anneau de droite | 220 à 340 | 50 à 170 |
| trou de l'anneau de droite | 250 à 310 | 80 à 140 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule règle fait les deux anneaux. Le deuxième ne coûte que `<p>` et `;*{margin:-140 100` : sans eux, le code prend 135 caractères, et 8 412 pixels changent.
- La bordure est écrite une fois pour les trois boîtes, avec l'épaisseur des anneaux dedans. Avec `border:solid#FAE29E` sur `*` et `border-width:30` dans la règle des anneaux, la même image prend 168 caractères.
- Sans `border-width:0 40` (138 caractères), html garde 30px sur ses quatre côtés. Les tiges sont plus fines, la bordure du haut se voit, et 32 227 pixels changent.
- `padding:30` fait deux choses : il donne sa taille à p, et il amène son point de départ au milieu de body. Sans lui (145 caractères), p est un disque de 60px qui commence en (190 ; 19,6), et 11 126 pixels changent. Avec `width:60;height:60` à la place (164 caractères), p est un anneau de la bonne taille, mais 30px trop à gauche et 30px trop haut. 11 329 pixels changent.
- `83%80` prend un caractère de moins que `100 80`, car il ne faut pas d'espace après un `%`. La même image prend 157 caractères avec `100 80`.
- Le 20 du bas rend body aussi haut que large. Avec 0 (155 caractères), il fait 140,4px de haut, et 3 034 pixels changent.
- Sans le dernier -80 (153 caractères), la marge de gauche fait 80px, comme celle de droite. body va sur la tige de droite, p le suit et sort du canevas par la droite, et 24 580 pixels changent.
- `margin:-140 100` suffit pour p. Avec `-140` seul (152 caractères), les marges des côtés sont négatives aussi : p fait 280px de large, et 20 380 pixels changent.
- `2in` prend un caractère de moins que `60px`, et le navigateur le ramène à 60px. La même image prend 157 caractères avec `60px`.
- Les règles sont imbriquées. Avec les deux dernières écrites à la suite des autres, avec `}* *{` et `}p{`, la même image prend 158 caractères.
- Les marges, le padding et l'épaisseur des tiges n'ont pas d'unité : le mode quirks les lit en pixels. Avec `px`, la même image prend 175 caractères.
- Pas d'espace avant le `#` de la bordure, ni avant le signe moins dans `20-80`. Avec un seul de ces espaces, le code passe à 157 caractères, pour la même image.
- Rien n'est fermé à la fin. Avec `}}}</style>` en plus, la même image prend 167 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 970 pixels diffèrent de la cible, 485 dans chaque anneau. Ils sont tous sur les bords ronds des anneaux, à moins de 1px de la courbe. Les tiges sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, les valeurs sans unité sont ignorées, et 65 362 pixels changent. Avec un doctype et des `px` partout, l'image est la même que la mienne. Le juge de CSS Battle donne 100 % au code officiel.

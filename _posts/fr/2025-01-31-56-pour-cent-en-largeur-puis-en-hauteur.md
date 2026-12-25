---
title: "56 % en largeur, puis 56 % en hauteur : un anneau ouvert et un triangle en 141 caractères"
ref: 2025-01-31
permalink: /fr/2025/01/31/56-pour-cent-en-largeur-puis-en-hauteur/
description: "Comment un seul border-image, découpé de deux façons sur html et body, dessine l'anneau ouvert et le triangle de la cible CSS Battle du 31 janvier 2025."
target: /assets/targets/2025-01-31.png
target_url: https://cssbattle.dev/play/SPEsI1ERW7A8fOI5Wogk
colors: ["#2f5a76", "#c15965"]
player: selenit
chars: 141
score: 704.33
match: 100
code: |
  .<style>*{*{margin:85 40%0;--s:1.29%7 1/44%50%}border-image:var(--s,49.9%/209q)56%radial-gradient(33q 28q,#2F5A76 265%,#C15965 0 416%,#2F5A76
---

La cible du 31 janvier montre un anneau rouge rosé sur un fond bleu pétrole. Il a la forme d'une pilule, et il est ouvert en bas. Un petit triangle rouge est posé au milieu. Ilya Streltsyn la dessine avec html et body seulement, et un seul `border-image` pour les deux. Une variable le découpe d'une façon différente sur chaque boîte. Le `56%` qui suit est une largeur sur html, et une hauteur sur body.

Les **Couleurs pédagogiques** distinguent html de body, et la **Vue large** montre ce que devient html sans le point du début du code.

{% include animations/2025-01-31.html lang=page.lang %}

## Le code, aéré

```css
.                              /* un caractère de texte, dans body */
<style>
* {                            /* html et body */
  * {                          /* body seulement */
    margin: 85 40%0;           /* 80 × 215px, jusqu'en bas */
    --s: 1.29%7 1/44%50%       /* découpe / deux premières épaisseurs */
  }
  border-image:
    var(--s,49.9%/209q)        /* html : la valeur de secours, découpe / première épaisseur */
    56%                        /* une épaisseur de plus, pour les deux */
    radial-gradient(
      33q 28q,                 /* une ellipse */
      #2F5A76 265%,            /* bleu jusqu'à 82,6 × 70,1px */
      #C15965 0 416%,          /* rouge jusqu'à 129,7 × 110,1px */
      #2F5A76                  /* bleu au-delà */
```

## Comment ça marche

### 1. Deux boîtes

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second est imbriqué dans le premier, il lui faut donc un parent visé lui aussi : parmi les deux boîtes, seul body en a un.

La page n'a pas de doctype, elle est donc en mode quirks. Une marge peut alors se passer d'unité, et body remplit la hauteur qu'on lui laisse. Ses marges font 85px en haut, 40 % de 400 = 160px sur les côtés, et 0 en bas.

| | x | y | taille |
| --- | --- | --- | --- |
| html | 0 à 400 | 0 à 300 | 400 × 300px |
| body | 160 à 240 | 85 à 300 | 80 × 215px |

### 2. Une ligne, deux lectures

`var(--s,49.9%/209q)` lit `--s`. html ne l'a pas, il prend donc la valeur de secours, après la virgule. body a la sienne. Le navigateur met d'abord le texte en place, puis lit la valeur entière :

- sur html : `49.9%/209q 56%` ;
- sur body : `1.29%7 1/44%50% 56%`.

La découpe est avant la barre oblique, et les épaisseurs sont après. `56%` s'ajoute donc à la liste des épaisseurs, et sa place dans la liste n'est pas la même. Sur html, il arrive en deuxième : à gauche et à droite. Sur body, il arrive en troisième : en bas. Voici ce que je lis dans chaque boîte :

| | html | body |
| --- | --- | --- |
| découpe | `49.9%` | `1.29% 7 1` |
| épaisseurs | `197.48px 56%` | `44% 50% 56%` |
| débord | `0` | `0` |
| répétition | `stretch` | `stretch` |
| bordure | `none`, 0px | `none`, 0px |

Il n'y a aucune bordure. L'image est peinte quand même, parce que ses épaisseurs sont en px et en %. Elles n'ont pas besoin de l'épaisseur de la bordure.

### 3. L'anneau, avant la découpe

`33q 28q` est une ellipse, avec des rayons de 31,2 et 26,5px. Une couleur peut être placée au-delà de 100 % : c'est un multiple de ces rayons.

| | rayon horizontal | rayon vertical |
| --- | --- | --- |
| 265 %, bord intérieur | 82,6px | 70,1px |
| 416 %, bord extérieur | 129,7px | 110,1px |

Ces tailles ne dépendent pas de la boîte. L'image, si : elle est aussi grande que la boîte, avec l'anneau en son centre. Le `0` après `#C15965` place aussi le début du rouge à 265 %, le bord est donc net. Le dernier bleu n'a pas de position. Il commence juste après le rouge.

### 4. html : 56 % en largeur

La découpe coupe l'image à 49,9 % de chaque côté, presque au milieu. Chaque coin est un morceau de 199,6 × 149,7px. Entre les coins de gauche et de droite, il reste une bande de 0,8px de large.

Viennent ensuite les épaisseurs. `209q` fait 197,5px, en haut et en bas. Cela fait 395px en tout, et html n'a que 300px de haut. Quand les épaisseurs ne tiennent pas, le navigateur les réduit toutes par le même facteur. Ici, c'est 300 ÷ 395 = 0,76 :

- le haut et le bas passent à 150px chacun. Il ne reste rien entre les deux ;
- les côtés font 56 % de 400 = 224px, et passent à 170,1px.

C'est à cela que sert `209q`. Il est trop grand exprès, et il règle la largeur des coins.

Chaque coin est resserré de 199,6 à 170,1px en largeur. L'anneau aplati devient presque rond : à l'extérieur, ses rayons font maintenant 110,6 et 110,3px. Entre les coins, la bande de 0,8px est étirée sur 59,7px. Elle contient le sommet de l'anneau, qui est plat. Elle donne la partie droite.

Les quatre coins et les deux bandes couvrent tout le canevas. C'est de là que vient le fond bleu : il n'y a pas de `background` dans le code.

### 5. body : le bout de l'anneau

Sur body, l'image ne fait que 80 × 215px. L'anneau a la même taille qu'avant, il dépasse donc. Son bord extérieur est à 110,1px au-dessus du centre, et l'image s'arrête à 107,5px. Le bord sort donc de l'image par le haut, près des coins.

La découpe est `1.29%7 1` : 2,8px en haut, 7px sur les côtés, 1px en bas. Un coin du haut est un tout petit morceau de 7 × 2,8px, traversé par le bord de l'anneau. Sur une distance aussi courte, le bord est presque droit. Il va de y = 2,8 sur le côté de l'image à y = 1,1 à l'autre bout du morceau.

Les épaisseurs étirent ensuite ce coin sur 40 × 94,6px, soit 50 % × 44 % de body. Il devient 5,7 fois plus large et 34 fois plus haut. La pente devient un côté du triangle, et le coin de droite donne l'autre côté.

Ce côté reste un morceau de courbe. D'après mon calcul, il passe jusqu'à 1,5px au-dessus d'une ligne droite entre ses deux bouts. Il reste à moins de 0,7px du côté du triangle sur la cible.

### 6. body : 56 % en hauteur

En bas, la découpe ne prend que 1px. Les deux coins y font 7 × 1px, et l'anneau s'arrête 0,06px avant eux. Ils sont tout bleus.

Ils sont étirés sur 56 % de 215 = 120,4px. Avec les 44 % du haut, cela fait 100 %. Il ne reste rien pour les côtés, et deux fois 50 % ne laissent rien non plus pour le milieu.

body est peint par-dessus html. Son bleu commence à y = 179,6, sous le triangle, et descend jusqu'en bas du canevas. Il cache l'anneau entre x = 160 et x = 240 : c'est l'ouverture.

### 7. Le point

Le code commence par un point. C'est du texte, il va donc dans body, et le style avec lui. Sans lui, body est vide, et dans mon Chrome html fait 385px de haut au lieu de 300 : les 85px de la marge s'ajoutent. L'image de html suit, et l'anneau est étiré et descend.

C'est le texte qui compte, pas la place du style. Avec `<body>` à la place du point, html fait toujours 385px de haut. Avec le point après un `</style>` fermé, j'obtiens la même image qu'avec le code officiel.

### 8. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| anneau, bord extérieur à gauche | x = 59,9 | x = 60 |
| anneau, bord intérieur à gauche | x = 100,0 | x = 100 |
| anneau, bord extérieur en haut | y = 40,0 | y = 40 |
| anneau, bord intérieur en haut | y = 80,0 | y = 80 |
| ouverture | x = 160 à 240 | x = 160 à 240 |
| triangle, pointe | y = 121,2 | y = 120 |
| triangle, base | y = 179,6 | y = 180 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Un seul `border-image` suffit pour deux boîtes. Si body reçoit ses propres `border-image-slice` et `border-image-width` à la place de la variable, la même image prend 171 caractères. Avec tout le `border-image` écrit deux fois, elle en prend 205.
- Sans `--s` (121 caractères), body reçoit la découpe de html. Il montre deux blocs rouges à la place du triangle, et 8 629 pixels changent.
- La valeur de secours économise une règle pour html. Avec `&{--s:49.9%/209q}` au début et `var(--s)`, la même image prend 147 caractères.
- `56%` est écrit une seule fois, après la variable. Écrit dans les deux listes, la même image prend 145 caractères. Sans lui (138 caractères), 8 974 pixels changent.
- `209q` fait travailler la réduction. Avec `50%` (140 caractères), le haut et le bas tiennent, et ce sont les côtés qui ne tiennent plus : la partie droite disparaît, et 7 228 pixels changent. Avec `200q` (141 caractères aussi), les coins sont trop larges, et 2 842 pixels changent. Avec les épaisseurs déjà réduites, `50%42.5%` sur html et `56%` déplacé dans la liste de body, la même image prend 145 caractères.
- `49.9%` garde une bande entre les coins. Avec `50%` (139 caractères), rien n'y est peint : la page blanche apparaît au-dessus du triangle, et 5 326 pixels changent.
- `1.29%` est un pourcentage, et cela compte. Avec `2.77` (141 caractères aussi), 378 pixels changent. Dans mon Chrome, il donne la même image que `3`.
- Le `1` garde le bas bleu. Sans lui (139 caractères), le bas prend aussi 1,29 % : un second triangle pend sous le premier, et 3 030 pixels changent. Avec `0` (141 caractères), rien n'est peint en bas, l'ouverture disparaît, et 3 204 pixels changent.
- Le point prend un caractère. Sans lui (140 caractères), 29 140 pixels changent. Un espace (141 caractères) ne marche pas : 29 140 pixels changent aussi.
- `33q 28q` est plus court que les mêmes rayons en px. Avec `31px 26px` (143 caractères), 3 756 pixels changent.
- Sans le `0` de `0 416%` (139 caractères), le bleu se fond dans le rouge, et 26 244 pixels changent.
- `border-image` vient en dernier, la `)` du dégradé peut donc être omise. Avec la règle imbriquée à la fin, la même image prend 142 caractères. Avec le dégradé avant la variable, 142 aussi.
- `40%0` prend un caractère de moins que `160 0`, pour la même image.
- `*{` est plus court que de nommer body. Avec `body{` à la place, la même image prend 144 caractères.
- `1.29%7`, `44%50%`, `40%0`, `)56%` et `56%radial` se passent tous d'espace. Chaque espace ajouterait un caractère pour la même image.
- Rien n'est fermé à la fin. Avec `)}</style>` en plus, la même image prend 151 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 672 pixels diffèrent de la cible. 664 d'entre eux sont sur les bords des formes, à 1px au plus. Dans mon Chrome, les bords du dégradé ne sont pas lissés. La cible a des pixels lissés sur ses courbes et sur ses pentes.

Les 8 autres sont le point. Mon Chrome le peint en noir, vers (162 ; 98), dans le trou de l'anneau. La cible n'a pas de point. Sa taille suit la police, mais rien d'autre n'en dépend : avec 20px sur html au lieu de 16px, seuls 18 pixels changent, tous autour du point. Un Chrome headless plus ancien (version 134) donne la même image, à part 9 pixels autour du point.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, html ne fait que 34px de haut, et 106 572 pixels changent. Avec `85px`, html fait 103px de haut et body 18px, et 91 682 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.

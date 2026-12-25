---
title: "Un triangle change deux anneaux en ruban : une boucle bleu nuit autour d'un disque en 159 caractères"
ref: 2025-02-06
permalink: /fr/2025/02/06/un-triangle-change-deux-anneaux-en-ruban/
description: "Comment un dégradé sur html et body, une taille de police à 0 et un clip-path à trois points dessinent le ruban enroulé de la cible CSS Battle du 6 février 2025."
target: /assets/targets/2025-02-06.png
target_url: https://cssbattle.dev/play/FJDKq5DqRuJUsEofydJl
colors: ["#d95362", "#2d3464"]
player: h_blierzt
chars: 159
score: 687.89
match: 100
code: |
  <stylE>*{background:radial-gradient(1q,#2D3464,4cap,#D95362 0 5pc,#2D3464 0 30vw,#D95362)0 30px;*{margin:-81%0%76;font:0'';clip-path:polygon(62%92%,200%92%,0 0
---

La cible du 6 février montre un disque bleu nuit sur un fond rose corail. Un large ruban bleu nuit en fait les trois quarts du tour. En haut, il repart dans l'autre sens et sort du canevas. H_Bliertz peint le même disque et le même anneau sur html et sur body, à 200px l'un de l'autre. Un triangle découpe body, pour passer d'un anneau à l'autre. Une taille de police à 0 enlève le deuxième disque.

Utilisez **Couleurs pédagogiques** pour distinguer html de body, et **Vue large** pour voir la partie de body au-dessus du canevas.

{% include animations/2025-02-06.html lang=page.lang %}

## Le code, aéré

```css
<stylE>
* {                          /* html et body */
  background:
    radial-gradient(
      1q,                    /* un cercle */
      #2D3464,               /* bleu nuit depuis le centre */
      4cap,                  /* une indication : jusqu'ici */
      #D95362 0 5pc,         /* rose jusqu'à 80px */
      #2D3464 0 30vw,        /* bleu nuit jusqu'à 120px */
      #D95362                /* rose au-delà */
    )
    0 30px;                  /* 30px plus bas */
  * {                        /* body seulement */
    margin: -81%0%76;        /* de y = -324 à y = 224 */
    font: 0'';               /* 4cap vaut 0 : pas de disque */
    clip-path: polygon(      /* un triangle */
      62%92%,                /* (248 ; 180) */
      200%92%,               /* (800 ; 180) */
      0 0                    /* (0 ; -324) */
```

## Comment ça marche

### 1. Deux boîtes, un seul fond

Le navigateur ajoute html, head et body. head et style ne sont pas affichés, il reste donc deux boîtes. Le premier `*` vise les deux. Le second est imbriqué dedans, il lui faut donc un parent visé lui aussi : des deux boîtes, seul body en a un.

La page n'a pas de doctype, elle est donc en mode quirks. html et body remplissent la hauteur disponible, et une marge peut se passer d'unité. Voici ce que je lis :

| | html | body |
| --- | --- | --- |
| x | 0 à 400 | 0 à 400 |
| y | 0 à 300 | -324 à 224 |
| taille | 400 × 300px | 400 × 548px |
| taille de police | 16px | 0px |

### 2. Trois bords nets

Le dégradé a trois bords :

- le disque s'arrête à `4cap`. `cap` est la hauteur des majuscules de la police. Dans mon Chrome, 4cap font 42,3px ;
- le rose s'arrête à `5pc`, soit 5 × 16 = 80px ;
- l'anneau s'arrête à `30vw`, 30 % des 400px du canevas : 120px.

Un arrêt ne peut pas venir avant le précédent. Chaque `0` est donc ramené à la position juste avant lui, et la couleur change d'un coup. Le dernier rose n'a pas de position. Il serait à `1q`, soit 0,945px, il est donc ramené à 120px lui aussi.

### 3. Une longueur seule entre deux virgules

`4cap` n'a pas de couleur. C'est une indication de couleur (« color hint ») : elle dit où tombe le milieu du mélange entre deux couleurs. Ici, la couleur suivante est `#D95362 0`, et son `0` est ramené à l'indication. Le milieu du mélange est alors tout au bout. Rien ne se mélange : le bleu nuit reste uni jusqu'à 42,3px, puis le rose commence.

L'indication fait donc le travail d'un arrêt de couleur ordinaire. Avec `#2D3464 4cap`, un espace à la place de la virgule, aucun pixel ne change.

### 4. Où tombent les deux centres

L'image de fond a la taille de sa boîte, son centre est donc au milieu de la boîte. `0 30px` la descend ensuite de 30px :

- sur html, 300 ÷ 2 + 30 = 180. Le centre est en (200 ; 180), et l'anneau touche le bas du canevas ;
- sur body, -324 + 548 ÷ 2 + 30 = -20. Le centre est en (200 ; -20), au-dessus du canevas.

L'image se répète, il y a donc un autre anneau au-dessus de celui de html. Son centre est à y = -120, et il s'arrête à y = 0 : on n'en voit rien dans le canevas.

### 5. Une marge en pourcentage de la largeur

`-81%0%76` a trois valeurs. Les pourcentages se comptent sur la largeur, 400px, même pour le haut :

- en haut : -81 % de 400 = -324px ;
- sur les côtés : 0 ;
- en bas : 76px.

body fait 300 + 324 − 76 = 548px de haut. Les deux centres sont à 180 + 20 = 200px l'un de l'autre. C'est 80 + 120, le rayon intérieur d'un anneau plus le rayon extérieur de l'autre. Sur la verticale x = 200, les deux anneaux couvrent exactement y = 60 à y = 100. C'est là que l'un peut prendre la suite de l'autre.

### 6. Pas de disque sur body

Avec son disque, body en montrerait le bas en haut du canevas, jusqu'à y = 22. `font:0''` met la taille de police à 0, `4cap` vaut donc 0 aussi, et le disque disparaît. `5pc` et `30vw` ne dépendent pas de la police : l'anneau reste.

`font` a besoin d'une taille et d'un nom de police. `''` est un nom vide, et il suffit.

### 7. Trois points

Les pourcentages du `polygon` se comptent sur la boîte de body, 400 × 548px. Son coin en haut à gauche est en (0 ; -324) :

| point | x | y |
| --- | --- | --- |
| `62%92%` | 248 | 504,2 − 324 = 180,2 |
| `200%92%` | 800 | 180,2 |
| `0 0` | 0 | -324 |

Chaque côté a son rôle :

- le côté gauche, de (0 ; -324) à (248 ; 180,2), coupe les deux anneaux là où ils se chevauchent. Il entre dans l'anneau de html en (189 ; 60,5) et en sort en (209 ; 100,5). Il passe ensuite à 43px du centre du disque, dont le rayon est de 42,3px : le disque reste entier ;
- le côté du bas coupe l'anneau de html à y = 180,2. C'est le bout du ruban ;
- le côté droit doit rester à l'écart. Le point à 200 % est hors de body. Sur la ligne y = 0, ce côté est à x = 514, au-delà du canevas.

### 8. Ce qui couvre quoi

body est peint par-dessus html. Dans le triangle, son rose cache l'anneau de html du haut jusqu'à la droite, le quart qui manque. Son bleu nuit dessine l'arc qui monte vers la droite. Hors du triangle, body n'existe pas, et on voit html.

Avec un body transparent, j'obtiens l'anneau entier de html autour de son disque. Sans `clip-path`, body couvre tout jusqu'à y = 224 : il ne reste que le bas de l'anneau de html, et le disque a disparu.

### 9. Face à la cible

| | calculé | sur la cible |
| --- | --- | --- |
| disque, à gauche et à droite | x = 157,7 à 242,3 | x = 158 à 242 |
| anneau de html, à gauche | x = 80 à 120 | x = 80 à 120 |
| ruban à x = 200 | y = 60 à 100 | y = 60 à 100 |
| bout du ruban | y = 180,2 | y = 180 |
| bout du ruban, côtés | x = 280 à 320 | x = 280 à 320 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Le `*{` imbriqué est plus court que le nom de body. Avec `body{` à la place, la même image prend 162 caractères.
- L'indication n'économise rien : `#2D3464,4cap` et `#2D3464 4cap` ont la même longueur, et les deux donnent la même image en 159 caractères.
- `4cap` va avec `font:0''`. Sans `font:0''` (150 caractères), le bas du deuxième disque se voit en haut, et 1 182 pixels changent. Avec `42px` et sans `font` (150 caractères aussi), j'en compte 1 230.
- Il faut les deux apostrophes de `font:0''`. Avec `font:0` seul (157 caractères), la déclaration est ignorée, et j'obtiens les mêmes 1 182 pixels changés. `font-size:0` donne la même image en 162 caractères.
- `5pc` et `30vw` ont chacun un caractère de moins que `80px` et `120px`, pour la même image.
- Chaque `0` garde un bord net. Sans celui devant `5pc` (157 caractères), le disque se fond dans le rose, et 17 305 pixels changent. Sans celui devant `30vw` (157 caractères), le rose se fond dans l'anneau, et 24 271 pixels changent.
- `1q` est plus court que `circle`, et la dernière couleur peut se passer de position. Avec `circle`, il faut un `0` après le dernier rose, et la même image prend 165 caractères.
- `0 30px` est en pixels, il déplace donc les deux centres d'autant. Avec `at 50%60%` après `1q` à la place (163 caractères), html ne bouge pas, mais le centre de body passe à y = 4,8, et 4 767 pixels changent.
- Il faut le `px` de `30px`. Sans lui (157 caractères), tout le fond est ignoré, et le canevas est blanc.
- `-81%` est court, et n'a pas besoin d'espace après lui. Avec `-324 0 76`, la même image prend 160 caractères. Avec `-80%` (159 caractères), body commence à -320px, son anneau descend de 2px, et 443 pixels changent.
- Le triangle prend trois points au lieu de quatre. Sans le `clip-path` (122 caractères), 17 427 pixels changent.
- Avec `100%` à la place de `200%` (159 caractères), le côté droit du triangle coupe le haut du ruban, et 1 506 pixels changent.
- `62%` tombe juste. Avec `60%` (159 caractères), le triangle mord sur le disque, et 228 pixels changent. Avec `70%` (159 caractères), le passage d'un anneau à l'autre vient trop tard, le ruban a une encoche, et 201 pixels changent.
- `62%92%`, `200%92%`, `-81%0%76` et `)0 30px` se passent d'un espace. Chaque espace ajouterait un caractère pour la même image.
- Le `clip-path` vient en dernier, sa parenthèse reste donc ouverte elle aussi. Avec `)}}</style>` en plus, la même image prend 170 caractères.
- Le `E` majuscule de `<stylE>` n'économise rien. Majuscules et minuscules se valent dans un nom de balise, et `<style>` donne la même image en 159 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 858 pixels diffèrent de la cible. 818 sont sur les courbes, à environ 1px du bord au plus. Dans mon Chrome, les bords du dégradé ne sont pas lissés, et ceux de la cible le sont. Les 40 autres sont le bout du ruban : le triangle s'arrête à 180,2 au lieu de 180, cette ligne de pixels est donc un peu rose.

La page n'a pas de texte, mais le disque suit la police. Dans mon Chrome, la police par défaut est Times. Avec Times New Roman, `4cap` vaut 42,4px, et 16 pixels changent. Avec Arial, il vaut 45,8px, et 936 pixels changent.

La page ne doit pas avoir de doctype. Avec un doctype, la marge de body est ignorée, car `76` n'a pas d'unité. html ne fait que 8px de haut, son fond se répète tous les 8px, et 35 804 pixels changent. Avec `76px`, html n'a plus de hauteur du tout, et le canevas est blanc. Le juge de CSS Battle donne 100 % au code officiel.

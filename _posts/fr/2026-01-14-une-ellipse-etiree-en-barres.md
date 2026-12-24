---
title: "Une ellipse étirée en barres : deux figures en 128 caractères"
ref: 2026-01-14
permalink: /fr/2026/01/14/une-ellipse-etiree-en-barres/
description: "Comment un seul dégradé répété, lu avec deux polices différentes, dessine la cible CSS Battle du 14 janvier 2026."
target: /assets/targets/2026-01-14.png
target_url: https://cssbattle.dev/play/dGdurOfM5EDe0pJ3acq7
colors: ["#ffd0fa", "#a82973"]
player: emohdaziz
chars: 128
score: 718.1
match: 100
code: |
  <style>*{background:radial-gradient(6vh 1lh,#0000.006lh,#ffd0fa 0 3.1ch,#a82973)50vw 50vh/243Q 201Q;*{margin:90 0;font:37.5Q/24"
---

La cible du 14 janvier montre deux figures rose pâle identiques, sur un fond magenta. Chacune a un disque en haut, deux barres verticales côte à côte, et un disque en bas. Mohamed Ali dessine tout avec un seul dégradé, partagé par html et body. Ses tailles dépendent de la police. Sur html, la police par défaut donne des disques. Sur body, un interligne de 850px étire tellement les disques qu'ils ont l'air de barres.

Les **Couleurs pédagogiques** séparent ce que peint html de ce que peint body.

{% include animations/2026-01-14.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                              /* html et body */
  background:
    radial-gradient(
      6vh 1lh,                   /* html : 18 × 18px, body : 18 × 850px */
      #0000 .006lh,              /* centre transparent */
      #ffd0fa 0 3.1ch,           /* rose */
      #a82973                    /* magenta, jusqu'au bord de la tuile */
    )
    50vw 50vh / 243Q 201Q;       /* tuiles de 229,6 × 189,9px */
  * {                            /* body */
    margin: 90 0;                /* 400 × 120px */
    font: 37.5Q / 24 "           /* 35,43px, interligne de 850px */
```

## Comment ça marche

### 1. Deux règles, deux éléments

`*` touche html et body. Le `*` imbriqué veut dire « un élément dans un autre élément » : il touche body, mais pas html. Les deux règles touchent aussi head et style, mais ils ne sont pas affichés.

html et body ont donc le même fond, écrit une seule fois. body reçoit en plus des marges et une police. html garde la police par défaut : Times en 16px dans mon Chrome.

### 2. Les tuiles

`243Q` vaut 229,61px et `201Q` vaut 189,92px. `50vw 50vh` donne (200 ; 150) : c'est là que se place l'angle en haut à gauche d'une tuile. Le fond se répète ensuite dans toutes les directions.

Le fond de html couvre tout le canevas, qui montre une partie de quatre tuiles. Le dégradé a son centre au milieu de chaque tuile, donc à x = 85,2 et 314,8, et à y = 55,04 et 244,96.

### 3. html : une ellipse qui est un cercle

`6vh 1lh` donne les deux rayons de l'ellipse. `6vh` vaut 18px. `1lh` est l'interligne de l'élément, et il vaut 18px pour la police par défaut dans mon Chrome. L'ellipse est un cercle.

Les arrêts de couleur :

- `#0000.006lh` : transparent jusqu'à 0,108px. Ce trou est si petit qu'aucun pixel de mon rendu ne le montre.
- `#ffd0fa 0 3.1ch` : du rose, de 0 à 3.1ch. Un arrêt ne peut pas être avant le précédent, le 0 devient donc 0,108px. `1ch` est la largeur du chiffre 0, ici 8px : le rose s'arrête à 24,8px.
- `#a82973` : du magenta. Il n'a pas de position, il devrait donc être au bout du rayon, à 18px. C'est avant 24,8px, il est donc repoussé à 24,8px lui aussi. Le bord est net, sans fondu.

Cela donne quatre disques de 49,6px de large. Sur la cible, ils font 50px de large, et leurs centres sont en (85 ; 55), (315 ; 55), (85 ; 245) et (315 ; 245).

### 4. body : une bande de 120px

`margin:90 0` n'a pas d'unité. Cela marche parce qu'il n'y a pas de doctype : la page est en mode quirks. Dans ce mode, body remplit aussi la hauteur de la fenêtre, moins ses marges : 300 − 2 × 90 = 120px, de y = 90 à 210. Sa largeur est de 400px.

html a son propre fond, body peint donc le sien dans sa propre boîte. Les positions partent de l'angle de cette boîte : ses tuiles ont un coin en (200 ; 240). La bande tient dans une seule rangée de tuiles, de y = 50,08 à 240, avec les centres à y = 145,04.

### 5. La police qui finit par un guillemet

`font:37.5Q/24"` règle trois choses :

- la taille : `37.5Q` vaut 35,43px ;
- l'interligne : 24 n'a pas d'unité, il multiplie donc la taille de police. 24 × 35,43 = 850,4px ;
- la famille de police : sans elle, `font` est ignoré. Ici, c'est une chaîne vide : le guillemet l'ouvre, et la fin du fichier la ferme. Aucune police ne porte ce nom, et dans mon Chrome la page donne la même image qu'avec Times.

### 6. Le même dégradé, bien plus haut

Sur body, `6vh` vaut toujours 18px, mais les autres longueurs changent.

| | html | body |
| --- | --- | --- |
| `6vh` | 18px | 18px |
| `1lh` | 18px | 850,1px |
| `.006lh` | 0,11px | 5,1px |
| `3.1ch` | 24,8px | 54,92px |

L'ellipse est maintenant 47 fois plus haute que large. Les arrêts se mesurent sur le rayon horizontal, puis la hauteur suit avec le même rapport. À `3.1ch`, le rose s'arrête à 54,92px du centre sur les côtés, et à environ 2 594px au-dessus et en dessous.

body ne montre qu'une tranche de 120px de cette forme, près de son centre. D'après le calcul, les bords extérieurs bougent de moins de 0,02px dans cette tranche. Dans mon rendu, toutes les rangées de pixels de la bande sont identiques : les bords sont droits.

### 7. L'écart entre les barres

Le centre transparent mesure maintenant 5,1px de chaque côté, et 240,9px au-dessus et en dessous. Il est plus haut que la bande, il coupe donc la forme rose en deux, de haut en bas. À travers lui, on voit le fond de html : il est magenta à cet endroit, entre ses deux disques.

D'après le calcul, chaque barre fait 54,92 − 5,1 = 49,82px de large. Sur la cible, les barres font 50px de large et 120px de haut, de x = 30 à 80, 90 à 140, 260 à 310 et 320 à 370. L'écart est de 10px.

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Les barres coûtent une seule déclaration, celle de la police. Sans `;font:37.5Q/24"` (113 caractères), body dessine deux disques, et 22 778 pixels changent.
- Le dégradé utilise `ch` et `lh` : la police le change sans qu'il soit écrit à nouveau. Avec `25px` à la place de `3.1ch` (127 caractères), les barres ne font que 20px de large, et 15 456 pixels changent.
- `6vh` ne suit pas la police, et c'est ce qui étire l'ellipse. Avec `1lh` comme seul rayon (124 caractères), body reçoit un grand cercle percé d'un petit trou, et 30 069 pixels changent.
- `6vh` a un caractère de moins que `18px`, pour la même image. Avec `13vh` (129 caractères), soit 39px, les disques de html deviennent des ellipses plates au bord flou, et 7 323 pixels changent.
- L'arrêt transparent crée l'écart. Sans `#0000.006lh` ni le `0` après le rose (114 caractères), il y a un seul bloc large, et 2 640 pixels changent.
- Le `0` après le rose reprend la position précédente. Avec `.006lh` écrit une seconde fois, la même image prend 132 caractères. Sans aucune position (126 caractères), le rose se fond dans le centre transparent, et 32 138 pixels changent.
- Pas de position après `#a82973`. Avec un `0`, la même image prend 130 caractères.
- `#0000` est plus court que `transparent`. Avec `transparent.006lh`, la même image prend 134 caractères.
- `font` règle la taille et l'interligne d'un coup. Avec `font-size:37.5Q;line-height:24`, la même image prend 144 caractères.
- Le guillemet seul est ici la famille de police la plus courte. Avec ` a`, un espace et une lettre, la même image prend 129 caractères. Sans rien (127 caractères), la déclaration est ignorée, et les barres disparaissent.
- `50vw 50vh` est plus court que `200px 150px`, avec lequel la même image prend 130 caractères. Avec `50vw` seul (123 caractères), la position verticale est centrée, les disques de html passent derrière body, et 9 256 pixels changent.
- `243Q 201Q` économise 2 caractères par rapport à `230px 190px`, à moins d'un demi-pixel près.
- La seconde taille est nécessaire. Avec `243Q` seul (123 caractères), les tuiles font 300px de haut sur html, les disques vont aux bords haut et bas du canevas, et 12 144 pixels changent.
- Le `0` de `margin:90 0` garde body à 400px de large. Avec `margin:90` (126 caractères), il fait 220px de large, il ne reste que deux barres, et 31 920 pixels changent.
- Pas d'unité dans la marge. Avec `90px 0`, la même image prend 130 caractères.
- Le `*` imbriqué est plus court qu'une règle `body`. Avec `}body{`, la même image prend 131 caractères.
- Pas d'espace après `#0000` ni après la parenthèse du dégradé. Avec ces deux espaces, la même image prend 130 caractères.
- Rien n'est fermé à la fin. Avec `"}}</style>`, qui ferme aussi le guillemet, la même image prend 139 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 1 604 pixels diffèrent de la cible de plus de 8 niveaux sur un canal. 960 d'entre eux forment huit colonnes d'un pixel de large, sur les bords verticaux des barres, où Chrome mélange les deux couleurs. Avec `230px 190px` comme taille de tuile (130 caractères), les barres sont exactement celles de la cible. Les 644 autres sont sur les contours des quatre disques. Les deux couleurs sont exactement celles de la cible.

La page ne doit pas avoir de doctype. Avec un doctype, et avec `90px` dans la marge, body a une hauteur de 0 : les barres disparaissent, et il ne reste que les quatre disques. Le juge de CSS Battle donne 100 % au code officiel.

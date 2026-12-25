---
title: "Un losange, quatre ellipses : trois bandes et deux losanges en 124 caractères"
ref: 2025-03-06
permalink: /fr/2025/03/06/un-losange-quatre-ellipses/
description: "Comment un dégradé radial répété et une seule bordure sur html et body dessinent les trois bandes rouges et les deux losanges de la cible CSS Battle du 6 mars 2025."
target: /assets/targets/2025-03-06.png
target_url: https://cssbattle.dev/play/OYqZTU2ZrRz6cKPmrRKf
colors: ["#e8ad6d", "#de6b67"]
player: selenit
chars: 124
score: 722.68
match: 100
code: |
  <style>*{border-inline:solid 90q#E8AD6D;*{background:radial-gradient(#DE6B67 87%,#E8AD6D 0)5in/68%486q;zoom:24%;margin:0 166
---

La cible du 6 mars montre trois bandes rouge corail sur un fond orange clair : une large au centre et une plus étroite de chaque côté. Deux petits losanges orange sont posés sur la bande centrale, l'un au-dessus de l'autre. Ilya Streltsyn peint une seule image, une ellipse rouge aux coins orange, et la laisse se répéter. Là où quatre images se touchent, leurs coins forment un losange. Les bordures de html et de body font le reste.

Les **Couleurs pédagogiques** permettent de distinguer les bordures de html de celles de body, et la **Vue large** montre les images qui dépassent du canevas.

{% include animations/2025-03-06.html lang=page.lang %}

## Le code, aéré

```css
<style>
* {                                 /* html et body */
  border-inline: solid 90q#E8AD6D;  /* 85px à gauche et à droite */
  * {                               /* body */
    background:
      radial-gradient(
        #DE6B67 87%,                /* une ellipse rouge */
        #E8AD6D 0)                  /* orange juste après : les coins */
      5in                           /* 115,2px après le zoom */
      / 68% 486q;                   /* images de 156,4 × 110,2px */
    zoom: 24%;                      /* réduit les longueurs de body */
    margin: 0 166                   /* 40px après le zoom */
```

## Comment ça marche

### 1. Deux boîtes, une bordure

Le code se résume à une balise `<style>`. Le navigateur ajoute html, head et body, et range la balise dans head. head et style ne sont pas affichés, il reste donc deux boîtes : html et body.

Le premier `*` vise les deux. Chacune reçoit une bordure à gauche et à droite, large de `90q` : 85px. Le `*` imbriqué vise ce qui est dans html, donc body mais pas html.

Sur html, les deux bordures sont les côtés orange de la cible, de x = 0 à 85 et de x = 315 à 400.

### 2. Le zoom fait les rayures fines

`zoom:24%` n'est que sur body. Il réduit ses longueurs, bordures et marges comprises :

- les bordures : 24 % de 85 font 20,4px, et Chrome dessine 20px ;
- les marges : 24 % de 166 font 39,8px.

Il reste 230px à html entre ses bordures. body prend 40px de moins de chaque côté, il va donc de x = 125 à x = 275. Ses deux bordures sont les rayures orange fines.

La page n'a pas de doctype, elle est donc en mode quirks. Dans ce mode, `166` sans unité est lu en pixels, et html et body remplissent la hauteur du canevas. C'est pour cela que les bordures vont du haut jusqu'en bas.

### 3. Une ellipse qui rate les coins

Par défaut, un dégradé radial est une ellipse aux proportions de son image, et 100 % est l'ellipse qui passe par les quatre coins. Ici, le rouge s'arrête à 87 %, avant les coins. L'orange a la position `0`, plus petite que 87 %, il commence donc juste là où le rouge s'arrête, avec un bord net.

À 87 %, l'ellipse dépasse les quatre côtés de l'image mais n'atteint pas les coins. Il reste un petit morceau d'orange dans chacun d'eux.

### 4. Le fond quitte body

html n'a pas de fond. Dans ce cas, le navigateur prend celui de body et le peint sur tout le canevas. C'est pour cela qu'il y a du rouge entre les bordures de html et celles de body, en dehors de body. Si je donne un fond blanc à html, ces deux bandes deviennent blanches.

Sur le canevas, l'image est mesurée et placée à partir de l'intérieur des bordures de html, 230 × 300px. Les longueurs gardent le zoom de body :

| | |
| --- | --- |
| largeur | 68 % × 230 = 156,4px |
| hauteur | 24 % de `486q` = 110,2px |
| position horizontale | 24 % de `5in` = 115,2px |
| position verticale | centrée, (300 − 110,2) / 2 = 94,9px |

Le pourcentage n'est pas une longueur : le zoom ne le change pas.

### 5. Quatre coins, un losange

Le fond se répète. Partout où quatre images se touchent, quatre coins orange forment un losange. L'un de ces points est à x = 85 + 115,2 = 200,2 et y = 94,9. Les autres sont 156,4px plus loin sur les côtés, et 110,2px plus haut ou plus bas :

| | points de rencontre |
| --- | --- |
| x | 43,8 ; 200,2 ; 356,6 |
| y | -15,3 ; 94,9 ; 205,1 ; 315,3 |

Les losanges à x = 43,8 et x = 356,6 sont derrière les bordures de html. Ceux à y = -15,3 et y = 315,3 sont hors du canevas, et rien n'en apparaît dans mon rendu. Il en reste deux, sur la bande centrale.

Sur la cible, je mesure :

| | x | y |
| --- | --- | --- |
| bandes rouges | 85 à 125, 145 à 255, 275 à 315 | 0 à 300 |
| losange du haut | 179 à 220 | 80 à 110 |
| losange du bas | 179 à 220 | 190 à 220 |

## Notes de golf

Ci-dessous, « la même image » veut dire qu'aucun pixel ne change, par rapport à mon rendu du code officiel.

- Une seule bordure sert deux fois, grâce au zoom. Sans le zoom, body a besoin de son propre `border-width:0 20`. Avec `1.2in/68%116.64q` et `margin:0 40`, la même image prend 137 caractères.
- Avec `&` à la place du premier `*` (124 caractères aussi), seul html a des bordures. Les rayures fines disparaissent, et 12 000 pixels changent.
- `border-inline` laisse le haut et le bas libres. Avec `border` (117 caractères), 35 647 pixels changent. Avec `border` puis `border-width:0 90q`, la même image prend 132 caractères.
- Le `0` après la deuxième couleur rend le bord net. Sans lui (122 caractères), le rouge devient peu à peu orange après 87 %, et 1 349 pixels changent. Avec `87%` à la place de `0`, la même image prend 126 caractères.
- `87%` règle la taille des losanges. Avec `86%`, ils grandissent et 509 pixels changent ; avec `88%`, ils rétrécissent et 423 pixels changent.
- `5in` met un point de rencontre au milieu. Avec `0` (122 caractères), les points sont à x = 85 et x = 241,4, et 3 236 pixels changent.
- `5in` prend deux caractères de moins que `480px`, et `90q` un de moins que `85px`. Chacune de ces deux valeurs donne la même image, en 126 et 125 caractères.
- Sans `486q` (120 caractères), l'image est aussi haute que le canevas. Les losanges passent sur ses bords haut et bas, et 3 107 pixels changent.
- Les règles sont imbriquées. Avec `*{…}` et `* *{…}` côte à côte, la même image prend 126 caractères. Avec `body` à la place du deuxième `*`, 127.
- La marge n'a pas d'unité. Avec `px`, la même image prend 126 caractères.
- Pas d'espace avant le `#` de la bordure. Avec un espace, la même image prend 125 caractères.
- Rien n'est fermé à la fin. Avec `}}</style>` en plus, la même image prend 134 caractères.

## Si vous l'essayez chez vous

Dans mon Chrome (version 159 au moment d'écrire), 305 pixels diffèrent de la cible. Ils sont tous sur les bords des deux losanges, à 2,1px au plus. Les losanges de la cible ont des côtés rectilignes. Ceux du code sont des arcs d'ellipse : ils se creusent de 1px, et leurs pointes gauche et droite vont un peu plus loin. Les bandes sont identiques.

La page ne doit pas avoir de doctype. Avec un doctype, la marge sans unité est ignorée, body n'a pas de hauteur et html ne fait que 1,9px de haut : les bandes disparaissent, et 62 794 pixels changent. Ajouter `px` ne suffit pas : html et body n'ont plus aucune hauteur, et 63 135 pixels changent. Le juge de CSS Battle donne 100 % au code officiel.
